//! Transcription française avec Whisper (OpenAI), exécuté en pur Rust par
//! candle sur le processeur.  Le modèle est lu dans `modeles/whisper-small/`
//! (config.json, tokenizer.json, model.safetensors).
//! Copie de `src/gui/whisper.rs` du traducteur, sans ses essais.

use candle_core::quantized::{gguf_file, GgmlDType, QMatMul, QTensor};
use candle_core::{DType, Device, IndexOp, Module, Tensor, D};
use candle_transformers::models::whisper::{self as w, audio, quantized_model::Whisper, Config};
use candle_transformers::quantized_var_builder::VarBuilder;
use std::collections::HashMap;
use std::path::{Path, PathBuf};

/// Fréquence d'échantillonnage attendue par Whisper.
pub const FREQUENCE: usize = w::SAMPLE_RATE;
/// Nombre maximal de jetons produits pour un segment.
const JETONS_MAX: usize = 160;

/// Dossier du modèle : variable TAAGRA_WHISPER, sinon `modeles/whisper-small`
/// à côté de l'exécutable, sinon dans le projet.
pub fn dossier_modele() -> PathBuf {
    if let Ok(d) = std::env::var("TAAGRA_WHISPER") {
        return PathBuf::from(d);
    }
    if let Some(d) = std::env::current_exe().ok().and_then(|e| e.parent().map(Path::to_path_buf)) {
        let local = d.join("modeles").join("whisper-small");
        if local.join("model-q8.gguf").exists() || local.join("model.safetensors").exists() {
            return local;
        }
    }
    PathBuf::from(concat!(env!("CARGO_MANIFEST_DIR"), "/modeles/whisper-small"))
}

pub struct Transcripteur {
    modele: Whisper,
    decodeur: Decodeur,
    config: Config,
    filtres_mel: Vec<f32>,
    /// id → jeton (forme « octets GPT-2 »).
    vocabulaire: Vec<String>,
    octets: HashMap<char, u8>,
    sot: u32,
    speciaux: HashMap<String, u32>,
    transcrire: u32,
    sans_horodatage: u32,
    fin: u32,
    pas_de_parole: Option<u32>,
    masque: Tensor,
    masque_debut: Tensor,
    /// Projection finale vers le vocabulaire (quantifiée).
    sortie: QMatMul,
    appareil: Device,
}

/// Table « caractère → octet » du découpage byte-level de GPT-2.
fn table_octets() -> HashMap<char, u8> {
    let mut bs: Vec<u32> = (b'!' as u32..=b'~' as u32).chain(0xA1..=0xAC).chain(0xAE..=0xFF).collect();
    let mut cs = bs.clone();
    let mut n = 0;
    for b in 0..256u32 {
        if !bs.contains(&b) {
            bs.push(b);
            cs.push(256 + n);
            n += 1;
        }
    }
    bs.into_iter().zip(cs).map(|(b, c)| (char::from_u32(c).unwrap(), b as u8)).collect()
}

/// Banc de filtres mel « Slaney » (identique à librosa.filters.mel utilisé par Whisper).
fn filtres_mel(n_mels: usize) -> Vec<f32> {
    let (sr, n_fft) = (FREQUENCE as f64, w::N_FFT);
    let n_bins = 1 + n_fft / 2;
    let f_sp = 200.0 / 3.0;
    let (min_log_hz, min_log_mel) = (1000.0, 1000.0 / f_sp);
    let pas_log = (6.4f64).ln() / 27.0;
    let hz_vers_mel = |f: f64| if f < min_log_hz { f / f_sp } else { min_log_mel + (f / min_log_hz).ln() / pas_log };
    let mel_vers_hz = |m: f64| if m < min_log_mel { m * f_sp } else { min_log_hz * (pas_log * (m - min_log_mel)).exp() };
    let (mel_min, mel_max) = (hz_vers_mel(0.0), hz_vers_mel(sr / 2.0));
    let hz: Vec<f64> = (0..n_mels + 2)
        .map(|i| mel_vers_hz(mel_min + (mel_max - mel_min) * i as f64 / (n_mels + 1) as f64))
        .collect();
    let mut filtres = vec![0f32; n_mels * n_bins];
    for i in 0..n_mels {
        let norme = 2.0 / (hz[i + 2] - hz[i]);
        for k in 0..n_bins {
            let f = k as f64 * sr / n_fft as f64;
            let bas = (f - hz[i]) / (hz[i + 1] - hz[i]);
            let haut = (hz[i + 2] - f) / (hz[i + 2] - hz[i + 1]);
            filtres[i * n_bins + k] = (bas.min(haut).max(0.0) * norme) as f32;
        }
    }
    filtres
}

// ───────────── Décodeur incrémental ─────────────
//
// Le décodeur de candle recalcule toute la séquence à chaque jeton. Celui-ci
// garde en cache les clés / valeurs de l'auto-attention : un jeton = un pas.

use candle_transformers::quantized_nn::{layer_norm, linear, linear_no_bias, Embedding, Linear};

struct Attention {
    requete: Linear,
    cle: Linear,
    valeur: Linear,
    sortie: Linear,
    tetes: usize,
    cache: Option<(Tensor, Tensor)>,
}

impl Attention {
    fn charger(d: usize, tetes: usize, vb: VarBuilder) -> candle_core::Result<Self> {
        Ok(Self {
            requete: linear(d, d, vb.pp("q_proj"))?,
            cle: linear_no_bias(d, d, vb.pp("k_proj"))?,
            valeur: linear(d, d, vb.pp("v_proj"))?,
            sortie: linear(d, d, vb.pp("out_proj"))?,
            tetes,
            cache: None,
        })
    }

    /// (1, t, d) → (1, têtes, t, d/têtes)
    fn tetes(&self, x: &Tensor) -> candle_core::Result<Tensor> {
        let (b, t, d) = x.dims3()?;
        x.reshape((b, t, self.tetes, d / self.tetes))?.transpose(1, 2)?.contiguous()
    }

    fn calculer(&self, q: &Tensor, k: &Tensor, v: &Tensor, masque: Option<&Tensor>) -> candle_core::Result<Tensor> {
        let dh = q.dim(3)?;
        let mut poids = (q.matmul(&k.t()?.contiguous()?)? / (dh as f64).sqrt())?;
        if let Some(m) = masque {
            poids = poids.broadcast_add(m)?;
        }
        let poids = candle_nn::ops::softmax_last_dim(&poids)?;
        let x = poids.matmul(v)?.transpose(1, 2)?.flatten_from(2)?;
        self.sortie.forward(&x)
    }

    /// Auto-attention : ajoute les nouveaux jetons au cache.
    fn auto(&mut self, x: &Tensor, masque: Option<&Tensor>) -> candle_core::Result<Tensor> {
        let q = self.tetes(&self.requete.forward(x)?)?;
        let mut k = self.tetes(&self.cle.forward(x)?)?;
        let mut v = self.tetes(&self.valeur.forward(x)?)?;
        if let Some((kc, vc)) = &self.cache {
            k = Tensor::cat(&[kc, &k], 2)?;
            v = Tensor::cat(&[vc, &v], 2)?;
        }
        self.cache = Some((k.clone(), v.clone()));
        self.calculer(&q, &k, &v, masque)
    }

    /// Attention croisée vers l'audio (clés / valeurs calculées une fois).
    fn croisee(&mut self, x: &Tensor, audio: &Tensor) -> candle_core::Result<Tensor> {
        if self.cache.is_none() {
            let k = self.tetes(&self.cle.forward(audio)?)?;
            let v = self.tetes(&self.valeur.forward(audio)?)?;
            self.cache = Some((k, v));
        }
        let (k, v) = self.cache.clone().unwrap();
        let q = self.tetes(&self.requete.forward(x)?)?;
        self.calculer(&q, &k, &v, None)
    }
}

struct Bloc {
    auto: Attention,
    ln_auto: candle_nn::LayerNorm,
    croisee: Attention,
    ln_croisee: candle_nn::LayerNorm,
    fc1: Linear,
    fc2: Linear,
    ln_mlp: candle_nn::LayerNorm,
}

pub struct Decodeur {
    jetons: Embedding,
    positions: Tensor,
    blocs: Vec<Bloc>,
    ln: candle_nn::LayerNorm,
    /// Nombre de jetons déjà traités (position du suivant).
    decalage: usize,
}

impl Decodeur {
    fn charger(vb: VarBuilder, cfg: &Config) -> candle_core::Result<Self> {
        let (d, tetes) = (cfg.d_model, cfg.decoder_attention_heads);
        let blocs = (0..cfg.decoder_layers)
            .map(|i| {
                let vb = vb.pp(format!("layers.{i}"));
                Ok(Bloc {
                    auto: Attention::charger(d, tetes, vb.pp("self_attn"))?,
                    ln_auto: layer_norm(d, 1e-5, vb.pp("self_attn_layer_norm"))?,
                    croisee: Attention::charger(d, tetes, vb.pp("encoder_attn"))?,
                    ln_croisee: layer_norm(d, 1e-5, vb.pp("encoder_attn_layer_norm"))?,
                    fc1: linear(d, 4 * d, vb.pp("fc1"))?,
                    fc2: linear(4 * d, d, vb.pp("fc2"))?,
                    ln_mlp: layer_norm(d, 1e-5, vb.pp("final_layer_norm"))?,
                })
            })
            .collect::<candle_core::Result<Vec<_>>>()?;
        Ok(Self {
            jetons: Embedding::new(cfg.vocab_size, d, vb.pp("embed_tokens"))?,
            positions: vb.get((cfg.max_target_positions, d), "embed_positions.weight")?.dequantize(vb.device())?,
            blocs,
            ln: layer_norm(d, 1e-5, vb.pp("layer_norm"))?,
            decalage: 0,
        })
    }

    fn reinitialiser(&mut self) {
        self.decalage = 0;
        for b in &mut self.blocs {
            b.auto.cache = None;
            b.croisee.cache = None;
        }
    }

    /// Traite les nouveaux jetons et renvoie l'état du dernier : (1, d).
    fn avancer(&mut self, nouveaux: &[u32], audio: &Tensor) -> candle_core::Result<Tensor> {
        let n = nouveaux.len();
        let ids = Tensor::new(nouveaux, audio.device())?.unsqueeze(0)?;
        let mut x = self.jetons.forward(&ids)?.broadcast_add(&self.positions.narrow(0, self.decalage, n)?)?;
        // Masque causal, seulement utile pour l'invite de départ (plusieurs jetons).
        let masque = if n > 1 {
            let dec = self.decalage;
            let m: Vec<f32> = (0..n)
                .flat_map(|i| (0..dec + n).map(move |j| if j > dec + i { f32::NEG_INFINITY } else { 0.0 }))
                .collect();
            Some(Tensor::from_vec(m, (n, self.decalage + n), audio.device())?)
        } else {
            None
        };
        for b in &mut self.blocs {
            x = (&x + b.auto.auto(&b.ln_auto.forward(&x)?, masque.as_ref())?)?;
            x = (&x + b.croisee.croisee(&b.ln_croisee.forward(&x)?, audio)?)?;
            x = (&x + b.fc2.forward(&b.fc1.forward(&b.ln_mlp.forward(&x)?)?.gelu_erf()?)?)?;
        }
        self.decalage += n;
        self.ln.forward(&x)?.i((0, n - 1..n))
    }
}

/// Convertit model.safetensors (32 bits) en model-q8.gguf (8 bits) : les
/// noyaux quantifiés de candle sont bien plus rapides sur processeur.
fn convertir_q8(source: &Path, cible: &Path) -> Result<(), String> {
    let tenseurs = candle_core::safetensors::load(source, &Device::Cpu).map_err(|e| e.to_string())?;
    let mut noms: Vec<&String> = tenseurs.keys().collect();
    noms.sort();
    let mut quantifies = Vec::with_capacity(noms.len());
    for nom in noms {
        let t = tenseurs[nom].to_dtype(DType::F32).map_err(|e| e.to_string())?;
        // Seules les matrices dont la largeur est un multiple de 32 se quantifient en Q8_0.
        let type_q = if t.rank() == 2 && t.dims()[1] % 32 == 0 { GgmlDType::Q8_0 } else { GgmlDType::F32 };
        quantifies.push((nom.as_str(), QTensor::quantize(&t, type_q).map_err(|e| e.to_string())?));
    }
    let temporaire = cible.with_extension("gguf.tmp");
    let mut f = std::fs::File::create(&temporaire).map_err(|e| e.to_string())?;
    let refs: Vec<(&str, &QTensor)> = quantifies.iter().map(|(n, q)| (*n, q)).collect();
    gguf_file::write(&mut f, &[], &refs).map_err(|e| e.to_string())?;
    drop(f);
    std::fs::rename(&temporaire, cible).map_err(|e| e.to_string())
}

/// Phrases que Whisper invente sur du silence ou de la musique (génériques de vidéos).
fn est_hallucination(texte: &str) -> bool {
    let t = texte.to_lowercase();
    const MOTIFS: &[&str] = &[
        "amara.org", "sous-titr", "merci d'avoir regardé", "abonnez-vous", "n'oubliez pas de vous abonner",
        "radio-canada", "merci de votre attention", "à bientôt pour une nouvelle vidéo",
    ];
    MOTIFS.iter().any(|m| t.contains(m)) || t.trim_matches(|c: char| !c.is_alphanumeric()).is_empty()
}

impl Transcripteur {
    pub fn charger(dossier: &Path) -> Result<Self, String> {
        let lire = |nom: &str| std::fs::read_to_string(dossier.join(nom)).map_err(|e| format!("{nom} : {e}"));
        let config: Config = serde_json::from_str(&lire("config.json")?).map_err(|e| format!("config.json : {e}"))?;
        let tok: serde_json::Value =
            serde_json::from_str(&lire("tokenizer.json")?).map_err(|e| format!("tokenizer.json : {e}"))?;

        let mut vocabulaire = vec![String::new(); config.vocab_size];
        let mut speciaux = HashMap::new();
        if let Some(v) = tok["model"]["vocab"].as_object() {
            for (jeton, id) in v {
                if let Some(id) = id.as_u64().filter(|&i| (i as usize) < vocabulaire.len()) {
                    vocabulaire[id as usize] = jeton.clone();
                }
            }
        }
        for a in tok["added_tokens"].as_array().into_iter().flatten() {
            if let (Some(id), Some(contenu)) = (a["id"].as_u64(), a["content"].as_str()) {
                speciaux.insert(contenu.to_string(), id as u32);
            }
        }
        let special = |s: &str| speciaux.get(s).copied().ok_or_else(|| format!("jeton {s} absent du tokenizer"));
        special("<|fr|>")?;
        let (sot, transcrire, sans_horodatage, fin) = (
            special(w::SOT_TOKEN)?,
            special(w::TRANSCRIBE_TOKEN)?,
            special(w::NO_TIMESTAMPS_TOKEN)?,
            special(w::EOT_TOKEN)?,
        );
        let pas_de_parole = w::NO_SPEECH_TOKENS.iter().find_map(|t| speciaux.get(*t).copied());

        let appareil = Device::Cpu;
        // Jetons interdits : suppress_tokens du modèle + tous les jetons spéciaux sauf la fin.
        let masque: Vec<f32> = (0..config.vocab_size as u32)
            .map(|i| {
                if config.suppress_tokens.contains(&i) || i > fin {
                    f32::NEG_INFINITY
                } else {
                    0.0
                }
            })
            .collect();
        // Au premier jeton, ni espace seul (220) ni fin immédiate.
        let masque_debut: Vec<f32> = masque
            .iter()
            .enumerate()
            .map(|(i, &m)| if i == 220 || i as u32 == fin { f32::NEG_INFINITY } else { m })
            .collect();
        let masque = Tensor::new(masque.as_slice(), &appareil).map_err(|e| e.to_string())?;
        let masque_debut = Tensor::new(masque_debut.as_slice(), &appareil).map_err(|e| e.to_string())?;

        let gguf = dossier.join("model-q8.gguf");
        if !gguf.exists() {
            convertir_q8(&dossier.join("model.safetensors"), &gguf).map_err(|e| format!("conversion 8 bits : {e}"))?;
        }
        let vb = VarBuilder::from_gguf(&gguf, &appareil).map_err(|e| format!("model-q8.gguf : {e}"))?;
        let modele = Whisper::load(&vb, config.clone()).map_err(|e| format!("chargement du modèle : {e}"))?;
        let decodeur = Decodeur::charger(vb.pp("model.decoder"), &config).map_err(|e| format!("décodeur : {e}"))?;
        let sortie = vb
            .pp("model.decoder.embed_tokens")
            .get((config.vocab_size, config.d_model), "weight")
            .and_then(QMatMul::from_arc)
            .map_err(|e| format!("matrice de sortie : {e}"))?;
        Ok(Self {
            filtres_mel: filtres_mel(config.num_mel_bins),
            modele,
            decodeur,
            config,
            vocabulaire,
            octets: table_octets(),
            sot,
            speciaux,
            transcrire,
            sans_horodatage,
            fin,
            pas_de_parole,
            masque,
            masque_debut,
            sortie,
            appareil,
        })
    }

    fn decoder_jetons(&self, jetons: &[u32]) -> String {
        let octets: Vec<u8> = jetons
            .iter()
            .filter(|&&j| j < self.fin)
            .flat_map(|&j| self.vocabulaire[j as usize].chars())
            .filter_map(|c| self.octets.get(&c).copied())
            .collect();
        String::from_utf8_lossy(&octets).trim().to_string()
    }

    /// Transcrit un extrait audio (mono, 16 kHz, au plus 30 s) dans la langue
    /// donnée (code Whisper : « fr », « en »…).  Renvoie `None` s'il n'y a pas
    /// de parole.  `tolerant` : ne rejette pas une transcription peu sûre (utile
    /// pour une langue que Whisper ne connaît pas, comme le ta'agra).
    pub fn transcrire(&mut self, pcm: &[f32], langue: &str, tolerant: bool) -> Result<Option<String>, String> {
        Ok(self.transcrire_plusieurs(pcm, &[langue], tolerant)?.pop().flatten())
    }

    /// Comme `transcrire`, dans plusieurs langues à la fois : l'audio n'est
    /// encodé qu'une fois.  Une transcription par langue, dans l'ordre.
    pub fn transcrire_plusieurs(&mut self, pcm: &[f32], langues: &[&str], tolerant: bool) -> Result<Vec<Option<String>>, String> {
        let jetons = langues
            .iter()
            .map(|l| self.speciaux.get(&format!("<|{l}|>")).copied().ok_or_else(|| format!("langue Whisper inconnue : {l}")))
            .collect::<Result<Vec<_>, _>>()?;
        let audio = self.encoder(pcm).map_err(|e| e.to_string())?;
        jetons.iter().map(|&j| self.decoder(&audio, j, tolerant).map_err(|e| e.to_string())).collect()
    }

    fn encoder(&mut self, pcm: &[f32]) -> candle_core::Result<Tensor> {
        let pcm = &pcm[..pcm.len().min(w::N_SAMPLES)];
        let n_mels = self.config.num_mel_bins;
        let mel = audio::pcm_to_mel(&self.config, pcm, &self.filtres_mel);
        let n_trames = mel.len() / n_mels;
        let mel = Tensor::from_vec(mel, (1, n_mels, n_trames), &self.appareil)?;
        // Whisper est entraîné sur 30 s, mais n'encoder que la durée utile
        // (+ 1 s de marge) divise d'autant le calcul de l'encodeur.
        let utiles = ((pcm.len() / w::HOP_LENGTH + 100).div_ceil(2) * 2).clamp(400, w::N_FRAMES);
        let mel = if n_trames >= utiles {
            mel.narrow(2, 0, utiles)?
        } else {
            let complement = Tensor::zeros((1, n_mels, utiles - n_trames), DType::F32, &self.appareil)?;
            Tensor::cat(&[&mel, &complement], 2)?
        };

        let chrono = std::time::Instant::now();
        let audio = self.modele.encoder.forward(&mel, true)?;
        if std::env::var_os("TAAGRA_CHRONO").is_some() {
            eprintln!("encodeur : {:?}", chrono.elapsed());
        }
        Ok(audio)
    }

    fn decoder(&mut self, audio: &Tensor, langue: u32, tolerant: bool) -> candle_core::Result<Option<String>> {
        let audio = audio.clone();
        let chrono = std::time::Instant::now();
        let mut jetons = vec![self.sot, langue, self.transcrire, self.sans_horodatage];
        let debut = jetons.len();
        let mut somme_logprob = 0f64;
        self.decodeur.reinitialiser();
        // Premier pas : <|startoftranscript|> seul, pour lire la probabilité « pas de parole ».
        let etat = self.decodeur.avancer(&jetons[..1], &audio)?;
        if let Some(np) = self.pas_de_parole {
            let logits = self.sortie.forward(&etat)?.i(0)?;
            let p = candle_nn::ops::softmax(&logits, D::Minus1)?.i(np as usize)?.to_scalar::<f32>()?;
            if p as f64 > w::NO_SPEECH_THRESHOLD {
                return Ok(None);
            }
        }
        let mut etat = self.decodeur.avancer(&jetons[1..], &audio)?;
        for i in 0..JETONS_MAX {
            let logits = self.sortie.forward(&etat)?.i(0)?;
            let masque = if i == 0 { &self.masque_debut } else { &self.masque };
            let logits = logits.broadcast_add(masque)?;
            let suivant = logits.argmax(D::Minus1)?.to_scalar::<u32>()?;
            let logprobs = candle_nn::ops::log_softmax(&logits, D::Minus1)?;
            somme_logprob += logprobs.i(suivant as usize)?.to_scalar::<f32>()? as f64;
            if suivant == self.fin {
                break;
            }
            // Boucle de répétition : on arrête.
            if jetons.len() >= debut + 8 && jetons[jetons.len() - 4..].iter().all(|&j| j == suivant) {
                break;
            }
            jetons.push(suivant);
            // Boucle sur une phrase entière (« abc abc ») : on coupe la répétition.
            let produits = jetons.len() - debut;
            if let Some(l) = (2..=16).find(|&l| produits >= 2 * l && jetons[jetons.len() - l..] == jetons[jetons.len() - 2 * l..jetons.len() - l]) {
                jetons.truncate(jetons.len() - l);
                break;
            }
            etat = self.decodeur.avancer(&[suivant], &audio)?;
        }
        if std::env::var_os("TAAGRA_CHRONO").is_some() {
            eprintln!("décodeur : {:?} pour {} jetons", chrono.elapsed(), jetons.len() - debut);
        }
        let produits = &jetons[debut..];
        let moyenne = somme_logprob / (produits.len().max(1) as f64);
        let texte = self.decoder_jetons(produits);
        if produits.is_empty() || (!tolerant && moyenne < w::LOGPROB_THRESHOLD - 0.3) || est_hallucination(&texte) {
            return Ok(None);
        }
        Ok(Some(texte))
    }
}

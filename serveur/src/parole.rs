//! Lire le ta'agra à voix haute (voix enregistrée au studio, sinon voix de synthèse) et écouter le joueur
//! (Whisper, dans ce programme). Rien n'est envoyé ailleurs, et seul le studio enregistre des sons.

use crate::phonetique::{aligner, sons_entendus, sons_taagra};
use crate::robot;
use crate::whisper::Transcripteur;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};

/// Langues essayées : le ta'agra n'en est pas une pour Whisper, on garde la plus proche.
const LANGUES: [&str; 2] = ["fr", "it"];
pub const TEXTE_MAX: usize = 120;

pub struct Parole {
    modele: PathBuf,
    /// Chargé au besoin, avec l'heure du dernier usage : il occupe des centaines de Mo.
    whisper: Mutex<Option<(Transcripteur, Instant)>>,
    /// Enregistrements en cours ou en attente.
    file: AtomicUsize,
    /// (texte, lent) → WAV.
    sons: Mutex<HashMap<(String, bool), Arc<Vec<u8>>>>,
    /// Enregistrements du studio : un fichier « ta-mot.wav » par mot ou phrase.
    studio: PathBuf,
    /// Ce que Whisper entend dans chaque enregistrement du studio.
    references: Mutex<HashMap<String, Entendus>>,
}
type Entendus = Vec<(&'static str, String)>;

/// Nom commun d'un texte : « Rik vara ? » et « rik vara » sont le même.
fn cle(texte: &str) -> String {
    let t: String = texte.to_lowercase().chars().map(|c| if c.is_alphabetic() || c == '\'' || c == '-' { c } else { ' ' }).collect();
    t.split_whitespace().collect::<Vec<_>>().join(" ")
}

/// WAV mono 16 bits → fréquence et échantillons.
fn lire_wav(w: &[u8]) -> Option<(u32, Vec<i16>)> {
    let u16a = |i: usize| Some(u16::from_le_bytes(w.get(i..i + 2)?.try_into().ok()?));
    if w.get(8..16)? != b"WAVEfmt " || u16a(22)? != 1 || u16a(34)? != 16 {
        return None;
    }
    let d = w.windows(4).position(|x| x == b"data")? + 8;
    Some((u32::from_le_bytes(w[24..28].try_into().ok()?), w.get(d..)?.chunks_exact(2).map(|c| i16::from_le_bytes([c[0], c[1]])).collect()))
}
fn ecrire_wav(hz: u32, x: &[i16]) -> Vec<u8> {
    let n = x.len() as u32 * 2;
    let mut w = Vec::with_capacity(44 + n as usize);
    w.extend(b"RIFF");
    w.extend((36 + n).to_le_bytes());
    w.extend(b"WAVEfmt ");
    w.extend(16u32.to_le_bytes());
    w.extend([1, 0, 1, 0]);
    w.extend(hz.to_le_bytes());
    w.extend((hz * 2).to_le_bytes());
    w.extend([2, 0, 16, 0]);
    w.extend(b"data");
    w.extend(n.to_le_bytes());
    w.extend(x.iter().flat_map(|e| e.to_le_bytes()));
    w
}
/// Vers le format de Whisper : 16 kHz, de -1 à 1.
fn en_16k(hz: u32, x: &[i16]) -> Vec<f32> {
    let pas = hz as f32 / 16000.0;
    (0..(x.len() as f32 / pas) as usize)
        .map(|i| {
            let p = i as f32 * pas;
            let (a, b) = (x[p as usize] as f32, x[(p as usize + 1).min(x.len() - 1)] as f32);
            (a + (b - a) * p.fract()) / 32768.0
        })
        .collect()
}

pub use robot::synthese;

impl Parole {
    pub fn new(modele: &Path, studio: &Path) -> Self {
        Parole { modele: modele.into(), whisper: Mutex::new(None), file: AtomicUsize::new(0), sons: Mutex::new(HashMap::new()), studio: studio.into(), references: Mutex::new(HashMap::new()) }
    }

    fn fichier(&self, cle: &str) -> PathBuf {
        self.studio.join(format!("ta-{}.wav", cle.replace(' ', "_")))
    }
    fn mien(&self, cle: &str) -> Option<(u32, Vec<i16>)> {
        lire_wav(&std::fs::read(self.fichier(cle)).ok()?)
    }
    /// Textes enregistrés au studio → version (date du fichier).
    fn miennes(&self) -> HashMap<String, u64> {
        let Ok(d) = std::fs::read_dir(&self.studio) else { return HashMap::new() };
        d.flatten()
            .filter_map(|f| {
                let cle = f.file_name().to_str()?.strip_prefix("ta-")?.strip_suffix(".wav")?.replace('_', " ");
                let date = f.metadata().ok()?.modified().ok()?.duration_since(std::time::UNIX_EPOCH).ok()?;
                Some((cle, date.as_millis() as u64))
            })
            .collect()
    }
    pub fn enregistrer(&self, texte: &str, hz: u32, x: &[i16]) -> std::io::Result<Value> {
        std::fs::create_dir_all(&self.studio)?;
        let (c, f) = (cle(texte), self.fichier(&cle(texte)));
        // Écrit à côté puis renommé : une coupure n'abîme pas l'ancienne prise.
        let tmp = f.with_extension("tmp");
        std::fs::write(&tmp, ecrire_wav(hz, x))?;
        std::fs::rename(&tmp, &f)?;
        self.references.lock().unwrap_or_else(|e| e.into_inner()).remove(&c);
        Ok(json!({ "miennes": self.miennes() }))
    }
    pub fn effacer(&self, texte: &str) -> std::io::Result<Value> {
        let c = cle(texte);
        match std::fs::remove_file(self.fichier(&c)) {
            Err(e) if e.kind() != std::io::ErrorKind::NotFound => return Err(e),
            _ => {}
        }
        self.references.lock().unwrap_or_else(|e| e.into_inner()).remove(&c);
        Ok(json!({ "miennes": self.miennes() }))
    }
    /// Enregistrement du texte, ou ses mots mis bout à bout s'ils sont tous enregistrés.
    fn voix_du_studio(&self, texte: &str) -> Option<Vec<u8>> {
        let c = cle(texte);
        if let Some((hz, x)) = self.mien(&c) {
            return Some(ecrire_wav(hz, &x));
        }
        let mots: Vec<_> = c.split(' ').map(|m| self.mien(m)).collect::<Option<_>>()?;
        let hz = mots.first()?.0;
        if mots.iter().any(|m| m.0 != hz) {
            return None;
        }
        let blanc = vec![0i16; hz as usize / 20];
        Some(ecrire_wav(hz, &mots.iter().map(|m| m.1.as_slice()).collect::<Vec<_>>().join(blanc.as_slice())))
    }
    /// Ce que Whisper entend dans la prise du studio, s'il y en a une.
    fn reference(&self, texte: &str) -> Entendus {
        let c = cle(texte);
        if let Some(r) = self.references.lock().unwrap_or_else(|e| e.into_inner()).get(&c) {
            return r.clone();
        }
        let Some((hz, x)) = self.mien(&c) else { return Vec::new() };
        let r = self.transcrire(&en_16k(hz, &x)).unwrap_or_default();
        self.references.lock().unwrap_or_else(|e| e.into_inner()).insert(c, r.clone());
        r
    }

    /// Ce que ce serveur sait faire.
    pub fn etat(&self, studio: bool) -> Value {
        let m = ["model-q8.gguf", "model.safetensors"].iter().any(|f| self.modele.join(f).exists());
        let miennes = self.miennes();
        json!({ "voix": !miennes.is_empty() || robot::present(), "micro": m, "studio": studio, "miennes": miennes })
    }

    pub fn dire(&self, texte: &str, lent: bool) -> Result<Arc<Vec<u8>>, String> {
        if let Some(s) = self.voix_du_studio(texte) {
            return Ok(Arc::new(s));
        }
        let cle = (texte.to_lowercase(), lent);
        if let Some(s) = self.sons.lock().unwrap_or_else(|e| e.into_inner()).get(&cle) {
            return Ok(s.clone());
        }
        let s = Arc::new(synthese(texte, lent, 0)?);
        let mut sons = self.sons.lock().unwrap_or_else(|e| e.into_inner());
        if sons.len() > 600 {
            sons.clear();
        }
        sons.insert(cle, s.clone());
        Ok(s)
    }

    /// Charge Whisper s'il ne l'est pas encore (quelques secondes).
    pub fn preparer(&self) -> Result<(), String> {
        let mut w = self.whisper.lock().unwrap_or_else(|e| e.into_inner());
        if w.is_none() {
            *w = Some((Transcripteur::charger(&self.modele)?, Instant::now()));
        }
        Ok(())
    }
    /// Rend la mémoire de Whisper s'il n'a pas servi depuis `delai`.
    pub fn reposer(&self, delai: Duration) {
        if let Ok(mut w) = self.whisper.try_lock() {
            if w.as_ref().is_some_and(|(_, quand)| quand.elapsed() > delai) {
                *w = None;
            }
        }
    }

    /// Transcriptions de l'audio (mono, 16 kHz), une par langue.
    pub fn transcrire(&self, pcm: &[f32]) -> Result<Entendus, String> {
        self.preparer()?;
        let mut w = self.whisper.lock().unwrap_or_else(|e| e.into_inner());
        let (w, quand) = w.as_mut().ok_or("Whisper indisponible")?;
        *quand = Instant::now();
        let r = w.transcrire_plusieurs(pcm, &LANGUES, true)?;
        Ok(LANGUES.into_iter().zip(r).filter_map(|(l, t)| Some((l, t?))).collect())
    }
}

/// Note d'ensemble à partir de laquelle l'essai est réussi, et note d'un mot juste.
/// Réglées avec l'essai `mesure` : mieux vaut être indulgent que décourager à tort.
const REUSSI: f32 = 0.55;
/// Sous cette note, jamais réussi ; entre les deux, il faut que le mot attendu
/// soit le plus proche de ce qui a été entendu parmi ceux du cours.
const DOUTEUX: f32 = 0.4;
const MOT_JUSTE: f32 = 0.6;
const COMME_LE_MODELE: f32 = 0.7;

/// Au-delà, mieux vaut dire « occupé » que faire attendre.
const FILE_MAX: usize = 4;

impl Parole {
    /// `Ok(None)` : trop de monde en même temps.
    pub fn juger(&self, attendu: &str, parmi: &[&str], pcm: &[f32]) -> Result<Option<Value>, String> {
        let avant = self.file.fetch_add(1, Ordering::SeqCst);
        let r = if avant >= FILE_MAX { Ok(None) } else { self.juger_un(attendu, parmi, pcm).map(Some) };
        self.file.fetch_sub(1, Ordering::SeqCst);
        r
    }

    fn juger_un(&self, attendu: &str, parmi: &[&str], pcm: &[f32]) -> Result<Value, String> {
        // Un micro faible est remonté, sans amplifier un simple souffle.
        let crete = pcm.iter().fold(0f32, |m, x| m.max(x.abs()));
        let gain = if crete > 0.01 { 0.6 / crete } else { 1.0 };
        let pcm: Vec<f32> = pcm.iter().map(|x| x * gain).collect();
        let t = self.transcrire(&pcm)?;
        let (note, mots) = noter(attendu, &t);
        // La prise du studio fait foi aussi : qui parle comme elle a juste.
        let comme = !t.is_empty() && ressemblance(&self.reference(attendu), &t) >= COMME_LE_MODELE;
        let ok = comme || reussi(attendu, note, parmi, &t);
        // Un mot seul qui est accepté ne doit pas s'afficher en rouge.
        let tout = comme || (ok && mots.len() == 1);
        let mots: Vec<Value> = mots.into_iter().map(|(m, n)| json!([m, tout || n >= MOT_JUSTE])).collect();
        Ok(json!({ "entendu": !t.is_empty(), "ok": ok, "mots": mots }))
    }
}

/// De 0 à 1 : deux enregistrements donnent-ils les mêmes sons à Whisper ?
fn ressemblance(modele: &[(&str, String)], entendus: &[(&str, String)]) -> f32 {
    let mut mieux = 0f32;
    for (l, m) in modele {
        let m = sons_entendus(&sans_repetition(m), l);
        for (_, t) in entendus.iter().filter(|e| e.0 == *l && m.len() > 1) {
            let e: f32 = aligner(&m, &sons_entendus(&sans_repetition(t), l)).iter().sum();
            mieux = mieux.max(1.0 - e / m.len() as f32);
        }
    }
    mieux
}

fn reussi(attendu: &str, note: f32, parmi: &[&str], entendus: &[(&str, String)]) -> bool {
    note >= REUSSI || (note >= DOUTEUX && parmi.iter().all(|m| sons_taagra(m) == sons_taagra(attendu) || noter(m, entendus).0 < note))
}

/// Whisper répète parfois un mot court : « Bali Bali » → « Bali ».
fn sans_repetition(texte: &str) -> String {
    let m: Vec<&str> = texte.split_whitespace().collect();
    let nu = |x: &str| x.to_lowercase().replace(|c: char| !c.is_alphabetic(), "");
    for n in 1..=m.len() / 2 {
        if m.len() % n == 0 && (n..m.len()).all(|i| nu(m[i]) == nu(m[i - n])) {
            return m[..n].join(" ");
        }
    }
    texte.to_string()
}

/// Note de 0 à 1 par mot attendu, et note d'ensemble, d'après la transcription la plus proche.
pub fn noter(attendu: &str, entendus: &[(&str, String)]) -> (f32, Vec<(String, f32)>) {
    let mots: Vec<(&str, Vec<char>)> = attendu.split_whitespace().map(|m| (m, sons_taagra(m))).filter(|(_, s)| !s.is_empty()).collect();
    let tous: Vec<char> = mots.iter().flat_map(|(_, s)| s.iter().copied()).collect();
    let erreurs = entendus
        .iter()
        .flat_map(|(l, t)| [aligner(&tous, &sons_entendus(t, l)), aligner(&tous, &sons_entendus(&sans_repetition(t), l))])
        .min_by(|a, b| a.iter().sum::<f32>().total_cmp(&b.iter().sum::<f32>()))
        .unwrap_or_else(|| vec![1.0; tous.len()]);
    let note = |e: &[f32]| (1.0 - e.iter().sum::<f32>() / e.len().max(1) as f32).clamp(0.0, 1.0);
    let mut i = 0;
    let par_mot = mots.iter().map(|(m, s)| { i += s.len(); (m.to_string(), note(&erreurs[i - s.len()..i])) }).collect();
    (note(&erreurs), par_mot)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn studio() {
        let d = std::env::temp_dir().join(format!("voie-studio-{}", std::process::id()));
        let p = Parole::new(Path::new("absent"), &d);
        assert!(p.voix_du_studio("rik vara").is_none());
        p.enregistrer("Rik", 24000, &[1, 2, 3]).unwrap();
        assert!(p.voix_du_studio("rik vara").is_none(), "il manque un mot");
        p.enregistrer("vara", 24000, &[4, 5]).unwrap();
        let (hz, x) = lire_wav(&p.voix_du_studio("Rik vara ?").unwrap()).unwrap();
        assert_eq!((hz, x.len(), x[0], x[x.len() - 1]), (24000, 3 + 1200 + 2, 1, 5));
        p.enregistrer("Rik vara ?", 24000, &[9; 10]).unwrap();
        assert_eq!(lire_wav(&p.voix_du_studio("rik vara").unwrap()).unwrap().1, vec![9; 10]);
        assert!(p.miennes().contains_key("rik vara"));
        p.effacer("rik vara").unwrap();
        p.effacer("rik vara").unwrap();
        assert_eq!(p.miennes().len(), 2);
        std::fs::remove_dir_all(d).unwrap();
    }

    #[test]
    fn comme_le_modele() {
        let m = [("fr", "Jadi".to_string()), ("it", "Giadi.".to_string())];
        assert_eq!(ressemblance(&m, &[("fr", "Jadi Jadi".to_string())]), 1.0);
        assert!(ressemblance(&m, &[("fr", "Magrus".to_string())]) < COMME_LE_MODELE);
        assert_eq!(ressemblance(&[], &m), 0.0);
    }

    /// Mesure : chaque mot du cours lu par les voix, noté contre lui-même et contre les autres.
    /// `cargo test --release mesure -- --ignored --nocapture`
    #[test]
    #[ignore]
    fn mesure() {
        let p = Parole::new(Path::new(concat!(env!("CARGO_MANIFEST_DIR"), "/../modeles/whisper-small")), Path::new("absent"));
        let mots: Vec<String> = std::fs::read_to_string(std::env::var("VOIE_MOTS").unwrap()).unwrap().lines().map(str::to_string).collect();
        for v in 0..robot::nombre() {
            for m in &mots {
                let (hz, x) = lire_wav(&synthese(m, false, v).unwrap()).unwrap();
                let pcm = en_16k(hz, &x);
                let t = p.transcrire(&pcm).unwrap();
                let n = noter(m, &t).0;
                println!("{:.2} {m} [{}] {}", n, crate::phonetique::api(m), t.iter().map(|(l, t)| format!("{l}:{t}")).collect::<Vec<_>>().join(" | "));
            }
        }
    }

    /// Réglage des seuils sur les transcriptions affichées par `mesure` (VOIE_TRANSCRIPTIONS).
    #[test]
    #[ignore]
    fn seuils() {
        let texte = std::fs::read_to_string(std::env::var("VOIE_TRANSCRIPTIONS").unwrap()).unwrap();
        let cas: Vec<(&str, Vec<(&str, String)>)> = texte
            .lines()
            .filter_map(|l| {
                let (mot, reste) = l.split_once(' ')?.1.split_once(" [")?;
                let (fr, it) = reste.split_once("] fr:")?.1.split_once(" | it:")?;
                Some((mot, vec![("fr", fr.to_string()), ("it", it.to_string())]))
            })
            .filter(|c| sons_taagra(c.0).len() > 2)
            .collect();
        let mut mots: Vec<&str> = cas.iter().map(|c| c.0).collect();
        mots.sort();
        mots.dedup();
        let (mut bons, mut faux, mut total) = (0, 0, 0);
        for (m, t) in &cas {
            let passe = |x: &str| reussi(x, noter(x, t).0, &mots, t);
            if passe(m) { bons += 1 } else { println!("refusé : {m} {t:?}") }
            for x in mots.iter().filter(|x| sons_taagra(x) != sons_taagra(m)) {
                total += 1;
                faux += passe(x) as usize;
            }
        }
        println!("justes acceptés {bons}/{}, autres mots acceptés {:.2} %", cas.len(), faux as f32 * 100.0 / total as f32);
    }
}

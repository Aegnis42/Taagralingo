//! Serveur de La Voie des Lunes : le site (inclus dans l'exécutable) et les comptes.
//!
//! Variables facultatives :
//!   VOIE_ADRESSE          adresse d'écoute (127.0.0.1:8770 par défaut : ce PC seulement)
//!   PORT                  donné par un hébergeur : écoute alors sur toutes les adresses
//!   VOIE_VOIX             dossier des prises du studio (« voix » dans le projet)
//!   VOIE_ADMINS           comptes existants à nommer administrateurs au lancement, séparés par des virgules
//!   VOIE_PUBLIC=1         traiter les visiteurs comme venant d'Internet (tunnel, proxy)
//!   VOIE_DONNEES          dossier de la base des comptes
//!   VOIE_HTTPS=1          site servi derrière un proxy HTTPS (cookie « Secure »)
//!   VOIE_SANS_NAVIGATEUR  ne pas ouvrir le navigateur au lancement

mod comptes;
mod parole;
mod phonetique;
mod robot;
#[allow(dead_code)]
mod whisper;

use base64::Engine;
use comptes::Comptes;
use parole::Parole;
use serde_json::{json, Value};
use std::io::Read;
use std::path::{Path, PathBuf};
use std::collections::HashMap;
use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use tiny_http::{Header, Request, Response, Server};

const CORPS_MAX: u64 = 256 * 1024;
/// Neuf secondes de son en 24 kHz, en base64, avec de la marge.
const CORPS_SON: u64 = 700 * 1024;
/// Fréquence des prises du studio.
const HZ_STUDIO: u32 = 24000;

const FICHIERS: [(&str, &str, &str); 9] = [
    ("/", "text/html", include_str!("../../site/index.html")),
    ("/index.html", "text/html", include_str!("../../site/index.html")),
    ("/style.css", "text/css", include_str!("../../site/style.css")),
    ("/lecons.js", "text/javascript", include_str!("../../site/lecons.js")),
    ("/dessins.js", "text/javascript", include_str!("../../site/dessins.js")),
    ("/khajiit.js", "text/javascript", include_str!("../../site/khajiit.js")),
    ("/comptes.js", "text/javascript", include_str!("../../site/comptes.js")),
    ("/parole.js", "text/javascript", include_str!("../../site/parole.js")),
    ("/app.js", "text/javascript", include_str!("../../site/app.js")),
];

/// Le personnage peint, rangé par adresse (voir build.rs).
static IMAGES: &[(&str, &[u8])] = include!(concat!(env!("OUT_DIR"), "/images.rs"));

const CSP: &str = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; \
font-src https://fonts.gstatic.com; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

struct Reglages {
    /// Écoute limitée à ce PC : on n'accepte que les noms locaux.
    local: bool,
    https: bool,
    limites: Mutex<HashMap<(String, &'static str), (u32, Instant)>>,
}

impl Reglages {
    /// En ligne : nombre de demandes par visiteur et par période.
    fn trop(&self, r: &Request, chemin: &str) -> bool {
        let (genre, max, secondes) = match chemin {
            "/api/inscription" => ("inscription", 6, 3600),
            "/api/connexion" | "/api/secours" | "/api/mot-de-passe" | "/api/compte" => ("acces", 30, 600),
            "/api/ecoute" => ("ecoute", 30, 60),
            "/api/classement" => ("classement", 60, 60),
            "/api/parole/preparer" => ("preparer", 20, 60),
            _ => ("reste", 400, 60),
        };
        if self.local {
            return false;
        }
        // L'hébergeur place l'adresse du visiteur dans X-Real-IP.
        let ip = lire_entete(r, "X-Real-IP").map(str::to_string).or_else(|| r.remote_addr().map(|a| a.ip().to_string())).unwrap_or_default();
        let mut l = self.limites.lock().unwrap_or_else(|e| e.into_inner());
        if l.len() > 20_000 {
            l.retain(|_, (_, debut)| debut.elapsed() < Duration::from_secs(3600));
        }
        let x = l.entry((ip, genre)).or_insert((0, Instant::now()));
        if x.1.elapsed() > Duration::from_secs(secondes) {
            *x = (0, Instant::now());
        }
        x.0 += 1;
        x.0 > max
    }
}

fn entete(nom: &str, valeur: &str) -> Header {
    Header::from_bytes(nom, valeur).expect("en-tête valide")
}
fn lire_entete<'a>(r: &'a Request, nom: &'static str) -> Option<&'a str> {
    r.headers().iter().find(|h| h.field.equiv(nom)).map(|h| h.value.as_str())
}

/// Refuse les requêtes venues d'un autre site (CSRF, détournement DNS).
fn origine_permise(r: &Request, reg: &Reglages) -> bool {
    let hote = lire_entete(r, "Host").unwrap_or("");
    if reg.local {
        let nom = hote.rsplit_once(':').map_or(hote, |(n, _)| n);
        if nom != "localhost" && nom != "127.0.0.1" {
            return false;
        }
    }
    lire_entete(r, "Origin").map_or(true, |o| o == format!("{}://{hote}", if reg.https { "https" } else { "http" }))
}

/// Valeur d'un paramètre de l'adresse (« %20 » et « + » décodés).
fn parametre(url: &str, nom: &str) -> Option<String> {
    let v = url.split_once('?')?.1.split('&').find_map(|p| p.strip_prefix(nom)?.strip_prefix('='))?.as_bytes();
    let (mut o, mut i) = (Vec::new(), 0);
    while i < v.len() {
        let hexa = (v[i] == b'%').then(|| v.get(i + 1..i + 3)).flatten().and_then(|h| u8::from_str_radix(std::str::from_utf8(h).ok()?, 16).ok());
        o.push(hexa.unwrap_or(if v[i] == b'+' { b' ' } else { v[i] }));
        i += if hexa.is_some() { 3 } else { 1 };
    }
    String::from_utf8(o).ok()
}

/// Texte à lire ou à juger : court, et seulement des lettres et de la ponctuation simple.
fn texte_permis(t: &str) -> bool {
    let n = t.chars().count();
    (1..=parole::TEXTE_MAX).contains(&n) && t.chars().any(char::is_alphabetic) && t.chars().all(|c| c.is_alphabetic() || " '.,!?-".contains(c))
}

fn repondre_parole(methode: &str, chemin: &str, corps: &Value, parole: &Arc<Parole>, studio: bool) -> Option<(u16, Value)> {
    let erreur = |code, m: &str| Some((code, json!({ "erreur": m })));
    match chemin {
        "/api/parole" => Some((200, parole.etat(studio))),
        "/api/parole/preparer" => {
            let p = parole.clone();
            std::thread::spawn(move || p.preparer().map_err(|e| eprintln!("Whisper : {e}")));
            Some((200, json!({})))
        }
        // La voix du site est commune à tous.
        "/api/studio" if !studio => erreur(403, "Le studio est réservé aux administrateurs."),
        "/api/studio" => {
            let texte = corps["texte"].as_str().unwrap_or("");
            let son = base64::engine::general_purpose::STANDARD.decode(corps["audio"].as_str().unwrap_or("")).unwrap_or_default();
            let x: Vec<i16> = son.chunks_exact(2).map(|c| i16::from_le_bytes([c[0], c[1]])).collect();
            let r = match methode {
                _ if !texte_permis(texte) => return erreur(400, "Texte refusé."),
                "POST" if x.len() < HZ_STUDIO as usize / 10 => return erreur(400, "Enregistrement trop court."),
                "POST" => parole.enregistrer(texte, HZ_STUDIO, &x),
                "DELETE" => parole.effacer(texte),
                _ => return None,
            };
            Some(r.map_or_else(
                |e| {
                    eprintln!("Studio : {e}");
                    (500, json!({ "erreur": "Impossible d'écrire l'enregistrement sur le disque." }))
                },
                |v| (200, v),
            ))
        }
        "/api/ecoute" => {
            let attendu = corps["attendu"].as_str().unwrap_or("");
            let son = base64::engine::general_purpose::STANDARD.decode(corps["audio"].as_str().unwrap_or("")).unwrap_or_default();
            if !texte_permis(attendu) || son.len() < 3200 {
                return erreur(400, "Enregistrement trop court ou illisible.");
            }
            let pcm: Vec<f32> = son.chunks_exact(2).map(|c| i16::from_le_bytes([c[0], c[1]]) as f32 / 32768.0).collect();
            let parmi: Vec<&str> = corps["parmi"].as_array().into_iter().flatten().filter_map(|m| m.as_str()).filter(|m| texte_permis(m)).take(300).collect();
            Some(match parole.juger(attendu, &parmi, &pcm) {
                Ok(Some(v)) => (200, v),
                Ok(None) => (503, json!({ "erreur": "Beaucoup de voyageurs parlent en même temps. Réessaie dans un instant." })),
                Err(e) => {
                    eprintln!("Écoute : {e}");
                    (500, json!({ "erreur": "L'écoute ne marche pas pour le moment." }))
                }
            })
        }
        _ => None,
    }
}

fn repondre(mut r: Request, comptes: &Comptes, parole: &Arc<Parole>, reg: &Reglages) {
    let methode = r.method().to_string();
    let chemin = r.url().split('?').next().unwrap_or("/").to_string();
    let commun = [entete("X-Content-Type-Options", "nosniff"), entete("Referrer-Policy", "no-referrer"), entete("Content-Security-Policy", CSP)];

    if !chemin.starts_with("/api/") {
        if let Ok(i) = IMAGES.binary_search_by_key(&chemin.as_str(), |x| x.0) {
            if methode == "GET" || methode == "HEAD" {
                // L'adresse porte un numéro de version : le navigateur peut la garder.
                let mut rep = Response::from_data(IMAGES[i].1);
                rep.add_header(entete("Content-Type", "image/webp"));
                rep.add_header(entete("Cache-Control", "public, max-age=31536000, immutable"));
                commun.into_iter().for_each(|h| rep.add_header(h));
                let _ = r.respond(rep);
                return;
            }
        }
        let trouve = FICHIERS.iter().find(|f| f.0 == chemin && (methode == "GET" || methode == "HEAD"));
        let (code, genre, texte) = trouve.map_or((404, "text/plain", "Page introuvable."), |f| (200, f.1, f.2));
        // Longueur annoncée, jamais de découpage : l'hébergeur ne compresse que les réponses dont il connaît la taille,
        // et les leçons pèsent près de 200 ko.
        let mut rep = Response::from_string(texte).with_status_code(code).with_chunked_threshold(usize::MAX);
        rep.add_header(entete("Content-Type", &format!("{genre}; charset=utf-8")));
        rep.add_header(entete("Cache-Control", "no-cache"));
        commun.into_iter().for_each(|h| rep.add_header(h));
        let _ = r.respond(rep);
        return;
    }

    if reg.trop(&r, &chemin) {
        let mut rep = Response::from_string(json!({ "erreur": "Trop de demandes. Attends un peu avant de recommencer." }).to_string()).with_status_code(429);
        rep.add_header(entete("Content-Type", "application/json; charset=utf-8"));
        let _ = r.respond(rep);
        return;
    }

    if chemin == "/api/voix" && methode == "GET" && origine_permise(&r, reg) {
        let texte = parametre(r.url(), "t").filter(|t| texte_permis(t));
        let son = texte.ok_or_else(|| "texte refusé".to_string()).and_then(|t| parole.dire(&t, parametre(r.url(), "lent").is_some()));
        let mut rep = match son {
            Ok(s) => Response::from_data(s.as_slice()),
            Err(e) => {
                eprintln!("Voix : {e}");
                Response::from_data(Vec::new()).with_status_code(400)
            }
        };
        rep.add_header(entete("Content-Type", "audio/wav"));
        rep.add_header(entete("Cache-Control", "private, max-age=86400"));
        commun.into_iter().for_each(|h| rep.add_header(h));
        let _ = r.respond(rep);
        return;
    }

    let (mut code, mut corps, mut jeton) = (403, json!({ "erreur": "Requête refusée." }), None);
    let json_ok = methode == "GET" || lire_entete(&r, "Content-Type").is_some_and(|t| t.starts_with("application/json"));
    if origine_permise(&r, reg) && json_ok {
        let cookie = lire_entete(&r, "Cookie").and_then(|c| c.split(';').find_map(|p| p.trim().strip_prefix("voie="))).map(str::to_string);
        // Studio : ouvert sur le PC qui héberge le site, sinon aux administrateurs.
        let studio = reg.local || (matches!(chemin.as_str(), "/api/parole" | "/api/studio") && comptes.est_admin(cookie.as_deref()));
        let mut lu = Vec::new();
        let max = if chemin == "/api/ecoute" || chemin == "/api/studio" { CORPS_SON } else { CORPS_MAX };
        let lecture = r.as_reader().take(max + 1).read_to_end(&mut lu);
        let donnees = if lu.is_empty() { Some(Value::Null) } else { serde_json::from_slice(&lu).ok() };
        (code, corps) = match (lecture, donnees) {
            _ if lu.len() as u64 > max => (413, json!({ "erreur": "Envoi trop volumineux." })),
            (Ok(_), Some(d)) => if let Some(x) = repondre_parole(&methode, &chemin, &d, parole, studio) {
                x
            } else {
                let x = comptes.traiter(&methode, &chemin, cookie.as_deref(), &d);
                jeton = x.jeton;
                (x.code, x.corps)
            }
            _ => (400, json!({ "erreur": "Envoi illisible." })),
        };
    }
    let mut rep = Response::from_string(corps.to_string()).with_status_code(code);
    rep.add_header(entete("Content-Type", "application/json; charset=utf-8"));
    rep.add_header(entete("Cache-Control", "no-store"));
    commun.into_iter().for_each(|h| rep.add_header(h));
    if let Some(j) = jeton {
        let duree = if j.is_empty() { 0 } else { 90 * 24 * 3600 };
        let sur = if reg.https { "; Secure" } else { "" };
        rep.add_header(entete("Set-Cookie", &format!("voie={j}; Path=/; HttpOnly; SameSite=Strict; Max-Age={duree}{sur}")));
    }
    let _ = r.respond(rep);
}

/// Base des comptes : dans le projet (pas dans le dossier de compilation, qu'un
/// `cargo clean` viderait), sinon à côté de l'exécutable.
fn dossier_donnees() -> PathBuf {
    if let Some(d) = std::env::var_os("VOIE_DONNEES") {
        return d.into();
    }
    let projet = Path::new(env!("CARGO_MANIFEST_DIR"));
    if projet.join("Cargo.toml").exists() {
        return projet.join("donnees");
    }
    std::env::current_exe().ok().and_then(|e| e.parent().map(|p| p.join("donnees"))).unwrap_or_else(|| "donnees".into())
}

/// Whisper : celui du traducteur (TAAGRA_WHISPER, à côté de l'exécutable ou dans le projet).
fn dossier_modele() -> PathBuf {
    if let Some(d) = std::env::var_os("TAAGRA_WHISPER") {
        return d.into();
    }
    let voisin = std::env::current_exe().ok().and_then(|e| e.parent().map(|p| p.join("modeles/whisper-small")));
    voisin.filter(|d| d.join("config.json").exists()).unwrap_or_else(|| Path::new(env!("CARGO_MANIFEST_DIR")).join("../modeles/whisper-small"))
}

/// Prises du studio : dans le projet ; en ligne, VOIE_VOIX les met dans le stockage permanent.
fn dossier_voix(donnees: &Path) -> PathBuf {
    if let Some(d) = std::env::var_os("VOIE_VOIX") {
        return d.into();
    }
    let projet = Path::new(env!("CARGO_MANIFEST_DIR")).join("../voix");
    let ancien = donnees.join("voix");
    if !projet.exists() {
        return ancien;
    }
    // Les prises faites avec une version précédente du studio suivent.
    for f in std::fs::read_dir(&ancien).into_iter().flatten().flatten() {
        let cible = projet.join(f.file_name());
        if !cible.exists() {
            let _ = std::fs::rename(f.path(), cible);
        }
    }
    projet
}

fn ouvrir_navigateur(url: &str) {
    if cfg!(windows) && std::env::var_os("VOIE_SANS_NAVIGATEUR").is_none() {
        let _ = std::process::Command::new("explorer").arg(url).spawn();
    }
}

fn lancer() -> Result<(), String> {
    let adresse = std::env::var("VOIE_ADRESSE").or_else(|_| std::env::var("PORT").map(|p| format!("0.0.0.0:{p}"))).unwrap_or_else(|_| "127.0.0.1:8770".into());
    let url = format!("http://{adresse}/");
    let serveur = match Server::http(&adresse) {
        Ok(s) => Arc::new(s),
        Err(e) => {
            ouvrir_navigateur(&url);
            return Err(format!("impossible d'écouter sur {adresse} ({e}). Le site est peut-être déjà lancé : {url}"));
        }
    };
    let dossier = dossier_donnees();
    std::fs::create_dir_all(&dossier).map_err(|e| format!("{} : {e}", dossier.display()))?;
    let comptes = Arc::new(Comptes::ouvrir(&dossier.join("comptes.db"))?);
    for nom in std::env::var("VOIE_ADMINS").unwrap_or_default().split(',').filter(|n| !n.trim().is_empty()) {
        println!("Administrateur {} : {}", nom.trim(), if comptes.nommer(nom) { "nommé" } else { "aucun compte à ce nom" });
    }
    let parole = Arc::new(Parole::new(&dossier_modele(), &dossier_voix(&dossier)));
    let local = serveur.server_addr().to_ip().is_some_and(|a| a.ip().is_loopback()) && std::env::var_os("VOIE_PUBLIC").is_none();
    let reg = Arc::new(Reglages { local, https: std::env::var_os("VOIE_HTTPS").is_some(), limites: Mutex::default() });

    println!("La Voie des Lunes : {url}");
    let fils = std::thread::available_parallelism().map_or(0, |n| n.get());
    println!("Calcul : {fils} fils possibles, RAYON_NUM_THREADS = {}", std::env::var("RAYON_NUM_THREADS").unwrap_or_else(|_| "automatique".into()));
    println!("Comptes : {}", dossier.join("comptes.db").display());
    if local {
        println!("Garde cette fenêtre ouverte pendant que tu joues. Ctrl+C pour arrêter.");
    }
    if !local && !reg.https {
        println!("Attention : ouvert au réseau sans HTTPS, les mots de passe circulent en clair.");
    }
    if local {
        ouvrir_navigateur(&url);
    }
    let p = parole.clone();
    std::thread::spawn(move || loop {
        std::thread::sleep(Duration::from_secs(60));
        p.reposer(Duration::from_secs(600));
    });

    let fils: Vec<_> = (0..16)
        .map(|_| {
            let (s, c, p, g) = (serveur.clone(), comptes.clone(), parole.clone(), reg.clone());
            std::thread::spawn(move || {
                while let Ok(r) = s.recv() {
                    // Une requête qui échoue ne doit pas arrêter le serveur.
                    let _ = std::panic::catch_unwind(std::panic::AssertUnwindSafe(|| repondre(r, &c, &p, &g)));
                }
            })
        })
        .collect();
    fils.into_iter().for_each(|f| drop(f.join()));
    Ok(())
}

fn main() {
    // Fabrication de l'image d'hébergement : convertit le modèle en 8 bits à l'avance.
    let args: Vec<String> = std::env::args().collect();
    if let [_, option, dossier] = args.as_slice() {
        if option == "--preparer-modele" {
            let r = whisper::Transcripteur::charger(Path::new(dossier));
            std::process::exit(r.map_or_else(|e| { eprintln!("{e}"); 1 }, |_| 0));
        }
    }
    if let Err(e) = lancer() {
        eprintln!("Erreur : {e}");
        std::process::exit(1);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parametres() {
        assert_eq!(parametre("/api/voix?t=dras%27kay%20ma&lent=1", "t").as_deref(), Some("dras'kay ma"));
        assert_eq!(parametre("/api/voix?t=%C3%A9%", "t").as_deref(), Some("é%"));
        assert!(parametre("/api/voix", "t").is_none());
        assert!(texte_permis("Rik vara ?") && !texte_permis("<break/>") && !texte_permis("") && !texte_permis(" ?"));
    }
}

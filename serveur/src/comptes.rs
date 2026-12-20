//! Comptes : inscription, connexion, progression. Aucun accès réseau ici,
//! `traiter` reçoit une requête déjà lue et rend une réponse.
//!
//! - mot de passe : seule son empreinte Argon2id est gardée ;
//! - session : jeton aléatoire dans un cookie, seule son empreinte est gardée ;
//! - progression : numéro de version, pour ne jamais écraser un autre appareil.

use argon2::password_hash::{PasswordHash, PasswordHasher, PasswordVerifier, SaltString};
use argon2::Argon2;
use rusqlite::{params, Connection, OptionalExtension};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::path::Path;
use std::sync::{Mutex, MutexGuard};
use std::time::{SystemTime, UNIX_EPOCH};

const DUREE_SESSION: i64 = 90 * 24 * 3600;
const TAILLE_PROGRESSION: usize = 200_000;
/// Après ce nombre d'échecs sur un nom, il faut attendre.
const ESSAIS: u32 = 8;
const ATTENTE: i64 = 60;
const POINTS_JOUR: f64 = 1000.0;
/// Lignes montrées au classement.
const PODIUM: usize = 20;

pub struct Comptes {
    db: Mutex<Connection>,
    /// Nom → (essais ratés, heure du dernier).
    essais: Mutex<HashMap<String, (u32, i64)>>,
    /// Empreinte vérifiée quand le nom n'existe pas : même durée de réponse.
    leurre: String,
}

#[derive(Debug)]
pub struct Reponse {
    pub code: u16,
    pub corps: Value,
    /// Nouveau jeton de session : `Some("")` efface le cookie.
    pub jeton: Option<String>,
}

type Resultat = Result<Reponse, Reponse>;

fn ok(corps: Value) -> Reponse {
    Reponse { code: 200, corps, jeton: None }
}
fn refus(code: u16, message: &str) -> Reponse {
    Reponse { code, corps: json!({ "erreur": message }), jeton: None }
}
fn panne(e: impl std::fmt::Display) -> Reponse {
    eprintln!("Erreur interne : {e}");
    refus(500, "Le serveur a eu un problème. Réessaie dans un instant.")
}

fn maintenant() -> i64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_secs() as i64)
}
/// Numéro du jour depuis 1970, à l'heure d'hiver de Paris : celle de la plupart des joueurs.
fn jour_local(t: i64) -> i64 {
    (t + 3600).div_euclid(86_400)
}
/// Lundi de la semaine de ce jour (le 1er janvier 1970 était un jeudi).
fn lundi(jour: i64) -> i64 {
    jour - (jour + 3).rem_euclid(7)
}
/// « 2026-12-19 », la forme des jours dans la progression.
fn date(jour: i64) -> String {
    let z = jour + 719_468;
    let (ere, n) = (z.div_euclid(146_097), z.rem_euclid(146_097));
    let an = (n - n / 1460 + n / 36_524 - n / 146_096) / 365;
    let j = n - (365 * an + an / 4 - an / 100);
    let m = (5 * j + 2) / 153;
    let mois = if m < 10 { m + 3 } else { m - 9 };
    format!("{:04}-{:02}-{:02}", an + ere * 400 + i64::from(mois <= 2), mois, j - (153 * m + 2) / 5 + 1)
}
/// Points d'une semaine. La progression vient du navigateur : chaque jour est plafonné.
fn points(p: &Value, lundi: i64) -> i64 {
    (0..7).map(|i| p["jours"][date(lundi + i)].as_f64().map_or(0, |x| x.clamp(0.0, POINTS_JOUR) as i64)).sum()
}

fn hexa(octets: &[u8]) -> String {
    octets.iter().map(|o| format!("{o:02x}")).collect()
}
fn alea<const N: usize>() -> Result<[u8; N], Reponse> {
    let mut t = [0u8; N];
    getrandom::getrandom(&mut t).map_err(panne)?;
    Ok(t)
}
fn empreinte(jeton: &str) -> String {
    hexa(&Sha256::digest(jeton.as_bytes()))
}
/// Argon2 prend 19 Mo par calcul : un seul à la fois, quel que soit le nombre de visiteurs.
static CALCUL: Mutex<()> = Mutex::new(());

fn hacher(mdp: &str) -> Result<String, Reponse> {
    let sel = SaltString::encode_b64(&alea::<16>()?).map_err(panne)?;
    let _un = CALCUL.lock().unwrap_or_else(|e| e.into_inner());
    Ok(Argon2::default().hash_password(mdp.as_bytes(), &sel).map_err(panne)?.to_string())
}
fn verifier(mdp: &str, hache: &str) -> bool {
    let _un = CALCUL.lock().unwrap_or_else(|e| e.into_inner());
    PasswordHash::new(hache).is_ok_and(|h| Argon2::default().verify_password(mdp.as_bytes(), &h).is_ok())
}

/// Code de secours lisible : « a1b2-c3d4-… » (128 bits).
fn code_secours() -> Result<String, Reponse> {
    let h = hexa(&alea::<16>()?);
    Ok(h.as_bytes().chunks(4).map(|c| String::from_utf8_lossy(c).into_owned()).collect::<Vec<_>>().join("-"))
}
fn nettoyer_code(code: &str) -> String {
    code.chars().filter(char::is_ascii_hexdigit).collect::<String>().to_lowercase()
}

fn champ<'a>(corps: &'a Value, cle: &str) -> Result<&'a str, Reponse> {
    corps[cle].as_str().ok_or_else(|| refus(400, "Il manque une information."))
}
/// Nom affiché et clé d'unicité (sans majuscules).
fn lire_nom(corps: &Value) -> Result<(String, String), Reponse> {
    let nom = champ(corps, "nom")?.trim().to_string();
    let n = nom.chars().count();
    if !(3..=24).contains(&n) || !nom.chars().all(|c| c.is_alphanumeric() || "'-_ ".contains(c)) {
        return Err(refus(400, "Le nom doit faire de 3 à 24 caractères : lettres, chiffres, espace, tiret ou apostrophe."));
    }
    let cle = nom.to_lowercase();
    Ok((nom, cle))
}
fn lire_nouveau<'a>(corps: &'a Value, cle: &str) -> Result<&'a str, Reponse> {
    let m = champ(corps, cle)?;
    if !(8..=128).contains(&m.chars().count()) {
        return Err(refus(400, "Le mot de passe doit faire de 8 à 128 caractères."));
    }
    Ok(m)
}
fn lire_progression(corps: &Value) -> Result<String, Reponse> {
    if !corps["progression"].is_object() {
        return Err(refus(400, "Progression illisible."));
    }
    let t = corps["progression"].to_string();
    if t.len() > TAILLE_PROGRESSION {
        return Err(refus(413, "Progression trop volumineuse."));
    }
    Ok(t)
}

struct Joueur {
    id: i64,
    nom: String,
    hache: String,
    progression: String,
    version: i64,
    admin: bool,
}
impl Joueur {
    fn etat(&self) -> Value {
        json!({ "nom": self.nom, "admin": self.admin, "version": self.version, "progression": serde_json::from_str::<Value>(&self.progression).unwrap_or_else(|_| json!({})) })
    }
}
fn joueur(l: &rusqlite::Row) -> rusqlite::Result<Joueur> {
    Ok(Joueur { id: l.get(0)?, nom: l.get(1)?, hache: l.get(2)?, progression: l.get(3)?, version: l.get(4)?, admin: l.get(5)? })
}
const COLONNES: &str = "j.id, j.nom, j.hache, j.progression, j.version, j.admin";

impl Comptes {
    pub fn ouvrir(chemin: &Path) -> Result<Comptes, String> {
        let db = Connection::open(chemin).map_err(|e| format!("{} : {e}", chemin.display()))?;
        Self::preparer(db)
    }

    fn preparer(db: Connection) -> Result<Comptes, String> {
        db.execute_batch(
            "PRAGMA foreign_keys = ON;
             CREATE TABLE IF NOT EXISTS joueurs (
                id INTEGER PRIMARY KEY AUTOINCREMENT, cle TEXT NOT NULL UNIQUE, nom TEXT NOT NULL,
                hache TEXT NOT NULL, secours TEXT NOT NULL,
                progression TEXT NOT NULL DEFAULT '{}', version INTEGER NOT NULL DEFAULT 1, cree INTEGER NOT NULL, admin INTEGER NOT NULL DEFAULT 0);
             CREATE TABLE IF NOT EXISTS sessions (
                jeton TEXT PRIMARY KEY, joueur INTEGER NOT NULL REFERENCES joueurs(id) ON DELETE CASCADE, expire INTEGER NOT NULL);",
        )
        .map_err(|e| e.to_string())?;
        // Bases créées avant les administrateurs.
        let colonnes: i64 = db.query_row("SELECT COUNT(*) FROM pragma_table_info('joueurs') WHERE name = 'admin'", [], |l| l.get(0)).map_err(|e| e.to_string())?;
        if colonnes == 0 {
            db.execute("ALTER TABLE joueurs ADD COLUMN admin INTEGER NOT NULL DEFAULT 0", []).map_err(|e| e.to_string())?;
        }
        db.execute("DELETE FROM sessions WHERE expire < ?1", [maintenant()]).map_err(|e| e.to_string())?;
        let leurre = hacher("leurre").map_err(|_| "aléa indisponible".to_string())?;
        Ok(Comptes { db: Mutex::new(db), essais: Mutex::new(HashMap::new()), leurre })
    }

    /// Donne le rôle à un compte qui existe déjà (premier administrateur, au lancement).
    pub fn nommer(&self, nom: &str) -> bool {
        self.db().execute("UPDATE joueurs SET admin = 1 WHERE cle = ?1", [nom.trim().to_lowercase()]).is_ok_and(|n| n == 1)
    }
    pub fn est_admin(&self, jeton: Option<&str>) -> bool {
        self.par_session(jeton).is_ok_and(|j| j.admin)
    }

    fn db(&self) -> MutexGuard<'_, Connection> {
        self.db.lock().unwrap_or_else(|e| e.into_inner())
    }

    /// Compte l'essai AVANT de vérifier, pour que des essais simultanés comptent tous.
    fn compter_essai(&self, cle: &str) -> Result<(), Reponse> {
        let t = maintenant();
        let mut e = self.essais.lock().unwrap_or_else(|e| e.into_inner());
        e.retain(|_, (_, quand)| t - *quand < ATTENTE);
        let x = e.entry(cle.to_string()).or_insert((0, t));
        if x.0 >= ESSAIS {
            return Err(refus(429, "Trop d'essais. Attends une minute avant de recommencer."));
        }
        *x = (x.0 + 1, t);
        Ok(())
    }
    fn oublier_essais(&self, cle: &str) {
        self.essais.lock().unwrap_or_else(|e| e.into_inner()).remove(cle);
    }

    fn ouvrir_session(&self, id: i64) -> Result<String, Reponse> {
        let jeton = hexa(&alea::<32>()?);
        self.db()
            .execute("INSERT INTO sessions (jeton, joueur, expire) VALUES (?1, ?2, ?3)", params![empreinte(&jeton), id, maintenant() + DUREE_SESSION])
            .map_err(panne)?;
        Ok(jeton)
    }

    fn par_session(&self, jeton: Option<&str>) -> Result<Joueur, Reponse> {
        let non = || refus(401, "Tu n'es pas connecté.");
        let jeton = jeton.ok_or_else(non)?;
        self.db()
            .query_row(
                &format!("SELECT {COLONNES} FROM sessions s JOIN joueurs j ON j.id = s.joueur WHERE s.jeton = ?1 AND s.expire > ?2"),
                params![empreinte(jeton), maintenant()],
                joueur,
            )
            .optional()
            .map_err(panne)?
            .ok_or_else(non)
    }
    fn par_cle(&self, cle: &str) -> Result<Option<Joueur>, Reponse> {
        self.db().query_row(&format!("SELECT {COLONNES} FROM joueurs j WHERE j.cle = ?1"), [cle], joueur).optional().map_err(panne)
    }

    /// Redemande le mot de passe d'un joueur connecté.
    fn confirmer(&self, j: &Joueur, mdp: &str) -> Result<(), Reponse> {
        let cle = j.nom.to_lowercase();
        self.compter_essai(&cle)?;
        if !verifier(mdp, &j.hache) {
            return Err(refus(403, "Mot de passe incorrect."));
        }
        self.oublier_essais(&cle);
        Ok(())
    }

    pub fn traiter(&self, methode: &str, chemin: &str, jeton: Option<&str>, corps: &Value) -> Reponse {
        let r = match (methode, chemin) {
            ("GET", "/api/moi") => self.moi(jeton),
            ("POST", "/api/inscription") => self.inscription(corps),
            ("POST", "/api/connexion") => self.connexion(corps),
            ("POST", "/api/deconnexion") => self.deconnexion(jeton),
            ("POST", "/api/secours") => self.secours(corps),
            ("PUT", "/api/progression") => self.progression(jeton, corps),
            ("PUT", "/api/mot-de-passe") => self.mot_de_passe(jeton, corps),
            ("GET", "/api/classement") => self.classement(jeton, maintenant()),
            ("GET", "/api/admins") => self.admins(jeton),
            ("PUT", "/api/admins") => self.changer_admin(jeton, corps),
            ("DELETE", "/api/compte") => self.supprimer(jeton, corps),
            _ => Err(refus(404, "Adresse inconnue.")),
        };
        r.unwrap_or_else(|e| e)
    }

    /// Sans session : réponse normale avec un nom vide (ce n'est pas une erreur).
    fn moi(&self, jeton: Option<&str>) -> Resultat {
        match self.par_session(jeton) {
            Ok(j) => Ok(ok(j.etat())),
            Err(r) if r.code == 401 => Ok(ok(json!({ "nom": null }))),
            Err(r) => Err(r),
        }
    }

    fn inscription(&self, corps: &Value) -> Resultat {
        let (nom, cle) = lire_nom(corps)?;
        let mdp = lire_nouveau(corps, "mdp")?;
        let progression = lire_progression(corps)?;
        let (hache, code) = (hacher(mdp)?, code_secours()?);
        let id = {
            let db = self.db();
            let n = db
                .execute(
                    "INSERT INTO joueurs (cle, nom, hache, secours, progression, cree) VALUES (?1, ?2, ?3, ?4, ?5, ?6) ON CONFLICT(cle) DO NOTHING",
                    params![cle, nom, hache, empreinte(&nettoyer_code(&code)), progression, maintenant()],
                )
                .map_err(panne)?;
            if n == 0 {
                return Err(refus(409, "Ce nom est déjà pris."));
            }
            db.last_insert_rowid()
        };
        let jeton = self.ouvrir_session(id)?;
        Ok(Reponse { code: 201, corps: json!({ "nom": nom, "version": 1, "secours": code }), jeton: Some(jeton) })
    }

    fn connexion(&self, corps: &Value) -> Resultat {
        let (cle, mdp) = (champ(corps, "nom")?.trim().to_lowercase(), champ(corps, "mdp")?);
        if cle.len() > 200 || mdp.len() > 1000 {
            return Err(refus(400, "Nom ou mot de passe trop long."));
        }
        self.compter_essai(&cle)?;
        let j = self.par_cle(&cle)?;
        let bon = verifier(mdp, j.as_ref().map_or(&self.leurre, |j| &j.hache));
        match j {
            Some(j) if bon => {
                self.oublier_essais(&cle);
                let jeton = self.ouvrir_session(j.id)?;
                Ok(Reponse { code: 200, corps: j.etat(), jeton: Some(jeton) })
            }
            _ => Err(refus(403, "Nom ou mot de passe incorrect.")),
        }
    }

    fn deconnexion(&self, jeton: Option<&str>) -> Resultat {
        if let Some(j) = jeton {
            self.db().execute("DELETE FROM sessions WHERE jeton = ?1", [empreinte(j)]).map_err(panne)?;
        }
        Ok(Reponse { jeton: Some(String::new()), ..ok(json!({})) })
    }

    /// Mot de passe oublié : le code donné à l'inscription en fixe un nouveau.
    fn secours(&self, corps: &Value) -> Resultat {
        let cle = champ(corps, "nom")?.trim().to_lowercase();
        let code = empreinte(&nettoyer_code(champ(corps, "code")?));
        let nouveau = lire_nouveau(corps, "nouveau")?;
        self.compter_essai(&cle)?;
        let (hache, suivant) = (hacher(nouveau)?, code_secours()?);
        let n = self
            .db()
            .execute(
                "UPDATE joueurs SET hache = ?1, secours = ?2 WHERE cle = ?3 AND secours = ?4",
                params![hache, empreinte(&nettoyer_code(&suivant)), cle, code],
            )
            .map_err(panne)?;
        if n == 0 {
            return Err(refus(403, "Nom ou code de secours incorrect."));
        }
        self.oublier_essais(&cle);
        let j = self.par_cle(&cle)?.ok_or_else(|| refus(403, "Ce compte n'existe plus."))?;
        self.db().execute("DELETE FROM sessions WHERE joueur = ?1", [j.id]).map_err(panne)?;
        let jeton = self.ouvrir_session(j.id)?;
        let mut etat = j.etat();
        etat["secours"] = json!(suivant);
        Ok(Reponse { code: 200, corps: etat, jeton: Some(jeton) })
    }

    fn progression(&self, jeton: Option<&str>, corps: &Value) -> Resultat {
        let j = self.par_session(jeton)?;
        let p = lire_progression(corps)?;
        let version = corps["version"].as_i64().ok_or_else(|| refus(400, "Version manquante."))?;
        let n = self
            .db()
            .execute("UPDATE joueurs SET progression = ?1, version = version + 1 WHERE id = ?2 AND version = ?3", params![p, j.id, version])
            .map_err(panne)?;
        if n == 1 {
            return Ok(ok(json!({ "version": version + 1 })));
        }
        // Un autre appareil a enregistré entre-temps : le site fusionne et renvoie.
        Err(Reponse { code: 409, corps: self.par_session(jeton)?.etat(), jeton: None })
    }

    /// Points gagnés depuis lundi. Public : seuls le nom, les points et l'apparence sortent d'ici,
    /// et rien pour un joueur qui a choisi la discrétion.
    fn classement(&self, jeton: Option<&str>, t: i64) -> Resultat {
        let moi = self.par_session(jeton).ok().map(|j| j.id);
        let debut = lundi(jour_local(t));
        let (mut lignes, mut gagnant) = (Vec::new(), None::<(i64, String)>);
        {
            let db = self.db();
            let mut q = db.prepare("SELECT id, nom, progression FROM joueurs ORDER BY cle").map_err(panne)?;
            let mut l = q.query([]).map_err(panne)?;
            while let Some(x) = l.next().map_err(panne)? {
                let (id, nom, p): (i64, String, String) = (x.get(0).map_err(panne)?, x.get(1).map_err(panne)?, x.get(2).map_err(panne)?);
                let Ok(p) = serde_json::from_str::<Value>(&p) else { continue };
                if p["discret"] == true {
                    continue;
                }
                let avant = points(&p, debut - 7);
                if avant > 0 && gagnant.as_ref().map_or(true, |g| avant > g.0) {
                    gagnant = Some((avant, nom.clone()));
                }
                let n = points(&p, debut);
                if n > 0 {
                    let mut allure: serde_json::Map<String, Value> = ["genre", "tete"]
                        .iter()
                        .filter_map(|c| p[*c].as_str().filter(|v| !v.is_empty() && v.len() <= 16).map(|v| (c.to_string(), json!(v))))
                        .collect();
                    // Pelage et couleur d'yeux choisis pour chaque tête : le site montre ceux de la tête portée,
                    // ou de celle qu'il donne à qui n'en a pas encore choisi.
                    for champ in ["robes", "iris"] {
                        let choix: serde_json::Map<String, Value> = p[champ]
                            .as_object()
                            .into_iter()
                            .flatten()
                            .filter(|(t, v)| t.len() <= 16 && v.as_str().is_some_and(|v| !v.is_empty() && v.len() <= 16))
                            .take(16)
                            .map(|(t, v)| (t.clone(), v.clone()))
                            .collect();
                        if !choix.is_empty() {
                            allure.insert(champ.into(), Value::Object(choix));
                        }
                    }
                    lignes.push((n, id, json!({ "nom": nom, "points": n, "xp": p["xp"].as_f64().unwrap_or(0.0), "allure": allure })));
                }
            }
        }
        lignes.sort_by_key(|l| std::cmp::Reverse(l.0)); // tri stable : à égalité, l'ordre des noms
        let nombre = lignes.len();
        let (mut tete, mut place) = (Vec::new(), Value::Null);
        for (i, (_, id, mut l)) in lignes.into_iter().enumerate() {
            l["rang"] = json!(i + 1);
            if Some(id) == moi {
                l["moi"] = json!(true);
                place = l.clone();
            }
            if i < PODIUM {
                tete.push(l);
            }
        }
        Ok(ok(json!({ "joueurs": tete, "moi": place, "nombre": nombre, "gagnant": gagnant.map(|g| json!({ "nom": g.1, "points": g.0 })),
            "reste": (debut + 7) * 86_400 - 3600 - t })))
    }

    fn mot_de_passe(&self, jeton: Option<&str>, corps: &Value) -> Resultat {
        let j = self.par_session(jeton)?;
        let nouveau = lire_nouveau(corps, "nouveau")?;
        self.confirmer(&j, champ(corps, "mdp")?)?;
        let hache = hacher(nouveau)?;
        let db = self.db();
        db.execute("UPDATE joueurs SET hache = ?1 WHERE id = ?2", params![hache, j.id]).map_err(panne)?;
        // Les autres appareils doivent se reconnecter.
        db.execute("DELETE FROM sessions WHERE joueur = ?1 AND jeton <> ?2", params![j.id, empreinte(jeton.unwrap_or(""))]).map_err(panne)?;
        Ok(ok(json!({})))
    }

    fn exiger_admin(&self, jeton: Option<&str>) -> Result<Joueur, Reponse> {
        let j = self.par_session(jeton)?;
        if j.admin { Ok(j) } else { Err(refus(403, "Réservé aux administrateurs.")) }
    }

    fn admins(&self, jeton: Option<&str>) -> Resultat {
        self.exiger_admin(jeton)?;
        let db = self.db();
        let mut q = db.prepare("SELECT nom FROM joueurs WHERE admin = 1 ORDER BY cle").map_err(panne)?;
        let noms = q.query_map([], |l| l.get(0)).and_then(Iterator::collect::<rusqlite::Result<Vec<String>>>).map_err(panne)?;
        Ok(ok(json!({ "admins": noms })))
    }

    /// Nomme ou retire un administrateur. On ne se retire pas soi-même : il en reste toujours un.
    fn changer_admin(&self, jeton: Option<&str>, corps: &Value) -> Resultat {
        let moi = self.exiger_admin(jeton)?;
        let cle = champ(corps, "nom")?.trim().to_lowercase();
        let admin = corps["admin"].as_bool().ok_or_else(|| refus(400, "Il manque une information."))?;
        if !admin && cle == moi.nom.to_lowercase() {
            return Err(refus(400, "Tu ne peux pas te retirer toi-même."));
        }
        let n = self.db().execute("UPDATE joueurs SET admin = ?1 WHERE cle = ?2", params![admin, cle]).map_err(panne)?;
        if n == 0 {
            return Err(refus(404, "Aucun compte ne porte ce nom."));
        }
        self.admins(jeton)
    }

    fn supprimer(&self, jeton: Option<&str>, corps: &Value) -> Resultat {
        let j = self.par_session(jeton)?;
        self.confirmer(&j, champ(corps, "mdp")?)?;
        self.db().execute("DELETE FROM joueurs WHERE id = ?1", [j.id]).map_err(panne)?;
        Ok(Reponse { jeton: Some(String::new()), ..ok(json!({})) })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn neuf() -> Comptes {
        Comptes::preparer(Connection::open_in_memory().unwrap()).unwrap()
    }
    fn inscrire(c: &Comptes, nom: &str) -> (String, String) {
        let r = c.traiter("POST", "/api/inscription", None, &json!({ "nom": nom, "mdp": "sucre-de-lune", "progression": { "xp": 5 } }));
        assert_eq!(r.code, 201, "{r:?}");
        (r.jeton.unwrap(), r.corps["secours"].as_str().unwrap().to_string())
    }
    fn connecter(c: &Comptes, nom: &str, mdp: &str) -> Reponse {
        c.traiter("POST", "/api/connexion", None, &json!({ "nom": nom, "mdp": mdp }))
    }

    #[test]
    fn parcours_complet() {
        let c = neuf();
        let (j, _) = inscrire(&c, "Ra'Zakhar");
        assert_eq!(c.traiter("GET", "/api/moi", Some(&j), &Value::Null).corps["progression"]["xp"], 5);
        let r = c.traiter("PUT", "/api/progression", Some(&j), &json!({ "version": 1, "progression": { "xp": 9 } }));
        assert_eq!((r.code, r.corps["version"].as_i64()), (200, Some(2)));
        assert_eq!(c.traiter("POST", "/api/deconnexion", Some(&j), &Value::Null).jeton.as_deref(), Some(""));
        assert!(c.traiter("GET", "/api/moi", Some(&j), &Value::Null).corps["nom"].is_null());
        let r = connecter(&c, "ra'zakhar", "sucre-de-lune");
        assert_eq!((r.code, r.corps["progression"]["xp"].as_i64()), (200, Some(9)));
    }

    #[test]
    fn secrets_jamais_en_clair() {
        let c = neuf();
        let (j, code) = inscrire(&c, "Shavari");
        let (h, s): (String, String) = c.db().query_row("SELECT hache, secours FROM joueurs", [], |l| Ok((l.get(0)?, l.get(1)?))).unwrap();
        let t: String = c.db().query_row("SELECT jeton FROM sessions", [], |l| l.get(0)).unwrap();
        assert!(h.starts_with("$argon2id$") && !h.contains("sucre") && t != j && s != code && s != nettoyer_code(&code));
    }

    #[test]
    fn conflit_de_version() {
        let c = neuf();
        let (j, _) = inscrire(&c, "Kharjo");
        let maj = |xp: i64| c.traiter("PUT", "/api/progression", Some(&j), &json!({ "version": 1, "progression": { "xp": xp } }));
        assert_eq!(maj(10).code, 200);
        let r = maj(20);
        assert_eq!((r.code, r.corps["version"].as_i64(), r.corps["progression"]["xp"].as_i64()), (409, Some(2), Some(10)));
    }

    #[test]
    fn refus_divers() {
        let c = neuf();
        inscrire(&c, "Dro'marash");
        let ins = |nom: &str, mdp: &str| c.traiter("POST", "/api/inscription", None, &json!({ "nom": nom, "mdp": mdp, "progression": {} })).code;
        assert_eq!(ins("DRO'MARASH", "sucre-de-lune"), 409);
        assert_eq!(ins("<b>x</b>", "sucre-de-lune"), 400);
        assert_eq!(ins("Atahbah", "court"), 400);
        assert_eq!(c.traiter("PUT", "/api/progression", None, &json!({})).code, 401);
        assert_eq!(c.traiter("PUT", "/api/progression", Some("faux"), &json!({})).code, 401);
        // Même message que le nom existe ou non.
        assert_eq!(connecter(&c, "Inconnu", "mauvais-mdp").corps, connecter(&c, "Dro'marash", "mauvais-mdp").corps);
    }

    #[test]
    fn trop_d_essais() {
        let c = neuf();
        inscrire(&c, "Ahkari");
        for _ in 0..ESSAIS {
            assert_eq!(connecter(&c, "Ahkari", "mauvais-mdp").code, 403);
        }
        assert_eq!(connecter(&c, "Ahkari", "sucre-de-lune").code, 429);
    }

    #[test]
    fn mot_de_passe_et_secours() {
        let c = neuf();
        let (j1, code) = inscrire(&c, "Zaynabi");
        let j2 = connecter(&c, "Zaynabi", "sucre-de-lune").jeton.unwrap();
        let nom = |j: &str| c.traiter("GET", "/api/moi", Some(j), &Value::Null).corps["nom"].clone();
        assert_eq!(c.traiter("PUT", "/api/mot-de-passe", Some(&j1), &json!({ "mdp": "faux-faux", "nouveau": "sables-chauds" })).code, 403);
        assert_eq!(c.traiter("PUT", "/api/mot-de-passe", Some(&j1), &json!({ "mdp": "sucre-de-lune", "nouveau": "sables-chauds" })).code, 200);
        assert!(nom(&j2).is_null() && !nom(&j1).is_null());
        let sec = |code: &str| c.traiter("POST", "/api/secours", None, &json!({ "nom": "Zaynabi", "code": code, "nouveau": "lunes-jumelles" }));
        assert_eq!(sec("0000").code, 403);
        assert_eq!(sec(&code).code, 200);
        assert_eq!(sec(&code).code, 403, "un code ne sert qu'une fois");
        assert!(nom(&j1).is_null());
        assert_eq!(connecter(&c, "Zaynabi", "lunes-jumelles").code, 200);
    }

    #[test]
    fn dates() {
        assert_eq!((date(0), date(20_806), date(19_782)), ("1970-01-01".into(), "2026-12-19".into(), "2024-02-29".into()));
        assert_eq!((date(lundi(20_806)), date(lundi(20_808)), date(lundi(20_801))), ("2026-12-14".into(), "2026-12-21".into(), "2026-12-14".into()));
        // Dimanche 23 h 30 à Paris : encore la même semaine ; une heure plus tard, la suivante.
        let dimanche = 20_807 * 86_400 + 22 * 3600 + 1800;
        assert_eq!((date(lundi(jour_local(dimanche))), date(lundi(jour_local(dimanche + 3600)))), ("2026-12-14".into(), "2026-12-21".into()));
    }

    #[test]
    fn classement_de_la_semaine() {
        let c = neuf();
        let t = 20_806 * 86_400; // samedi 19 décembre 2026
        let jouer = |nom: &str, p: Value| c.traiter("POST", "/api/inscription", None, &json!({ "nom": nom, "mdp": "sucre-de-lune", "progression": p })).jeton.unwrap();
        let a = jouer("Ahkari", json!({ "xp": 300, "jours": { "2026-12-14": 40, "2026-12-19": 10, "2026-12-13": 500 }, "genre": "homme", "pelage": "roux", "cape": 3, "tete": "x".repeat(40), "robes": { "tigree": "06", "x".repeat(17): "01", "siamoise": 4 }, "iris": "bleu", "rates": { "secret": 1 } }));
        jouer("Shavari", json!({ "jours": { "2026-12-18": 60, "2026-12-21": 900 }, "tete": "tigree", "robes": { "tigree": "06", "siamoise": "10", "longue": "x".repeat(40) }, "iris": { "tigree": "bleu", "siamoise": "ambre" } }));
        jouer("Dro'zira", json!({ "jours": { "2026-12-18": 20 }, "genre": "", "tete": "siamoise", "robes": { "siamoise": "" }, "iris": { "siamoise": "x".repeat(40), "tigree": "bleu" } }));
        let trop: serde_json::Map<String, Value> = (0..40).map(|i| (format!("tete{i}"), json!("01"))).collect();
        jouer("Tricheur", json!({ "jours": { "2026-12-15": 1e30, "2026-12-16": -50, "2026-12-17": "beaucoup" }, "robes": trop }));
        jouer("Discret", json!({ "jours": { "2026-12-15": 999 }, "discret": true }));
        jouer("Absent", json!({}));
        let r = c.classement(Some(&a), t).unwrap().corps;
        let noms: Vec<_> = r["joueurs"].as_array().unwrap().iter().map(|j| (j["rang"].as_i64().unwrap(), j["nom"].as_str().unwrap(), j["points"].as_i64().unwrap())).collect();
        assert_eq!(noms, [(1, "Tricheur", 1000), (2, "Shavari", 60), (3, "Ahkari", 50), (4, "Dro'zira", 20)]);
        assert_eq!((r["moi"]["rang"].as_i64(), r["nombre"].as_i64(), r["gagnant"]["nom"].as_str()), (Some(3), Some(4), Some("Ahkari")));
        // Une ancienne tête n'est plus dessinée : le site montre alors le pelage choisi pour celle qu'il donne à la place.
        assert_eq!(r["moi"]["allure"], json!({ "genre": "homme", "robes": { "tigree": "06" } }));
        assert_eq!(r["joueurs"][1]["allure"], json!({ "tete": "tigree", "robes": { "tigree": "06", "siamoise": "10" }, "iris": { "tigree": "bleu", "siamoise": "ambre" } }));
        assert_eq!(r["joueurs"][3]["allure"], json!({ "tete": "siamoise", "iris": { "tigree": "bleu" } }));
        assert_eq!(r["joueurs"][0]["allure"]["robes"].as_object().map(|o| o.len()), Some(16));
        assert_eq!(r["reste"], 2 * 86_400 - 3600);
        let visiteur = c.classement(None, t).unwrap().corps;
        assert!(visiteur["moi"].is_null() && !visiteur.to_string().contains("secret") && !visiteur.to_string().contains("Discret"));
    }

    #[test]
    fn administrateurs() {
        let c = neuf();
        let (a, _) = inscrire(&c, "Ra'Zakhar");
        let (b, _) = inscrire(&c, "Shavari");
        // Personne n'est admin au départ, et on ne peut pas se nommer soi-même.
        let mettre = |j: Option<&str>, nom: &str, admin: bool| c.traiter("PUT", "/api/admins", j, &json!({ "nom": nom, "admin": admin })).code;
        assert_eq!((mettre(Some(&a), "Ra'Zakhar", true), mettre(None, "Shavari", true)), (403, 401));
        assert_eq!(c.traiter("GET", "/api/admins", Some(&a), &Value::Null).code, 403);
        let r = c.traiter("POST", "/api/inscription", None, &json!({ "nom": "Ruse", "mdp": "sucre-de-lune", "admin": true, "progression": { "admin": true } }));
        assert!(!c.est_admin(r.jeton.as_deref()));
        assert!(!c.nommer("Inconnu") && c.nommer(" ra'zakhar ") && c.est_admin(Some(&a)) && !c.est_admin(Some(&b)) && !c.est_admin(None));
        // Le rôle se donne et se retire avec effet immédiat.
        assert_eq!((mettre(Some(&a), "shavari", true), c.est_admin(Some(&b))), (200, true));
        assert_eq!((mettre(Some(&a), "Personne", true), mettre(Some(&a), "Ra'Zakhar", false)), (404, 400));
        assert_eq!((mettre(Some(&b), "Ra'Zakhar", false), c.est_admin(Some(&a))), (200, false));
    }

    #[test]
    fn ancienne_base() {
        let db = Connection::open_in_memory().unwrap();
        db.execute_batch("CREATE TABLE joueurs (id INTEGER PRIMARY KEY AUTOINCREMENT, cle TEXT NOT NULL UNIQUE, nom TEXT NOT NULL, hache TEXT NOT NULL, secours TEXT NOT NULL,
            progression TEXT NOT NULL DEFAULT '{}', version INTEGER NOT NULL DEFAULT 1, cree INTEGER NOT NULL);
            INSERT INTO joueurs (cle, nom, hache, secours, cree) VALUES ('ahkari', 'Ahkari', 'x', 'y', 0);").unwrap();
        assert!(Comptes::preparer(db).unwrap().nommer("Ahkari"));
    }

    #[test]
    fn suppression() {
        let c = neuf();
        let (j, _) = inscrire(&c, "Ri'saad");
        let sup = |mdp: &str| c.traiter("DELETE", "/api/compte", Some(&j), &json!({ "mdp": mdp })).code;
        assert_eq!((sup("mauvais-mdp"), sup("sucre-de-lune")), (403, 200));
        let n: i64 = c.db().query_row("SELECT (SELECT COUNT(*) FROM joueurs) + (SELECT COUNT(*) FROM sessions)", [], |l| l.get(0)).unwrap();
        assert_eq!(n, 0);
    }
}

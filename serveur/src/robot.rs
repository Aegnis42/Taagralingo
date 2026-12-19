//! Voix de synthèse, pour les mots que le studio n'a pas. Elle lit la phonétique.

/// Mots du texte, sans leur ponctuation, et ponctuation qui suit.
fn mots(texte: &str) -> impl Iterator<Item = (String, String)> + '_ {
    texte.split_whitespace().map(|m| {
        (m.chars().filter(|c| c.is_alphabetic() || *c == '\'').collect(), m.chars().filter(|c| ".,!?".contains(*c)).collect())
    })
}

#[cfg(windows)]
mod systeme {
    use super::mots;
    use crate::phonetique::api;
    use windows::core::HSTRING;
    use windows::Media::SpeechSynthesis::{SpeechSynthesizer, VoiceInformation};
    use windows::Storage::Streams::DataReader;

    fn voix() -> Vec<VoiceInformation> {
        let Ok(v) = SpeechSynthesizer::AllVoices() else { return Vec::new() };
        let mut v: Vec<_> = v.into_iter().filter(|v| v.Language().is_ok_and(|l| l.to_string().starts_with("fr"))).collect();
        v.sort_by_key(|v| !v.DisplayName().is_ok_and(|n| n.to_string().contains("Julie")));
        v
    }
    pub fn nombre() -> usize {
        voix().len()
    }
    pub fn synthese(texte: &str, lent: bool, n: usize) -> Result<Vec<u8>, String> {
        let v = voix().into_iter().nth(n).ok_or("aucune voix française installée dans Windows")?;
        lire(texte, if lent { "-45%" } else { "-12%" }, &v).map_err(|e| e.to_string())
    }

    fn lire(texte: &str, vitesse: &str, voix: &VoiceInformation) -> windows::core::Result<Vec<u8>> {
        let mut corps = String::new();
        for (lettres, fin) in mots(texte) {
            if !lettres.is_empty() {
                corps += &format!("<phoneme alphabet=\"ipa\" ph=\"{}\">{}</phoneme>", api(&lettres), lettres.replace('\'', ""));
            }
            corps += &fin;
            corps.push(' ');
        }
        let ssml = format!("<speak version=\"1.0\" xmlns=\"http://www.w3.org/2001/10/synthesis\" xml:lang=\"fr-FR\"><prosody rate=\"{vitesse}\">{corps}</prosody></speak>");
        let s = SpeechSynthesizer::new()?;
        s.SetVoice(voix)?;
        let flux = s.SynthesizeSsmlToStreamAsync(&HSTRING::from(ssml))?.get()?;
        let taille = flux.Size()? as u32;
        let lecteur = DataReader::CreateDataReader(&flux.GetInputStreamAt(0)?)?;
        lecteur.LoadAsync(taille)?.get()?;
        let mut octets = vec![0u8; taille as usize];
        lecteur.ReadBytes(&mut octets)?;
        Ok(octets)
    }
}

/// espeak-ng, lancé comme un programme à part (sans passer par un shell).
#[cfg(not(windows))]
mod systeme {
    use super::mots;
    use crate::phonetique::sons_taagra;
    use std::process::Command;

    const PROGRAMME: &str = "espeak-ng";

    pub fn nombre() -> usize {
        static PRESENT: std::sync::OnceLock<usize> = std::sync::OnceLock::new();
        *PRESENT.get_or_init(|| Command::new(PROGRAMME).arg("--version").output().is_ok_and(|o| o.status.success()) as usize)
    }

    /// Sons → noms de phonèmes d'espeak-ng en français, accent sur la dernière voyelle.
    fn phonemes(mot: &str) -> String {
        let s = sons_taagra(mot);
        let voyelle = |c: char| "aeiou".contains(c);
        let accent = s.iter().rposition(|&c| voyelle(c));
        let mut r = String::new();
        for (i, &c) in s.iter().enumerate() {
            if Some(i) == accent {
                r.push('\'');
            }
            match c {
                'J' => r.push_str("dZ"),
                'r' => r.push('R'),
                'y' => r.push(if i > 0 && voyelle(s[i - 1]) || s.get(i + 1).is_some_and(|&n| voyelle(n)) { 'j' } else { 'i' }),
                _ => r.push(c),
            }
        }
        r
    }

    pub fn synthese(texte: &str, lent: bool, _: usize) -> Result<Vec<u8>, String> {
        let corps: String = mots(texte).map(|(m, fin)| format!("[[{}]]{fin} ", phonemes(&m))).collect();
        let o = Command::new(PROGRAMME)
            .args(["-v", "fr", "-s", if lent { "85" } else { "135" }, "-g", "2", "--stdout", "--", &corps])
            .output()
            .map_err(|e| format!("{PROGRAMME} : {e}"))?;
        if !o.status.success() || o.stdout.len() < 1000 {
            return Err(format!("{PROGRAMME} : {}", String::from_utf8_lossy(&o.stderr)));
        }
        // Sur la sortie standard, espeak-ng ne connaît pas la longueur à l'avance : on la corrige.
        let mut w = o.stdout;
        let n = w.len() as u32;
        w[4..8].copy_from_slice(&(n - 8).to_le_bytes());
        w[40..44].copy_from_slice(&(n - 44).to_le_bytes());
        Ok(w)
    }
}

pub use systeme::{nombre, synthese};
pub fn present() -> bool {
    nombre() > 0
}

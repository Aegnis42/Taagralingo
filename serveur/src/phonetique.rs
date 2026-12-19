//! Sons du ta'agra. Aucun guide officiel n'existe : c'est une convention de ce
//! projet, une lettre = un son, choisie pour être lisible par un francophone.
//!
//! Un son = une lettre : a e i o u, w y, p b t d k g f v s z m n l r,
//! `S` (ch) et `J` (dj, j). Le h soufflé n'est ni noté ni exigé.

/// Mot ta'agra → sons.
pub fn sons_taagra(mot: &str) -> Vec<char> {
    let l: Vec<char> = mot.to_lowercase().chars().filter(|c| c.is_alphabetic()).collect();
    let mut r: Vec<char> = Vec::new();
    let mut i = 0;
    while i < l.len() {
        let (c, suivant) = (l[i], l.get(i + 1).copied().unwrap_or(' '));
        if suivant == 'h' && "kstzdgcp".contains(c) {
            ajouter(&mut r, match c { 's' | 'c' => 'S', 'z' => 'J', 'p' => 'f', _ => c });
            i += 2;
            continue;
        }
        match c {
            'q' | 'c' => ajouter(&mut r, 'k'),
            'j' => ajouter(&mut r, 'J'),
            'x' => r.extend(['k', 's']),
            'h' => {}
            _ => ajouter(&mut r, c),
        }
        i += 1;
    }
    r
}

/// Une lettre doublée (aa, ii, rr) ne compte qu'une fois.
fn ajouter(r: &mut Vec<char>, c: char) {
    if r.last() != Some(&c) {
        r.push(c);
    }
}

fn voyelle(c: char) -> bool {
    "aeiou".contains(c)
}

/// Phonétique internationale, limitée aux sons que les voix françaises connaissent.
pub fn api(mot: &str) -> String {
    let s = sons_taagra(mot);
    let mut r = String::new();
    for (i, &c) in s.iter().enumerate() {
        let ouverte = s.get(i + 1).map_or(true, |&n| voyelle(n)) || s.get(i + 2).is_some_and(|&n| voyelle(n));
        match c {
            'S' => r.push('ʃ'),
            'J' => r.push_str("dʒ"),
            'r' => r.push('ʁ'),
            'y' => r.push(if i > 0 && voyelle(s[i - 1]) || s.get(i + 1).is_some_and(|&n| voyelle(n)) { 'j' } else { 'i' }),
            'o' if !ouverte => r.push('ɔ'),
            'e' if !ouverte => r.push('ɛ'),
            'g' => r.push('ɡ'),
            _ => r.push(c),
        }
    }
    r
}

/// Ce que Whisper a entendu (écrit à la française ou à l'italienne) → sons.
pub fn sons_entendus(texte: &str, langue: &str) -> Vec<char> {
    let mut r = Vec::new();
    for mot in texte.to_lowercase().split(|c: char| !c.is_alphabetic()) {
        let l: Vec<char> = mot.chars().collect();
        if !l.is_empty() {
            let s = if langue == "fr" { francais(&l) } else { italien(&l) };
            s.into_iter().for_each(|c| ajouter(&mut r, c));
        }
    }
    r
}

fn sans_accent(c: char) -> char {
    match c {
        'à' | 'á' | 'â' | 'ä' => 'a',
        'è' | 'é' | 'ê' | 'ë' => 'e',
        'ì' | 'í' | 'î' | 'ï' => 'i',
        'ò' | 'ó' | 'ô' | 'ö' => 'o',
        'ù' | 'ú' | 'û' | 'ü' => 'u',
        'ñ' => 'n',
        _ => c,
    }
}

fn francais(l: &[char]) -> Vec<char> {
    // Consonnes muettes en fin de mot (« gadanat » → gadana).
    let mut fin = l.len();
    while fin > 2 && "tsdxpz".contains(l[fin - 1]) {
        fin -= 1;
    }
    if fin > 2 && l[fin - 1] == 'e' {
        fin -= 1;
    }
    let l = &l[..fin];
    const GROUPES: [(&str, &str); 25] = [
        ("eau", "o"), ("tch", "S"), ("sch", "S"), ("ill", "iy"), ("oin", "wan"), ("ien", "yan"),
        ("ou", "u"), ("oû", "u"), ("où", "u"), ("au", "o"), ("ai", "e"), ("ei", "e"), ("oi", "wa"), ("eu", "e"), ("œu", "e"), ("oe", "oe"),
        ("ch", "S"), ("sh", "S"), ("ph", "f"), ("th", "t"), ("qu", "k"), ("gu", "g"), ("gn", "ny"), ("dj", "J"), ("kh", "k"),
    ];
    let mut r = Vec::new();
    let mut i = 0;
    'mot: while i < l.len() {
        for (g, s) in GROUPES {
            let n = g.chars().count();
            if l.len() >= i + n && g.chars().eq(l[i..i + n].iter().copied()) {
                r.extend(s.chars());
                i += n;
                continue 'mot;
            }
        }
        let doux = l.get(i + 1).is_some_and(|&c| "eiyéèêî".contains(c));
        match l[i] {
            'c' if doux => r.push('s'),
            'ç' => r.push('s'),
            'c' | 'q' => r.push('k'),
            'g' if doux => r.push('J'),
            'j' => r.push('J'),
            's' if i > 0 && "aeiouyéè".contains(l[i - 1]) && l.get(i + 1).is_some_and(|c| "aeiouyéè".contains(*c)) => r.push('z'),
            'x' => r.extend(['k', 's']),
            'œ' => r.push('e'),
            'h' => {}
            'y' => r.push('y'),
            c => r.push(sans_accent(c)),
        }
        i += 1;
    }
    r
}

fn italien(l: &[char]) -> Vec<char> {
    let mut r = Vec::new();
    let mut i = 0;
    while i < l.len() {
        let (s1, s2) = (l.get(i + 1).copied().unwrap_or(' '), l.get(i + 2).copied().unwrap_or(' '));
        let doux = |c: char| "eiéèì".contains(c);
        match l[i] {
            's' if s1 == 'c' && doux(s2) => { r.push('S'); i += 1; }
            's' if s1 == 'h' => { r.push('S'); i += 1; }
            'c' | 'g' if s1 == 'h' => { r.push(if l[i] == 'c' { 'k' } else { 'g' }); i += 1; }
            'c' if doux(s1) => r.push('S'),
            'g' if doux(s1) => { r.push('J'); if s1 == 'i' && "aeou".contains(s2) { i += 1; } }
            'c' | 'q' => r.push('k'),
            'j' => r.push('J'),
            'x' => r.extend(['k', 's']),
            'h' => {}
            c => r.push(sans_accent(c)),
        }
        i += 1;
    }
    r
}

/// Coût d'un son pris pour un autre : 0 identique, 1 sans rapport.
fn ecart(a: char, b: char) -> f32 {
    if a == b {
        return 0.0;
    }
    let dans = |g: &str| g.contains(a) && g.contains(b);
    if dans("iy") || dans("uw") {
        0.1
    } else if dans("ou") || dans("ei") || dans("SJ") || dans("sz") || dans("td") || dans("pb") || dans("kg") || dans("fv") || dans("mn") {
        0.4
    } else if dans("ae") || dans("ao") || dans("Ss") || dans("Jz") || dans("bv") || dans("rk") || dans("rg") || dans("ui") || dans("dJ") || dans("tS") {
        0.6
    } else if voyelle(a) && voyelle(b) {
        0.8
    } else {
        1.0
    }
}

/// Alignement des sons attendus et entendus : erreur par son attendu
/// (0 à 1 ; les sons en trop pèsent sur leur voisin).
pub fn aligner(attendu: &[char], entendu: &[char]) -> Vec<f32> {
    const MANQUE: f32 = 0.9;
    const EN_TROP: f32 = 0.6;
    let (n, m) = (attendu.len(), entendu.len());
    let mut d = vec![vec![0f32; m + 1]; n + 1];
    for i in 0..=n {
        for j in 0..=m {
            if i == 0 && j == 0 {
                continue;
            }
            let mut x = f32::MAX;
            if i > 0 { x = x.min(d[i - 1][j] + MANQUE); }
            if j > 0 { x = x.min(d[i][j - 1] + EN_TROP); }
            if i > 0 && j > 0 { x = x.min(d[i - 1][j - 1] + ecart(attendu[i - 1], entendu[j - 1])); }
            d[i][j] = x;
        }
    }
    let mut e = vec![0f32; n];
    let (mut i, mut j) = (n, m);
    while i > 0 || j > 0 {
        if i > 0 && j > 0 && d[i][j] == d[i - 1][j - 1] + ecart(attendu[i - 1], entendu[j - 1]) {
            e[i - 1] += ecart(attendu[i - 1], entendu[j - 1]);
            i -= 1;
            j -= 1;
        } else if i > 0 && d[i][j] == d[i - 1][j] + MANQUE {
            e[i - 1] += MANQUE;
            i -= 1;
        } else {
            if n > 0 { e[i.max(1) - 1] += EN_TROP; }
            j -= 1;
        }
    }
    e
}

#[cfg(test)]
mod tests {
    use super::*;
    fn s(v: Vec<char>) -> String {
        v.into_iter().collect()
    }

    #[test]
    fn sons() {
        assert_eq!(s(sons_taagra("Khajiit")), "kaJit");
        assert_eq!(s(sons_taagra("dras'kay")), "draskay");
        assert_eq!(s(sons_taagra("ahzirr")), "azir");
        assert_eq!(s(sons_taagra("tonshe")), "tonSe");
        assert_eq!(api("jaadi"), "dʒadi");
        assert_eq!(api("dov"), "dɔv");
    }

    #[test]
    fn entendus() {
        assert_eq!(s(sons_entendus("Cajite.", "fr")), "kaJit");
        assert_eq!(s(sons_entendus("Tonché", "fr")), "tonSe");
        assert_eq!(s(sons_entendus("Gadana", "it")), "gadana");
        assert_eq!(s(sons_entendus("giadi", "it")), "Jadi");
    }

    #[test]
    fn alignement() {
        let a = |x: &str, y: &str| aligner(&x.chars().collect::<Vec<_>>(), &y.chars().collect::<Vec<_>>());
        assert!(a("gadana", "gadana").iter().all(|&e| e == 0.0));
        let e = a("gadana", "gadaka");
        assert!(e[4] > 0.9 && e.iter().sum::<f32>() < 1.1);
        assert_eq!(a("gadana", "").len(), 6);
    }
}

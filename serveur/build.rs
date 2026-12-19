//! Inclut dans l'exécutable toutes les images de `site/images` (dossiers g : grandes, v : vignettes).
use std::{env, fmt::Write, fs, path::Path};

fn main() {
    let racine = Path::new(&env::var("CARGO_MANIFEST_DIR").unwrap()).join("../site/images");
    println!("cargo:rerun-if-changed={}", racine.display());
    let mut liste = Vec::new();
    for taille in ["g", "v"] {
        println!("cargo:rerun-if-changed={}", racine.join(taille).display());
        for f in fs::read_dir(racine.join(taille)).into_iter().flatten().flatten() {
            let chemin = f.path();
            if chemin.extension().is_some_and(|e| e == "webp") {
                liste.push((format!("/images/{taille}/{}", f.file_name().to_string_lossy()), fs::canonicalize(chemin).unwrap()));
            }
        }
    }
    liste.sort(); // le serveur cherche par dichotomie
    let mut code = String::from("&[\n");
    for (url, chemin) in &liste {
        writeln!(code, "({url:?}, include_bytes!({:?}) as &[u8]),", chemin.display().to_string()).unwrap();
    }
    code.push(']');
    fs::write(Path::new(&env::var("OUT_DIR").unwrap()).join("images.rs"), code).unwrap();
}

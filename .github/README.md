# La Voie des Lunes

Un jeu pour apprendre le **ta'agra**, la langue des Khajiits, en français : leçons courtes,
exercices d'écoute et de prononciation, pièces d'or, série de jours et guide khajiit à habiller.

Vocabulaire et règles d'après le dictionnaire de [taagra.com](https://www.taagra.com).
Projet de fan, sans lien avec Bethesda Softworks.

## Contenu

| Dossier | Rôle |
|---|---|
| `site/` | Les pages : HTML, CSS et JavaScript, sans étape de construction |
| `serveur/` | Serveur en Rust : pages, comptes (SQLite, Argon2id), voix et écoute (Whisper) |

## Lancer sur son PC

```powershell
cargo run --release --manifest-path serveur/Cargo.toml
```

Le site s'ouvre sur http://127.0.0.1:8770. Les exercices au micro demandent le modèle
[whisper-small](https://huggingface.co/openai/whisper-small) dans `modeles/whisper-small/`
(`config.json`, `tokenizer.json`, `model.safetensors`).

Le studio, où l'on enregistre la voix du site, est ouvert sur ce PC. En ligne, il est réservé
aux comptes administrateurs.

## Hébergement

Le `Dockerfile` construit une image complète. Les comptes et les prises du studio sont dans
`/donnees` : il faut y brancher un volume, sinon ils disparaissent à chaque mise à jour.

Pour le premier administrateur : créer son compte sur le site, lancer une fois le serveur avec
`VOIE_ADMINS=son-nom`, puis retirer la variable. Il nomme ensuite les autres depuis sa page de compte. Les réglages possibles sont
décrits en tête de `serveur/src/main.rs`.

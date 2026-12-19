# La Voie des Lunes : image d'hébergement.

# 1. Whisper small d'OpenAI (licence Apache 2.0), version figée et vérifiée.
FROM debian:bookworm-slim AS modele
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /modele
RUN base=https://huggingface.co/openai/whisper-small/resolve/973afd24965f72e36ca33b3055d56a652f456b4d \
 && for f in config.json tokenizer.json model.safetensors; do curl -fsSL --retry 5 -o $f $base/$f || exit 1; done \
 && printf '%s\n' \
  'e6a2b489da1b5aed65a8eb8d1e7466fa867ad5643a8bc138ba708bd56b2875c4  config.json' \
  '27fc476bfe7f17299480be2273fc0608e4d5a99aba2ab5dec5374b4482d1a566  tokenizer.json' \
  '1d7734884874f1a1513ed9aa760a4f8e97aaa02fd6d93a3a85d27b2ae9ca596b  model.safetensors' | sha256sum -c -

# 2. Le serveur. x86-64-v3 (AVX2) : Whisper est bien plus rapide.
FROM rust:1-bookworm AS construction
ENV RUSTFLAGS="-C target-cpu=x86-64-v3"
WORKDIR /src
# Les bibliothèques d'abord : elles ne sont recompilées que si elles changent.
COPY serveur/Cargo.toml serveur/Cargo.lock serveur/
RUN mkdir serveur/src && echo 'fn main() {}' > serveur/src/main.rs && cargo build --release --locked --manifest-path serveur/Cargo.toml
COPY serveur serveur
COPY site site
RUN touch serveur/src/main.rs && cargo build --release --locked --manifest-path serveur/Cargo.toml
COPY --from=modele /modele /modele
RUN serveur/target/release/voie-des-lunes --preparer-modele /modele && rm /modele/model.safetensors

# 3. L'image finale.
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends espeak-ng && rm -rf /var/lib/apt/lists/*
COPY --from=construction /modele /app/modeles/whisper-small
COPY --from=construction /src/serveur/target/release/voie-des-lunes /app/voie-des-lunes
COPY voix /app/voix
ENV TAAGRA_WHISPER=/app/modeles/whisper-small VOIE_VOIX=/app/voix VOIE_DONNEES=/donnees VOIE_HTTPS=1 PORT=8080
# Les machines d'hébergement annoncent tous leurs cœurs : sans limite, Whisper s'étouffe.
ENV RAYON_NUM_THREADS=8
EXPOSE 8080
CMD ["/app/voie-des-lunes"]

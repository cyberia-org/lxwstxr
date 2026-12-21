# 🎧 LXWSTXR (`@lxwstxr`) — Rust + WebAssembly Landing Page

A fast, zero-CDN music producer landing page for **LXWSTXR** ([YouTube `@lxwstxr`](https://youtube.com/@lxwstxr), **Afterdark Music Group**), built with **Rust + WebAssembly (`wasm-bindgen`)** under [`cyberia-org`](https://github.com/cyberia-org).

- **Live Site**: https://cyberia-org.github.io/lxwstxr/
- **COCOMO II.2000 Web Report**: https://cyberia-org.github.io/lxwstxr/cocomo.html
- **COCOMO II.2000 Markdown Report**: [docs/COCOMO-2000-REPORT.md](docs/COCOMO-2000-REPORT.md)
- **Repository**: https://github.com/cyberia-org/lxwstxr

## Architecture

- `crates/lxwstxr-core`: Pure-Rust, zero-dependency catalog, search, Night-Drive Setlist duration/BPM aggregator, and Slowed/Sped-Up BPM & semitone pitch calculator.
- `crates/lxwstxr-wasm`: Lightweight `wasm-bindgen` bindings compiled to `wasm32-unknown-unknown` via `wasm-pack`.
- `web/`: Self-contained static HTML5 + CSS3 + ES module frontend (`index.html`, `styles.css`, `app.js`, `cocomo.html`).
- `docs/`: Engineering documentation (`COCOMO-2000-REPORT.md`).

## Local Checks & Build

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
wasm-pack build crates/lxwstxr-wasm --release --target web --out-dir ../../web/pkg
```

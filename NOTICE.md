# Notice

Nova is an independent, rebranded derivative of the open-source
[AILIS](https://github.com/haowenGuo/AILIS) project, which is distributed under
the MIT License. This repository keeps the original copyright notice in
[LICENSE](LICENSE).

## What changed in this fork

- **Brand & identity** — the product, code identifiers, packaging metadata and
  environment variables were renamed from AILIS to Nova in a deterministic,
  case-aware pass (302 files and directories renamed, 598 files rewritten).
- **Character** — the original anime avatar was replaced with an original
  robot character, "Nova": a procedurally modelled VRM 1.0 avatar
  (`Resources/Nova.vrm`) with 19 humanoid bones, 14 expression blendshapes and a
  matching 36-sticker expression set (`Resources/Emotes/nova`).
- **Persona** — the assistant system prompts were rewritten so Nova is an
  AI robot companion with its own voice (calm, dry humour, calls the user
  "Commander"), instead of the previous anime-girl persona.
- **Brand assets** — new logo, application icons, tray icons and a new
  product website.
- **Packaging** — Windows (NSIS + portable), macOS (dmg + zip) and Linux
  (AppImage, deb, tar.gz) targets wired to GitHub Releases publishing.

## Third-party assets

- Model, expressions, logo and website art in this repository are original
  work created for Nova.
- Motion clips under `Resources/VRMA_MotionPack` are third-party VRMA files;
  see the Readme files inside that directory for their licence terms.
- All Python, Rust and Node dependencies retain their own licences.

<div align="center">
  <img width="360" alt="Nova expression stickers" src="Resources/Emotes/nova/wave.png">
  <h1>NOVA</h1>
  <p><strong>The desktop robot that actually gets things done.</strong></p>
  <p>An open-source AI companion with a living 3D body, realtime voice,<br>long-term memory and an agent runtime that can use your computer.</p>
  <p>
    <a href="https://github.com/MeerTech0/nova/releases"><img alt="Release" src="https://img.shields.io/github/v/release/MeerTech0/nova?style=flat-square&color=9aa3b1"></a>
    <img alt="Platforms" src="https://img.shields.io/badge/platforms-Windows%20·%20macOS%20·%20Linux-0f1216?style=flat-square">
    <img alt="License" src="https://img.shields.io/badge/license-MIT-9aa3b1?style=flat-square">
    <img alt="VRM" src="https://img.shields.io/badge/avatar-VRM%201.0-0f1216?style=flat-square">
  </p>
  <p>
    <a href="#install"><strong>Download</strong></a> ·
    <a href="docs/README.md">Documentation</a> ·
    <a href="#the-character">The character</a> ·
    <a href="#architecture">Architecture</a> ·
    <a href="https://github.com/MeerTech0/nova/issues">Issues</a>
  </p>
  <p>
    <a href="README.md">English</a> ·
    <a href="README.zh-CN.md">简体中文</a>
  </p>
</div>

---

## Meet Nova

<table>
<tr>
<td width="46%" align="center" valign="top">
  <img src="docs/assets/nova/hero.png" alt="Nova, a silver humanoid desktop robot with a dark visor and a glowing star-core">
</td>
<td width="54%" valign="top">

Nova is not a chat window with a face taped on.

She is an **original robot character** — brushed silver shell, graphite under-suit, a dark visor face lit by two soft white LEDs, and a star-core in her chest that brightens with her mood. She lives on your desktop as a full 3D VRM avatar, not an animated sprite.

**Nova is honest about what she is.** She is a machine, she says so, and she is proud of the parts humans would call limitations: she never gets tired, she never loses a thread, and she keeps your attention in higher regard than her own output.

Her personality is deliberately written as a *colleague*, not a mascot: calm, dry, precise. She calls you **Commander** unless you ask for something else. When a task is impossible she says so and offers the nearest useful alternative. When everything works, she does not perform excitement — she tells you what changed.

<table>
<tr><td width="50%" valign="top"><b>Voice</b><br><sub>calm · dry humour · precise</sub></td>
<td width="50%" valign="top"><b>Body</b><br><sub>silver chrome · dark visor · star-core</sub></td></tr>
<tr><td><b>Role</b><br><sub>desktop operator &amp; companion</sub></td>
<td><b>Talks to you as</b><br><sub>"Commander" (configurable)</sub></td></tr>
</table>

</td>
</tr>
</table>

## The character

Nova's body is a first-party asset built for this project:

| Part | Detail |
| :--- | :--- |
| **Format** | VRM 1.0 humanoid (`Resources/Nova.vrm`), glTF binary, ~5 MB |
| **Rig** | 19 humanoid bones mapped to the VRM spec — every Mixamo/VRMA motion retargets automatically |
| **Face** | 14 expression blendshapes: `blink`, `blinkLeft`, `blinkRight`, `aa`, `ih`, `ou`, `ee`, `oh`, `happy`, `angry`, `sad`, `relaxed`, `surprised`, `love` |
| **Body language** | 44 motion clips + procedural idle, gaze and lip-sync driven by the emotion mixer |
| **Expressions** | 36 hand-built robot expression stickers used inline in chat (`Resources/Emotes/nova`) |
| **Persona** | a structured `persona_surface` (emotion, intensity, gesture, gaze, task state) turned into motion by the character runtime |

The face is a black lens lit from inside — blink and emotion are *light*, not skin, which is why the avatar still reads at 64&nbsp;px in a chat bubble.

<p align="center">
  <img src="docs/assets/nova/expressions.png" alt="Nova expression set: neutral, happy, laugh, sad, cry, angry, surprised, confused, thinking, love, shy, wink, cool, sleepy, sparkle, wave, thumbs up, clap, party, proud, idea, calm, worried, dizzy, facepalm, hug, thanks, kiss, eyes" width="820">
</p>

## What Nova can do

<table>
<tr>
<td width="33%" valign="top"><h3>See</h3>With permission, Nova reads your screen, a current window, a captured region or a file — so you never re-explain the context you're already looking at.</td>
<td width="33%" valign="top"><h3>Hear &amp; speak</h3>Wake-word listening, streaming speech in and out, and a local speech stack that keeps working offline. Quiet text mode when your mic is off.</td>
<td width="33%" valign="top"><h3>Remember</h3>Preferences, projects and relationship context persist in a local, inspectable memory ledger. You can read, edit and delete every row.</td>
</tr>
<tr>
<td valign="top"><h3>Act</h3>Files, email, browser, terminal, code edits with reviewable diffs, and Android over ADB — one auditable tool path with a permission gate on every consequential action.</td>
<td valign="top"><h3>Explain</h3>Every tool call writes an audit line. When something fails, Nova shows the evidence and the recovery path instead of pretending it worked.</td>
<td valign="top"><h3>Stay yours</h3>Bring your own model — local Ollama or vLLM, or a hosted API. State lives in one folder you choose. No account required.</td>
</tr>
</table>

## Install

Nova ships native builds for all three desktop platforms. No account, no telemetry.

### Windows 10 / 11 — x64

| File | What it is |
| :--- | :--- |
| `Nova-Setup-2.0.0-win-x64.exe` | Per-user installer. Keeps your data on upgrade. |
| `Nova-Portable-2.0.0-win-x64.exe` | Single executable, no installation. |

Download from the [latest release](https://github.com/MeerTech0/nova/releases/latest). SmartScreen may warn on first run for unsigned local builds — choose *More info → Run anyway*.

### macOS 14+ — Apple Silicon & Intel

| File | What it is |
| :--- | :--- |
| `Nova-2.0.0-mac-arm64.dmg` | Apple Silicon (M1 and later) |
| `Nova-2.0.0-mac-x64.dmg` | Intel Macs |
| `Nova-2.0.0-mac-*.zip` | Portable app bundle |

Unsigned by default: right-click the app → **Open** the first time, or allow it in **System Settings → Privacy & Security**.

### Linux — x64

```bash
# AppImage (portable)
chmod +x Nova-2.0.0-linux-x64.AppImage
./Nova-2.0.0-linux-x64.AppImage

# Debian / Ubuntu
sudo dpkg -i nova_2.0.0_amd64.deb
```

Newer distros without FUSE 2 can use `--appimage-extract-and-run`. On systems where Electron's SUID sandbox is restricted (`chrome-sandbox` ownership), run once with `--no-sandbox` after verifying the checksum.

### Verify before you trust

Every release publishes `SHA256SUMS-*.txt` and blockmaps:

```bash
sha256sum -c SHA256SUMS-linux-x64.txt
```

### Run from source

```bash
git clone https://github.com/MeerTech0/nova.git
cd nova
corepack enable && pnpm install
pnpm dev            # character runtime + Vite dev server on :5173
pnpm build:desktop  # production desktop bundle
pnpm dist:win|dist:mac|dist:linux
```

Requirements: Node 20+, pnpm 10, Python 3.11+ for the local runtime packs.

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│ Electron main process                                        │
│   agent-loop/            task agent & tool executor          │
│   nova-*.cjs             gateway, memory, persona, vision    │
│   skills/, prompts/      capability packs & system prompts   │
├──────────────────────────────────────────────────────────────┤
│ Renderer (Vite + three.js)                                   │
│   character/             VRM driver, emote controller,       │
│                          motion library, scene director      │
│   pet-app.js             desktop body window                 │
│   chat / control panels  chat, settings, permissions         │
├──────────────────────────────────────────────────────────────┤
│ Local runtime (Python)                                       │
│   ASR · TTS · wake-word · web/search runtime                 │
└──────────────────────────────────────────────────────────────┘
```

- **Character runtime** — the model never animates the avatar directly. It emits a semantic `persona_surface`, and the renderer maps it to motion, expression, gaze and idle behaviour.
- **Tool layer** — every capability (files, shell, email, browser, computer, vision) is a contract with permissions, limits and an audit record.
- **Memory** — hybrid lexical + embedding retrieval over a local ledger, with a curator that decides what is worth keeping.

Evaluate the runtime yourself with the bundled harness:

```bash
pnpm test:production      # production closure
pnpm nova:smoke-gateway   # gateway smoke
pnpm nova:tool-doctor     # tool surface diagnostics
```

## Privacy

Nova's eyes are on a leash:

| Capability | Default |
| :--- | :--- |
| Screen capture | region-scoped, per-request |
| File access | boundary-enforced to folders you grant |
| Shell commands | approval-gated, auditable |
| Microphone / audio | local by default, never uploaded unless you choose a hosted model |
| Memory | on disk, in a folder you pick |

## Project status

| | |
| :--- | :--- |
| **Stable** | Desktop avatar, chat, voice, memory, file/code/computer tools, installers for 3 platforms |
| **In progress** | Longer-horizon task reliability, plugin ecosystem, cross-device sessions |
| **Not supported** | Mobile clients, multi-user servers |

## Credits & licence

Nova is a rebranded, extended derivative of the open-source
[AILIS](https://github.com/haowenGuo/AILIS) project (MIT). The original
copyright notice is preserved in [LICENSE](LICENSE); details of every change
are listed in [NOTICE.md](NOTICE.md).

- Character model, expression set, logo and website art: original work for Nova.
- Motion clips in `Resources/VRMA_MotionPack`: third-party VRMA, see the Readme files inside.
- All dependencies keep their own licences.

**MIT** © 2026 Nova Team

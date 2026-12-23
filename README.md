<div align="center">
  <img src="icons/icon128.png" alt="Nyx Spotify Ad Blocker Logo" width="96" height="96" />
  <h1>Nyx Spotify Ad Blocker</h1>
  <p><strong>A lightweight, privacy-first Manifest V3 extension that eliminates audio and visual ads on Spotify Web Player.</strong></p>

  <p>
    <a href="https://github.com/Erfan-Fazeli/nyx-spotify-ad-blocker/releases/latest">
      <img src="https://img.shields.io/github/v/release/Erfan-Fazeli/nyx-spotify-ad-blocker?style=flat-square&color=059669" alt="Latest Release" />
    </a>
    <img src="https://img.shields.io/badge/Manifest-V3-34d399?style=flat-square" alt="Manifest V3" />
    <img src="https://img.shields.io/badge/Browser-Chromium-0f172a?style=flat-square&logo=googlechrome&logoColor=white" alt="Chromium Browsers" />
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License" />
    </a>
  </p>
</div>

---

## Overview

**Nyx Spotify Ad Blocker** removes intrusive audio commercials, banner ads, and upgrade prompts from the [Spotify Web Player](https://open.spotify.com). Instead of crudely blocking ad audio streams—which can cause the player to stall or hang—Nyx intercepts ad audio requests at the network level using Chrome's native `declarativeNetRequest` API and seamlessly redirects them to a local silent audio track (`silence.mp3`).

## Features

- **Seamless Audio Ad Bypass** — Redirects Spotify ad audio endpoints (`adstudio-assets.scdn.co/mp3/`, `/mp3-ad/`, `/audio-ad/`) to a bundled silent track so playback continues smoothly without freezing.
- **Ad Domain Blocking** — Blocks ad delivery, scripts, and tracking pings from `ads.spotify.com`.
- **Clean, Distraction-Free UI** — Injects lightweight CSS at `document_start` to hide billboard ads, leaderboards, ad slot containers, and upgrade buttons.
- **One-Click Pause / Resume** — Toggle ad blocking anytime from the dark-themed popup menu. Displays an `OFF` badge on the toolbar icon when paused and remembers your preference across browser restarts.
- **Zero Overhead & Privacy-First** — Built on Manifest V3 with declarative network rules, no external servers, no telemetry, and minimal permissions.

## Supported Browsers

Works on any Chromium-based desktop browser that supports Manifest V3 extensions:

- Google Chrome
- Microsoft Edge
- Brave
- Opera / Opera GX
- Vivaldi
- Arc

## Installation

### Option 1: Install from GitHub Releases (Recommended)

1. Download the latest `.zip` package from the [**Releases**](https://github.com/Erfan-Fazeli/nyx-spotify-ad-blocker/releases/latest) page (e.g., `nyx-spotify-ad-blocker-v0.0.2.zip`).
2. Extract the downloaded `.zip` file to a permanent folder on your computer (do not delete this folder after installing).
3. Open your browser's extensions page:
   - **Chrome:** `chrome://extensions/`
   - **Edge:** `edge://extensions/`
   - **Brave:** `brave://extensions/`
   - **Opera:** `opera://extensions/`
   - **Vivaldi:** `vivaldi://extensions/`
4. Enable **Developer mode** using the toggle in the top-right corner.
5. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
6. Open [open.spotify.com](https://open.spotify.com) (or refresh it if already open) and enjoy uninterrupted music.

### Option 2: Install from Source

```bash
git clone https://github.com/Erfan-Fazeli/nyx-spotify-ad-blocker.git
```

Then follow steps 3–6 above, selecting the cloned `nyx-spotify-ad-blocker` directory when clicking **Load unpacked**.

## Usage

1. Pin **Nyx Spotify Ad Blocker** to your browser toolbar for quick access.
2. Ad blocking is **Active** by default as soon as the extension is installed.
3. Click the extension icon to open the popup and toggle between **Pause** and **Resume**.
   - **Active:** Ruleset is enabled and no badge is shown.
   - **Paused:** Ruleset is disabled and the icon displays an `OFF` badge.

## How It Works

Nyx combines three lightweight mechanisms:

1. **Declarative Network Rules (`rules.json`)** — Uses Chrome's `declarativeNetRequest` API (`ad_redirect_rules` ruleset) to:
   - Redirect audio ad requests matching `||adstudio-assets.scdn.co/mp3/`, `/mp3-ad/`, and `/audio-ad/` to the local `/silence.mp3` resource.
   - Block ad and tracking requests to `ads.spotify.com`.
2. **Cosmetic Filtering (`styles.css`)** — Injected into `open.spotify.com` at `document_start` to hide ad containers (`ad-slot-container`, `billboard-ad`, `hpto-parent-container`, `leaderboard-ad`) and the `upgrade-button`.
3. **State Management (`background.js`, `popup.html`, `popup.js`)** — A Manifest V3 service worker synchronizes the enabled/paused state with `chrome.storage.local`, updates the active ruleset, and manages the toolbar badge.

## Project Structure

```text
nyx-spotify-ad-blocker/
├── icons/
│   ├── icon.svg          # Vector icon used in the popup UI
│   ├── icon16.png        # 16x16 toolbar icon
│   ├── icon48.png        # 48x48 extensions page icon
│   └── icon128.png       # 128x128 store / high-DPI icon
├── background.js         # MV3 service worker for state & ruleset toggling
├── manifest.json         # Extension manifest (Manifest V3)
├── popup.html            # Popup UI markup and styling
├── popup.js              # Popup state rendering and toggle handler
├── rules.json            # declarativeNetRequest redirect & block rules
├── silence.mp3           # Local silent audio file used to replace audio ads
├── styles.css            # Content script CSS to hide visual ad elements
├── LICENSE               # MIT License
└── README.md             # Project documentation
```

## Permissions Explained

| Permission / Host | Purpose |
| :--- | :--- |
| `declarativeNetRequest` | Redirects ad audio streams to `silence.mp3` and blocks `ads.spotify.com` natively without reading page traffic. |
| `storage` | Saves your Active / Paused toggle preference locally via `chrome.storage.local`. |
| `*://*.spotify.com/*` | Applies cosmetic ad-hiding styles on `open.spotify.com` and blocks `ads.spotify.com`. |
| `*://*.scdn.co/*` | Intercepts and redirects ad audio assets served from Spotify's CDN (`adstudio-assets.scdn.co`). |

## Disclaimer

This project is provided for educational and personal use only. It is not affiliated with, endorsed by, or connected to Spotify AB. Please consider supporting your favorite artists and subscribing to Spotify Premium if you are able to do so.

## License

This project is licensed under the [MIT License](LICENSE).

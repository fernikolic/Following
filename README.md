# X Default to Following

A tiny Chrome extension that automatically switches X/Twitter to the **Following** tab so you never land on "For You."

## How It Works

1. **Trigger** — The extension activates when you visit `x.com` or `twitter.com`.
2. **Detect** — It finds the "Following" tab using accessible DOM attributes (`[role="tab"]`, `aria-selected`).
3. **Switch** — If "Following" isn't already active, it clicks it for you.

Uses both a polling interval and a `MutationObserver` to handle React's deferred rendering reliably.

## Install

1. Clone or download this repo.
2. Open Chrome → `chrome://extensions/`.
3. Toggle **Developer mode** ON (top-right).
4. Click **Load unpacked** → select this folder.
5. Open [x.com](https://x.com) — you'll land on **Following** automatically.

## Files

| File | Purpose |
|---|---|
| `manifest.json` | Extension config (Manifest V3) |
| `content.js` | Content script that finds and clicks the Following tab |

## License

[MIT](LICENSE) — do whatever you want with it.

# Changelog

## Unreleased

- Fixed GitHub Pages deployment to publish the compiled Vite artifact instead of raw Sass source. Added static-host and live-site smoke checks for visible flowers and working controls.

- Added clean directory URLs (`/` and `/flowers/`), updated navigation, and retained legacy HTML links through redirects.

- Fixed Replay bloom after the initial flowers finish growing, including replay while paused. Restart the full CSS animation sequence and retain keyboard focus.
- Added completed-bloom regression coverage in Chromium and WebKit.

## 2.0.0 — 2026-10-22

- Redesigned the invitation with warm stationery artwork, responsive typography, and a clear flower reveal link.
- Preserved the original animated flowers inside a dedicated garden with a love note, back navigation, pause/resume, and replay.
- Added native HTML semantics, visible keyboard focus, reduced-motion handling, descriptive page metadata, and a JavaScript-independent gift.
- Replaced external font loading and stale compiled CSS/maps with local styles and a reproducible Vite/Sass build.
- Added HTML/format checks, Chromium/WebKit journey and accessibility tests, CI, documentation, and automatic local commit instructions.

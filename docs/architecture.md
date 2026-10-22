# Architecture

This app is deliberately a static, two-page gift. HTML owns content and navigation; CSS owns the visual experience. A component framework, router, database, and account system would add maintenance without supporting the gift journey.

## Source boundaries

- `index.html`: invitation and local SVG stationery illustration. The illustration is decorative and hidden from assistive technology.
- `flowers/index.html`: love note and original flower markup. The artwork is exposed as one named image rather than hundreds of decorative elements.
- `css/style.css`: shared typography, layout, stationery, controls, and responsive/reduced-motion overrides.
- `scss/main.scss`: original procedural flower artwork. Edit this source rather than committing compiled copies.
- `main.js`: pause/resume and replay. Controls start hidden and become available only when JavaScript initializes. Motion preferences apply in CSS even without JavaScript.
- `flower.html`: compatibility redirect for old gift links, with a no-JavaScript fallback.
- `canonical-path.js`: normalizes explicit index filenames to directory URLs and preserves queries and fragments in JavaScript redirects.
- `vite.config.js`: invitation, gift, and legacy redirect build entries with a relative asset base.

The flower garden clips artwork inside its own visual frame, while page content can scroll normally. Container-relative units scale the bouquet to the garden width; page breakpoints adjust the artwork for small screens. Preserve the existing transform hierarchy when adjusting stems or leaves.

Pause uses a garden class and `animation-play-state`. Replay briefly applies an `is-restarting` class that disables all garden animations, flushes layout, then removes the reset and paused classes. This recreates the full CSS animation sequence, including completed one-shot effects that are absent from `getAnimations()`, while preserving focus and element identity. Reduced motion disables animations and hides unnecessary motion controls, including when the preference changes during a visit.

Vite compiles Sass and fingerprints bundled assets. Its [multi-page build documentation](https://vite.dev/guide/build#multi-page-app) explains the build structure. `dist/` is disposable output. Runtime assets are local; browser automation and build tools are development dependencies only.

## Scope

Keep the affectionate copy generic unless the owner supplies personalization. New features should serve the short invitation-to-gift journey. Sharing integrations, tracking, accounts, and persistence require a separate product need.

## Clean paths

Use relative directory links: `./` for the invitation home, `flowers/` for the gift, and `../` to return from the gift. The resulting public URLs are `/` and `/flowers/`, or the same paths below a deployment subdirectory. Directory indexes let direct navigation and refresh work on ordinary static hosts without SPA rewrite rules. Old `/flower.html` links remain valid via the redirect entry. Without JavaScript, a meta refresh follows that legacy link; explicit `index.html` URLs remain usable but retain the filename. Production hosts may use server-side permanent redirects for the legacy URLs if desired.

## GitHub Pages deployment

`.github/workflows/verify.yml` verifies the production build before uploading `dist/` as a Pages artifact. Its deployment job runs only for the default branch and uses the `github-pages` environment with scoped Pages/OIDC permissions. Repository Pages settings must select GitHub Actions; the legacy source publishes raw HTML and Sass without Vite compilation.

`scripts/check-pages.js` checks the actual rendered flower geometry, compiled stylesheet types, navigation, direct reloads, completed-bloom replay, pause/resume, reduced motion, mobile overflow, and JavaScript-disabled artwork. Without an argument it serves `dist/` under `/open-me/` with a plain static file server. With a URL argument it checks the live website. This catches a missing artwork stylesheet that merely checking the garden container's accessible label would miss.

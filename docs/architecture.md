# Architecture

This app is deliberately a static, two-page gift. HTML owns content and navigation; CSS owns the visual experience. A component framework, router, database, and account system would add maintenance without supporting the gift journey.

## Source boundaries

- `index.html`: invitation and local SVG stationery illustration. The illustration is decorative and hidden from assistive technology.
- `flower.html`: love note and original flower markup. The artwork is exposed as one named image rather than hundreds of decorative elements.
- `css/style.css`: shared typography, layout, stationery, controls, and responsive/reduced-motion overrides.
- `scss/main.scss`: original procedural flower artwork. Edit this source rather than committing compiled copies.
- `main.js`: pause/resume and replay. Controls start hidden and become available only when JavaScript initializes. Motion preferences apply in CSS even without JavaScript.
- `vite.config.js`: both HTML build entries and relative asset base.

The flower garden clips artwork inside its own visual frame, while page content can scroll normally. Container-relative units scale the bouquet to the garden width; page breakpoints adjust the artwork for small screens. Preserve the existing transform hierarchy when adjusting stems or leaves.

Pause uses a garden class and `animation-play-state`. Replay briefly applies an `is-restarting` class that disables all garden animations, flushes layout, then removes the reset and paused classes. This recreates the full CSS animation sequence, including completed one-shot effects that are absent from `getAnimations()`, while preserving focus and element identity. Reduced motion disables animations and hides unnecessary motion controls, including when the preference changes during a visit.

Vite compiles Sass and fingerprints bundled assets. Its [multi-page build documentation](https://vite.dev/guide/build#multi-page-app) explains the build structure. `dist/` is disposable output. Runtime assets are local; browser automation and build tools are development dependencies only.

## Scope

Keep the affectionate copy generic unless the owner supplies personalization. New features should serve the short invitation-to-gift journey. Sharing integrations, tracking, accounts, and persistence require a separate product need.

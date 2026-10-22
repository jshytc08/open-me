# Verification and accessibility

## Automated checks

`npm run check` runs HTML validation, repository formatting, production compilation, and Playwright tests against the production preview. Browser tests cover Chromium and WebKit, invitation navigation using Enter, back navigation, pause/resume state, replay after completed blooms (running and paused), JavaScript errors, live reduced-motion changes, and a JavaScript-disabled gift page. Layouts at 320, 390, 768, and 1440 CSS pixels are checked for horizontal overflow and axe accessibility violations.

Axe catches a useful subset of accessibility problems; it cannot establish complete accessibility or assess the emotional quality of the experience. WebKit automation is useful Safari-engine coverage, but does not replace a real iPhone or macOS Safari check.

## Manual acceptance checks

For changes to either page:

1. Inspect both pages at phone and desktop widths, including short landscape windows and zoomed text. Content and controls must remain reachable by scrolling.
2. Tab through links and buttons. Focus must be clearly visible, labels understandable, and Enter/Space work according to native control behavior.
3. Open the gift, pause, resume, and replay. Pausing should stop the artwork; replay should restart the bloom without moving keyboard focus.
4. Enable reduced motion before loading and during a visit. The bouquet and message must remain visible with no animation.
5. Disable JavaScript. The invitation link and gift artwork must still work; inert controls must remain hidden.
6. Check the console and network for errors and missing assets. Preview production output rather than relying solely on the development server.

The garden has one accessible image description. Text remains separate from artwork, native links handle navigation, and native buttons expose pause state with `aria-pressed`. System fonts avoid external font requests. All interactive controls have visible focus indicators and generous touch targets.

## Supported baseline

Use current Chromium, Firefox, and Safari. Automated coverage is Chromium and WebKit; Firefox and physical devices need manual follow-up when available. This project requires no user data and stores nothing in the browser.

## Latest verification � 2026-10-22

HTML validation, formatting, and production build passed. All 14 Playwright cases passed across Chromium and WebKit, including axe scans at four viewport widths. Desktop and mobile screenshots were inspected, including a 320px invitation and a reduced-motion bouquet. An initial clipping defect was corrected by scaling artwork to its container. Physical device, screen reader, and Firefox checks were not performed.

## Replay regression — 2026-10-22

The original replay only reset currently active animations, so completed one-shot growth effects did not restart. Regression cases finish the initial growth effects, replay twice, and verify that stems shrink and growth animations restart in both running and paused states while keyboard focus stays on Replay. All 18 Chromium/WebKit cases pass after the fix. The naturally completed bloom was also replayed and inspected at desktop and mobile widths. Physical-device testing remains unverified.

## Clean routes — 2026-10-22

All 22 Chromium/WebKit cases passed, including clean-path navigation, direct reloads, legacy HTML redirects, query/fragment preservation, and the no-JavaScript legacy flower redirect. A separate static server verified the built app mounted under `/gift/`, including asset loading and navigation with no SPA fallback. The mobile flower layout was visually inspected after the route move.

## GitHub Pages deployment regression — 2026-10-22

The public Pages site served the repository root using legacy branch publishing. Its flower stylesheet was returned as `text/x-scss`, leaving stems at zero height despite the surrounding UI and controls loading. The new `npm run test:pages -- https://jshytc08.github.io/open-me/` reproduced that failure; checking the garden's accessible image alone had missed it.

All 22 Chromium/WebKit cases and the new local Pages smoke check pass against the compiled build. The smoke check serves `dist/` under `/open-me/` without Vite or SPA fallbacks, checks actual stem geometry and stylesheet types, and exercises navigation, reload, pause/resume, completed-bloom replay, reduced motion, mobile layout, and JavaScript-disabled artwork. After publishing, the workflow runs the same smoke check against its live deployment URL. Changing the repository Pages source to GitHub Actions is required for the workflow to serve the compiled artifact.

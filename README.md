# Open me

A small digital love note: open an invitation and discover an animated flower garden. The original CSS flower artwork is preserved in a responsive, accessible two-page experience.

## Run locally

Use Node.js 22.12+ (Node 24 recommended) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Both pages must be served through Vite; opening source HTML directly does not compile Sass.

## Verify

```sh
npx playwright install chromium webkit
npm run check
```

On Linux, install browser dependencies with `npx playwright install --with-deps chromium webkit`. Checks validate HTML, formatting, the production build, and browser behavior. CI runs the same workflow, including a strict static-host smoke check below `/open-me/`. See [verification](docs/verification.md) for manual checks and limitations.

## Build and host

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` to any static host. The invitation lives at `/` and the gift at `/flowers/`. Both directory indexes are build entries; relative asset paths support subdirectory hosting. The old `/flower.html` redirects to the gift, and explicit `index.html` URLs normalize to their directory when JavaScript is enabled. Configure the host to serve directory indexes (standard static hosting behavior). No backend, account, environment variables, analytics, or external font service is required. Building does not publish anything.

## GitHub Pages

Use **Settings → Pages → Build and deployment → Source → GitHub Actions**. The verification workflow builds the app, tests it, uploads only `dist/`, and deploys the verified artifact on pushes to the default branch. Pull requests run checks without publishing. A live smoke check runs after deployment and fails the workflow if the flowers, asset types, routes, or animation controls break.

The live URLs are [For My Love](https://jshytc08.github.io/open-me/) and [flowers](https://jshytc08.github.io/open-me/flowers/). Keep Vite's relative asset base so the repository prefix works on every page.

**Publish the compiled build.** Publishing the repository root through the legacy branch/Jekyll source serves `scss/main.scss` as Sass rather than browser CSS, which makes the artwork disappear. Source files are for development; only `dist/` is the deployable website.

To check the built artifact locally or inspect the live deployment:

```sh
npm run build
npm run test:pages
npm run test:pages -- https://jshytc08.github.io/open-me/
```

The local smoke check uses a plain file server without Vite transformations or SPA fallbacks. The live check is read-only; running it does not deploy anything. See [GitHub's workflow deployment documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) for Pages permissions and environments.

## Make it yours

Edit the greeting in `index.html` and love note in `flowers/index.html`. Keep page titles and descriptions consistent with your text. Shared visual styles live in `css/style.css`; the original flower artwork lives in `scss/main.scss`. `main.js` progressively adds flower controls. Keep any existing artwork attribution when adapting the project; the imported repository did not include a license or author attribution, so this update makes no new ownership or licensing claims.

## Documentation

- [Architecture](docs/architecture.md): page boundaries, styles, and animation decisions.
- [Accessibility and verification](docs/verification.md): checks, acceptance criteria, and limitations.
- [Agent instructions](AGENTS.md): maintenance and automatic local commits.
- [Changelog](CHANGELOG.md): changes by release.

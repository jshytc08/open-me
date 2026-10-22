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

On Linux, install browser dependencies with `npx playwright install --with-deps chromium webkit`. Checks validate HTML, formatting, the production build, and browser behavior. CI runs the same workflow. See [verification](docs/verification.md) for manual checks and limitations.

## Build and host

```sh
npm run build
npm run preview
```

Deploy the contents of `dist/` to any static host. Both `index.html` and `flower.html` are build entries; relative asset paths support subdirectory hosting. No backend, account, environment variables, analytics, or external font service is required. Building does not publish anything.

## Make it yours

Edit the greeting in `index.html` and love note in `flower.html`. Keep page titles and descriptions consistent with your text. Shared visual styles live in `css/style.css`; the original flower artwork lives in `scss/main.scss`. `main.js` progressively adds flower controls. Keep any existing artwork attribution when adapting the project; the imported repository did not include a license or author attribution, so this update makes no new ownership or licensing claims.

## Documentation

- [Architecture](docs/architecture.md): page boundaries, styles, and animation decisions.
- [Accessibility and verification](docs/verification.md): checks, acceptance criteria, and limitations.
- [Agent instructions](AGENTS.md): maintenance and automatic local commits.
- [Changelog](CHANGELOG.md): changes by release.

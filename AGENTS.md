# Open me maintenance

- Preserve the two-page romantic gift journey and original flower artwork. Keep content generic unless the owner supplies recipient details.
- Read `docs/architecture.md` before changing the artwork, animation controls, or build boundaries. Read `docs/verification.md` for interface verification criteria.
- Edit flower styles in `scss/main.scss`; Vite generates deployment assets in `dist/`. Keep generated output, dependencies, test reports, and secrets outside Git.
- Keep navigation usable without JavaScript. Honor reduced motion, keyboard access, readable contrast, and 320px layouts.

## Automatic local commits

- After completing an authorized task, automatically commit its relevant local changes, including documentation and assets, without requesting another confirmation.
- Run `npm run check` before committing. All checks must succeed; fix failures and known blocking defects before committing. For interface changes, perform the manual checks in `docs/verification.md` and report testing limitations honestly.
- Review Git status, the diff, and `git diff --check`; stage only changes belonging to the authorized work. Inspect the staged diff before committing and preserve unrelated user changes.
- Respect `.gitignore`. Keep credentials, environment secrets, dependency directories, generated output, and test reports outside the commit.
- Use a concise descriptive commit message and the existing configured Git identity. If no relevant changes remain, skip the commit. If identity is missing or Git fails, report the blocker rather than inventing an identity.
- Keep commits local. Pushing, publishing, amending history, and force-pushing require explicit user authorization. Report the commit hash and checks completed.

## Graphify

When the user types `/graphify`, use the installed `~/.codex/skills/graphify/SKILL.md` instructions before doing anything else.

## Project Context

For project status, session history, related work, or "save progress", read the Project Context routing file at `C:/Users/DESKTOP/Documents/Personal Projects/Project Context/AGENTS.md` and follow its route for this workspace. Keep these workspace instructions in effect.

# Working on NEO Arch Portfolio

## Project intent

A Vietnamese architecture/interior portfolio with a premium dark studio aesthetic. Astro static output, TypeScript strict mode, Tailwind CSS 4 through the Vite plugin. Preserve GitHub Pages compatibility and the current visual direction unless the user requests a change.

## Main files

- `src/data/`: typed project, journal, image and site content.
- `src/content/`: JSON content edited by Sveltia CMS. Update these files for content changes; `src/data/` now contains validated readers.
- `src/cms/`: field configuration and pre-save validation. Keep field names aligned with `src/lib/content-schema.ts`.
- `src/components/`: reusable Astro UI; `Picture.astro` manages local responsive assets.
- `src/layouts/Layout.astro`: page shell and SEO.
- `src/styles/global.css`: design tokens, component styles and breakpoints.
- `src/lib/paths.ts`: required helper for internal page/asset URLs.
- `scripts/deployment.mjs`: origin and base path resolution.
- `docs/DESIGN_SYSTEM.md`: visual rationale.

## Constraints

- Keep static hosting. Do not introduce server endpoints, secrets or form services without a user request.
- Use `pathFor()` for internal links, public assets, canonical-related paths and navigation. Never hardcode `/images/` or `/du-an/` in rendered URLs.
- Keep real photos and fonts local; update source credits when assets change.
- Preserve the user's original NEO Arch logo in `public/brand/neo-arch-original.png`. Do not replace it with a new wordmark.
- Keep GitHub tokens, OAuth secrets and browser session state out of files and builds. GitHub authorizes CMS writes; hiding the admin route is not access control. The default sign-in method is a repository-scoped GitHub PAT. OAuth requires an explicitly configured authenticator.
- CMS media values are local paths such as `/uploads/photo.jpg`. Public pages must prefix the deployment base exactly once via `mediaURL()` or `pathFor()`.
- Admin routes are noindex and excluded from the public sitemap. Keep the public site static; CMS changes trigger GitHub Pages builds.
- Keep sample content distinguishable from real studio claims. Do not invent clients, awards, team members or performance metrics.
- Contact builds an email draft. Never show a successful-send state when nothing was sent. The `.example` email is deliberately a placeholder.
- Preserve keyboard focus, dialog Escape behavior, native validation and reduced motion.
- `.env` secrets, build output and archives must remain ignored.

## Validation

Run `npm run check`, `npm test`, `npm run build`, `npm run verify:dist` after changes. For routing/deployment changes, also build with `GITHUB_REPOSITORY=example/neo-arch-portfolio` and run `verify:dist` under the same environment. Return to a root-path build for the default local static archive.

Use `npm ci` with the lockfile on a new machine. Regenerate ZIPs with `npm run package` only after successful validation. Source ZIP creation uses an explicit file allowlist; if you add required top-level files/directories, update `scripts/package.mjs`.

## User communication

Prefer Vietnamese for product copy, handoff notes and user-facing explanations. State whether something was actually verified. Do not publish or push to a remote unless the user has requested that action.

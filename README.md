# Interface Lab website

Source of the redesigned interfacelab.pro. Next.js, plain CSS, static export. No cookies, no analytics, no third-party requests.

## Commands

```
npm ci
npm run dev        # local preview
npm run typecheck
npm run build      # static files in out/, marked noindex
SITE_ENV=production npm run build   # launch build, indexable
```

The artwork on Home draws the real length of every page. After changing texts:

```
npm run build
npm run sheets:check   # fails if a page is missing, a count is over 5% off, or /procurement is not the longest page
npm run sheets         # measures out/ again and writes content/sheets.json; then build once more
```

The launch build stops while a fact on the site is still marked as unconfirmed in `content/en/pending.ts`. This is deliberate. It also ends with `sheets:check`.

## Structure

- `content/en/`: all text. Prices and company details live in `shared.ts`, legal statements with sources in `legal-facts.ts`
- `app/`: pages
- `components/`: header, footer, blocks, logo, icons, sample designs, artwork, motion
- `content/sheets.json`: page lengths for the artwork, written by `scripts/sheets.mjs`
- `styles/`: design tokens and CSS
- `lib/`: metadata, structured data, typography

## Publishing

The new site runs on Cloudflare Pages as static files (`wrangler.jsonc`), with a test address at interfacelab.pages.dev. `npm run build`, then `npx wrangler pages deploy --branch main`, uploads `out/`. The normal build is marked noindex; use the launch build only for the real domain.

The live site is served from the root of `main`. Do not merge this branch into `main` as it is: `main` needs the built files from `out/`, not the source.

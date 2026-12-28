# Interface Lab website

Source of the redesigned interfacelab.pro. Next.js, plain CSS, static export. No cookies, no analytics, no third-party requests.

## Commands

```
npm ci
npm run dev        # local preview
npm run typecheck
npm run build      # static files in out/, marked noindex
SITE_ENV=production LAUNCH_CONFIRMED=yes npm run build   # launch build, indexable
```

The artwork on Home draws the real length of every page. Folded text counts too. After changing texts:

```
npm run build
npm run sheets:check   # fails if a page is missing, a count is over 5% off, or /procurement is not the longest page
npm run sheets         # measures out/ again and writes content/sheets.json; then build once more
```

The launch build (`SITE_ENV=production`) makes a site that search engines may index. It stops unless `LAUNCH_CONFIRMED=yes` is set too, so that nobody publishes such a site by accident. Set it on the command line, not in a file.

The launch build also stops while a fact on the site is still marked as unconfirmed in `content/en/pending.ts`. This is deliberate. It ends with `sheets:check`.

## Project switch

Home and Work can show one finished project. It is off by default, and both pages are complete without it.

```
npm run build                                             # without the project
SHOW_PROJECT=yes npm run build                            # with it, for review
SITE_ENV=production LAUNCH_CONFIRMED=yes SHOW_PROJECT=yes PROJECT_CONFIRMED=yes npm run build   # launch build with it
```

A launch build with `SHOW_PROJECT=yes` stops unless `PROJECT_CONFIRMED=yes` is set too. Set them on the command line, not in a file. Text and pictures are in `private/project/`, which `.gitignore` excludes: never add it to the repository. A copy without that folder builds normally with the switch off. With the switch off and the folder present, the build searches `out/` and `public/` for the project's words and stops if it finds one. Run `npm run sheets` after changing the switch, then build once more. See `lib/project.ts` and `scripts/project.mjs`.

## Structure

- `content/en/`: all text. Prices and company details live in `shared.ts`, legal statements with sources in `legal-facts.ts`
- `app/`: pages
- `components/`: header, footer, blocks, folds (`Fold.tsx`), logo, icons, project pictures, artwork, motion
- `components/artwork/`: the sheets on Home, Work and Contact, drawn from the real page lengths
- `components/Picture.tsx`, `public/pictures/`: rendered sheets for the five services, the three offers, the five steps and About, in several sizes as AVIF and WebP
- `public/documents/`: rendered pictures of the four documents on Home, each in three sizes as AVIF and WebP. Their titles are part of the picture
- `content/<language>/`: the same text in German, French, Spanish, Italian, Dutch and Polish. `content/pictures.json` holds the words printed in the pictures; each language has its own `public/documents/<language>/`, `public/pictures/hero-<language>-*` and `public/og-image-<language>.png`
- `content/sheets.json`: page lengths for the artwork, written by `scripts/sheets.mjs`
- `styles/`: design tokens and CSS
- `lib/`: metadata, structured data, typography

## Languages

English has no prefix, the others do: `/de/pricing/`. Every translation is reviewed before it goes live, so a launch build contains only English and the languages you name. All six are live:

```bash
LANGUAGES_LIVE=de,fr,es,it,nl,pl SITE_ENV=production LAUNCH_CONFIRMED=yes npm run build
```

Without `LANGUAGES_LIVE` the launch build is English only and has no language button. Every other build shows all languages. `node scripts/translations.mjs de fr` compares translations with English, `node scripts/reader-files.mjs <folder> de fr` writes the files for native readers.

Once a second language is live, `/` opens in the visitor's language: first by browser language, then by country (`scripts/visitor-language.mjs`). It sets no cookie, never redirects search engines, and leaves people in English who chose it with the button. All other addresses stay as they are.

## Publishing

The site runs on Cloudflare Pages as static files (`wrangler.jsonc`), project `interfacelab`, on interfacelab.pro. The domain's DNS is on Cloudflare too; email stays with Hostinger, so leave the MX, TXT, `_domainkey`, `autoconfig` and `autodiscover` records as they are, set to "DNS only".

To publish, make the launch build and upload it:

```bash
LANGUAGES_LIVE=de,fr,es,it,nl,pl SITE_ENV=production LAUNCH_CONFIRMED=yes npm run build
npx wrangler pages deploy --branch main
```

`--branch main` means the live site. The normal `npm run build` is marked noindex, so never upload it with `--branch main`. To look at a test version, use another name, such as `--branch preview`; it gets its own address.

The `main` branch in this repository still holds the old site. It is kept as a way back.

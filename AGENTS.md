# AGENTS.md

Guidance for AI coding agents (and humans) working in this repository.

## What this is

A React 19 + Vite + Tailwind CSS 4 app that generates quotes, payment requests and receipts as printable PDFs. Bilingual (es / en). No backend, no database.

## Commands

```bash
npm run dev     # local dev server
npm run lint    # ESLint — must pass
npm test        # Vitest — must pass
npm run build   # production build — must pass
```

Run lint, tests and build before committing. CI runs the same three.

## Structure

- `src/lib/` — pure functions (formatting, totals, `calcularPago`, file name). No React. Add tests next to them.
- `src/data/` — catalog, modes and initial values as data.
- `src/i18n/` — `translations.js` (UI strings, `T.es` / `T.en`) and `lang.js` (`useLang`, `tx`, `detectLang`).
- `src/components/` — presentation. `Documento` and `documento/*` only receive props.

## Conventions

- Every user-visible string goes in `src/i18n/translations.js` in **both** languages. Catalog and sample data use `{ es, en }` objects resolved with `tx(value, lang)`. Text typed by the user stays a plain string.
- Money and dates go through `fmt$(value, lang)` and `fmtDate(iso, lang)`.
- Code identifiers and comments are in Spanish (existing style); keep that for consistency.
- Keep logic out of components; put it in `src/lib` with a test.

## Never commit real data

Real issuer data (bank details, tax ID, phone, email) and any real client names, links or prices live only in the git-ignored `.env.local`. The committed code, README, screenshots and sample PDF must use fictional data. To produce screenshots or the sample PDF, build **without** `.env.local`. Before committing, scan the staged diff for real values.

## Brand

`public/logotipo-cropped.svg` and the Catálisis brand are not covered by the MIT license.

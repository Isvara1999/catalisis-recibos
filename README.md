# Catálisis – Quote, Payment Request & Receipt Generator

🇬🇧 English · [🇦🇷 Español](README.es.md)

[![CI](https://github.com/Isvara1999/catalisis-recibos/actions/workflows/ci.yml/badge.svg)](https://github.com/Isvara1999/catalisis-recibos/actions/workflows/ci.yml)

A small web app I use with my freelance clients (web development and video production) to quote, request payment and confirm payment, all from the same form. The output is a clean, branded PDF. The app is **bilingual (Spanish / English)** and works on phones.

**Live demo:** https://catalisis-recibos.netlify.app

> Names, emails, prices and bank details in the demo and in the code are fictional. The real issuer data is loaded from environment variables and is not in this repository.

![App screenshot](docs/captura.png)

Sample output: [`docs/ejemplo-presupuesto.pdf`](docs/ejemplo-presupuesto.pdf) (a quote generated with the demo's fictional data).

## Why I built it

I quote small projects all the time, and the slow part was never the work: it was producing a document that looked professional and that always told the client where things stood. I built this to:

- **Speed up quoting.** Pick services from a catalog, tweak scope and prices, export a PDF in minutes.
- **Show the state of a deal at a glance.** The same document becomes a *quote*, a *payment request* or a *receipt*, and it shows clearly when something is **paid**, **pending**, or **only partially paid** (with the remaining balance).
- **Look more formal and tidy.** Same layout, numbering (`CAT-005`) and file naming every time.
- **Keep a paper trail.** Every PDF is numbered and named after the client and date, so past documents are easy to find.

> Honest scope: there is no database. The "record" is the set of numbered PDFs. Saving drafts and auto-numbering are on the roadmap below.

## How AI was used

AI (Claude) helped me with the **design and the structure** of the code. The decisions about *how to make the quoting process faster* (what a quote must contain, the paid / pending / partial states, the scope and price limits) were mine. Commits made with AI help carry a `Co-Authored-By` trailer.

Day to day I also work in a more agentic way, through chat: I give the AI the budget, we compare it with the market, check how competitive the prices are, think about the best price for that client and job, and define scope and limits. Then my own experience and judgment decide, and the AI builds the document quickly. That chat workflow is **not code in this repository**; the method is described in [`docs/ai-workflow.md`](docs/ai-workflow.md), with a generic prompt template and no real client or market data.

## Features

- **Three document modes:** quote, payment request (with bank details) and receipt (with QR).
- **Partial payments:** enter the amount paid and the document shows *Partial payment*, the amount paid so far and the **balance due**.
- **Spanish / English** toggle (auto-detected from the browser). Amounts are formatted per language (`$ 1.234,00` vs `ARS 1,234.00`).
- **Responsive:** the editor stacks under the document on phones and tablets.
- Service catalog by groups: *options* (the client picks one) or *line items* (they add up to the total).
- Live editing of line items, details and prices next to the document.
- Automatic issue and due dates (15-day validity by default).
- Smart file name when saving the PDF: `Catalisis_Receipt_CAT-005_Client_20261207`.
- Print styles designed for A4, with page breaks that avoid splitting a row.

## Stack

React 19 · Vite · Tailwind CSS 4 · Vitest · ESLint · GitHub Actions · Dependabot

## Run it

```bash
npm install
cp .env.example .env.local   # optional: fill in your own issuer data
npm run dev
```

```bash
npm run lint    # ESLint
npm test        # unit tests with Vitest
npm run build   # production build in dist/
```

## Structure

```
src/
├── components/
│   ├── documento/     # document pieces: header, banner, groups, payment details, footer
│   ├── Documento.jsx  # assembles the document (presentation only, everything arrives as props)
│   ├── Editor.jsx     # side panel with the form
│   ├── TopBar.jsx     # top bar: modes, language and PDF button
│   └── ui.jsx         # shared components and styles
├── config/marca.js    # issuer data (read from environment variables)
├── data/              # service catalog, modes and initial values
├── i18n/              # translations (es / en) and language helpers
├── lib/               # pure functions: formatting, totals, payment status, file name
└── App.jsx            # state and composition
```

## Design decisions

- **Logic separated from the view.** Calculations and formats live in `src/lib` as pure functions without React, so they are easy to test. Document components only receive props.
- **Data outside the code.** The catalog and the modes are data (`src/data`); adding a service or a mode does not touch the components.
- **Bilingual by data.** Texts are `{ es, en }` objects resolved with `tx(value, lang)`. What the user types stays as typed and does not change with the language.
- **Sensitive data in environment variables.** The issuer's bank details, tax ID, phone and email are read from `VITE_*` in `.env.local`, which is git-ignored. Without it the app shows sample data, which is what the demo shows.
- **PDF through the browser print dialog.** It avoids a heavy PDF library: the document has `@media print` styles and the browser does the rest.
- **No global state.** It is a single-screen app; `useState` in `App` is enough.

## Tests and CI

Tests cover currency and date formatting in both languages, totals, the partial-payment logic, the file name, the initial values, and full renders of the app in Spanish and English. On every push and pull request, GitHub Actions runs lint, tests and build. Dependabot keeps dependencies up to date, and `npm audit` is clean.

## Roadmap

- Save drafts in `localStorage` so work is not lost on reload.
- Export and import a document as JSON.
- Automatic document numbering (`CAT-006`, `CAT-007`…).
- Other currencies and VAT.

## License

The code is released under the [MIT](LICENSE) license. The logo and the Catálisis brand (for example `public/logotipo-cropped.svg`) are not covered by that license: they cannot be reused outside this project without permission.

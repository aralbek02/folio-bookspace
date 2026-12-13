# FOLIO — BookSpace

**Final Web Design Project · Topic 6: Digital Recommendation Library — BookSpace**  
**Prepared by:** Қуанышев Аралбек  
**Group:** ИСУ-25-2-2  
**Course:** Introduction to Web Design, Manash Kozybayev North Kazakhstan University, International Campus  
**Instructor:** Semenyuk Vladislav

## Live links

- **GitHub:** `ADD_REAL_PUBLIC_GITHUB_URL_AFTER_PUBLICATION`
- **Vercel:** `ADD_REAL_PUBLIC_VERCEL_URL_AFTER_PUBLICATION`

**Status:** Ready for local setup and agent-assisted publication. These placeholders must be replaced only after the URLs have been tested. No production deployment is claimed in this starter copy.

## Purpose

FOLIO is a calm, editorial-style frontend library where users can discover books, filter by genre, search by author or title, compare items, open accessible book-detail dialogs, and save titles to a reading list. It is a student demonstration product and does not host or distribute copyrighted books.

## Features

- 12 typed book objects in `data/books.ts` (exceeds the required 10).
- Search by title, author, or genre with a no-results state.
- Six genre filters (including All books) and four sorting options.
- Responsive 4-/3-/2-column catalogue and responsive hero.
- Save and remove books from a persistent personal reading list (localStorage; no account needed).
- Accessible native `<dialog>` detail panel with cover, summary and reading motivation.
- Intentionally empty reading-list state, keyboard focus styles, skip link and reduced-motion rules.
- Three or more typed reusable React components: BookCover, BookCard, BookDetailsDialog, ReadingShelf.
- Original CSS-only decorative book covers; no third-party image downloads or attribution uncertainties.

## Technology

Next.js App Router, React, TypeScript, Tailwind CSS, custom CSS, Flexbox, CSS Grid, Lucide React, browser localStorage.

## Local setup

Use Node.js LTS (Node 20.9+). Run inside **this project folder**:

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Important:** The initial ZIP does not contain `package-lock.json` because dependencies could not be fetched in the creation environment. `npm install` will create the lockfile. Keep `package-lock.json` in Git after a successful install; do not commit `node_modules`, `.next`, or `.env` files.

## Manual acceptance checklist

1. Search: type `Austen` then `zzz-nothing`; confirm matching and empty results.
2. Genres: filter Sci-fi, Classics, Philosophy; verify visible titles.
3. Sort: choose rating, title A-Z, newest; check order changes.
4. Details: open a card, press Escape, open again and close using X/backdrop.
5. Reading list: save book, open My shelf, remove book and confirm empty state.
6. Persistence: save book, reload browser, confirm it stays saved (if storage is enabled).
7. Responsive: test widths of 360, 390, 768, 1280 and 1440 pixels; verify no horizontal overflow.
8. Terminal: `npm run typecheck` and `npm run build` must succeed before publication.

## Repository and Vercel

The GitHub repository must be public and include meaningful commits, a README with **real** project links, source files and lockfile. Vercel should import **this Next.js project** (not the standalone preview), use production branch `main`, and have a publicly accessible Ready deployment. Update the report only after verification.

## Originality and data

Book cover concepts are drawn with CSS using a uniform set of typographic elements. Descriptions are brief original editorial summaries, not book excerpts. This educational catalogue contains no sales, payments, accounts, or backend.

© 2026 Қуанышев Аралбек · Academic demonstration project.

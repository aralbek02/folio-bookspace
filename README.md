# FOLIO — BookSpace

**Final Web Design Project · Topic 6: Digital Recommendation Library — BookSpace**  
**Prepared by:** Қуанышев Аралбек  
**Group:** ИСУ-25-2-2  
**Course:** Introduction to Web Design, Manash Kozybayev North Kazakhstan University, International Campus  
**Instructor:** Semenyuk Vladislav

## Live Links

- **Live Production Website (Vercel):** https://folio-bookspace.vercel.app
- **Public Source Repository (GitHub):** https://github.com/aralbek02/folio-bookspace

## Purpose & Target Audience

FOLIO — BookSpace is a calm, editorial-style frontend book discovery library built for students and readers who want to browse curated titles, search by title or author, filter by genre, sort results, inspect accessible book details, and maintain a personal reading shelf without account registration or clutter. It is an academic frontend demonstration and does not host, sell, or distribute copyrighted books.

## Implemented Features

- **12 typed book entries** in `data/books.ts` (`Book` and `BookGenre` TypeScript types), exceeding the required minimum of 10 items.
- **Instant search & empty state:** case-insensitive filtering across title, author, and genre with a clear no-results view (`No stories found.`) and one-click reset (`Show all books`).
- **Six genre filters:** `All books`, `Classics`, `Fiction`, `Adventure`, `Philosophy`, and `Sci-fi` with `aria-pressed` state and no page reloads.
- **Four sorting modes:** `Our picks`, `Highest rated`, `Title A–Z`, and `Newest first`.
- **Accessible native `<dialog>` details view (`BookDetailsDialog`):** displays cover, author, genre, editorial rating, page count, synopsis, takeaway, and save toggle; supports close via `X`, `Escape`, and backdrop light-dismiss (`closedby="any"` with pointer-coordinate fallback), automatic focus return, and `overscroll-behavior: contain`.
- **Personal reading shelf (`ReadingShelf`) & `localStorage` persistence:** add/remove books from cards or the modal without duplicate IDs, live header counters synced across navigation and shelf buttons, `localStorage` persistence (`folio-reading-shelf-v1`) with validation/deduplication and `try/catch` private-mode safety, plus an intentional empty-shelf view.
- **Editorial recommendations & original CSS book covers (`BookCover`):** three highlighted picks (`Start with these.`) and 12 original CSS-only typographic covers with zero external image dependencies.
- **Responsive & accessible UI:** tested across `360px`, `390px`, `768px`, `1280px`, and `1440px` viewports with zero horizontal scrolling, skip-to-main-content link, explicit form labels, WCAG AA contrast, `:focus-visible` outlines, `prefers-reduced-motion`, and `forced-colors` fallbacks.

## Reusable Components

- `components/LibraryApp.tsx` — coordinates search, genre filter, sort order, saved shelf state, `localStorage` hydration, and navigation between Discover and My shelf.
- `components/BookCard.tsx` — typed catalogue card with cover button, bookmark toggle (`aria-pressed`), genre/rating metadata, title button, and author.
- `components/BookCover.tsx` — reusable CSS typographic book jacket component supporting 12 color themes.
- `components/BookDetailsDialog.tsx` — accessible native `<dialog>` detail modal with light-dismiss fallback and reading-list toggle.
- `components/ReadingShelf.tsx` — saved reading list view with item removal, detail trigger, and empty state.

## Technology Stack

Next.js 15 (App Router), React 19, TypeScript 5 (strict mode), Tailwind CSS 3, custom CSS (`app/globals.css`), Flexbox, CSS Grid, Lucide React, and browser `localStorage`. No backend, database, authentication, or payments are required.

## Local Setup & Verification

Prerequisites: **Node.js 20.9+** (verified on Node.js `v22.24.0` LTS and npm `10.9.9`).

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Open http://localhost:3000 in your browser. On Windows, helper scripts `01_INSTALL_AND_BUILD_WINDOWS.cmd` and `02_START_SITE_WINDOWS.cmd` are also included.

## Verified Build & QA Checks

- `npm run typecheck` (`tsc --noEmit`): passed with 0 errors.
- `npm run build` (`next build`, Next.js `15.5.29`): passed with 0 errors; static route `/` prerendered.
- Real-browser QA across `360×800`, `390×844`, `768×1024`, `1280×900`, and `1440×900`: verified all 12 scenarios (catalogue, search & empty state, 6 genre filters, 4 sorts, modal open/save/Escape/X/backdrop & focus return, shelf persistence across reload & empty shelf, keyboard navigation, zero horizontal overflow, and 0 console/network errors).
- Published publicly on GitHub (`main` branch) and deployed automatically to Vercel Production (`Ready`).

## Originality & Academic Scope

Book covers are drawn exclusively with CSS typographic shapes, and synopses are brief original editorial summaries rather than copyrighted book excerpts.

© 2026 Қуанышев Аралбек · ИСУ-25-2-2 · Academic demonstration project.

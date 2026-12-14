# CLAUDE.md

Personal portfolio: React 18, Vite 6, Tailwind 4 (preflight only). One scrolling Home (sections `#work`, `#process`, `#about`, `#contact`) plus `/work` (full catalogue) via a tiny router, no backend; old `/process`, `/about`, `/contact` open Home at that section. Deployed on Vercel from `main` (`vercel.json` rewrites every path to `index.html`).

## Commands

npm only (`package-lock.json`).

- `npm run dev`
- `npm run typecheck`
- `npm run build`
- `npm run cv`: builds `cv/latex/cv.tex` into `public/Nguyen_Tam_Duc_CV.pdf` (needs pdflatex; fails unless one page). Commit the PDF with the source; CI (`.github/workflows/cv.yml`) fails if they differ.

There is no test suite. Verify UI changes in a browser at desktop widths (1280 to 1920). Below 1100px the phone layer applies (`src/styles/mobile.css`); check 390 and 768 too.

## Where things live

- Redesign follows `design.md` (root). Phone layout lives only in `src/styles/mobile.css` (one `@media (max-width: 1099px)`, imported after `theme.css`, overrides only); if a web class is renamed in `theme.css`, update its block there.
- `src/app/router.tsx`: `usePath`, `navigate`, `Link`. `src/app/App.tsx`: route table and page titles.
- `src/app/pages/`: `Home` and `WorkPage`. `src/app/portfolio/`: blocks (`SiteHeader` with scroll spy, `Hero`, `StatsBand`, `WorkSection`, `ProcessSection`, `AboutSection`, `ContactSection`, `PageHeader`, `Footer`).
- `src/app/content/works.ts`: every work (36). To add one, add a line; it shows on `/work`. Private repos have `private: true` and no `source`.
- `src/app/content/portfolioContent.ts`: site info, hero, stats, page titles, process steps, About and Contact content.
- `src/styles/theme.css`: all styling (tokens at the top, one 8px `--space-*` scale). Parallax exists only on `.hero-art` (CSS scroll-driven); report any new parallax to the user.
- Hero artwork is one pre-composed image, `public/hero-art.webp` (portrait, red shape, ring, label), cropped from the 957px-wide concept image, then denoised and upscaled 2x (1914x1156); detail is limited by that source, a higher-resolution original is the real fix.
- CV: source `cv/latex/cv.tex`, the only PDF is `public/Nguyen_Tam_Duc_CV.pdf` (site path `site.cv`, linked from the header and Contact). Google Docs copy of the CV (same text, one A4 page): https://docs.google.com/document/d/1U9fo1P6p3P7JhTswc9iQixdMVqISoVioiOD4Szfv6Hw/edit; it is not generated, so update it by hand when `cv.tex` changes. Keep CV facts in step with `works.ts` and `portfolioContent.ts`.
- Rule from the user: no descriptions unless needed (types are short labels, not sentences).
- Icons: use `lucide-react` only across the app (no custom inline SVG icon sets).
- Color palette (locked): keep the exact tokens in `src/styles/theme.css` (`--canvas: #faf6f5`, `--surface: #fdfcfb`, `--ink: #1b1a1a`, `--ink-2: #625d5b`, `--red: #b90e12`, `--red-deep: #a10f12`, `--red-bright: #e51b23`, `--border: #d8d1ce`).
- Canvas preview board: plan first before implementing; isolate any `<canvas>` renderer behind a clean component + lifecycle/data contract (`init`/`resize`/`dispose`), decoupled from `content/*` and page layout.
- Artwork & image integrity (hard rule): never stretch, upscale past 1:1 native source resolution, crop awkwardly, or distort user artwork/images (e.g., keep `.hero-art` capped at `957x578` with aspect-preserving `width/height: auto`, never `object-fit: cover` zoom when resizing containers).
- Multi-agent coordination: read `.tmb/README.md`, `.tmb/board.md`, and `.tmb/inbox/` before editing shared files (`theme.css`, `mobile.css`, `SiteHeader.tsx`, `Hero.tsx`, `Home.tsx`, `index.html`) and exchange tasks via `.tmb/inbox/*.md`.
- Parallel agents (phone, web, content) coordinate through `.tmb/`: read `.tmb/board.md` and your `.tmb/inbox/<lane>.md` before editing; phone layout lives only in `src/styles/mobile.css`.

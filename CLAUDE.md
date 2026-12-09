# CLAUDE.md

Personal portfolio: React 18, Vite 6, Tailwind 4 (preflight only). One scrolling Home (sections `#work`, `#process`, `#about`, `#contact`) plus `/work` (full catalogue) via a tiny router, no backend; old `/process`, `/about`, `/contact` open Home at that section. Deployed on Vercel from `main` (`vercel.json` rewrites every path to `index.html`).

## Commands

npm only (`package-lock.json`).

- `npm run dev`
- `npm run typecheck`
- `npm run build`

There is no test suite. Verify UI changes in a browser at desktop widths (1280 to 1920). Phone layout is deferred by the user (web first); `body` has `min-width: 1100px`.

## Where things live

- Redesign follows `design.md` (root). Phone layout is deferred by the user (web first).
- `src/app/router.tsx`: `usePath`, `navigate`, `Link`. `src/app/App.tsx`: route table and page titles.
- `src/app/pages/`: `Home` and `WorkPage`. `src/app/portfolio/`: blocks (`SiteHeader` with scroll spy, `Hero`, `StatsBand`, `WorkSection`, `ProcessSection`, `AboutSection`, `ContactSection`, `PageHeader`, `Footer`).
- `src/app/content/works.ts`: every work (36). To add one, add a line; it shows on `/work`. Private repos have `private: true` and no `source`.
- `src/app/content/portfolioContent.ts`: site info, hero, stats, page titles, process steps, About and Contact content.
- `src/styles/theme.css`: all styling (tokens at the top, one 8px `--space-*` scale). Parallax exists only on `.hero-art` (CSS scroll-driven); report any new parallax to the user.
- Hero artwork is one pre-composed image, `public/hero-art.webp` (portrait, red shape, ring, label), cropped from the 957px-wide concept image, then denoised and upscaled 2x (1914x1156); detail is limited by that source, a higher-resolution original is the real fix.
- Rule from the user: no descriptions unless needed (types are short labels, not sentences).

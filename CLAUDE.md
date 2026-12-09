# CLAUDE.md

Single-page personal portfolio: React 18, Vite 6, Tailwind 4, GSAP. One route, no backend. Deployed on Vercel.

## Commands

npm only (`package-lock.json`).

- `npm run dev`
- `npm run typecheck`
- `npm run build`

There is no test suite. Verify UI changes in a browser, desktop and below 980px.

## Where things live

- Redesign follows `design.md` (root), one desktop frame at a time. Built: Home. Pending: Process, About, Contact (their nav items are disabled).
- `src/app/App.tsx`: Home = `SiteHeader`, `Hero`, `StatsBand`, `WorkSection`.
- `src/app/portfolio/`: one component per block.
- `src/app/content/portfolioContent.ts`: all Home text and project data; `processSteps`, `stackLayers`, contact and footer content are kept for the pending frames.
- `src/styles/theme.css`: all styling (tokens at the top).
- Hero artwork is one pre-composed image, `public/hero-art.webp` (portrait, red shape, ring, label), cropped from the concept image at 957x578; it is soft above ~1000px wide.

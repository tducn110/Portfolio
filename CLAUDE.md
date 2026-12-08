# CLAUDE.md

Single-page personal portfolio: React 18, Vite 6, Tailwind 4, GSAP. One route, no backend. Deployed on Vercel.

## Commands

npm only (`package-lock.json`).

- `npm run dev`
- `npm run typecheck`
- `npm run build`

There is no test suite. Verify UI changes in a browser, desktop and below 980px.

## Where things live

- `src/app/App.tsx`: section order, in four groups: About (Hero, Origin), Projects, How I work (Process, StackArchitecture), Contact (with Footer).
- `src/app/portfolio/`: one component per section; `shared.tsx` has `SectionHeader`, `scrollToTarget`, `motionAttr`.
- `src/app/content/portfolioContent.ts`: text and project data. Some strings are still hardcoded in section components.
- `src/app/hooks/usePortfolioMotion.ts`: all scroll and entrance animation.
- `src/styles/theme.css`: nearly all styling, one large file.

## Coupling to check when moving or renaming UI

- Animations select by `data-motion` attributes and by the classes `.hero-section`, `.hero-facts`, `.data-flow`, `.capability-strip`, `.site-header`.
- Section ids are repeated in `navLinks` (content file; Footer and BootScreen derive from it), `Nav.tsx` and hero hrefs.

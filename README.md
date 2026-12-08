# Nguyen Tam Duc — Portfolio

Single-page personal portfolio built with React, Vite, Tailwind CSS and GSAP.

## Scripts

- `npm install` — install dependencies (npm is the only supported package manager; the lockfile is `package-lock.json`).
- `npm run dev` — start the development server.
- `npm run build` — build the static site into `dist/`.
- `npm run typecheck` — run TypeScript without emitting files.

## Structure

- `index.html` — page shell, title, favicon, font links.
- `src/main.tsx` — mounts the app.
- `src/app/App.tsx` — page layout and section order.
- `src/app/portfolio/` — one component per section (Hero, Projects, Process, Contact, and so on), grouped in the UI as About, Projects, How I work and Contact.
- `src/app/content/portfolioContent.ts` — all text and project data. Edit content here.
- `src/app/hooks/usePortfolioMotion.ts` — GSAP scroll and entrance animations.
- `src/styles/` — Tailwind entry and the theme stylesheet.

## Deployment

Static build, deployed on Vercel (`vercel.json`).

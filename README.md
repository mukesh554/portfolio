# Mukesh Giri — Portfolio

Personal portfolio site. React 18 + TypeScript + Vite, no UI framework —
hand-styled with CSS custom properties.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview   # sanity-check the production build
```

## Deploy (Vercel — recommended)

1. Push this folder to a GitHub repo (e.g. `github.com/mukesh554/portfolio`).
2. Go to https://vercel.com → "Add New Project" → import the repo.
3. Vercel auto-detects Vite. Framework preset: **Vite**. Build command:
   `npm run build`. Output directory: `dist`. Click Deploy.
4. Every push to `main` auto-redeploys.

## Deploy (GitHub Pages — alternative)

```bash
npm install -D gh-pages
```

Add to `package.json`:
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

Set `base: '/portfolio/'` in `vite.config.ts` (match your repo name), then:
```bash
npm run deploy
```

## Editing content

- `src/App.tsx` — hero copy, case studies array, about/contact sections
- `src/components/Telemetry.tsx` — the animated stat strip in the hero
- `src/components/CaseStudy.tsx` — case study card layout
- Colors/fonts: CSS variables in `src/index.css`

## Next projects to add

When you have a live demo link or public repo for STEAM/MyWork (even a
sanitized recreation), add it to the `links` object in the `CASE_STUDIES`
array in `App.tsx` — right now those two show text-only case studies since
the original code isn't public.

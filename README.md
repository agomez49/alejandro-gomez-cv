# Alejandro Gómez — Professional CV Website

Premium personal CV website for **Alejandro Gómez**, Full Stack Software Engineer.

**Live site:** [https://agomez49.github.io/alejandro-gomez-cv/](https://agomez49.github.io/alejandro-gomez-cv/)

**Downloadable CV (PDF):** [https://agomez49.github.io/alejandro-gomez-cv/files/alejandro-gomez-cv.pdf](https://agomez49.github.io/alejandro-gomez-cv/files/alejandro-gomez-cv.pdf)

## Features

- Online CV with full professional experience, skills, education, and contact details
- Reliable PDF download and “View PDF” actions
- Responsive layout for desktop, tablet, and mobile
- Accessibility-focused markup (semantic HTML, skip link, focus states, reduced motion)
- Technical SEO (meta tags, Open Graph, canonical URL, robots.txt, sitemap)
- GitHub Pages deployment via GitHub Actions

## Tech stack

- [Vite](https://vitejs.dev/) static site (vanilla TypeScript)
- Semantic HTML + modern CSS (no UI framework)
- Google Fonts: Instrument Serif, Manrope, IBM Plex Mono
- GitHub Actions (`actions/upload-pages-artifact`, `actions/deploy-pages`)

## Project structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/
│   ├── files/alejandro-gomez-cv.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── .nojekyll
├── src/
│   ├── main.ts                    # Navigation / active section
│   └── style.css                  # Design system + layout
├── index.html                     # Page content (source of truth for SEO)
├── vite.config.ts                 # base: /alejandro-gomez-cv/
└── package.json
```

## Local development

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173/alejandro-gomez-cv/`).

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

Production assets are emitted to `dist/`, including the PDF at `dist/files/alejandro-gomez-cv.pdf`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which:

1. Installs dependencies
2. Typechecks and builds with Vite (`base: /alejandro-gomez-cv/`)
3. Verifies the PDF exists in the build output
4. Deploys the `dist/` artifact to GitHub Pages

Repository setting required once:

- **Settings → Pages → Build and deployment → Source:** GitHub Actions

## Updating the CV

1. Replace `public/files/alejandro-gomez-cv.pdf` with the new PDF (keep the same filename).
2. Update the matching content in `index.html` so the online CV stays accurate.
3. Commit, push to `main`, and wait for the GitHub Actions deployment to finish.

## License

Personal professional materials. All rights reserved.

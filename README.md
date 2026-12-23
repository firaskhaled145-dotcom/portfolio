# Portfolio: Firas Abu Khaled

Website: https://firaskhaled145-dotcom.github.io/portfolio/

Every change on the `main` branch is built and published automatically. This takes a minute or two; the **Actions** tab shows the progress.

## Editing on github.com

| What | Where |
| --- | --- |
| CV | Upload `Lebenslauf.pdf` to `public/`. The download buttons then appear by themselves. |
| Photo | Upload `foto.jpg` (portrait, 4:5, for example 800 × 1000 px) to `public/img/`. |
| Texts | `src/content/index.ts`, German first, English below |
| Colours | `src/palette.css` |

**Impressum and Datenschutz** are switched off. To bring them back, search the project for `RECHTSSEITEN AUS` and remove the comments there (`src/content/index.ts`, `src/sections/Rest.tsx`, `src/App.tsx`, `src/components/Header.tsx`, `scripts/prerender.mjs`).

This repository is public. Check the CV for address, phone number and date of birth before uploading it: deleted files stay visible in the history.

As long as `[TODO: …]` entries remain, search engines are asked not to list the site. This is lifted automatically once the last one is filled in.

## Working locally

Requires Node.js.

```
npm install
npm run dev      # preview
npm run build    # finished site in dist/
```

Built with React, TypeScript, Tailwind CSS, Motion and Radix UI. Fonts: Archivo and IBM Plex Mono (licences in `public/licenses`).

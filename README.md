# Pratik Sathe Portfolio

A React, TypeScript, Vite and Tailwind portfolio with a Three.js particle background and animated project drawer.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
```

The static site is generated in `dist/`. Publish that directory with a static-site host or configure GitHub Pages to deploy it. The Vite base path is relative, so the build works from a repository subpath.

Project images are stored locally in `public/`. Display fonts load from Google Fonts. The contact form opens a prefilled email draft and does not send or store data.

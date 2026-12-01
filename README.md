# Tangram 1.0.0

Thank you for buying Tangram, a React admin template by Avagon. Flat bento tiles on a deep green
canvas, pills for every control, giant Bricolage Grotesque numerals, and a floating island sidebar.

## Requirements

- Node.js 20.19 or newer (22.12 or newer recommended; see `.nvmrc`)
- npm 10 or newer

## Getting started

```bash
npm install
npm run dev        # http://localhost:5193
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## What is inside

- `src/styles/tokens/` the design system: primitives, roles, themes, typography, motion, charts,
  surface recipes. Change a color here and it changes everywhere.
- `src/components/ui/` the component kit; `src/components/charts/` the chart wrapper and the
  in-house SVG charts; `src/components/motion/` the motion utilities; `src/components/patterns/`
  the four page archetypes (list, detail, form, app).
- `src/pages/<group>/` one file per page. A page file registers itself by path; its slug is in
  `src/data/nav-manifest.json`, which also drives the sidebar, the breadcrumbs and the command
  palette.
- `src/data/demo/` the demo world, static and typed. Replace it with your data layer.

## Theming

Every axis is an attribute on `<html>`: `data-tg-theme` (dark), `data-tg-scheme` (cocoa, navy, plum,
calm), `data-tg-density` (compact), `data-tg-island` (rail), `data-tg-motion` (reduced) and `dir`.

A color scheme is a whole palette, not a background. Each one is eighteen values in
`src/styles/tokens/_themes.css` — thirteen tones (a deep pair, a light tone, three tints, three
shades and four mutes) and five signals (the hero accent, a good pair and an urgent pair) — and
every color role is built from them, so the canvas, the tiles, the ink, the primary, the info chip,
the charts and the three colored tiles all move together. The signals keep their jobs on every
scheme and change their hue: the hero tile is butter on green, honey on cocoa, gold on navy and
amber on plum, and it is always the brightest block on the page. To add a sixth, copy one block in
`_themes.css`, swap the eighteen values, and add the name to `REGISTRY` in `src/lib/theme.ts`.
Open the customizer in the running app, choose your defaults and use "Copy settings" to get
the attribute set to paste into `index.html`. The customizer is one file
(`src/components/shell/Customizer.tsx`) and can be deleted.

## Deploying

The build is a static single-page app. Serve `dist/` and rewrite unknown paths to `index.html`:

- Netlify: `/* /index.html 200` in `_redirects`
- Vercel: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- Nginx: `try_files $uri $uri/ /index.html;`
- Apache: `FallbackResource /index.html`

For a subfolder, build with `npx vite build --base=/admin/`; the router derives its base from it.

## Fonts and licenses

Bricolage Grotesque and Figtree are loaded from Google Fonts (SIL Open Font License). To self-host,
place the files under `public/fonts/` and replace the `<link>` in `index.html` with `@font-face`
rules. Third-party code: React, React Router, Tailwind CSS, ApexCharts, Floating UI, Tabler Icons,
Leaflet (MIT); OpenStreetMap tiles on the Live view (ODbL, attribution required).

## Support

Documentation is in the `Documentation/` folder next to this project. For questions, use the item's
support tab on ThemeForest.

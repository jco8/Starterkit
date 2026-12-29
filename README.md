# Starterkit

A reusable website starter kit and design system for Studio 88 client sites. Version **0.1.0**.

This repo is a teaching kit as much as a codebase. You start every new client site from here, and you can learn the technique by reading the files in order: tokens, base styles, components, content, pages.

The demo brand is **Studio Name**. All copy, towns, and projects are placeholders. There is no client work in this repo.

## Quick start

You need Node 22 or newer.

```bash
npm install
npm run dev
```

Open the local URL Astro prints (usually `http://localhost:4321`).

```bash
npm run build    # writes the static site to dist/
npm run preview  # serves dist/ so you can check the production build
```

## Folder map

```
docs/                  Teaching notes: new client, launch, components
public/                Files copied as-is: fonts, images, video, favicon, robots
src/components/        Reusable pieces (header, hero, card, SEO, …)
src/content/           Markdown collections: services, locations, work, journal
src/data/site.ts       Name, phone, address, nav. Edit this first.
src/layouts/           BaseLayout wraps every page
src/pages/             Routes. [slug].astro files generate pages from content
src/scripts/           Small vanilla JS files
src/styles/            tokens.css, base.css, and page-type sheets
src/content.config.ts  Schema for the content collections
```

## The five layers, and why they exist

### 1. Design tokens (`src/styles/tokens.css`)

Tokens are named values: colors, fonts, type sizes, spacing, radii, motion, container width, gutters. Components never hard-code those values. They write `var(--color-accent)`.

**Why:** a new client is mostly a new skin. If the accent lives in one place, you change one line instead of forty.

Type sizes use `clamp(min, preferred, max)`. Type grows with the screen, then stops. You do not need a pile of font-size media queries.

### 2. Layered stylesheets

- `tokens.css` — values only
- `base.css` — reset, fonts, type, the `.section` grid, shared components
- `article.css`, `case-study.css`, `service.css`, `location.css` — extras for one page type

A journal page loads `base.css` (via the layout) plus `article.css`. A homepage never downloads article rules.

**Why:** shared things stay shared. Page-type files stay small enough to read.

### 3. Components with short class names

Header, footer, hero, buttons, cards, section titles, accordions, CTA band, SEO. Class names are plain English: `.btn`, `.card`, `.hero`. No client prefixes.

**Why:** the next project should feel familiar. You compose pages from the same pieces.

### 4. Content as data

Services, towns, case studies, and journal posts are markdown files in `src/content/`. Astro content collections read those files, check the frontmatter, and the `[slug].astro` templates generate the pages.

**Why:** adding a town or a case study is adding a file, not cloning a layout. The index pages update themselves.

Site-wide facts (name, phone, address) live in `src/data/site.ts`.

### 5. Small vanilla scripts

- `reveal.js` — IntersectionObserver adds `.is-visible`. It also adds class `js` on `<html>`, so without JavaScript nothing is hidden.
- `menu.js` — mobile nav, `aria-expanded`, Escape to close
- `video.js` — background video plays only while visible, and never if the visitor prefers reduced motion

Most motion is CSS (hover, accordion, reveal transitions).

**Why:** a brochure site does not need a heavy animation library. Less JS means a faster page.

## How to re-skin with tokens

1. Open `src/styles/tokens.css`.
2. Change `--color-bg`, `--color-text`, `--color-accent`, and the related color tokens.
3. For a light site, set `data-theme="light"` on `<html>` in `src/layouts/BaseLayout.astro`. The light block in tokens.css already exists.
4. To change type, replace the `.woff2` files in `public/fonts/` and update `--font-display` / `--font-body`. Keep the `@font-face` names in `base.css` in sync.
5. Run `npm run dev` and click through every page type.

Spacing, container width, and motion can stay at the defaults unless the brand needs a tighter or looser rhythm.

## Layout habit: `.section` and `.full-width`

Each `.section` is a centered content grid. Direct children sit in the middle column, capped at `--container`, with `--gutter` on the sides. A child with `.full-width` spans edge to edge (heroes, full-bleed photos).

## Docs

- [Start a new client site](docs/new-client.md)
- [Launch checklist](docs/launch-checklist.md)
- [Components](docs/components.md)
- [Deploy notes](docs/deploy.md)

## Deploy notes (do not deploy this demo as a client site)

This kit builds to static files in `dist/`. Any static host works.

**Netlify:** `netlify.toml` already sets `npm run build` and publish `dist`. Connect the repo when the client site is ready. The contact form uses Netlify Forms attributes.

**Cloudflare Pages:** build command `npm run build`, output directory `dist`, Node 22. `public/_headers` and `public/_redirects` are copied into the build. Point the contact form at a Pages Function or another handler before launch. Netlify Forms will not run on Cloudflare.

Set `site` in `astro.config.mjs` and the URLs in `src/data/site.ts` and `public/robots.txt` to the real domain before launch.

## Version

See [CHANGELOG.md](CHANGELOG.md). This release is v0.1.0.

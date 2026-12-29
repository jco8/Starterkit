# Start a new client site from this kit

Plain steps. Do them in order. Check the site in the browser after each block.

## 1. Copy the kit

Create a new repo from this starter (or copy the folder). Do not build the client site inside the kit repo if you still want the kit to stay generic.

```bash
npm install
npm run dev
```

## 2. Put the real facts in one file

Edit `src/data/site.ts`:

- name, tagline, description
- url (the live domain, with `https://`)
- email, phone, address
- default share image path

Then set the same live URL in:

- `astro.config.mjs` → `site`
- `public/robots.txt` → Sitemap line

## 3. Re-skin with tokens

Open `src/styles/tokens.css`.

- Swap colors for the client brand
- For a light site, add `data-theme="light"` on `<html>` in `BaseLayout.astro`
- Swap fonts if the brand needs it (files in `public/fonts/`, names in tokens and `@font-face`)

Leave spacing and the type scale alone until the colors and fonts feel right.

## 4. Replace placeholder media

- `public/images/` photos
- `public/images/og.jpg` (1200×630 is a safe share size)
- `public/favicon.svg`
- `public/video/hero.mp4` if you keep a background video. Keep it short, muted, and small. If you drop video, remove `videoSrc` from the homepage Hero.

Write real `alt` text. Describe the photo. Do not write "image of".

## 5. Replace content files

- `src/content/services/` — one markdown file per service
- `src/content/locations/` — one file per town you can write about honestly
- `src/content/work/` — case studies
- `src/content/journal/` — articles, if the client wants a journal

Frontmatter must match `src/content.config.ts`. If a field is missing, the build fails. That is useful: it stops a half-empty page from shipping.

Edit homepage copy in `src/pages/index.astro`. Edit nav labels in `src/data/site.ts`.

## 6. Forms, analytics, redirects

- Point the contact form at the host you will actually use (see the launch checklist)
- Add analytics only after the client agrees, and mention it in the privacy note if they have one
- Put old URLs in `public/_redirects` if this site replaces an existing one

## 7. Build and click

```bash
npm run build
npm run preview
```

Click every nav item, one page of each type, the form, and a fake URL (to see the 404). Check a phone width and a desktop width.

Then run through [launch-checklist.md](launch-checklist.md).

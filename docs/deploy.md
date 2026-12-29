# Deploy notes

This kit is static. `npm run build` writes HTML, CSS, JS, and assets to `dist/`.

Do not deploy the placeholder Studio Name demo as a live client site.

## Netlify

1. New site from the client repo.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Node version: 22 (`netlify.toml` already sets this)
5. Contact form: keep `data-netlify="true"` on the form. After the first deploy, confirm the form appears in the Netlify UI and send a test.

## Cloudflare Pages

1. Connect the client repo.
2. Framework preset: Astro, or set build command `npm run build` and output `dist`
3. Node 22
4. `public/_headers` and `public/_redirects` are included in the build
5. Contact form: add a Pages Function or another form service. Netlify Forms attributes do nothing here.

## After the first deploy

- Set the real domain
- Update `site` in `astro.config.mjs`, `src/data/site.ts`, and `public/robots.txt`
- Rebuild so the sitemap and canonical URLs use the live host
- Run the launch checklist

# Launch checklist

Use this before a client site goes live. Tick items in the real project, not in this demo kit.

## Accessibility

- [ ] Every page has one `h1`
- [ ] Images that carry meaning have useful `alt` text
- [ ] Decorative images use empty `alt=""`
- [ ] Color contrast is readable for body text and buttons
- [ ] Keyboard: skip link, nav, menu, form, accordion, and buttons all work without a mouse
- [ ] Focus rings are visible (`:focus-visible` in base.css)
- [ ] Mobile menu exposes `aria-expanded` and closes on Escape
- [ ] `prefers-reduced-motion` stops reveal motion and background video
- [ ] Form fields have visible labels

## SEO

- [ ] `site` in `astro.config.mjs` is the live `https://` URL
- [ ] Each page has a unique title and meta description
- [ ] Canonical URLs are correct
- [ ] Open Graph and Twitter tags show the right title, description, and image
- [ ] JSON-LD is present (organization on most pages, Article / CreativeWork where it fits)
- [ ] `sitemap-index.xml` builds and lists the real pages
- [ ] `robots.txt` points at the live sitemap URL
- [ ] 404 page exists and is `noindex`
- [ ] Headings and copy use the client's real service and place names

## Performance

- [ ] `npm run build` succeeds with no errors
- [ ] Photos are compressed and sized for the layout (not 6000px camera files)
- [ ] Fonts are self-hosted `woff2` and preloaded
- [ ] Background video is short, muted, and optional
- [ ] No unused JS libraries
- [ ] Lighthouse (or similar) on mobile: aim for high Performance, Accessibility, Best Practices, SEO

## Forms

- [ ] Labels, required fields, and a clear submit button
- [ ] Spam honeypot or host-level spam protection
- [ ] Success path: visitor knows the message sent
- [ ] Notification email actually arrives
- [ ] Netlify: `data-netlify="true"` and form name match
- [ ] Cloudflare Pages: form posts to a Function or another handler (Netlify Forms will not run)

## Analytics

- [ ] Client approved the tool
- [ ] Script loads in a way that does not block first paint
- [ ] You can see a test visit in the dashboard

## Redirects

- [ ] Old URLs from the previous site 301 to the new paths
- [ ] Rules live in `public/_redirects` (or the host's redirect UI)
- [ ] Spot-check the top old URLs after deploy

## Favicon and share images

- [ ] Favicon shows in the browser tab
- [ ] Apple touch icon if the client cares about home-screen bookmarks
- [ ] Default OG image is 1200×630-ish and readable at small size
- [ ] Case studies and articles pass their own photo into the SEO component
- [ ] Share debugger (the host or social platform) shows the new image, not a cached old one

## Final pass

- [ ] Phone number and email are real and tappable
- [ ] No "Studio Name", "example.com", or lorem copy remains
- [ ] `npm run preview` checked at mobile and desktop widths
- [ ] Client has the login / DNS notes they need

# Components

Each component is an Astro file in `src/components/`. Import it, pass props, and put text in the slot when the component has one.

Class names are short and shared with `base.css`.

## BaseLayout

Wraps every page: skip link, header, `<main>`, footer, SEO, and the three scripts.

```astro
<BaseLayout title="Services" description="What we take on.">
  ...
</BaseLayout>
```

| Prop | What it does |
| --- | --- |
| `title` | Page title. The layout adds the site name. |
| `description` | Meta description. Falls back to `site.description`. |
| `image` | Share image path. Falls back to `site.ogImage`. |
| `type` | `website` (default) or `article`. |
| `noindex` | Set on the 404 page. |
| `jsonLd` | Extra structured data object or array. |

## Seo

Used by the layout. You rarely import it yourself. It writes title, description, canonical, Open Graph, Twitter, and JSON-LD.

## Header

Sticky bar, desktop nav, mobile toggle. Reads `nav` and `site.name` from `src/data/site.ts`. Marks the current section with `aria-current="page"`.

## Footer

Address, contact links, and the same nav list.

## Hero

Full-bleed photo (optional muted video), dark overlay, headline, lede, two buttons.

```astro
<Hero
  eyebrow="Placeholder studio"
  title="Local craft. Clear work."
  lede="Short supporting sentence."
  image="/images/hero.jpg"
  imageAlt="Describe the photo"
  videoSrc="/video/hero.mp4"
  primaryHref="/contact"
  primaryLabel="Start a project"
  secondaryHref="/work"
  secondaryLabel="See the work"
/>
```

Leave `videoSrc` off for a still photo only.

## Button

```astro
<Button href="/contact">Start a project</Button>
<Button href="/work" variant="outline">See the work</Button>
```

`variant` is `primary` (default) or `outline`.

## SectionTitle

Eyebrow, heading, accent underline, optional lede.

```astro
<SectionTitle eyebrow="Services" title="Three ways we help" lede="Optional sentence." />
```

## Card

Linked card. Image is optional.

```astro
<Card
  href="/work/harbor-townhouse"
  title="Harbor townhouse"
  text="Short summary."
  image="/images/work-townhouse.jpg"
  imageAlt="Brick townhouse at dusk"
  meta="Harborview"
/>
```

## Accordion

Native `<details>` / `<summary>`. Works without JavaScript.

```astro
<Accordion items={[{ title: 'Question', body: 'Answer.' }]} />
```

## CtaBand

Closing call to action. Defaults to `/contact` and "Start a project".

```astro
<CtaBand title="Have a project in mind?" text="Optional sentence." />
```

## Page-type stylesheets

Import these only on the matching template:

- `src/styles/article.css` — journal posts
- `src/styles/case-study.css` — work detail
- `src/styles/service.css` — service detail
- `src/styles/location.css` — town detail

## Scripts

Loaded once from `BaseLayout.astro`:

- `src/scripts/reveal.js`
- `src/scripts/menu.js`
- `src/scripts/video.js`

Add class `reveal` to an element you want to fade in on scroll.

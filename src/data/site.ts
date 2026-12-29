/**
 * Site-wide facts. Edit this file first on every new client project.
 * Templates, SEO tags, the header, and the footer all read from here.
 */
export const site = {
  name: 'Studio Name',
  legalName: 'Studio Name LLC',
  tagline: 'Local craft. Clear work.',
  description:
    'Studio Name is a placeholder design studio. This demo site shows the starter kit: tokens, components, and pages generated from content files.',
  url: 'https://example.com',
  locale: 'en_US',
  email: 'hello@example.com',
  phone: '(555) 010-0188',
  phoneHref: 'tel:+15550100188',
  address: {
    street: '100 Example Street',
    city: 'Harborview',
    region: 'ST',
    postal: '00000',
    country: 'US',
  },
  social: {
    instagram: 'https://example.com',
  },
  /** Default share image. Replace public/images/og.jpg per client. */
  ogImage: '/images/og.jpg',
  themeColor: '#111110',
} as const;

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/locations', label: 'Locations' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
] as const;

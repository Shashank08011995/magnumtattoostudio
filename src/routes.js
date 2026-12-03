// Every public URL — used by the sitemap and the static pre-renderer.
import { tattooStyles } from './data/styles.js'
import { posts } from './data/posts.js'
import { areas, areaPath } from './data/areas.js'

export const staticRoutes = [
  ['/', 1.0, 'weekly'],
  ['/tattoos', 0.9, 'monthly'],
  ['/contact', 0.9, 'monthly'],
  ['/consultation', 0.9, 'monthly'],
  ['/gallery', 0.8, 'weekly'],
  ['/artists', 0.8, 'monthly'],
  ['/pricing', 0.8, 'monthly'],
  ['/piercing', 0.8, 'monthly'],
  ['/offers', 0.8, 'weekly'],
  ['/academy', 0.7, 'monthly'],
  ['/services', 0.7, 'monthly'],
  ['/reviews', 0.7, 'weekly'],
  ['/lifetime-guarantee', 0.6, 'yearly'],
  ['/about', 0.6, 'yearly'],
  ['/aftercare', 0.6, 'yearly'],
  ['/faq', 0.6, 'monthly'],
  ['/journal', 0.6, 'weekly'],
  ['/privacy-policy', 0.2, 'yearly'],
  ['/terms', 0.2, 'yearly'],
]

export const allRoutes = [
  ...staticRoutes,
  ...tattooStyles.map((s) => [`/tattoos/${s.slug}`, 0.8, 'monthly']),
  ...areas.map((a) => [areaPath(a), 0.7, 'monthly']),
  ...posts.map((p) => [`/journal/${p.slug}`, 0.5, 'yearly']),
]

// Human names for breadcrumbs.
export const routeNames = {
  about: 'About',
  services: 'Services',
  tattoos: 'Tattoo styles',
  gallery: 'Gallery',
  artists: 'Artists',
  piercing: 'Piercing',
  pricing: 'Pricing',
  offers: 'Offers',
  'lifetime-guarantee': 'Lifetime guarantee',
  academy: 'Academy',
  reviews: 'Reviews',
  aftercare: 'Aftercare',
  faq: 'FAQ',
  journal: 'Journal',
  contact: 'Contact',
  consultation: 'Free consultation',
  'privacy-policy': 'Privacy policy',
  terms: 'Terms',
  ...Object.fromEntries(tattooStyles.map((s) => [s.slug, s.name])),
  ...Object.fromEntries(posts.map((p) => [p.slug, p.title])),
  ...Object.fromEntries(areas.map((a) => [`tattoo-studio-near-${a.slug}`, `Near ${a.name}`])),
}

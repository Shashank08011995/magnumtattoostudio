import { createContext, useContext, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { studio } from '../data/site.js'
import { routeNames } from '../routes.js'

/**
 * Head management that works in both places:
 *  - at build time (pre-render) components write into HeadContext, which the
 *    pre-render script turns into real <title>/<meta>/<script> tags;
 *  - in the browser, effects keep the head in sync during client navigation.
 */
export const HeadContext = createContext(null)

const DEFAULT_IMAGE = '/images/og-image.jpg'

function computeHead({ title, description, image = DEFAULT_IMAGE, type = 'website', noindex }, pathname) {
  const fullTitle = title ? `${title} | Magnum Tattoo` : `${studio.name} — Tattoo Studio in Indirapuram, Ghaziabad`
  return {
    title: fullTitle,
    description,
    url: `${studio.domain}${pathname === '/' ? '' : pathname}`,
    image: image.startsWith('http') ? image : `${studio.domain}${image}`,
    type,
    noindex: !!noindex,
  }
}

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const ldString = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Serialise collected head data into HTML (used by the pre-renderer). */
export function headToHtml(head) {
  const h = head.meta
  if (!h) return ''
  const tags = [
    `<title>${esc(h.title)}</title>`,
    h.description && `<meta name="description" content="${esc(h.description)}" />`,
    `<link rel="canonical" href="${esc(h.url)}" />`,
    h.noindex && `<meta name="robots" content="noindex" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    h.description && `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${esc(h.url)}" />`,
    `<meta property="og:type" content="${esc(h.type)}" />`,
    `<meta property="og:image" content="${esc(h.image)}" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    h.description && `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${esc(h.image)}" />`,
    ...Object.entries(head.ld || {}).map(
      ([id, data]) => `<script type="application/ld+json" data-ld="${esc(id)}">${ldString(data)}</script>`,
    ),
  ]
  return tags.filter(Boolean).join('\n    ')
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** A JSON-LD block. `id` keeps one script per id, so hydration replaces the pre-rendered copy. */
export function JsonLd({ id, data }) {
  const ctx = useContext(HeadContext)
  const json = data ? ldString(data) : null
  if (ctx && data) {
    ctx.ld = ctx.ld || {}
    ctx.ld[id] = data
  }
  useEffect(() => {
    if (!json) return
    let el = document.head.querySelector(`script[data-ld="${id}"]`)
    if (!el) {
      el = document.createElement('script')
      el.type = 'application/ld+json'
      el.dataset.ld = id
      document.head.appendChild(el)
    }
    el.textContent = json
    return () => el.remove()
  }, [id, json])
  return null
}

/** Per-page SEO: <Seo title description image type jsonLd noindex /> */
export default function Seo(props) {
  const { pathname } = useLocation()
  const ctx = useContext(HeadContext)
  const head = computeHead(props, pathname)
  if (ctx) ctx.meta = head

  useEffect(() => {
    document.title = head.title
    if (head.description) {
      setMeta('name', 'description', head.description)
      setMeta('property', 'og:description', head.description)
      setMeta('name', 'twitter:description', head.description)
    }
    setMeta('property', 'og:title', head.title)
    setMeta('name', 'twitter:title', head.title)
    setMeta('property', 'og:url', head.url)
    setMeta('property', 'og:type', head.type)
    setMeta('property', 'og:image', head.image)
    setMeta('name', 'twitter:image', head.image)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = head.url
  }, [head.title, head.description, head.url, head.image, head.type])

  return props.jsonLd ? <JsonLd id="page" data={props.jsonLd} /> : null
}

/** Breadcrumb trail for the current URL (visible nav + BreadcrumbList schema). */
export function useCrumbs() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)
  if (parts.some((p) => !routeNames[p])) return [{ name: 'Home', path: '/' }]
  return [
    { name: 'Home', path: '/' },
    ...parts.map((p, i) => ({ name: routeNames[p] || p, path: '/' + parts.slice(0, i + 1).join('/') })),
  ]
}

export function BreadcrumbSchema() {
  const crumbs = useCrumbs()
  if (crumbs.length < 2) return null
  return (
    <JsonLd
      id="breadcrumbs"
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: `${studio.domain}${c.path === '/' ? '' : c.path}`,
        })),
      }}
    />
  )
}

export const faqJsonLd = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

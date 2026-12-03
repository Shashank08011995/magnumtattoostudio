// Generates public/sitemap.xml (with image entries) and public/robots.txt. Runs before every build.
import { writeFileSync } from 'node:fs'
import { studio, work } from '../src/data/site.js'
import { tattooStyles } from '../src/data/styles.js'
import { posts } from '../src/data/posts.js'
import { allRoutes } from '../src/routes.js'

const today = new Date().toISOString().slice(0, 10)
const abs = (p) => `${studio.domain}${p}`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// Images that appear on each page — helps them show up in Google Images.
const images = {
  '/gallery': work.map((w) => ({ src: w.src, title: `${w.title} — ${w.style} tattoo, Magnum Tattoo Ghaziabad` })),
  ...Object.fromEntries(
    tattooStyles.map((s) => [
      `/tattoos/${s.slug}`,
      work.filter((w) => w.tags?.includes(s.tag)).map((w) => ({ src: w.src, title: `${w.title} — ${s.name}` })),
    ]),
  ),
  ...Object.fromEntries(posts.map((p) => [`/journal/${p.slug}`, [{ src: p.cover, title: p.title }]])),
}

const urls = allRoutes.map(([p, priority, freq]) => {
  const imgs = (images[p] || [])
    .map((i) => `\n    <image:image><image:loc>${abs(i.src)}</image:loc><image:title>${esc(i.title)}</image:title></image:image>`)
    .join('')
  return `  <url>\n    <loc>${abs(p === '/' ? '/' : p)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>${imgs}\n  </url>`
})

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`,
)
writeFileSync(
  new URL('../public/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\n\nSitemap: ${studio.domain}/sitemap.xml\n`,
)
console.log(`sitemap.xml: ${allRoutes.length} URLs`)

// Writes one static HTML file per route into dist/ (e.g. dist/tattoos/shiva-mahadev-tattoos.html),
// with per-page <title>, meta, canonical, Open Graph and JSON-LD baked in.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const env = loadEnv('production', root, 'VITE_')

const { render, allRoutes } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
let template = readFileSync(resolve(dist, 'index.html'), 'utf-8')

// Optional Google Search Console verification (HTML-tag method).
const gsc = env.VITE_GSC_VERIFICATION
template = template.replace(
  '<!--app-head-->',
  (gsc ? `<meta name="google-site-verification" content="${gsc}" />\n    ` : '') + '<!--app-head-->',
)

function write(route, file) {
  const { html, head } = render(route)
  const page = template.replace('<!--app-head-->', head).replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  const out = resolve(dist, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, page)
}

for (const [route] of allRoutes) {
  write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
}
write('/this-page-does-not-exist', '404.html')

rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Pre-rendered ${allRoutes.length} pages + 404.html`)

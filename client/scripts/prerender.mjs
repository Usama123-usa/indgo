// Build step: renders every route to static HTML (so crawlers and AI bots see real content),
// writes sitemap.xml, and creates dist/404.html. Run after `vite build` and the SSR build.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const SITE_URL = 'https://www.indigostsolar.com'

const { render, CITIES } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href)

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

// The page-specific title/description now come from the prerendered <Helmet> output.
const base = template
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  .replace(/<meta\s+name="description"[^>]*>\s*/i, '')

const INDEXABLE = [
  ['/', 1.0, 'weekly'],
  ['/services', 0.9, 'monthly'],
  ['/projects', 0.9, 'monthly'],
  ['/about', 0.7, 'monthly'],
  ['/products', 0.8, 'monthly'],
  ['/find-station', 0.8, 'monthly'],
  ['/media', 0.6, 'weekly'],
  ['/contact', 0.8, 'yearly'],
  ...CITIES.map((c) => [`/solar-company-${c.slug}`, 0.8, 'monthly']),
]
const NOINDEX = ['/privacy', '/terms']

function page({ html, head }, lang = 'en-PK') {
  return base
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('</head>', `  ${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

async function write(file, content) {
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, content)
}

let count = 0
for (const [route] of [...INDEXABLE, ...NOINDEX.map((r) => [r])]) {
  const out = await render(route)
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  await write(file, page(out))
  count += 1
}

// 404 page (Vercel serves dist/404.html with a real 404 status for unknown URLs).
const notFound = await render('/this-page-does-not-exist')
await write(path.join(dist, '404.html'), page(notFound))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${INDEXABLE.map(
  ([r, priority, freq]) => `  <url>
    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`,
).join('\n')}
</urlset>
`
await write(path.join(dist, 'sitemap.xml'), sitemap)

console.log(`Prerendered ${count} pages + 404.html + sitemap.xml (${INDEXABLE.length} URLs)`)

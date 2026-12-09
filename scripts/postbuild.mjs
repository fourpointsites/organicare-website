// Runs after `vite build`:
//  - pre-renders per-route <title>, meta description, Open Graph, canonical and LocalBusiness JSON-LD
//    into dist/<route>/index.html so crawlers see unique tags without running JavaScript
//  - writes sitemap.xml and robots.txt
// The site URL comes from VITE_SITE_URL, or Vercel's production URL variable. Without one,
// canonical/og:url and the sitemap are skipped rather than guessed.

import fs from 'node:fs'
import path from 'node:path'
import { ADDRESS_LINE, BIZ, MAP_VIEW_URL } from '../src/data/business.js'
import { PAGES } from '../src/data/seo.js'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const raw =
  process.env.VITE_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
const site = raw.replace(/\/+$/, '')
if (!site) console.warn('[postbuild] No VITE_SITE_URL set: skipping canonical URLs and sitemap.')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Only verified facts. No ratings, reviews, opening hours (sources disagree) or images.
function jsonLd(url) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'DryCleaningOrLaundry',
    name: BIZ.name,
    telephone: BIZ.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BIZ.street,
      addressLocality: BIZ.city,
      addressRegion: BIZ.region,
      postalCode: BIZ.zip,
      addressCountry: 'US',
    },
    areaServed: { '@type': 'City', name: BIZ.city },
    hasMap: MAP_VIEW_URL,
  }
  if (site) data.url = `${site}/`
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`
}

function render(route, meta) {
  const url = site ? `${site}${route === '/' ? '/' : route}` : ''
  const tags = [
    `<meta name="description" content="${esc(meta.description)}" />`,
    '<meta name="robots" content="index, follow" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="en_US" />',
    `<meta property="og:site_name" content="${esc(BIZ.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    '<meta name="twitter:card" content="summary" />',
    url && `<meta property="og:url" content="${url}" />`,
    url && `<link rel="canonical" href="${url}" />`,
    jsonLd(url),
  ]
    .filter(Boolean)
    .join('\n    ')

  return template
    .replace(/<title>.*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace('<!--SEO-->', tags)
}

for (const [route, meta] of Object.entries(PAGES)) {
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, render(route, meta))
}

if (site) {
  const urls = Object.keys(PAGES)
    .map((r) => `  <url><loc>${site}${r === '/' ? '/' : r}</loc></url>`)
    .join('\n')
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
}
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`,
)

console.log(`[postbuild] pre-rendered ${Object.keys(PAGES).length} routes${site ? ` for ${site}` : ''} (${ADDRESS_LINE})`)

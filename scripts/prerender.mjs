import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { getMetadata, publicPaths, render } from '../.prerender/prerender.js'

const template = await readFile('dist/index.html', 'utf8')
const configuredUrl = process.env.SITE_URL || process.env.CF_PAGES_URL
const origin = configuredUrl ? new URL(configuredUrl).origin : undefined
if (configuredUrl && !/^https?:\/\//.test(origin)) throw new Error('SITE_URL에는 HTTP(S) 주소를 사용하세요.')

const escape = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

const tag = (attribute, name, value) => value
  ? `<meta ${attribute}="${name}" content="${escape(value)}">`
  : ''

async function writePage(path, file) {
  const meta = getMetadata(path)
  const canonical = origin && meta.path ? new URL(meta.path, origin).href : undefined
  const image = origin && meta.image ? new URL(meta.image, origin).href : undefined
  const head = [
    `<title>${escape(meta.title)}</title>`,
    tag('name', 'site-origin', origin),
    tag('name', 'description', meta.description),
    tag('name', 'keywords', meta.keywords),
    tag('name', 'robots', meta.robots),
    tag('property', 'og:type', 'website'),
    tag('property', 'og:locale', meta.ogLocale),
    tag('property', 'og:title', meta.title),
    tag('property', 'og:description', meta.description),
    tag('property', 'og:url', canonical),
    tag('property', 'og:image', image),
    canonical && `<link rel="canonical" href="${escape(canonical)}">`,
    ...Object.entries(meta.alternates ?? {}).map(([locale, alternate]) => origin &&
      `<link rel="alternate" hreflang="${locale}" href="${escape(new URL(alternate, origin).href)}">`),
  ].filter(Boolean).join('\n    ')
  await writeFile(file, template.replace('<html lang="ko">', `<html lang="${meta.locale}">`)
    .replace('<!--page-meta-->', () => head)
    .replace('<!--page-content-->', () => render(path)))
}

await writePage('/', 'dist/index.html')
for (const path of publicPaths.filter(path => path !== '/')) {
  const file = join('dist', path.slice(1) + '.html')
  await mkdir(dirname(file), { recursive: true })
  await writePage(path, file)
}
await writePage('/404', 'dist/404.html')
await mkdir('dist/en', { recursive: true })
await writePage('/en/404', 'dist/en/404.html')

const locations = origin ? publicPaths.map(path => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`) : []
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations,
  '</urlset>',
  '',
].join('\n'))

if (origin) {
  const robots = await readFile('dist/robots.txt', 'utf8')
  await writeFile('dist/robots.txt', robots.trimEnd() + '\nSitemap: ' + origin + '/sitemap.xml\n')
}
await rm('.prerender', { recursive: true, force: true })

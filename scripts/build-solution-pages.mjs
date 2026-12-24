// Crea una página por solución: /mi-distrito/<dep>/<prov>/<distrito>/soluciones/<eje>/
// Lee content/soluciones/<ubigeo>.md (texto) y .json (lo que activan las etiquetas). Corre después de build-district-routes.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { districtPath } from '../src/district-url.js'
import { perfiles } from '../src/data/perfiles-editorial.js'
import { paginasSoluciones } from '../src/soluciones.js'
import { nav, PIE, LIBRO } from './layout.mjs'

const root = dirname(dirname(fileURLToPath(import.meta.url))), dist = join(root, 'dist'), dir = join(root, 'content', 'soluciones')
const sitio = 'https://liberalismocomunal.org'
const lugares = Object.values(JSON.parse(readFileSync(join(root, 'src/data/ubigeos.json'), 'utf8'))).flat()
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const urls = []

for (const archivo of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const ubigeo = archivo.slice(0, 6), distrito = perfiles[ubigeo].nombre, ruta = districtPath(lugares.find((p) => p.ubigeo === ubigeo))
  const activas = JSON.parse(readFileSync(join(dir, `${ubigeo}.json`), 'utf8'))
  for (const p of paginasSoluciones(readFileSync(join(dir, archivo), 'utf8'), activas, ruta, distrito)) {
    const url = sitio + p.ruta, titulo = esc(p.titulo), descripcion = esc(p.descripcion)
    const datos = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: p.titulo, description: p.descripcion, datePublished: p.fecha, inLanguage: 'es-PE', mainEntityOfPage: url, author: { '@type': 'Person', name: 'Pedro Jesús Guzmán Ramos' }, isPartOf: sitio + ruta }).replace(/</g, '\\u003c')
    const html = `<!doctype html><html lang="es"><head><script src="/analytics.js" defer></script><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index, follow, max-image-preview:large"><title>${titulo} | Liberalismo Comunal</title><meta name="description" content="${descripcion}"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${titulo}"><meta property="og:description" content="${descripcion}"><meta property="og:url" content="${url}"><meta property="og:locale" content="es_PE"><meta property="og:site_name" content="Liberalismo Comunal"><meta property="og:image" content="${sitio}/og-distrito.png"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/soluciones.css"><script type="application/ld+json">${datos}</script></head><body>${nav(p.ruta)}<p class="migas"><a href="/mi-distrito/">Mi distrito</a> / <a href="${ruta}">${esc(distrito)}</a> / <a href="${ruta}#soluciones">Soluciones</a></p><main id="contenido">${p.cuerpo}</main>${LIBRO}${PIE}</body></html>`
    const salida = join(dist, p.ruta, 'index.html')
    mkdirSync(dirname(salida), { recursive: true })
    writeFileSync(salida, html)
    urls.push(`  <url><loc>${url}</loc><lastmod>${p.fecha}</lastmod></url>\n`)
  }
}
const mapa = join(dist, 'sitemap.xml')
writeFileSync(mapa, readFileSync(mapa, 'utf8').replace('</urlset>', urls.join('') + '</urlset>'))
console.log(`Generadas ${urls.length} páginas de soluciones`)

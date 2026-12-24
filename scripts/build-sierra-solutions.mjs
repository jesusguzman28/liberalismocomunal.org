// Las soluciones andinas utilizan el mismo contrato editorial y las mismas rutas
// que las fichas redactadas individualmente. Las fichas propias tienen prioridad.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { districtPath } from '../src/district-url.js'
import { paginasSoluciones, solucionesHtml } from '../src/soluciones.js'
import { nav, PIE, LIBRO } from './layout.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = join(root, 'dist')
const dataDir = join(root, 'public/datos/soluciones-sierra')
const site = 'https://liberalismocomunal.org'
const read = file => JSON.parse(readFileSync(file, 'utf8'))
const places = read(join(root, 'src/data/ubigeos.json'))
const supported = new Set(read(join(dataDir, 'index.json')))
const esc = value => String(value ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

// La agenda generada es una propuesta preliminar, igual que los perfiles no
// investigados: las páginas se enlazan desde el distrito y conservan noindex.
function solutionHtml(page, route, district) {
  const title = esc(page.titulo), description = esc(page.descripcion), url = site + page.ruta
  return `<!doctype html><html lang="es"><head><script src="/analytics.js" defer></script><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>${title} | Liberalismo Comunal</title><meta name="description" content="${description}"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:locale" content="es_PE"><meta property="og:site_name" content="Liberalismo Comunal"><meta property="og:image" content="${site}/og-distrito.png"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/soluciones.css"></head><body>${nav(page.ruta)}<p class="migas"><a href="/mi-distrito/">Mi distrito</a> / <a href="${route}">${esc(district)}</a> / <a href="${route}#soluciones">Soluciones</a></p><main id="contenido">${page.cuerpo}</main>${LIBRO}${PIE}</body></html>`
}

let districts = 0, solutions = 0, detailed = 0
for (const place of places) {
  const code = place.ubigeo
  if (!supported.has(code)) continue
  const route = districtPath(place)
  const { name, md } = read(join(dataDir, `${code}.json`))
  const authored = join(root, 'content/soluciones', `${code}.md`)
  if (existsSync(authored)) {
    // El render común ya publicó la ficha. Añadir los controles únicamente a
    // las fichas de la sierra, respetando sus rutas, estilo y texto editorial.
    for (const page of paginasSoluciones(readFileSync(authored, 'utf8'), route, name)) {
      const output = join(dist, page.ruta, 'index.html')
      const html = readFileSync(output, 'utf8')
      if (!html.includes('/soluciones-calculos.js')) {
        writeFileSync(output, html.replace('</head>', '<link rel="stylesheet" href="/soluciones-calculos.css"><script defer src="/soluciones-calculos.js"></script></head>'))
      }
      detailed++
    }
    continue
  }
  const districtFile = join(dist, route, 'index.html')
  const districtHtml = readFileSync(districtFile, 'utf8')
  const list = `<section id="soluciones"><h2>Soluciones y alternativas para ${esc(name)}</h2>${solucionesHtml(md, route)}</section>`
  writeFileSync(districtFile, districtHtml.replace('</main>', `${list}</main>`))
  for (const page of paginasSoluciones(md, route, name)) {
    const output = join(dist, page.ruta, 'index.html')
    mkdirSync(dirname(output), { recursive: true })
    writeFileSync(output, solutionHtml(page, route, name))
    solutions++
  }
  districts++
}

console.log(`Generadas ${solutions} páginas preliminares en ${districts} distritos andinos; ${detailed} fichas propias con calculadoras.`)

// Genera rutas legibles para cada distrito tras la compilación de Vite.
// Las páginas son noindex hasta que exista contenido territorial propio.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { districtPath } from '../src/district-url.js'
import { lampaTitle, lampaDescription, lampaProjects } from '../src/data/lampa.js'
import { puyuscaTitle, puyuscaDescription, puyuscaProjects } from '../src/data/puyusca.js'
import { perfiles } from '../src/data/perfiles-editorial.js'
import { solucionesHtml } from '../src/soluciones.js'
import { brechas, formato } from '../src/censo-indicadores.js'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const dist = join(root, 'dist')
const template = readFileSync(join(dist, 'mi-distrito', 'index.html'), 'utf8')
const places = JSON.parse(readFileSync(join(root, 'src', 'data', 'ubigeos.json'), 'utf8'))
const site = 'https://liberalismocomunal.org'
const titleCase = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s-])\p{L}/gu, match => match.toLocaleUpperCase('es-PE'))
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const routes = new Set()
// Distritos con análisis editorial publicado: se indexan y llevan su contenido en el HTML estático.
const editorial = {
  '050804': { title: lampaTitle, description: lampaDescription, projects: lampaProjects, heading: 'Lampa, Páucar del Sara Sara, Ayacucho', figure: '<figure><img src="/plaza-lampa.jpg" alt="Fiesta Qero Qayles en la plaza de Lampa, 2017" width="1280" height="720"/><figcaption>Foto de <a href="https://commons.wikimedia.org/wiki/File:Qero_Qayles._Llegada_de_cargadores_a_la_Plaza_del_distrito_de_Lampa.jpg">Sebastian Velazco Motta</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption></figure>' },
  '050706': { title: puyuscaTitle, description: puyuscaDescription, projects: puyuscaProjects, heading: 'Puyusca, Parinacochas, Ayacucho', figure: '<figure><img src="/laguna-parinacochas-incahuasi.jpg" alt="Volcán Sara Sara y laguna Parinacochas desde Incahuasi, 2002" width="858" height="576"/><figcaption>Foto de <a href="https://commons.wikimedia.org/wiki/File:Le_volcan_Sarasara_et_le_lac_Parinacochas._Vue_des_hauteurs_d%27Incawasi.jpg">Pierre-Olivier Combelles</a>, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>.</figcaption></figure>' },
}

const pausaTopics = [
  ['agua', 'Agua en Pausa: empezar por Renco', 'La Contraloría informó en abril de 2026 que una obra de agua y saneamiento en Renco no estaba funcionando. La primera tarea es comprobar su estado actual y la causa técnica.'],
  ['residuos', 'Residuos: medir el sistema que Pausa ya tiene', 'Hay un plan municipal para valorizar residuos orgánicos y una infraestructura en Tantarpampa, anexo de Renco. La primera decisión es comprobar cuánto funciona hoy.'],
  ['universidad', 'Que la universidad en Pausa abra caminos reales', 'La UGEL informó en diciembre de 2026 una oferta de 40 vacantes públicas de la filial de la UNSCH en Pausa: 20 en Economía y 20 en Ingeniería de Sistemas.'],
  ['mineria', 'Minería en Pausa: derechos y datos a la vista', 'Una concesión, un instrumento ambiental y una operación efectiva son situaciones diferentes; la comunidad necesita ver esa diferencia.'],
  ['essalud', '¿Por qué salir de Pausa para atenderse en EsSalud?', 'Pausa no figura con sede propia en el directorio consultado. En Coracora funciona un CAP I de EsSalud.'],
  ['alcohol', 'Alcohol en Pausa: escuchar antes de etiquetar', 'La respuesta responsable empieza con datos actuales, atención voluntaria y confidencial.'],
  ['convivencia', 'Hacer visible la ruta de apoyo en Pausa', 'El MIMP registra un Centro Emergencia Mujer en Pausa. Falta revisar si las personas de toda la provincia pueden llegar a él.'],
]
editorial['050801'] = {
  title: 'Pausa, Ayacucho: problemas y soluciones municipales | Liberalismo Comunal',
  description: 'Análisis territorial de Pausa, capital de Páucar del Sara Sara: agua en Renco, residuos, universidad, minería, EsSalud y convivencia, con fuentes públicas.',
  heading: 'Pausa, Páucar del Sara Sara, Ayacucho', figure: '',
  body: path => pausaTopics.map(([id, title, text]) => `<article><h2><a href="${path}?problema=${id}">${escapeHtml(title)}</a></h2><p>${escapeHtml(text)}</p></article>`).join(''),
}
const provinciaDe = ubigeo => titleCase(places.find(place => place.ubigeo === ubigeo).provincia).replace('Maranon', 'Marañón').replace(' Del ', ' del ')
const departamentoDe = ubigeo => titleCase(places.find(place => place.ubigeo === ubigeo).departamento)
const censo = {}
// Tabla del Censo 2025 para el HTML estático de los distritos.
function tablaCenso(ubigeo) {
  const dep = ubigeo.slice(0, 2)
  censo[dep] ??= JSON.parse(readFileSync(join(root, 'public', 'datos', 'censo', `${dep}.json`), 'utf8'))
  const datos = censo[dep].distritos[ubigeo]
  if (!datos) return ''
  const filas = brechas(datos.n, censo[dep].nacional).map(b => `<tr><th>${escapeHtml(b.titulo)}</th><td>${formato(b.cantidad)} de ${formato(b.total)} ${b.unidad}</td><td>${formato(b.aqui)} %</td><td>${formato(b.pais)} %</td></tr>`).join('')
  return `<section><h2>Censo 2025</h2><p>${formato(datos.n.pob)} habitantes censados.</p><table><thead><tr><th>Carencia</th><th>Cantidad</th><th>Distrito</th><th>Perú</th></tr></thead><tbody>${filas}</tbody></table><p>Fuente: INEI, Censo 2025.</p></section>`
}
function soluciones(ubigeo) {
  const archivo = join(root, 'content', 'soluciones', `${ubigeo}.md`)
  return existsSync(archivo) ? `<h2>Soluciones y alternativas</h2>${solucionesHtml(readFileSync(archivo, 'utf8'), JSON.parse(readFileSync(archivo.replace(/md$/, 'json'), 'utf8')))}` : ''
}
// Perfiles preliminares: el HTML estático lleva la misma evidencia que la página.
for (const [ubigeo, perfil] of Object.entries(perfiles)) editorial[ubigeo] = {
  title: `${perfil.nombre}, ${departamentoDe(ubigeo)}: agua, salud y necesidades del distrito | Liberalismo Comunal`,
  description: `Perfil preliminar de ${perfil.nombre}, ${provinciaDe(ubigeo)}, con datos del Censo 2025 y fuentes públicas: agua, saneamiento, electricidad y salud.`,
  heading: `${perfil.nombre}, ${provinciaDe(ubigeo)}, ${departamentoDe(ubigeo)}`, figure: '',
  body: () => `<p>${escapeHtml(perfil.intro)}</p><p>Perfil preliminar, sin consulta a las comunidades. Revisión del 23 de diciembre de 2026.</p>${tablaCenso(ubigeo)}<h2>Lo que sabemos</h2>${perfil.hallazgos.map(([title, text, [label, url]]) => `<article><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)} <a href="${escapeHtml(url)}">${escapeHtml(label)}</a></p></article>`).join('')}${soluciones(ubigeo) || `<h2>Por dónde empezar</h2>${perfil.ideas.map(([title, text, before]) => `<article><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)} Antes hay que saber: ${escapeHtml(before)}</p></article>`).join('')}`}`,
}

for (const place of places) {
  const path = districtPath(place)
  if (routes.has(path)) throw new Error(`Ruta distrital duplicada: ${path}`)
  routes.add(path)
  const district = titleCase(place.distrito)
  const province = titleCase(place.provincia)
  const department = titleCase(place.departamento)
  const published = editorial[place.ubigeo]
    const title = escapeHtml(published ? published.title : `Problemas y soluciones para ${district} | Liberalismo Comunal`)
  const description = escapeHtml(published ? published.description : `Explora problemas municipales y soluciones preliminares para ${district}, ${province}, ${department}. Revisa pasos, indicadores y una simulación de presupuesto.`)
  const url = `${site}${path}`
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${published ? 'index, follow, max-image-preview:large' : 'noindex, follow'}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${description}" />`)
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
    .replace('<h1>Problemas y soluciones municipales por distrito</h1>', `<h1>Problemas y soluciones para ${escapeHtml(district)}, ${escapeHtml(province)}</h1>`)
    .replace('Selecciona departamento, provincia y distrito para explorar ocho áreas de trabajo y dieciséis soluciones municipales preliminares.', `En ${escapeHtml(district)}, ${escapeHtml(province)}, ${escapeHtml(department)}, puedes explorar ocho áreas de trabajo y dieciséis soluciones municipales preliminares.`)
  if (published) {
    const projects = published.body ? published.body(path) : published.projects.map(project => `<article><h2><a href="${path}?problema=${project.id}">${escapeHtml(project.title)}</a></h2><p>${escapeHtml(project.summary)}</p><p>${escapeHtml(project.highlight)} · ${escapeHtml(project.highlightLabel)}</p></article>`).join('')
    html = html
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
      .replace(/<main>[\s\S]*?<\/main>/, `<main><h1>${published.heading}</h1><p>${description}</p>${published.figure}${projects}<p><a href="/mi-distrito/">Explorar otro distrito</a></p></main>`)
  }
  if (!published) html = html.replace('</main>', `${tablaCenso(place.ubigeo)}</main>`)
  const output = join(dist, path, 'index.html')
  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, html)
}

console.log(`Generadas ${routes.size} rutas distritales legibles en dist/`)

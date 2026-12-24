// Refleja las alternativas andinas en el HTML estático de cada distrito.
// Las páginas con una ficha editorial propia conservan el contenido de esa ficha.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { districtPath } from '../src/district-url.js'
import { districtSolutions, isAndeanDistrict, solutionSources } from '../src/data/district-solutions.js'
import { perfiles } from '../src/data/perfiles-editorial.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (...path) => JSON.parse(readFileSync(join(root, ...path), 'utf8'))
const places = read('src/data/ubigeos.json')
const { catalogue, labels } = read('public/datos/soluciones-sierra/banco.json')
const censusByDepartment = new Map()
const esc = text => String(text ?? '').replace(/[&<>"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[character]))
const paragraph = value => `<p>${esc(value)}</p>`
const list = values => `<ul>${values.map(value => `<li>${esc(value)}</li>`).join('')}</ul>`
const condition = code => code.startsWith('!') ? `Se ha descartado: ${labels[code.slice(1)]?.text || code.slice(1)}` : labels[code]?.text || code

function taggedAlternatives(result) {
  if (!result) return ''
  return [
    ...(result.active || []).map(item => `<article><h5>${esc(catalogue[item.id]?.title)}</h5>${paragraph(item.preliminary ? 'Activada con indicio pendiente de confirmación.' : 'Activada por las etiquetas del distrito.')}${list(item.reasons.map(condition))}${item.adjustments.length ? list(item.adjustments) : ''}${catalogue[item.id]?.evidence ? paragraph(catalogue[item.id].evidence.nota) : ''}</article>`),
    ...(result.covered || []).map(item => `<article><h5>Revisar el servicio existente: ${esc(catalogue[item.id]?.title)}</h5>${list(item.reasons.map(condition))}</article>`),
    ...(result.blocked || []).map(id => `<article><h5>Desaconsejada: ${esc(catalogue[id]?.title)}</h5>${paragraph(catalogue[id]?.evidence?.nota)}</article>`),
    ...(result.questions?.length ? ['<h5>Qué falta averiguar</h5>' + list(result.questions.map(code => code.startsWith('!') ? 'Comprobar si se descarta: ' + (labels[code.slice(1)]?.text || code.slice(1)) : condition(code)))] : []),
  ].join('')
}

function section(model, activations) {
  const axes = model.axes.map(axis => {
    const subaxes = axis.subaxes.map(item => {
      const result = activations[item.id]
      return `<details><summary><b>${esc(item.id + ' ' + item.title)} · ${esc(item.proposal)}</b></summary>${paragraph(item.scene)}<h4>Cómo se podría hacer</h4>${paragraph(item.implementation)}<h4>Qué se ganaría</h4>${paragraph(item.gain)}${paragraph('Responsables: ' + item.actors)}${paragraph('Indicador: ' + item.indicator)}${taggedAlternatives(result)}</details>`
    }).join('')
    return `<details${axis.id === model.priority ? ' open' : ''}><summary><b>${esc(axis.title)}</b></summary><h3>${esc(axis.headline)}</h3>${paragraph(axis.story)}<h4>La realidad que debemos examinar</h4>${paragraph(axis.evidence)}${axis.findings.map(([title, text, source]) => `<p><b>${esc(title)}</b> ${esc(text)} ${source?.[1] ? `<a href="${esc(source[1])}">${esc(source[0])}</a>` : ''}</p>`).join('')}<h4>Desde el Liberalismo Comunal</h4>${paragraph(axis.principle)}${subaxes}<h4>Cómo iniciar y sostener las mejoras</h4>${paragraph(axis.funding)}</details>`
  }).join('')
  return `<section id="soluciones" aria-label="Soluciones y alternativas"><h2>Soluciones y alternativas para ${esc(model.name)}</h2>${paragraph(model.introduction)}<p>Personajes y escenas ficticios. Ideas por contrastar con la población. Las etiquetas activan alternativas para estudiar.</p>${axes}<h3>Fuentes</h3><ul><li><a href="${solutionSources.census}">INEI · Censo 2025</a></li><li><a href="${solutionSources.places}">INEI · Directorio de centros poblados 2017</a></li><li><a href="${solutionSources.municipality}">Ley Orgánica de Municipalidades</a></li><li><a href="${solutionSources.jass}">PCM · Juntas de saneamiento</a></li></ul></section>`
}

let total = 0
for (const place of places) {
  const code = place.ubigeo, department = code.slice(0, 2)
  if (!censusByDepartment.has(department)) censusByDepartment.set(department, read('public/datos/censo', `${department}.json`))
  const data = censusByDepartment.get(department).distritos[code]
  if (!isAndeanDistrict(place, data) || existsSync(join(root, 'content/soluciones', `${code}.md`))) continue
  const file = join(root, 'dist', districtPath(place), 'index.html')
  const model = districtSolutions(place, data, perfiles[code]?.nombre ?? (code === '050801' ? 'Pausa' : undefined), perfiles[code])
  const activations = read('public/datos/soluciones-sierra', `${code}.json`)
  const html = readFileSync(file, 'utf8')
  writeFileSync(file, html.replace('</main>', `${section(model, activations)}</main>`))
  total++
}

console.log(`Generadas las alternativas y los cien subejes en ${total} páginas distritales andinas.`)

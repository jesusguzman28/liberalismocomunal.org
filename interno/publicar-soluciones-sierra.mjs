// Redacta las propuestas andinas utilizando las reglas del banco. La clasificación
// se mantiene en memoria; los archivos públicos solo llevan el texto para lectores.
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { lugares, perfilCensal } from './censo.mjs'
import { distritos } from './distritos.mjs'
import { banco } from './banco.mjs'
import { perfil, decide } from './activar.mjs'
import { districtSolutions, isAndeanDistrict, solutionSources } from '../src/data/district-solutions.js'
import { perfiles } from '../src/data/perfiles-editorial.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const destination = join(root, 'public/datos/soluciones-sierra')
const weights = { fuerte: 4, moderada: 3, mixta: 2, debil: 1 }
const known = new Map(Object.values(distritos).map(d => [d.ubigeo, d]))
const departments = new Map()
const clean = text => String(text ?? '').replace(/\s+/g, ' ').trim()
const lower = text => text.charAt(0).toLocaleLowerCase('es-PE') + text.slice(1)
const sentence = text => /[.!?]$/.test(text) ? text : text + '.'

function districtActivations(place) {
  const raw = known.get(place.ubigeo) ?? perfilCensal(place.ubigeo)
  if (!raw) return new Map()
  const p = perfil(raw)
  const results = banco.map(s => ({ s, ...decide(s, p) }))
  const subaxes = new Map()
  for (let axis = 1; axis <= 10; axis++) {
    for (let sub = 1; sub <= 10; sub++) {
      const code = `${axis}.${sub}`
      const candidates = results.filter(x => x.s.subejes.includes(code))
      const active = candidates.filter(x => x.estado === 'activa')
        .sort((a, b) => (weights[b.s.evidencia?.nivel] ?? 1) - (weights[a.s.evidencia?.nivel] ?? 1) || a.conIndicio.length - b.conIndicio.length)
      const covered = candidates.some(x => x.estado === 'cubierta')
      subaxes.set(code, { active, covered })
    }
  }
  return subaxes
}

// Los motivos, estados, identificadores y notas de evidencia permanecen en el
// motor. Solo se incorporan al relato las intervenciones y ajustes pertinentes.
function optionText(item) {
  const title = clean(item.s.nombre)
  const opening = item.conIndicio.length
    ? `Si la consulta confirma esta necesidad, se podría estudiar la propuesta «${title}».`
    : `Se podría probar la propuesta «${title}».`
  const adjustments = [...new Set(item.aplican.map(clean))].map(sentence)
  return [opening, ...adjustments].join(' ')
}

function markdown(place, model, activations) {
  const sources = new Map()
  function reference(label, url) {
    if (!url) return ''
    if (!sources.has(url)) sources.set(url, { index: sources.size + 1, label: clean(label) })
    return `[${sources.get(url).index}]`
  }
  const census = () => reference('INEI · Censo Nacional 2025', solutionSources.census)
  const directory = () => reference('INEI · Directorio Nacional de Centros Poblados 2017', solutionSources.places)
  const municipality = () => reference('Ley Orgánica de Municipalidades', solutionSources.municipality)
  const jass = () => reference('PCM · Rol de las municipalidades con las JASS', solutionSources.jass)
  const body = model.axes.map(axis => {
    const used = new Set()
    const facts = [`${axis.evidence} ${[1,4,5,9,10].includes(axis.id) ? directory() : census()}`]
    for (const [title, text, source] of axis.findings) {
      facts.push(`${clean(title)}. ${clean(text)} ${source?.[1] ? reference(source[0], source[1]) : ''}`)
    }
    const firstOptions = axis.subaxes.flatMap(item => activations.get(item.id)?.active || [])
      .filter(item => { if (used.has(item.s.id)) return false; used.add(item.s.id); return true })
      .slice(0, 2)
    const implementation = [axis.funding, axis.principle, ...firstOptions.map(optionText)]
    implementation[0] += ` ${municipality()}${axis.id === 3 ? ' ' + jass() : ''}`
    const subaxes = axis.subaxes.map(item => {
      const result = activations.get(item.id)
      const extra = (result?.active || []).filter(x => !firstOptions.some(first => first.s.id === x.s.id)).slice(0, 2)
      const options = extra.map(optionText)
      const text = [
        item.scene, item.implementation, ...options,
        ...(result?.covered ? ['Conviene revisar el funcionamiento y la cobertura de las intervenciones existentes antes de ampliar los servicios.'] : []),
        `El beneficio esperado sería ${lower(item.gain).replace(/\.$/, '')}.`,
        `Participarían ${lower(item.actors).replace(/\.$/, '')}. Para evaluar el resultado se mediría ${lower(item.indicator).replace(/\.$/, '')}.`,
      ].map(clean).join(' ')
      return `- **${item.id} ${item.title}.** ${text}`
    }).join('\n')
    return `## ${axis.id}. ${axis.headline}\n${axis.story}\n\n${facts.join('\n\n')}\n\n### Quién\n${axis.who}\n\n### Cómo se haría\n${implementation.join('\n\n')}\n\n### Qué se gana\n${axis.gain}\n\n### Subejes\n${subaxes}`
  })
  const references = [...sources].map(([url, { index, label }]) => `- [${index}] [${label}](${url})`).join('\n')
  return `---\nubigeo: ${place.ubigeo}\nfecha: 2026-12-23\npersonajes: Los personajes y las escenas son imaginarios. Las cifras se atribuyen a sus fuentes públicas.\n---\n${model.introduction}\n\n${body.join('\n\n')}\n\n## Cierre\nEl futuro de ${model.name} se construye con las decisiones libres de sus vecinos, los acuerdos que pueden sostener y los resultados que pueden exigir a sus autoridades.\n\n## Fuentes\n${references}\n`
}

mkdirSync(destination, { recursive: true })
// Retirar el anterior catálogo público de clasificación.
rmSync(join(destination, 'banco.json'), { force: true })
function publish(file, data) {
  const target = join(destination, file)
  const temporary = join(destination, `.${file}.${process.pid}.tmp`)
  writeFileSync(temporary, JSON.stringify(data))
  renameSync(temporary, target)
}
const published = []
for (const place of lugares) {
  const department = place.ubigeo.slice(0, 2)
  if (!departments.has(department)) {
    departments.set(department, JSON.parse(readFileSync(join(root, 'public/datos/censo', `${department}.json`), 'utf8')))
  }
  const data = departments.get(department).distritos[place.ubigeo]
  if (!isAndeanDistrict(place, data)) continue
  const editorial = perfiles[place.ubigeo]
  const model = districtSolutions(place, data, editorial?.nombre ?? (place.ubigeo === '050801' ? 'Pausa' : undefined), editorial)
  const md = markdown(place, model, districtActivations(place))
  publish(`${place.ubigeo}.json`, { name: model.name, md })
  published.push(place.ubigeo)
}
publish('index.json', published)
const supported = new Set(published)
for (const file of readdirSync(destination)) {
  if (/^\d{6}\.json$/.test(file) && !supported.has(file.slice(0, 6))) rmSync(join(destination, file), { force: true })
}
console.log(`Redactadas las alternativas de ${published.length} distritos andinos a partir del motor interno.`)

// Produce los resultados públicos de activar.mjs para las páginas andinas.
// No calcula reglas alternativas al banco: perfil() y decide() son la fuente.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { lugares, perfilCensal } from './censo.mjs'
import { distritos } from './distritos.mjs'
import { etiquetas, fuenteDe } from './etiquetas.mjs'
import { banco } from './banco.mjs'
import { perfil, decide } from './activar.mjs'
import { isAndeanDistrict } from '../src/data/district-solutions.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const destination = join(root, 'public/datos/soluciones-sierra')
const weights = { fuerte: 4, moderada: 3, mixta: 2, debil: 1 }
const known = new Map(Object.values(distritos).map(d => [d.ubigeo, d]))
const labels = Object.fromEntries(Object.entries(etiquetas).map(([code, text]) => [code, { text, source: fuenteDe(code) }]))
const departments = new Map()
const conditions = text => text.match(/!?[a-z]+:[a-z0-9-]+|ti[<>]=\d/g) ?? []

export function districtActivations(place, census) {
  const raw = known.get(place.ubigeo) ?? perfilCensal(place.ubigeo)
  if (!raw) return {}
  const localities = census?.l?.[1] ?? []
  const inhabited = localities.filter(([, population]) => population > 0)
  const altitudes = inhabited.map(([, , altitude]) => altitude).filter(Number.isFinite)
  // El directorio aporta el número y la altitud de las localidades, sin suponer
  // que la más poblada sea la capital ni comparar dos censos de distinta cobertura.
  const input = {
    ...raw,
    ...(altitudes.length && {
      alt_min: raw.alt_min ?? Math.min(...altitudes),
      alt_max: raw.alt_max ?? Math.max(...altitudes),
    }),
    num: {
      ...raw.num,
      ...(localities.length && raw.num?.centros_poblados == null && { centros_poblados: inhabited.length }),
    },
  }
  const p = perfil(input)
  const results = banco.map(s => ({ s, ...decide(s, p) }))
  const subaxes = {}
  for (let axis = 1; axis <= 10; axis++) {
    for (let sub = 1; sub <= 10; sub++) {
      const code = `${axis}.${sub}`
      const candidates = results.filter(x => x.s.subejes.includes(code))
      if (!candidates.length) continue
      const active = candidates.filter(x => x.estado === 'activa')
        .sort((a, b) => (weights[b.s.evidencia?.nivel] ?? 1) - (weights[a.s.evidencia?.nivel] ?? 1) || a.conIndicio.length - b.conIndicio.length)
        .map(x => ({
          id: x.s.id, reasons: x.motivo, preliminary: x.conIndicio.length > 0,
          adjustments: x.aplican, review: x.sinRevisarCubierto,
          ...(x.motivo.some(t => p.ev[t]) && { facts: Object.fromEntries(x.motivo.filter(t => p.ev[t]).map(t => [t, p.ev[t]])) }),
        }))
      const covered = candidates.filter(x => x.estado === 'cubierta').map(x => ({ id: x.s.id, reasons: x.cubierto }))
      const blocked = candidates.filter(x => x.estado === 'bloqueada').map(x => x.s.id)
      const pending = new Map()
      for (const x of candidates.filter(x => ['casi', 'sin-datos'].includes(x.estado))) {
        for (const tag of new Set(x.duda.flatMap(conditions))) {
          pending.set(tag, (pending.get(tag) ?? 0) + (x.estado === 'casi' ? 3 : 1))
        }
      }
      const questions = [...pending].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([tag]) => tag)
      if (active.length || covered.length || blocked.length || questions.length) {
        subaxes[code] = { ...(active.length && { active }), ...(covered.length && { covered }), ...(blocked.length && { blocked }), ...(questions.length && { questions }) }
      }
    }
  }
  return subaxes
}

mkdirSync(destination, { recursive: true })
let total = 0
for (const place of lugares) {
  const department = place.ubigeo.slice(0, 2)
  if (!departments.has(department)) {
    const census = JSON.parse(readFileSync(join(root, 'public/datos/censo', `${department}.json`), 'utf8'))
    departments.set(department, { census })
  }
  const { census } = departments.get(department)
  const data = census.distritos[place.ubigeo]
  if (!isAndeanDistrict(place, data)) continue
  writeFileSync(join(destination, `${place.ubigeo}.json`), JSON.stringify(districtActivations(place, data)))
  total++
}

const catalogue = Object.fromEntries(banco.map(s => [s.id, {
  title: s.nombre,
  ...(s.evidencia && { evidence: s.evidencia }),
  ...(s.mundo && { experience: s.mundo }),
  ...(s.costo && { cost: s.costo }),
}]))
writeFileSync(join(destination, 'banco.json'), JSON.stringify({ catalogue, labels }))
console.log(`Alternativas del banco contrastadas con las etiquetas de ${total} distritos andinos.`)

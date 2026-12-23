// Ordena los distritos por necesidad (Censo 2025) y escribe la cola de trabajo.
//   node interno/programa.mjs              genera PROGRAMA.md y datos/programa.csv
//   node interno/programa.mjs 160109       explica el puntaje de un distrito
import { writeFileSync } from 'node:fs'
import { lugares, numerosDe, titulo } from './censo.mjs'
import { distritos } from './distritos.mjs'
import { perfiles } from '../src/data/perfiles-editorial.js'

// [clave, peso, qué mide, proporción de 0 a 1]
const criterios = [
  ['agua', 22, 'viviendas sin red pública ni pilón', (n) => 1 - (n.viv_agua_red + n.viv_pilon) / n.viviendas],
  ['desague', 22, 'viviendas al aire libre o río, más la mitad de las de pozo ciego', (n) => (n.viv_aire_libre + n.viv_pozo_ciego / 2) / n.viviendas],
  ['luz', 10, 'viviendas sin energía eléctrica', (n) => n.viv_sin_luz / n.viv_luz_total],
  ['cocina', 10, 'hogares que cocinan con leña', (n) => n.hog_lena / n.hog_cocina_total],
  ['seguro', 10, 'personas sin seguro de salud', (n) => n.sin_seguro / n.pob],
  ['estudio', 10, 'personas de 3 a 24 años que no asisten', (n) => n.no_asiste / n.pob3_24],
  ['basura', 8, 'hogares sin recolector municipal', (n) => 1 - n.hog_recolector / n.hogares],
  ['internet', 8, 'hogares sin internet (mínimo estimado)', (n) => 1 - Math.min(1, (n.hog_internet_movil + n.hog_internet_fijo) / n.hogares)],
]
const PESO_MAGNITUD = 0.2 // 80 % intensidad de las carencias, 20 % cantidad de personas
const publicados = { '050801': 'publicado', '050804': 'publicado', '050706': 'publicado', ...Object.fromEntries(Object.keys(perfiles).map((u) => [u, 'perfil publicado'])) }
const perfilados = new Set(Object.values(distritos).map((d) => d.ubigeo))

const filas = [], sinDatos = []
for (const l of lugares) {
  const n = numerosDe(l.ubigeo)
  if (!n) { sinDatos.push(l); continue }
  filas.push({ ...l, n, r: Object.fromEntries(criterios.map(([k, , , f]) => [k, f(n)])) })
}
// Cada proporción se lleva a 0-100 entre los percentiles 5 y 95, para que un caso extremo no aplaste al resto.
const pctil = (xs, p) => xs.toSorted((a, b) => a - b)[Math.round((xs.length - 1) * p)]
const escala = (xs) => { const a = pctil(xs, 0.05), b = pctil(xs, 0.95); return (x) => 100 * Math.min(1, Math.max(0, (x - a) / (b - a))) }
const esc = Object.fromEntries(criterios.map(([k]) => [k, escala(filas.map((f) => f.r[k]))]))
function puntua(pesos, mag) {
  const total = Object.values(pesos).reduce((a, b) => a + b, 0)
  const inten = filas.map((f) => Object.entries(pesos).reduce((s, [k, w]) => s + (w * esc[k](f.r[k])) / total, 0))
  const personas = filas.map((f, i) => Math.log10(1 + (f.n.pob * inten[i]) / 100)), em = escala(personas)
  return inten.map((x, i) => (1 - mag) * x + mag * em(personas[i]))
}
const base = Object.fromEntries(criterios.map(([k, w]) => [k, w]))
puntua(base, PESO_MAGNITUD).forEach((p, i) => (filas[i].puntaje = p))

// Sensibilidad: en cuántos de 6 escenarios el distrito sigue entre los 100 primeros.
const escenarios = [
  [base, PESO_MAGNITUD], [base, 0], [base, 0.4],
  [Object.fromEntries(criterios.map(([k]) => [k, 1])), PESO_MAGNITUD],
  [{ ...base, agua: 40, desague: 40 }, PESO_MAGNITUD],
  [{ ...base, seguro: 25, estudio: 25 }, PESO_MAGNITUD],
]
for (const f of filas) f.firme = 0
for (const [p, m] of escenarios) puntua(p, m).map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).slice(0, 100).forEach(([, i]) => filas[i].firme++)

filas.sort((a, b) => b.puntaje - a.puntaje).forEach((f, i) => {
  f.puesto = i + 1
  f.estado = publicados[f.ubigeo] ?? (perfilados.has(f.ubigeo) ? 'en investigación' : 'pendiente')
})
const pc = (x) => `${(100 * x).toFixed(0)} %`, pedido = process.argv[2]
if (pedido) {
  const f = filas.find((x) => x.ubigeo === pedido)
  if (!f) { console.log(`Sin datos censales para ${pedido}`); process.exit(1) }
  console.log(`${titulo(f.distrito)}, ${titulo(f.provincia)}, ${titulo(f.departamento)}: puesto ${f.puesto}, ${f.puntaje.toFixed(1)} puntos, ${f.n.pob} habitantes, ${f.estado}`)
  for (const [k, w, t] of criterios) console.log(`  ${pc(f.r[k]).padStart(6)}  ${t} (peso ${w})`)
} else {
  const col = criterios.map(([k]) => k)
  writeFileSync(new URL('./datos/programa.csv', import.meta.url), [['puesto', 'ubigeo', 'departamento', 'provincia', 'distrito', 'puntaje', 'poblacion', ...col, 'firmeza_de_6', 'estado'].join(','),
    ...filas.map((f) => [f.puesto, f.ubigeo, titulo(f.departamento), titulo(f.provincia), titulo(f.distrito), f.puntaje.toFixed(1), f.n.pob, ...col.map((k) => (100 * f.r[k]).toFixed(1)), f.firme, f.estado].join(','))].join('\n') + '\n')
  const cab = '| N.º | Ubigeo | Distrito | Puntaje | Hab. | Sin agua | Desagüe | Sin luz | No estudia | Firmeza | Estado |\n|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---|'
  const fila = (f) => `| ${f.puesto} | ${f.ubigeo} | ${titulo(f.distrito)}, ${titulo(f.provincia)}, ${titulo(f.departamento)} | ${f.puntaje.toFixed(1)} | ${f.n.pob.toLocaleString('es-PE')} | ${pc(f.r.agua)} | ${pc(f.r.desague)} | ${pc(f.r.luz)} | ${pc(f.r.estudio)} | ${f.firme}/6 | ${f.estado} |`
  const deptos = Object.entries(Object.groupBy(filas.slice(0, 100), (f) => titulo(f.departamento))).sort((a, b) => b[1].length - a[1].length)
  // Olas de 100 puestos: todas las empezadas y siempre una más con pendientes.
  const primero = filas.findIndex((f) => f.estado === 'pendiente'), cuantas = primero < 0 ? Math.ceil(filas.length / 100) : Math.floor(primero / 100) + 2
  const olas = Array.from({ length: cuantas }, (_, i) => [i, filas.slice(100 * i, 100 * i + 100)]).filter(([, x]) => x.length)
    .map(([i, x]) => `## Ola ${i + 1}: puestos ${100 * i + 1} a ${100 * i + x.length}\n\n${cab}\n${x.map(fila).join('\n')}`)
  writeFileSync(new URL('./PROGRAMA.md', import.meta.url), `# Programa nacional de análisis distritales

Generado por \`node interno/programa.mjs\`; no editar a mano. ${filas.length} distritos ordenados por necesidad. La lista completa está en \`datos/programa.csv\`.

## Cómo se ordena

Datos del Censo 2025 (INEI). Es un orden de trabajo del equipo, no un índice oficial de pobreza. El ${100 * (1 - PESO_MAGNITUD)} % del puntaje es la intensidad de las carencias y el ${100 * PESO_MAGNITUD} %, la cantidad de personas.

| Criterio | Peso | Qué mide |
|---|---:|---|
${criterios.map(([k, w, t]) => `| ${k} | ${w} | ${t} |`).join('\n')}

**Firmeza**: en cuántos de seis escenarios de pesos el distrito sigue entre los 100 primeros. No mide anemia, violencia, peligros naturales ni economía: no hay cuadros distritales de eso en esta descarga y pueden adelantar un distrito. Tener red de agua no garantiza agua segura ni continua.

Sin datos en el Censo 2025: ${sinDatos.map((l) => `${titulo(l.distrito)} (${l.ubigeo})`).join(', ')}.

## Los 100 primeros por departamento

${deptos.map(([d, x]) => `${d} ${x.length}`).join(' · ')}

${olas.join('\n\n')}

## Ya empezados

${cab}
${filas.filter((f) => f.estado !== 'pendiente').map(fila).join('\n')}
`)
  console.log(`${filas.length} ordenados, ${sinDatos.length} sin datos; firmes 6/6 en el top 100: ${filas.slice(0, 100).filter((f) => f.firme === 6).length}`)
}

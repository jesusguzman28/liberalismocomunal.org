// Prepara para la web los datos de todos los distritos, un archivo por departamento.
//   node interno/publicar-censo.mjs   -> public/datos/censo/<dep>.json
// Cada distrito: { n: números del Censo 2025, l: [total 2017, [[localidad, población, altitud]...]] }
// `nacional` trae la proporción del país, calculada con los mismos cuadros, para comparar.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { lugares, numerosDe } from './censo.mjs'

const campos = ['pob', 'pob0_14', 'pob60', 'sin_seguro', 'pob3_24', 'no_asiste', 'hogares', 'hog_quema', 'hog_recolector', 'viviendas', 'viv_agua_red', 'viv_pilon', 'viv_aire_libre', 'viv_pozo_ciego', 'viv_sin_luz', 'viv_luz_total', 'hog_lena', 'hog_cocina_total', 'hog_internet_movil', 'hog_internet_fijo']
const salida = new URL('../public/datos/censo/', import.meta.url), suma = Object.fromEntries(campos.map((c) => [c, 0]))
const deps = {}
for (const { ubigeo: u } of lugares) {
  const n = numerosDe(u)
  if (!n) continue
  const dep = u.slice(0, 2), archivo = new URL(`./datos/localidades/${dep}.json`, import.meta.url)
  deps[dep] ??= { loc: existsSync(archivo) ? JSON.parse(readFileSync(archivo)) : {}, d: {} }
  const loc = deps[dep].loc[u]
  for (const c of campos) suma[c] += n[c]
  deps[dep].d[u] = { n: Object.fromEntries(campos.map((c) => [c, n[c]])), ...(loc && { l: [loc.total, loc.lugares] }) }
}
mkdirSync(salida, { recursive: true })
for (const f of readdirSync(salida)) if (/^\d\d\.json$/.test(f)) rmSync(new URL(f, salida))
for (const [dep, { d }] of Object.entries(deps)) writeFileSync(new URL(`${dep}.json`, salida), JSON.stringify({ nacional: suma, distritos: d }) + '\n')
const todos = Object.values(deps).flatMap((x) => Object.values(x.d))
console.log(`${todos.length} distritos, ${todos.filter((x) => x.l).length} con localidades; población sumada ${suma.pob}`)

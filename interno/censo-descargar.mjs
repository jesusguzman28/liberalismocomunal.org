// Descarga cuadros distritales del Censo 2025 (INEI) para los 1 890 distritos.
//   node interno/censo-descargar.mjs            baja los temas que falten
//   node interno/censo-descargar.mjs 1152       baja solo esos temas
//   agregar --de-nuevo para volver a bajar lo ya guardado
// Un archivo por tema en interno/datos/censo2025/: { tema, consultado, columnas, filas: { ubigeo: [valores] } }
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const API = 'https://censos2025.inei.gob.pe/api/v1/resultados/cuadro-interactivo'
export const temas = {
  977: 'Grandes grupos de edad', 1025: 'Seguro de salud', 1032: 'Asistencia de 3 a 24 años',
  1083: 'Lengua materna', 1144: 'Procedencia del agua', 1152: 'Eliminación de excretas',
  1187: 'Eliminación de residuos', 1196: 'TIC en el hogar', 2460: 'Rama de actividad de la PEA ocupada',
  1161: 'Energía eléctrica', 1177: 'Energía para cocinar',
}
const LOTE = 150, PARALELO = 4
const carpeta = new URL('./datos/censo2025/', import.meta.url)
const ubigeos = JSON.parse(readFileSync(new URL('../src/data/ubigeos.json', import.meta.url))).map((x) => x.ubigeo)
const numero = (v) => { const s = String(v ?? '').replace(/\s/g, ''); return /^\d+$/.test(s) ? +s : null }

async function pide(tema, lote) {
  for (let intento = 1; ; intento++) {
    try {
      const r = await fetch(API, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(40000),
        body: JSON.stringify({ idTema: +tema, tipoFiltro: 'SELECCION_MULTIPLE', multiplesGeografias: lote.map((u) => +`9${u}`), labelAmbito: 'Distrital', nombreIndicador: temas[tema] ?? String(tema) }),
      })
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      const j = await r.json()
      if (!j.success) throw new Error(j.message)
      return j.data
    } catch (e) {
      if (intento === 3) throw new Error(`tema ${tema}: ${e.message}`)
      await new Promise((ok) => setTimeout(ok, 1500 * intento))
    }
  }
}

const args = process.argv.slice(2), deNuevo = args.includes('--de-nuevo')
const pedidos = args.filter((a) => /^\d+$/.test(a))
const lista = (pedidos.length ? pedidos : Object.keys(temas)).filter((t) => deNuevo || !existsSync(new URL(`${t}.json`, carpeta)))
const tareas = lista.flatMap((t) => Array.from({ length: Math.ceil(ubigeos.length / LOTE) }, (_, i) => [t, ubigeos.slice(i * LOTE, (i + 1) * LOTE)]))
const res = Object.fromEntries(lista.map((t) => [t, { columnas: null, claves: null, filas: {} }])), malos = new Set()
await Promise.all(Array.from({ length: PARALELO }, async () => {
  for (let x; (x = tareas.shift());) {
    const [t, lote] = x
    try {
      const d = await pide(t, lote), o = res[t]
      o.claves ??= d.columnasRenderizado.map((c) => c.columna)
      o.columnas ??= d.columnasRenderizado.map((c) => c.nombCuadro)
      for (const f of d.data) if (f.id_ambito === 9) o.filas[f.ubigeo] = o.claves.map((k) => numero(f[k]))
    } catch (e) { malos.add(t); console.error(e.message) }
  }
}))
for (const t of lista) {
  const o = res[t], n = Object.keys(o.filas).length, faltan = ubigeos.filter((u) => !o.filas[u])
  console.log(`${t} ${temas[t] ?? ''}: ${n} distritos, faltan ${faltan.length} ${faltan.slice(0, 8).join(' ')}`)
  if (malos.has(t)) { console.log('  incompleto: no se guarda'); process.exitCode = 1; continue }
  const filas = Object.keys(o.filas).sort().map((u) => `    "${u}": ${JSON.stringify(o.filas[u])}`).join(',\n')
  writeFileSync(new URL(`${t}.json`, carpeta), `{\n  "tema": ${t},\n  "consultado": "${new Date().toISOString().slice(0, 10)}",\n  "columnas": ${JSON.stringify(o.columnas)},\n  "filas": {\n${filas}\n  }\n}\n`)
}

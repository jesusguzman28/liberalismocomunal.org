// Lee los cuadros guardados del Censo 2025 y arma el perfil numérico de cualquier distrito.
import { readFileSync } from 'node:fs'
const leer = (r) => JSON.parse(readFileSync(new URL(r, import.meta.url)))
export const lugares = leer('../src/data/ubigeos.json')
const cuadros = {}
const cuadro = (t) => (cuadros[t] ??= leer(`./datos/censo2025/${t}.json`))
// En estos cuadros una celda vacía es cero: las categorías suman el total en los 1 889 distritos.
const celda = (t, u, col) => {
  const c = cuadro(t), i = c.columnas.findIndex((x) => x.startsWith(col))
  if (i < 0) throw new Error(`cuadro ${t}: no hay columna "${col}"`)
  return c.filas[u][i] ?? 0
}
export function numerosDe(u) {
  if (!cuadro(977).filas[u]) return null
  return {
    pob: celda(977, u, 'Total'), pob0_14: celda(977, u, 'De 0'), pob60: celda(977, u, 'De 60'),
    pob3: celda(1083, u, 'Total'), quechua: celda(1083, u, 'Quechua'), aimara: celda(1083, u, 'Aimara'),
    sin_seguro: celda(1025, u, 'Ninguno'), pob3_24: celda(1032, u, 'Total'), no_asiste: celda(1032, u, 'No asiste'),
    hogares: celda(1187, u, 'Total'), hog_quema: celda(1187, u, 'Se quema'), hog_recolector: celda(1187, u, 'Por recolector municipal'),
    hog_internet_movil: celda(1196, u, 'Conexión a Internet móvil'), hog_internet_fijo: celda(1196, u, 'Conexión a Internet fijo'), hog_celular: celda(1196, u, 'Teléfono celular'),
    viviendas: celda(1144, u, 'Total'), viv_agua_red: celda(1144, u, 'Red pública'), viv_pilon: celda(1144, u, 'Pilón'),
    viv_sin_desague_red: celda(1152, u, 'Total') - celda(1152, u, 'Red pública de desagüe dentro de la') - celda(1152, u, 'Red pública de desagüe dentro del'),
    viv_aire_libre: celda(1152, u, 'Sin conexión') + celda(1152, u, 'Río'), viv_pozo_ciego: celda(1152, u, 'Pozo ciego'),
    viv_luz_total: celda(1161, u, 'Total'), viv_sin_luz: celda(1161, u, 'No tiene'),
    hog_cocina_total: celda(1177, u, 'Total'), hog_lena: celda(1177, u, 'Leña'),
  }
}
const titulo = (s) => s.toLocaleLowerCase('es-PE').replace(/(^|[\s-])\p{L}/gu, (m) => m.toLocaleUpperCase('es-PE'))
const localidades = {}
const localidadesDe = (u) => (localidades[u.slice(0, 2)] ??= leer(`./datos/localidades/${u.slice(0, 2)}.json`))[u]?.lugares
// Departamentos que son selva de punta a punta. En los mixtos la región se pone a mano.
const SELVA = new Set(['16', '17', '22', '25'])
// Lo que el censo y el directorio de 2017 ya dicen de cada distrito, en etiquetas. Lo que no alcanza a decir queda desconocido.
export function etiquetasCensales(u) {
  const si = [], no = [], dep = u.slice(0, 2), selva = SELVA.has(dep)
  const pon = (tag, parte, total, umbral) => { if (total) (parte / total > umbral ? si : no).push(tag) }
  const viv = celda(1144, u, 'Total'), pob3 = celda(1083, u, 'Total')
  pon('potable:anexos-sin-red', viv - celda(1144, u, 'Red pública') - celda(1144, u, 'Pilón'), viv, 0.25)
  pon('potable:agua-por-cisterna', celda(1144, u, 'Camión'), viv, 0.10)
  if (celda(1144, u, 'Río') / viv > 0.10) si.push('agua:rio')
  if (celda(1144, u, 'Manantial') / viv > 0.10) si.push('agua:manantiales')
  pon('sanea:defecacion-aire-libre', celda(1152, u, 'Sin conexión') + celda(1152, u, 'Río'), celda(1152, u, 'Total'), 0.10)
  pon('energia:sin-red-anexos', celda(1161, u, 'Total') - celda(1161, u, 'Red pública'), celda(1161, u, 'Total'), 0.10)
  if (selva) {
    si.push('region:selva'); no.push('region:costa', 'region:sierra', 'agua:mar')
    pon('lengua:amazonica', celda(1083, u, 'Ashaninka') + celda(1083, u, 'Awaj') + celda(1083, u, 'Shipibo') + celda(1083, u, 'Otros idiomas'), pob3, 0.05)
  }
  return { si, no }
}
// Perfil automático para activar.mjs: censo y directorio. Lo demás queda desconocido hasta que alguien lo investigue.
export function perfilCensal(u) {
  const l = lugares.find((x) => x.ubigeo === u), num = l && numerosDe(u)
  if (!num) return null
  const pueblos = localidadesDe(u), alturas = (pueblos ?? []).map((x) => x[2]).filter((a) => a > 0)
  if (pueblos?.length) num.centros_poblados = pueblos.length
  return {
    nombre: `${titulo(l.distrito)} (${titulo(l.provincia)}, ${titulo(l.departamento)}) · automático`, ubigeo: u, num, ev: {}, ...etiquetasCensales(u),
    ...(alturas.length && { alt_min: Math.min(...alturas), alt_max: Math.max(...alturas) }),
  }
}
export { titulo }

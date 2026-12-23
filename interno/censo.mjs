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
// Perfil mínimo para activar.mjs: solo números; lo demás queda desconocido.
export function perfilCensal(u) {
  const l = lugares.find((x) => x.ubigeo === u), num = l && numerosDe(u)
  return num ? { nombre: `${titulo(l.distrito)} (${titulo(l.provincia)}, ${titulo(l.departamento)}) · solo Censo 2025`, ubigeo: u, num, si: [], no: [], ev: {} } : null
}
export { titulo }

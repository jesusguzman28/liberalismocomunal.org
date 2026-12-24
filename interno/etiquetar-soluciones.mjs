// Cruza las etiquetas de cada distrito con el banco y escribe qué se activa por eje en content/soluciones/<ubigeo>.json
//   node interno/etiquetar-soluciones.mjs            escribe
//   node interno/etiquetar-soluciones.mjs --revisar  falla si algún archivo quedó atrasado
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { banco } from './banco.mjs'
import { distritos } from './distritos.mjs'
import { perfilCensal } from './censo.mjs'
import { perfil, decide } from './activar.mjs'

// Cómo se le dice cada etiqueta a la gente. Si una solución se activa por una que falta, el script avisa.
const publico = {
  'salud:malaria-alta': 'malaria alta', 'salud:malaria-tratamiento-incompleto': 'tratamientos que no se terminan', 'salud:desabastecimiento': 'faltan medicinas esenciales', 'salud:tos-ferina': 'casos de tos ferina',
  'pob:dispersa': 'población repartida en muchas localidades', 'servicio:saneamiento-brecha': 'viviendas sin desagüe', 'sanea:defecacion-aire-libre': 'familias sin baño', 'potable:anexos-sin-red': 'comunidades sin red de agua',
  'ambiente:contaminacion-agua': 'agua contaminada', 'energia:sin-red-anexos': 'comunidades sin luz', 'tic:internet-hogar-bajo': 'pocos hogares con internet', 'lengua:amazonica': 'lenguas amazónicas', 'ambito:frontera': 'distrito de frontera',
  'eco:cacao': 'cacao', 'eco:forestal': 'productos del bosque', 'org:asociaciones-productores': 'productores organizados', '!acceso:capital-provincia': 'lejos de la capital provincial',
  'agua:rio': 'pueblos junto al río', 'peligro:inundacion': 'crecientes', 'conflicto:activo': 'conflicto abierto', 'region:selva': 'selva', 'residuos:quema-alta': 'basura quemada', 'comunidad:desconfianza-municipio': 'desconfianza con la municipalidad', 'educacion:eib': 'escuelas bilingües', 'acceso:fluvial': 'se llega por río',
}
// Lo que se pregunta cuando un eje no tiene nada activo.
const preguntas = {
  'seguridad:sin-comisaria': 'dónde está la comisaría más cercana', 'tic:sin-senal-anexos': 'qué comunidades no tienen señal', 'seguridad:violencia-familiar-alta': 'cuántos casos de violencia familiar se atienden', 'seguridad:conflictos-linderos': 'qué linderos están en disputa',
  'residuos:sin-recojo-anexos': 'qué comunidades no tienen recojo de basura', 'catastro:desactualizado': 'si el catastro está al día', 'educacion:eib': 'qué escuelas enseñan en la lengua de la zona', 'educacion:multigrado': 'cuántas escuelas son multigrado', 'acceso:aislado-lluvias': 'qué accesos se cortan con las lluvias',
  'riesgo:friaje-alto': 'cómo golpea el friaje', 'fiscal:canon-alto': 'cuánto pesa el canon en el presupuesto', 'fiscal:baja-ejecucion': 'cuánto del presupuesto se ejecuta', 'eco:cafe': 'qué se produce para vender',
}
const NIVEL = { fuerte: 4, moderada: 3, mixta: 2, debil: 1 }

export function activasDe(u) {
  const d = Object.values(distritos).find((x) => x.ubigeo === u) ?? perfilCensal(u), p = perfil(d)
  const res = banco.map((s) => ({ s, ...decide(s, p) }))
  const ejesDe = (x) => [...new Set(x.s.subejes.map((c) => +c.split('.')[0]))]
  const activas = res.filter((x) => x.estado === 'activa').sort((a, b) => (NIVEL[b.s.evidencia?.nivel] ?? 1) - (NIVEL[a.s.evidencia?.nivel] ?? 1) || a.conIndicio.length - b.conIndicio.length)
  const decir = (t) => { if (!publico[t]) throw new Error(`${u}: falta el nombre público de ${t}`); return publico[t] }
  const salida = {}
  for (let e = 1; e <= 10; e++) {
    // Cada solución va en su primer eje; un eje vacío toma prestadas las que también le tocan.
    let xs = activas.filter((x) => ejesDe(x)[0] === e)
    if (!xs.length) xs = activas.filter((x) => ejesDe(x).includes(e))
    const dudas = new Set(res.filter((x) => ejesDe(x).includes(e) && (x.estado === 'casi' || x.estado === 'sin-datos')).flatMap((x) => x.duda.flatMap((q) => q.match(/[a-z]+:[a-z0-9-]+/g) ?? [])))
    salida[e] = {
      activas: xs.map((x) => ({ id: x.s.id, nombre: x.s.nombre, por: x.motivo.map(decir), ...(x.conIndicio.length && { indicio: true }), ...(x.s.evidencia && { nota: x.s.evidencia.nota }) })),
      evitar: res.filter((x) => x.estado === 'bloqueada' && ejesDe(x)[0] === e).map((x) => ({ nombre: x.s.nombre, nota: x.s.evidencia.nota })),
      preguntas: xs.length ? [] : Object.keys(preguntas).filter((t) => dudas.has(t)).slice(0, 3).map((t) => preguntas[t]),
    }
    if (!xs.length && !salida[e].preguntas.length) throw new Error(`${u} eje ${e}: nada activo y ninguna pregunta`)
  }
  return salida
}

const dir = new URL('../content/soluciones/', import.meta.url)
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const u = f.slice(0, 6), destino = new URL(`${u}.json`, dir), texto = JSON.stringify(activasDe(u), null, 1) + '\n'
  if (process.argv.includes('--revisar')) {
    if (!existsSync(destino) || readFileSync(destino, 'utf8') !== texto) { console.log(`ATRASADO ${u}: correr node interno/etiquetar-soluciones.mjs`); process.exitCode = 1 }
  } else writeFileSync(destino, texto)
  console.log(u, Object.entries(JSON.parse(texto)).map(([e, x]) => `${e}:${x.activas.length}`).join(' '))
}

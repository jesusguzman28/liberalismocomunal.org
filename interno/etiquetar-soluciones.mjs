// Guía de trabajo interna: qué activa cada eje de un distrito y cómo hay que adaptarlo. No se publica.
//   node interno/etiquetar-soluciones.mjs 250203
// Quien escribe content/soluciones/<ubigeo>.md mete estas soluciones en su texto, adaptadas al lugar.
import { pathToFileURL } from 'node:url'
import { banco } from './banco.mjs'
import { distritos } from './distritos.mjs'
import { perfilCensal } from './censo.mjs'
import { perfil, decide } from './activar.mjs'

const NIVEL = { fuerte: 4, moderada: 3, mixta: 2, debil: 1 }
export function activasDe(u) {
  const p = perfil(Object.values(distritos).find((x) => x.ubigeo === u) ?? perfilCensal(u))
  const salida = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i + 1, { activas: [], evitar: [], etiquetas: p.si }]))
  for (const s of banco) {
    const r = decide(s, p), eje = salida[s.subejes[0].split('.')[0]]
    if (r.estado === 'activa') eje.activas.push({ id: s.id, nombre: s.nombre, subejes: s.subejes, por: r.motivo, ajustes: r.aplican, indicio: r.conIndicio, evidencia: s.evidencia })
    if (r.estado === 'bloqueada') eje.evitar.push({ id: s.id, nombre: s.nombre, nota: s.evidencia.nota })
  }
  for (const e of Object.values(salida)) e.activas.sort((a, b) => (NIVEL[b.evidencia?.nivel] ?? 1) - (NIVEL[a.evidencia?.nivel] ?? 1))
  return salida
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const g = activasDe(process.argv[2])
  console.log('ETIQUETAS', [...g[1].etiquetas].sort().join('  '))
  console.log('ADAPTAR ASÍ', '\n  · ' + [...new Set(Object.values(g).flatMap((e) => e.activas.flatMap((a) => a.ajustes)))].join('\n  · '))
  for (const [n, e] of Object.entries(g)) {
    console.log(`\nEJE ${n}`)
    for (const a of e.activas) console.log(`  + ${a.id} [${a.subejes.join(' ')}] ${a.nombre}\n      por ${a.por.join(', ')}${a.indicio.length ? ' (indicio)' : ''}${a.evidencia ? ` | evidencia ${a.evidencia.nivel}: ${a.evidencia.nota}` : ''}`)
    for (const a of e.evitar) console.log(`  x NO: ${a.nombre}`)
  }
}

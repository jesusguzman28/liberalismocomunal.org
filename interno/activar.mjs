// Cruza el perfil de un distrito con el banco de soluciones.
//   node interno/activar.mjs puyusca          informe del distrito
//   node interno/activar.mjs 160702           por ubigeo: cualquier distrito, solo con el Censo 2025 si no tiene perfil
//   node interno/activar.mjs --todos          matriz distritos x soluciones
//   node interno/activar.mjs --sol <id>       una solución en todos los distritos
//   node interno/activar.mjs --etiquetas      vocabulario con fuentes
//   node interno/activar.mjs --revisar        solo valida
//   agregar --tema 1 a cualquier orden para ver solo un eje (subejes 1.x)

import { pathToFileURL } from 'node:url'
import { etiquetas, familias, fuenteDe, nivelTI, derivadas, deducidas } from './etiquetas.mjs'
import { distritos } from './distritos.mjs'
import { banco, ajustesPorRasgo } from './banco.mjs'
import { perfilCensal } from './censo.mjs'

const Q = undefined // desconocido

export function perfil(d) {
  const der = derivadas(d)
  const indicio = new Set(d.si.filter((t) => t.endsWith('?')).map((t) => t.slice(0, -1)))
  const si = new Set([...der.si, ...d.si.map((t) => t.replace(/\?$/, ''))])
  const no = new Set([...der.no, ...(d.no ?? [])])
  deducidas(si, no, d.num)
  return { si, no, indicio, ti: nivelTI(si), ev: d.ev ?? {}, auto: new Set(der.si) }
}

function evalua(cond, p) {
  const m = cond.match(/^ti([<>]=)(\d)$/)
  if (m) return p.ti == null ? Q : m[1] === '>=' ? p.ti >= +m[2] : p.ti <= +m[2]
  if (cond.startsWith('!')) { const v = evalua(cond.slice(1), p); return v === Q ? Q : !v }
  if (p.si.has(cond)) return true
  if (p.no.has(cond)) return false
  return Q
}
const todasCumplen = (conds, p) => {
  const vs = conds.map((c) => evalua(c, p))
  return vs.includes(false) ? false : vs.includes(Q) ? Q : true
}

export function decide(s, p) {
  const todas = s.necesidad?.todas ?? [], alguna = s.necesidad?.alguna ?? []
  const falta = [], duda = [], motivo = []
  for (const c of todas) { const v = evalua(c, p); if (v === false) falta.push(c); else if (v === Q) duda.push(c); else motivo.push(c) }
  if (alguna.length) {
    const vs = alguna.map((c) => [c, evalua(c, p)])
    const ok = vs.filter(([, v]) => v === true).map(([c]) => c)
    motivo.push(...ok)
    if (!ok.length) (vs.every(([, v]) => v === false) ? falta : duda).push(`alguna de: ${alguna.join(', ')}`)
  }
  for (const c of s.excluye ?? []) { const v = evalua(c, p); if (v === true) falta.push(`excluida por ${c}`); else if (v === Q) duda.push(`que no haya ${c}`) }
  const viable = (s.viable ?? []).filter((c) => evalua(c, p) === true)
  const cubierto = (s.cubierto ?? []).filter((c) => evalua(c, p) === true)
  const sinRevisarCubierto = (s.cubierto ?? []).filter((c) => evalua(c, p) === Q)
  const conIndicio = motivo.filter((c) => p.indicio.has(c.replace(/^!/, '')))
  let estado = falta.length ? 'no' : duda.length ? (motivo.filter((c) => !c.startsWith('!')).length ? 'casi' : 'sin-datos') : 'activa'
  if (estado === 'activa' && cubierto.length) estado = 'cubierta'
  if (estado === 'activa' && s.evidencia?.nivel === 'contraproducente') estado = 'bloqueada'
  // ajustes de diseño: propios + por rasgo
  const todosAjustes = [...(s.ajustes ?? []), ...(s.rasgos ?? []).flatMap((r) => ajustesPorRasgo[r] ?? [])]
  const aplican = [], pendientes = new Set()
  for (const a of todosAjustes) {
    const v = todasCumplen(a.cuando, p)
    if (v === true) aplican.push(a.diseño)
    else if (v === Q) for (const c of a.cuando) if (evalua(c, p) === Q) pendientes.add(c.replace(/^!/, ''))
  }
  return { estado, falta, duda, motivo, viable, cubierto, sinRevisarCubierto, conIndicio, aplican: [...new Set(aplican)], pendientes: [...pendientes] }
}

const NIVEL = { fuerte: 4, moderada: 3, mixta: 2, debil: 1 }
const peso = (x) => (NIVEL[x.s.evidencia?.nivel] ?? 1) * 10 + x.viable.length

function donde(p, tags) {
  const ls = tags.flatMap((t) => p.ev[t.replace(/^!/, '')]?.donde ?? [])
  return ls.length ? ` | dónde: ${[...new Set(ls)].join(', ')}` : ''
}

function informe(clave) {
  const d = distritos[clave] ?? Object.values(distritos).find((x) => x.ubigeo === clave) ?? (/^\d{6}$/.test(clave) ? perfilCensal(clave) : null)
  if (!d) { console.log(`No existe "${clave}". Distritos: ${Object.keys(distritos).join(', ')}`); process.exitCode = 1; return }
  const p = perfil(d)
  const res = banco.map((s) => ({ s, ...decide(s, p) }))
  console.log(`\n${d.nombre}  [${d.ubigeo}]  nivel TI: ${p.ti ?? 'desconocido'}`)
  console.log(`Calculadas de números: ${[...p.auto].sort().join('  ')}`)
  console.log(`Contexto deducido: ${[...p.si].filter((t) => /^(entorno|clima|relieve):/.test(t)).join('  ') || 'ninguno'}`)
  if (p.indicio.size) console.log(`Solo indicios: ${[...p.indicio].join('  ')}`)
  console.log('')

  const act = res.filter((x) => x.estado === 'activa').sort((a, b) => peso(b) - peso(a))
  if (act.length) {
    console.log(`SE ACTIVAN (${act.length})`)
    for (const x of act) {
      console.log(`\n  + ${x.s.nombre}  [${x.s.subejes.join(' ')}]${x.s.tipo === 'oportunidad' ? '  (oportunidad)' : ''}`)
      console.log(`      necesidad: ${x.motivo.join(', ')}${donde(p, x.motivo)}`)
      if (x.conIndicio.length) console.log(`      OJO, se apoya en indicio: ${x.conIndicio.join(', ')}`)
      if (x.viable.length) console.log(`      a favor: ${x.viable.join(', ')}`)
      if (x.sinRevisarCubierto.length) console.log(`      antes de proponer, revisar si ya existe: ${x.sinRevisarCubierto.join(', ')}`)
      for (const a of x.aplican) console.log(`      · ${a}`)
      if (x.pendientes.length) console.log(`      el diseño cambiaría según: ${x.pendientes.join(', ')}`)
      if (x.s.origen.length) console.log(`      partir de: ${x.s.origen.join(', ')}`)
      if (x.s.mundo) console.log(`      inspiración: ${x.s.mundo}${x.s.costo ? ' | costo ' + x.s.costo : ''}`)
      if (x.s.evidencia) console.log(`      evidencia ${x.s.evidencia.nivel}: ${x.s.evidencia.nota}`)
    }
    console.log('')
  }
  const blo = res.filter((x) => x.estado === 'bloqueada')
  if (blo.length) {
    console.log(`NO HACER: se pedirían aquí pero la evidencia va en contra (${blo.length})`)
    for (const x of blo) console.log(`  x ${x.s.nombre}  (lo pediría: ${x.motivo.join(', ')})\n      ${x.s.evidencia.nota}`)
    console.log('')
  }
  const cub = res.filter((x) => x.estado === 'cubierta')
  if (cub.length) { console.log(`YA ATENDIDAS, revisar lo existente (${cub.length})`); for (const x of cub) console.log(`  = ${x.s.nombre}: ${x.cubierto.join(', ')}`); console.log('') }
  const casi = res.filter((x) => x.estado === 'casi')
  if (casi.length) {
    console.log(`CASI (${casi.length})`)
    for (const x of casi) console.log(`  ? ${x.s.nombre}\n      ya hay: ${x.motivo.join(', ')}  | falta saber: ${x.duda.join('; ')}`)
    console.log('')
  }
  const sd = res.filter((x) => x.estado === 'sin-datos')
  if (sd.length) console.log(`SIN DATOS (${sd.length}): ${sd.map((x) => x.s.id).join(', ')}\n`)

  const cuenta = {}
  for (const x of res.filter((r) => r.estado === 'casi' || r.estado === 'sin-datos'))
    for (const t of new Set(x.duda.flatMap((q) => q.match(/[a-z]+:[a-z0-9-]+|ti[<>]=\d/g) ?? []))) cuenta[t] = (cuenta[t] ?? 0) + 1
  for (const x of act) for (const t of x.pendientes) cuenta[t] = (cuenta[t] ?? 0) + 0.5
  const top = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 12)
  if (top.length) {
    console.log('QUÉ AVERIGUAR PRIMERO (activa soluciones o define su diseño)')
    for (const [t, n] of top) console.log(`  ${t.padEnd(30)} ${String(n).padStart(4)}  -> ${fuenteDe(t.startsWith('ti') ? 'ti:0' : t) ?? ''}`)
    console.log('')
  }
  const no = res.filter((x) => x.estado === 'no')
  if (no.length) { console.log(`NO APLICAN (${no.length})`); for (const x of no) console.log(`  - ${x.s.nombre}: ${x.falta.join('; ')}`) }
}

function revisar() {
  const malas = []
  const chk = (donde, t) => { t = t.replace(/^!/, '').replace(/\?$/, ''); if (!/^ti[<>]=\d$/.test(t) && !(t in etiquetas)) malas.push(`${donde}: ${t}`) }
  for (const [k, d] of Object.entries(distritos)) {
    for (const t of [...d.si, ...(d.no ?? []), ...Object.keys(d.ev ?? {})]) chk(`distrito ${k}`, t)
    const der = derivadas(d)
    for (const t of d.si) if (der.si.includes(t) || der.no.includes(t)) malas.push(`distrito ${k}: ${t} se calcula solo, quitarlo de si`)
    for (const t of d.si) if (d.no?.includes(t.replace(/\?$/, ''))) malas.push(`distrito ${k}: ${t} está en si y en no`)
  }
  for (const s of banco) {
    const cs = [...(s.necesidad?.todas ?? []), ...(s.necesidad?.alguna ?? []), ...(s.excluye ?? []), ...(s.viable ?? []), ...(s.cubierto ?? []), ...(s.ajustes ?? []).flatMap((a) => a.cuando)]
    for (const c of cs) chk(`solución ${s.id}`, c)
    if (!(s.necesidad?.todas?.length || s.necesidad?.alguna?.length)) malas.push(`solución ${s.id}: sin necesidad`)
    for (const r of s.rasgos ?? []) if (!ajustesPorRasgo[r]) malas.push(`solución ${s.id}: rasgo desconocido ${r}`)
    if (s.evidencia && !(s.evidencia.nivel in NIVEL) && s.evidencia.nivel !== 'contraproducente') malas.push(`solución ${s.id}: nivel de evidencia desconocido ${s.evidencia.nivel}`)
  }
  for (const [r, as] of Object.entries(ajustesPorRasgo)) for (const a of as) for (const c of a.cuando) chk(`rasgo ${r}`, c)
  const ids = banco.map((s) => s.id)
  for (const x of ids.filter((x, i) => ids.indexOf(x) !== i)) malas.push(`id repetido ${x}`)
  if (malas.length) { console.log('Problemas:'); for (const m of malas) console.log(`  ${m}`); process.exitCode = 1 }
  return !malas.length
}

function matriz() {
  const ks = Object.keys(distritos), ps = ks.map((k) => perfil(distritos[k]))
  const w = Math.max(...banco.map((s) => s.id.length))
  const sim = { activa: '✔', cubierta: '=', casi: '?', 'sin-datos': '·?', no: '·', bloqueada: 'x' }
  console.log(`${''.padEnd(w)}  ${ks.map((k) => k.slice(0, 9).padEnd(10)).join('')}`)
  for (const s of banco) console.log(`${s.id.padEnd(w)}  ${ps.map((p) => ('   ' + sim[decide(s, p).estado]).padEnd(10)).join('')}`)
  console.log('\n✔ se activa   = ya atendida   ? casi   ·? sin datos   · no aplica   x pedida pero contraproducente')
}

function porSolucion(id) {
  const s = banco.find((x) => x.id === id)
  if (!s) { console.log(`No existe "${id}".`); process.exitCode = 1; return }
  console.log(`\n${s.nombre}`)
  for (const [k, d] of Object.entries(distritos)) {
    const r = decide(s, perfil(d))
    console.log(`\n  ${k}: ${r.estado}${r.falta.length ? ' | ' + r.falta.join('; ') : ''}${r.duda.length ? ' | falta: ' + r.duda.join('; ') : ''}`)
    for (const a of r.aplican) console.log(`    · ${a}`)
  }
}

function orden() {
  const args = process.argv.slice(2)
  const it = args.indexOf('--tema')
  if (it >= 0) {
    const tema = args.splice(it, 2)[1]
    const resto = banco.filter((s) => s.subejes.some((x) => x.split('.')[0] === tema))
    banco.splice(0, banco.length, ...resto)
  }
  const [arg, val] = args
  if (revisar() && arg !== '--revisar') {
    if (arg === '--todos') matriz()
    else if (arg === '--sol') porSolucion(val)
    else if (arg === '--etiquetas') for (const f of Object.values(familias)) { console.log(`\n${f.titulo}\n  fuente: ${f.fuente}`); for (const [t, x] of Object.entries(f.tags)) console.log(`  ${t.padEnd(34)} ${x}`) }
    else if (arg) informe(arg)
    else console.log('Uso: node interno/activar.mjs <distrito> | --todos | --sol <id> | --etiquetas | --revisar')
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) orden()

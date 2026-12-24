// Revisa content/soluciones/*.md: 10 ejes, 100 subejes, partes completas, fuentes usadas y cifras respaldadas.
//   node interno/verificar-soluciones.mjs [--urls]
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { leerSoluciones } from '../src/soluciones.js'
import { perfiles } from '../src/data/perfiles-editorial.js'
import { numerosDe } from './censo.mjs'
import { activasDe } from './etiquetar-soluciones.mjs'
const dir = new URL('../content/soluciones/', import.meta.url), urls = new Set()
let fallas = 0
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
  const u = f.slice(0, 6), md = readFileSync(new URL(f, dir), 'utf8'), s = leerSoluciones(md), mal = []
  const temas = s.ejes.flatMap((e) => e.subejes.map((x) => x.codigo))
  for (let e = 1; e <= 10; e++) for (let x = 1; x <= 10; x++) if (temas.filter((t) => t === `${e}.${x}`).length !== 1) mal.push(`subeje ${e}.${x}`)
  for (const e of s.ejes) if (!e.escena || !e.como || !e.gana || !e.quien) mal.push(`eje ${e.eje} incompleto`)
  if (s.ejes.length !== 10 || !s.cierre || !s.intro || !/inventad/.test(s.personajes)) mal.push('faltan partes')
  if (s.ubigeo !== u || !perfiles[u]) mal.push('ubigeo')
  // Cada historia es de otra persona: nadie repite.
  const nombres = s.ejes.map((e) => e.quien?.split(',')[0])
  if (new Set(nombres).size !== nombres.length) mal.push('personaje repetido')
  // Lo que activan las etiquetas tiene que estar en el texto (usa:) o descartado con su razón (no: id = razón).
  const guia = activasDe(u)
  for (const e of s.ejes) {
    const usa = e.motor.match(/^usa: (.*)$/m)?.[1].split(', ') ?? [], no = [...e.motor.matchAll(/^no: (\S+) = .{10,}$/gm)].map((m) => m[1])
    const ids = guia[e.eje].activas.map((a) => a.id)
    for (const id of ids) if (!usa.includes(id) && !no.includes(id)) mal.push(`eje ${e.eje}: falta ${id}`)
    for (const id of [...usa, ...no].filter((x) => x !== 'nada')) if (!ids.includes(id)) mal.push(`eje ${e.eje}: ${id} no se activa aquí`)
  }
  // Presupuestos: cantidad × precio = subtotal y los subtotales suman el total.
  for (const e of s.ejes) for (const [t, x] of e.partes) for (const tabla of x.split(/\n\n+/).filter((b) => /^\|.*Cantidad.*Precio.*Subtotal/.test(b))) {
    const n = (c) => Number(c.replace(/[^\d,]/g, '').replace(',', '.')), filas = tabla.split('\n').slice(2).map((f) => f.split('|').slice(1, -1).map((c) => c.trim()))
    let suma = 0
    for (const f of filas) { if (/Total/.test(f[0])) { if (n(f[3]) !== suma) mal.push(`eje ${e.eje}: total ${f[3]} ≠ ${suma}`) } else { suma += n(f[3]); if (n(f[1]) * n(f[2]) !== n(f[3])) mal.push(`eje ${e.eje}: ${f[0]} no cuadra`) } }
  }
  const citas = new Set([...md.split('## Fuentes')[0].matchAll(/\[(\d+)\]/g)].map((m) => m[1]))
  for (const c of citas) if (!s.fuentes[c]) mal.push(`cita [${c}] sin fuente`)
  for (const [n, x] of Object.entries(s.fuentes)) { if (!citas.has(n)) mal.push(`fuente ${n} sin usar`); urls.add(x.url) }
  // Cifras de cuatro o más dígitos: deben salir del censo o del perfil del distrito.
  const n = numerosDe(u), conocidas = new Set([...Object.values(n), n.viviendas - n.viv_agua_red - n.viv_pilon])
  for (const t of ['1144', '1152', '1161', '1177', '1083', '1025']) JSON.parse(readFileSync(new URL(`./datos/censo2025/${t}.json`, import.meta.url))).filas[u].forEach((v) => conocidas.add(v))
  const perfil = JSON.stringify(perfiles[u])
  const raras = [...new Set([...md.split('## Fuentes')[0].matchAll(/\d{1,3}(?: \d{3})+/g)].map((m) => m[0]))].filter((x) => !conocidas.has(+x.replace(/ /g, '')) && !perfil.includes(x))
  console.log(`${mal.length ? 'MAL' : 'OK'} ${u} ${perfiles[u]?.nombre} ${mal.join('; ')}${raras.length ? ` · cifras por comprobar a mano: ${raras.join(', ')}` : ''}`)
  fallas += mal.length
}
if (process.argv.includes('--urls')) console.log([...urls].join('\n'))
process.exitCode = fallas ? 1 : 0

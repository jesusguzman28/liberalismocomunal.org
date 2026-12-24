// Compara cada frase censal de los perfiles con los cuadros del Censo 2025.
//   node interno/verificar-cifras.mjs   -> termina con error si una cifra no corresponde a lo que dice la frase
import { readFileSync } from 'node:fs'
import { perfiles } from '../src/data/perfiles-editorial.js'
import { numerosDe } from './censo.mjs'
const leer = (t) => JSON.parse(readFileSync(new URL(`./datos/censo2025/${t}.json`, import.meta.url)))
const agua = leer(1144)
const fuente = (u, ...inicio) => agua.columnas.reduce((s, c, i) => s + (inicio.some((x) => c.startsWith(x)) ? (agua.filas[u][i] ?? 0) : 0), 0)
const desague = leer(1152)
const rio = (u) => desague.filas[u][desague.columnas.findIndex((c) => c.startsWith('Río'))] ?? 0
const N = '(\\d{1,3}(?: \\d{3})*)'
// [frase, numerador, denominador]. Un denominador null no se comprueba.
const reglas = [
  [/no tienen red(?: de agua| pública)?(?: de agua)? ni pilón|sin red de agua ni pilón/, (n) => n.viviendas - n.viv_agua_red - n.viv_pilon, 'viviendas'],
  [/(?:usan|sacan) agua de pozo|se abastecen de pozo/, (n, u) => fuente(u, 'Pozo'), 'viviendas'],
  [/agua de manantial, río/, (n, u) => fuente(u, 'Manantial', 'Río'), 'viviendas'],
  [/agua de un manantial/, (n, u) => fuente(u, 'Manantial'), 'viviendas'],
  [/agua de río, acequia/, (n, u) => fuente(u, 'Río'), 'viviendas'],
  [/cisterna/, (n, u) => fuente(u, 'Camión'), 'viviendas'],
  [/sin baño, al aire libre/, (n, u) => n.viv_aire_libre - rio(u), 'viviendas'],
  [/no tienen baño|sin baño/, 'viv_aire_libre', 'viviendas'],
  [/pozos? ciegos?/, 'viv_pozo_ciego', 'viviendas'],
  [/energía eléctrica|sin luz/, 'viv_sin_luz', 'viviendas'],
  [/no asisten/, 'no_asiste', 'pob3_24'],
  [/seguro de salud|sin seguro|tienen (?:ningún )?seguro/, 'sin_seguro', 'pob'],
  [/60 años o más/, 'pob60', 'pob'],
  [/menos de 15|menores de 15|0 a 14/, 'pob0_14', 'pob'],
  [/hablar en quechua/, 'quechua', 'pob3'],
  [/hablar en aimara/, 'aimara', 'pob3'],
  [/leña/, 'hog_lena', null],
  [/queman? (?:su|la) basura/, 'hog_quema', 'hogares'],
]
let malas = 0, buenas = 0
const sinRegla = []
for (const [u, p] of Object.entries(perfiles)) {
  const n = numerosDe(u)
  if (!n) continue
  const frases = (p.hallazgos ?? []).filter((h) => /censo/i.test(JSON.stringify(h[2] ?? '')) ).map((h) => h[1])
  if (p.dato && /2025/.test(p.dato[1])) frases.push(`${p.dato[0]} ${p.dato[1].replace(', de un total de', ' de')}`)
  for (const f of frases) {
    const cifra = f.match(new RegExp(`^${N}`)), r = reglas.find(([x]) => x.test(f))
    if (!cifra || !r) { sinRegla.push(`${u} ${p.nombre}: ${f}`); continue }
    const v = (s) => +s.replace(/ /g, ''), de = [...f.matchAll(new RegExp(`\\bde ${N}(?= )(?! años| a )`, 'g'))].at(-1)
    const num = typeof r[1] === 'function' ? r[1](n, u) : n[r[1]]
    const malDen = r[2] && de && v(de[1]) !== n[r[2]]
    if (v(cifra[1]) !== num || malDen) { malas++; console.log(`MAL ${u} ${p.nombre}: "${f}" · censo: ${num} de ${r[2] ? n[r[2]] : '—'}`) } else buenas++
  }
}
if (process.argv.includes('--todo')) sinRegla.forEach((x) => console.log('SIN REGLA', x))
console.log(`CIFRAS ${malas ? 'CON_ERRORES' : 'OK'}: ${buenas} correctas, ${malas} malas, ${sinRegla.length} sin regla`)
process.exitCode = malas ? 1 : 0

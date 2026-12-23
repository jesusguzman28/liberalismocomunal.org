// Pasa a la web los números y localidades de los distritos con perfil preliminar.
//   node interno/publicar-perfiles.mjs   -> src/data/perfiles.json
// El texto editorial de cada uno está en src/data/perfiles-editorial.js
import { readFileSync, writeFileSync } from 'node:fs'
import { numerosDe } from './censo.mjs'
import { perfiles } from '../src/data/perfiles-editorial.js'
const leer = (r) => JSON.parse(readFileSync(new URL(r, import.meta.url)))
const salida = {}
for (const u of Object.keys(perfiles)) {
  const loc = leer(`./datos/localidades/${u.slice(0, 2)}.json`)[u], num = numerosDe(u)
  if (!num) throw new Error(`${u}: faltan datos del censo`)
  // Los distritos creados después de 2017 no están en el directorio; la página lo dice.
  if (!loc) console.log(`${u} ${perfiles[u].nombre}: sin localidades en el directorio de 2017`)
  salida[u] = { num, total2017: loc?.total ?? 0, localidades: loc?.lugares ?? [] }
}
writeFileSync(new URL('../src/data/perfiles.json', import.meta.url), JSON.stringify(salida) + '\n')
console.log(`${Object.keys(salida).length} perfiles`)

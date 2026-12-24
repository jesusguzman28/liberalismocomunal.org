// Lee content/soluciones/<ubigeo>.md y arma el HTML de «Soluciones y alternativas».
// Lo usan la página (PerfilPage) y el HTML estático (build-district-routes), así que ambos muestran lo mismo.
export const EJES = ['Seguridad y convivencia', 'Limpieza y ambiente', 'Agua y saneamiento', 'Caminos y movilidad', 'Territorio y propiedad', 'Economía y empleo', 'Salud y protección social', 'Educación y cultura', 'Riesgos y emergencias', 'Gobierno y participación']
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

export function leerSoluciones(md) {
  const [, cabecera, cuerpo] = md.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const datos = Object.fromEntries(cabecera.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]))
  const [intro, ...partes] = cuerpo.split(/^## /m)
  const r = { ...datos, intro: intro.trim(), ejes: [], cierre: '', fuentes: {} }
  for (const parte of partes) {
    const corte = parte.indexOf('\n'), titulo = parte.slice(0, corte).trim(), texto = parte.slice(corte + 1).trim()
    if (titulo === 'Cierre') r.cierre = texto
    else if (titulo === 'Fuentes') for (const [, n, nombre, url] of texto.matchAll(/^- \[(\d+)\] \[(.+?)\]\((\S+)\)$/gm)) r.fuentes[n] = { nombre, url }
    else {
      const [, eje, nombre] = titulo.match(/^(\d+)\. (.+)$/)
      const [escena, ...bloques] = texto.split(/^### /m)
      const b = Object.fromEntries(bloques.map((x) => [x.slice(0, x.indexOf('\n')).trim(), x.slice(x.indexOf('\n') + 1).trim()]))
      const subejes = [...(b.Subejes ?? '').matchAll(/^- \*\*(\d+\.\d+) (.+?)\*\* (.+)$/gm)].map(([, codigo, tema, idea]) => ({ codigo, tema, idea }))
      r.ejes.push({ eje: +eje, titulo: nombre, escena: escena.trim(), como: b['Cómo se haría'], gana: b['Qué se gana'], subejes })
    }
  }
  return r
}

// activas: lo que calcula interno/etiquetar-soluciones.mjs con las etiquetas del distrito.
function activasHtml(a) {
  if (!a) return ''
  const lista = (xs) => `<ul>${xs.join('')}</ul>`
  return `<div class="solucion-activas">${a.activas.length ? `<h4>Lo que se activa en este distrito</h4>${lista(a.activas.map((x) => `<li><b>${esc(x.nombre)}</b><p class="solucion-porque">Por qué aquí: ${esc(x.por.join(', '))}${x.indicio ? ' (indicio por confirmar)' : ''}.</p>${x.nota ? `<p>${esc(x.nota)}</p>` : ''}</li>`))}` : `<h4>Antes hay que averiguar</h4><p>Todavía no hay un dato comprobado que active una solución en este eje. Falta saber ${esc(a.preguntas.join('; '))}.</p>`}${a.evitar.length ? `<h4>Lo que no conviene</h4>${lista(a.evitar.map((x) => `<li><b>${esc(x.nombre)}</b><p>${esc(x.nota)}</p></li>`))}` : ''}</div>`
}

export function solucionesHtml(md, activas) {
  const s = leerSoluciones(md)
  const linea = (t) => esc(t).replace(/\[(\d+)\]/g, (_, n) => `<sup><a href="${esc(s.fuentes[n].url)}" target="_blank" rel="noreferrer" title="${esc(s.fuentes[n].nombre)}">${n}</a></sup>`)
  const parrafos = (t) => t.split(/\n\n+/).map((p) => `<p>${linea(p.replace(/\n/g, ' '))}</p>`).join('')
  const ejes = s.ejes.map((e, i) => `<details class="solucion"${i === 0 ? ' open' : ''}><summary><span class="solucion-eje">${EJES[e.eje - 1]}</span><h3>${esc(e.titulo)}</h3></summary><div class="solucion-cuerpo"><div class="solucion-escena">${parrafos(e.escena)}</div><div class="solucion-plan"><section><h4>Cómo se haría</h4>${parrafos(e.como)}</section><section class="solucion-gana"><h4>Qué se gana</h4>${parrafos(e.gana)}</section></div>${activasHtml(activas?.[e.eje])}<details class="solucion-subejes"><summary>Diez acciones para este eje</summary><dl>${e.subejes.map((x) => `<div><dt>${esc(x.tema.replace(/\.$/, ''))}</dt><dd>${linea(x.idea)}</dd></div>`).join('')}</dl></details></div></details>`).join('')
  return `<div class="soluciones"><div class="soluciones-intro">${parrafos(s.intro)}<p class="soluciones-nota">${esc(s.personajes)} Las soluciones son propuestas: falta conversarlas con cada comunidad, que tiene la última palabra.</p></div>${ejes}<div class="soluciones-cierre">${parrafos(s.cierre)}</div><details class="soluciones-fuentes"><summary>Fuentes</summary><ol>${Object.values(s.fuentes).map((f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noreferrer">${esc(f.nombre)}</a></li>`).join('')}</ol></details></div>`
}

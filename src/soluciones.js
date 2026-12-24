// «### Motor» es interno: dice qué soluciones activadas por las etiquetas usa el texto. Nunca se pinta.
// Lee content/soluciones/<ubigeo>.md y arma el HTML de «Soluciones y alternativas».
// PerfilPage y build-district-routes muestran la lista; scripts/build-solution-pages.mjs crea una página por solución.
export const EJES = ['Seguridad y convivencia', 'Limpieza y ambiente', 'Agua y saneamiento', 'Caminos y movilidad', 'Territorio y propiedad', 'Economía y empleo', 'Salud y protección social', 'Educación y cultura', 'Riesgos y emergencias', 'Gobierno y participación']
// Los miles y el «S/» van con espacio fijo, para que una cifra no se parta entre dos renglones.
const fijo = (s) => s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/S\/ (?=\d)/g, 'S/\u00a0').replace(/(\d) %/g, '$1\u00a0%')
const esc = (s) => fijo(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const miles = (v) => v.replace(/^\d{4,}$/, (n) => n.replace(/\B(?=(\d{3})+$)/g, ' '))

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
      r.ejes.push({ eje: +eje, titulo: nombre, quien: b['Quién'], escena: escena.trim(), como: b['Cómo se haría'], gana: b['Qué se gana'], subejes, motor: b.Motor ?? '', partes: Object.entries(b).filter(([t]) => !['Quién', 'Motor', 'Subejes'].includes(t)) })
    }
  }
  return r
}

// Texto con tablas, listas y barras. Una barra es «barras: título | total» y debajo «- nombre | valor | nota».
const num = (t) => Number(t.replace(/[^\d,]/g, '').replace(',', '.'))
export function bloquesHtml(t, linea) {
  return t.split(/\n\n+/).map((b) => {
    const filas = b.split('\n'), celdas = (f) => f.split('|').slice(1, -1).map((c) => linea(c.trim()))
    if (b.startsWith('|')) return `<div class="tabla" tabindex="0" role="region" aria-label="Tabla"><table><thead><tr>${celdas(filas[0]).map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${filas.slice(2).map((f) => `<tr>${celdas(f).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    if (b.startsWith('barras: ')) {
      const [titulo, total] = filas[0].slice(8).split(' | '), datos = filas.slice(1).map((f) => f.slice(2).split(' | ')), max = total ? num(total) : Math.max(...datos.map((d) => num(d[1])))
      return `<figure class="barras"><figcaption>${linea(titulo)}</figcaption><ul>${datos.map(([n, v, nota]) => `<li><span>${linea(n)}${nota ? ` <small>${linea(nota)}</small>` : ''}</span><b>${linea(miles(v))}</b><i aria-hidden="true"><em style="width:${(num(v) / max * 100).toFixed(1)}%"></em></i></li>`).join('')}</ul></figure>`
    }
    if (/^\d+\. /.test(b)) return `<ol>${filas.map((f) => `<li>${linea(f.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`
    if (b.startsWith('- ')) return `<ul>${filas.map((f) => `<li>${linea(f.slice(2))}</li>`).join('')}</ul>`
    return `<p>${linea(filas.join(' '))}</p>`
  }).join('')
}

const SLUGS = ['seguridad', 'limpieza', 'agua', 'caminos', 'territorio', 'economia', 'salud', 'educacion', 'emergencias', 'gobierno']
const NOTA = 'Las soluciones son propuestas: falta conversarlas con cada comunidad, que tiene la última palabra.'
const plano = (t) => t.replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim()
export const rutaSolucion = (distrito, eje) => `${distrito}soluciones/${SLUGS[eje - 1]}/`

// La lista que va en la página del distrito: cada solución abre su propia página.
export function solucionesHtml(md, ruta) {
  const s = leerSoluciones(md)
  return `<div class="soluciones"><p class="soluciones-intro">${esc(plano(s.intro))}</p><ol class="soluciones-lista">${s.ejes.map((e) => `<li><a href="${rutaSolucion(ruta, e.eje)}"><span class="solucion-eje">${EJES[e.eje - 1]}</span><span><strong>${esc(e.titulo)}</strong><span class="solucion-gancho">${esc(e.quien)}</span></span></a></li>`).join('')}</ol><p class="soluciones-nota">${esc(s.personajes)} ${NOTA}</p></div>`
}

// Una página por solución. Devuelve lo que cambia de una a otra; el marco lo pone scripts/build-solution-pages.mjs.
export function paginasSoluciones(md, ruta, distrito) {
  const s = leerSoluciones(md)
  return s.ejes.map((e, i) => {
    // Las fuentes se numeran de nuevo en cada página, en el orden en que aparecen.
    const orden = [], final = i === s.ejes.length - 1
    const cita = (n) => { if (!orden.includes(n)) orden.push(n); return orden.indexOf(n) + 1 }
    const linea = (t) => esc(t).replace(/\[(\d+)\]/g, (_, n) => `<sup><a href="#fuente-${cita(n)}" aria-label="Fuente ${cita(n)}">${cita(n)}</a></sup>`).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    const parrafos = (t) => t.split(/\n\n+/).map((p) => `<p>${linea(p.replace(/\n/g, ' '))}</p>`).join('')
    const otra = (x, texto) => x ? `<a href="${rutaSolucion(ruta, x.eje)}"><span>${texto}</span>${esc(x.titulo)}</a>` : `<a href="${ruta}#soluciones"><span>Volver</span>Todas las soluciones de ${esc(distrito)}</a>`
    const cuerpo = `<p class="eje">${EJES[e.eje - 1]}</p><h1>${esc(e.titulo)}</h1><p class="familia">${esc(e.quien)}</p>
<section class="escena">${parrafos(e.escena)}</section>
${e.partes.map(([t, x]) => `<section class="${t === 'Cómo se haría' ? 'como' : t === 'Qué se gana' ? 'gana' : 'parte'}"><h2>${esc(t)}</h2>${bloquesHtml(x, linea)}</section>`).join('\n')}
<section class="acciones"><h2>Diez acciones para empezar</h2><dl>${e.subejes.map((x) => `<div><dt>${esc(x.tema.replace(/\.$/, ''))}</dt><dd>${linea(x.idea)}</dd></div>`).join('')}</dl></section>
${final ? `<section class="escena cierre">${parrafos(s.cierre)}</section>` : ''}
${orden.length ? `<section class="fuentes"><h2>Fuentes</h2><ol>${orden.map((n, k) => `<li id="fuente-${k + 1}"><a href="${esc(s.fuentes[n].url)}" target="_blank" rel="noreferrer">${esc(s.fuentes[n].nombre)}</a></li>`).join('')}</ol></section>` : ''}
<p class="nota">${esc(s.personajes.replace(', con su fuente al final', ''))} ${NOTA}</p>
<nav class="siguiente" aria-label="Más soluciones">${otra(s.ejes[i - 1], 'Anterior')}${otra(s.ejes[i + 1], 'Siguiente')}</nav>`
    const texto = plano(e.escena), corto = texto.length > 155 ? texto.slice(0, texto.lastIndexOf(' ', 152)) + '…' : texto
    return { ruta: rutaSolucion(ruta, e.eje), titulo: `${e.titulo}: ${EJES[e.eje - 1].toLowerCase()} en ${distrito}`, descripcion: corto, cuerpo, fecha: s.fecha }
  })
}

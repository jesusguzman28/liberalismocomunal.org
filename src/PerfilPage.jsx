import React, { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import ubigeos from './data/ubigeos.json'
import { perfiles } from './data/perfiles-editorial.js'
import datos from './data/perfiles.json'
import { districtPath } from './district-url.js'
import { placeNames, titleCase } from './HomeMap.jsx'
import DistrictSolutions from './DistrictSolutions.jsx'
import './perfil-page.css'
import Marca from './Marca.jsx'

// Miles con espacio y decimales con coma, como en los textos del perfil.
const format = value => { const [entero, decimal] = String(Math.round(value * 10) / 10).split('.'); return entero.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (decimal ? `,${decimal}` : '') }
const nombre = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s(-])\p{L}/gu, letter => letter.toLocaleUpperCase('es-PE'))

const nombreDe = ubigeo => perfiles[ubigeo]?.nombre || titleCase(ubigeos.find(row => row.ubigeo === ubigeo)?.distrito || '')

// Mapa de la provincia con el distrito resaltado. Los vecinos se pueden tocar.
function MapaProvincia({ place, name }) {
  const [zonas, setZonas] = useState([])
  const provincia = place.ubigeo.slice(0, 4)
  useEffect(() => {
    const controller = new AbortController()
    fetch(`/maps/districts/${place.ubigeo.slice(0, 2)}.json`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : [])
      .then(todas => setZonas(todas.filter(zona => zona.code.startsWith(provincia)).map(zona => ({ ...zona, name: perfiles[zona.code]?.nombre || zona.name }))))
      .catch(() => {})
    return () => controller.abort()
  }, [provincia])
  if (!zonas.some(zona => zona.code === place.ubigeo)) return <div className="pf-mapa"/>
  const [x1, y1, x2, y2] = zonas.reduce((all, { bounds: b }) => [Math.min(all[0], b[0]), Math.min(all[1], b[1]), Math.max(all[2], b[2]), Math.max(all[3], b[3])], [999, 999, 0, 0])
  const lado = Math.max(x2 - x1, y2 - y1), letra = lado / 27, aire = lado * .03
  const nombres = placeNames([...zonas].sort((a, b) => (b.code === place.ubigeo) - (a.code === place.ubigeo)), letra)
  return <figure className="pf-mapa">
    <svg viewBox={`${x1 - aire} ${y1 - aire} ${x2 - x1 + aire * 2} ${y2 - y1 + aire * 2}`} role="group" aria-label={`Mapa de la provincia con ${name} resaltado`}>
      {zonas.map(zona => { const fila = ubigeos.find(row => row.ubigeo === zona.code); const dibujo = <path d={zona.path} fillRule="evenodd" className={zona.code === place.ubigeo ? 'es-este' : ''}/>; return zona.code === place.ubigeo || !fila ? <g key={zona.code}>{dibujo}</g> : <a key={zona.code} href={districtPath(fila)} aria-label={nombreDe(zona.code)}>{dibujo}</a> })}
      <g className="pf-mapa-nombres" aria-hidden="true" fontSize={letra} strokeWidth={letra / 4}>{nombres.map(({ code, lines, x, y }) => <text key={code} className={code === place.ubigeo ? 'es-este' : ''} x={x} y={y}>{lines.map((line, i) => <tspan key={line} x={x} dy={i ? '1.05em' : lines.length > 1 ? '-.18em' : '.35em'}>{line}</tspan>)}</text>)}</g>
    </svg>
    <figcaption>Provincia de {titleCase(place.provincia)}{zonas.length > 1 && '. Toca otro distrito para verlo.'}</figcaption>
  </figure>
}

const figuras = {
  casa: 'M12 2 1.5 11H5v11h14V11h3.5z',
  persona: 'M12 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zM4 22v-4a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v4z',
}

// Diez figuras: se pintan tantas como la parte que representa la cifra.
function DeCadaDiez({ parte, total, figura, quienes, falta, unidad }) {
  if (!total) return null
  const proporcion = parte / total
  const chica = proporcion < .095
  const base = chica ? 100 : 10
  const entero = Math.round(proporcion * base)
  const exacto = proporcion * base - entero
  const margen = chica ? .25 : .12
  const antes = entero && exacto < -margen ? 'Casi ' : entero && exacto > margen ? 'Más de ' : ''
  return <article className="pf-diez">
    <div className="pf-figuras" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => { const lleno = Math.max(0, Math.min(1, proporcion * 10 - i)); return <svg key={i} viewBox="0 0 24 24"><path className="vacia" d={figuras[figura]}/><path className="llena" d={figuras[figura]} style={{ clipPath: `inset(0 ${100 - lleno * 100}% 0 0)` }}/></svg> })}</div>
    <h3>{entero ? <><b>{antes}{entero} de cada {base}</b> {quienes} {entero === 1 ? falta[0] : falta[1]}</> : <><b>Casi todas</b> {falta[2]}</>}</h3>
    <p>{format(parte)} de {format(total)} {unidad}</p>
  </article>
}

const Hechos = ({ lista }) => <div className="pf-tarjetas">{lista.map(([titulo, texto]) => <article key={titulo}><h3>{titulo}</h3><p>{texto}</p></article>)}</div>

export default function PerfilPage({ place }) {
  const perfil = perfiles[place.ubigeo]
  const { num, localidades } = datos[place.ubigeo]
  const path = districtPath(place)
  const vecinos = Object.keys(perfiles).filter(ubigeo => ubigeo !== place.ubigeo && ubigeo.startsWith(place.ubigeo.slice(0, 4))).map(ubigeo => ubigeos.find(row => row.ubigeo === ubigeo)).filter(Boolean)
  const mayores = [...localidades].sort((a, b) => b[1] - a[1]).slice(0, 6)
  const repetido = /baño|agua|pilón|eléctric|luz|asiste|estudi/i.test(perfil.dato[1])
  useEffect(() => {
    document.title = `${perfil.nombre}, ${titleCase(place.departamento)}: agua, salud y necesidades del distrito | Liberalismo Comunal`
    if (window.location.pathname !== path) window.history.replaceState(null, '', path)
  }, [perfil, path])

  return <div className="pf">
    <section className="pf-hero"><div className="pf-ancho">
      <header className="pf-nav"><a className="brand" href="/"><Marca/></a><nav aria-label="Principal"><a href="/mi-distrito/">Otro distrito</a><a href="/liberalismo-comunal/">Qué proponemos</a><a href="/contacto/">Escríbenos</a></nav></header>
      <div className="pf-hero-cuerpo">
        <div><p className="pf-lugar">{titleCase(place.departamento)} › {titleCase(place.provincia)}</p><h1>{perfil.nombre}</h1><p className="pf-intro">{perfil.intro}</p>
          <dl className="pf-datos"><div><dt>{format(num.pob)}</dt><dd>personas viven aquí · Censo 2025</dd></div>{!repetido && <div><dt>{perfil.dato[0]}</dt><dd>{perfil.dato[1]}</dd></div>}</dl>
          <a className="pf-boton" href="#soluciones">Ver qué se puede hacer <ArrowDown size={19}/></a></div>
        <MapaProvincia place={place} name={perfil.nombre}/>
      </div>
    </div></section>
    <main>
      <section className="pf-falta"><div className="pf-ancho"><h2>Lo que falta <i>en casa.</i></h2>
        <div className="pf-grupo">
          <DeCadaDiez parte={num.viviendas - num.viv_agua_red - num.viv_pilon} total={num.viviendas} figura="casa" quienes="casas" falta={['no tiene red de agua ni pilón', 'no tienen red de agua ni pilón', 'tienen red de agua o pilón']} unidad="viviendas"/>
          <DeCadaDiez parte={num.viv_aire_libre} total={num.viviendas} figura="casa" quienes="casas" falta={['no tiene baño', 'no tienen baño', 'tienen baño']} unidad="viviendas"/>
          <DeCadaDiez parte={num.viv_sin_luz} total={num.viviendas} figura="casa" quienes="casas" falta={['no tiene luz', 'no tienen luz', 'tienen luz']} unidad="viviendas"/>
          <DeCadaDiez parte={num.no_asiste} total={num.pob3_24} figura="persona" quienes="niños y jóvenes" falta={['no estudia', 'no estudian', 'estudian']} unidad="personas de 3 a 24 años"/>
        </div>
        <p className="pf-nota">Censo 2025. Tener red o pilón no garantiza que el agua sea segura ni que llegue todos los días.</p>
      </div></section>

      <section className="pf-pasa"><div className="pf-ancho"><h2>Lo que está <i>pasando.</i></h2>
        <Hechos lista={perfil.hallazgos.slice(0, 6)}/>
        {perfil.hallazgos.length > 6 && <details><summary>Ver {perfil.hallazgos.length - 6} más</summary><Hechos lista={perfil.hallazgos.slice(6)}/></details>}
      </div></section>

      <DistrictSolutions place={place} name={perfil.nombre} fallback={<section className="pf-ideas" id="soluciones"><div className="pf-ancho"><h2>Por dónde <i>empezar.</i></h2>
        <p className="pf-bajada">Son ideas para conversar. Las comunidades deciden si les sirven.</p>
        <ol>{perfil.ideas.map(([titulo, texto, antes]) => <li key={titulo}><div><h3>{titulo}</h3><p>{texto}</p></div><p className="pf-antes"><b>Antes hay que saber</b>{antes}</p></li>)}</ol>
      </div></section>}/>

      {mayores.length > 0 && <section className="pf-pueblos"><div className="pf-ancho"><h2>{localidades.length > 1 ? <>Sus {localidades.length} <i>pueblos.</i></> : <>Su <i>pueblo.</i></>}</h2>
        {localidades.length > 6 && <p className="pf-bajada">Estos son los más grandes, según el directorio de 2017.</p>}
        <ul>{mayores.map(([lugar, poblacion], index) => <li key={index}><b>{titleCase(lugar)}</b><span>{format(poblacion)} habitantes</span></li>)}</ul>
        {localidades.length > 6 && <details><summary>Ver los {localidades.length} pueblos</summary><div className="pf-tabla"><table><thead><tr><th scope="col">Pueblo</th><th scope="col">Habitantes en 2017</th><th scope="col">Altura (m)</th></tr></thead><tbody>{localidades.map(([lugar, poblacion, altitud], index) => <tr key={index}><th scope="row">{titleCase(lugar)}</th><td>{format(poblacion)}</td><td>{format(altitud)}</td></tr>)}</tbody></table></div></details>}
      </div></section>}

      <section className="pf-cierre"><div className="pf-ancho"><div><h2>¿Vives en <i>{perfil.nombre}?</i></h2><p>Esta página se hizo con datos y documentos públicos, revisados en diciembre de 2026. Todavía falta lo principal: conversarla con su gente. Cuéntanos qué está mal y qué falta.</p></div>
        <a className="pf-boton" href={`mailto:hola@liberalismocomunal.org?subject=${encodeURIComponent(`Vivo en ${perfil.nombre}`)}`}>Escribir sobre mi distrito <ArrowUpRight size={19}/></a></div></section>

      {vecinos.length > 0 && <section className="pf-vecinos"><div className="pf-ancho"><h2>Distritos vecinos</h2><p>{vecinos.map(row => <a key={row.ubigeo} href={districtPath(row)}>{perfiles[row.ubigeo].nombre} <ArrowRight size={16}/></a>)}</p></div></section>}
    </main>
    <footer className="pf-pie"><div className="pf-ancho"><a className="brand" href="/"><Marca/></a><a href="mailto:hola@liberalismocomunal.org">hola@liberalismocomunal.org</a><a href="/mi-distrito/">Buscar otro distrito</a></div></footer>
  </div>
}

import React, { useEffect, useState } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Chart } from './DistrictPortfolio.jsx'
import { perfiles } from './data/perfiles-editorial.js'
import datos from './data/perfiles.json'
import { districtPath, slug } from './district-url.js'
import { solucionesHtml } from './soluciones.js'
import DistrictSolutions from './DistrictSolutions.jsx'
import './perfil-page.css'

const textosSoluciones = import.meta.glob('../content/soluciones/*.md', { query: '?raw', import: 'default' })

const censo = ['INEI · Censo 2025, cuadros interactivos', 'https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos']
const directorio = ['INEI · Directorio de Centros Poblados 2017', 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/index.htm']
// Miles con espacio y decimales con coma, como en los textos del perfil.
const format = value => { const [entero, decimal] = String(Math.round(value * 10) / 10).split('.'); return entero.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (decimal ? `,${decimal}` : '') }
const nombre = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s(-])\p{L}/gu, letter => letter.toLocaleUpperCase('es-PE'))
const Fuente = ({ fuente }) => <div className="lampa-source-links"><a href={fuente[1]} target="_blank" rel="noreferrer">{fuente[0]} <ArrowUpRight size={13}/></a></div>

export default function PerfilPage({ place }) {
  const perfil = perfiles[place.ubigeo]
  const { num, total2017, localidades } = datos[place.ubigeo]
  const path = districtPath(place)
  const titulo = value => nombre(value).replace('Maranon', 'Marañón')
  const hermanos = Object.keys(perfiles).filter(ubigeo => ubigeo !== place.ubigeo && ubigeo.startsWith(place.ubigeo.slice(0, 4)))
  const cargarSoluciones = textosSoluciones[`../content/soluciones/${place.ubigeo}.md`]
  const [soluciones, setSoluciones] = useState('')
  useEffect(() => {
    setSoluciones('')
    if (!cargarSoluciones) return
    let vigente = true
    cargarSoluciones().then(texto => { if (vigente) setSoluciones(solucionesHtml(texto, path)) })
    return () => { vigente = false }
  }, [cargarSoluciones, path])
  useEffect(() => {
    document.title = `${perfil.nombre}, ${nombre(place.departamento)}: agua, salud y necesidades del distrito | Liberalismo Comunal`
    if (window.location.pathname !== path) window.history.replaceState(null, '', path)
  }, [perfil, path])

  return <div className="puyusca-page lampa-page perfil-page">
    <header className="puyusca-nav"><a className="brand" href="/"><span className="brand-mark">↗</span><span>liberalismo<br/><em>comunal</em></span></a><nav><a href="/">Inicio</a><a href="/mi-distrito/">Otro distrito</a></nav></header>
    <main>
      <section className="puyusca-hero lampa-hero"><div className="puyusca-hero-copy"><div className="puyusca-kicker"><MapPin size={14}/> {titulo(place.departamento).toLocaleUpperCase('es-PE')} · {titulo(place.provincia).toLocaleUpperCase('es-PE')}</div><h1>{perfil.nombre}<span>.</span></h1><p>{perfil.intro}</p><div className="lampa-hero-meta"><span>Perfil preliminar</span><span>UBIGEO {place.ubigeo}</span></div><a className="solution-jump" href="#soluciones">Ver soluciones y alternativas <ArrowUpRight size={16}/></a></div>
        <aside className="perfil-aviso"><b>Qué es este perfil</b><p>Reúne datos oficiales y documentos públicos revisados el 23 de diciembre de 2026. Todavía no hemos consultado a las comunidades ni a sus organizaciones, y nada de lo que sigue es un acuerdo con ellas.</p></aside></section>
      <div className="puyusca-context lampa-context"><div><b>{format(num.pob)}</b><span>habitantes censados · 2025</span></div><div><b>{perfil.dato[0]}</b><span>{perfil.dato[1]}</span></div><div><b>{format(num.viv_agua_red + num.viv_pilon)}</b><span>de {format(num.viviendas)} viviendas con agua de red o pilón · 2025</span></div><div><b>{format(num.no_asiste)}</b><span>de {format(num.pob3_24)} personas de 3 a 24 años no asisten a estudiar · 2025</span></div></div>
      <section className="lampa-content"><div className="lampa-section-heading"><div><span className="lampa-section-label">Censo 2025</span><h2>Lo que falta en casa.</h2></div><p>Viviendas y hogares que carecen de cada servicio. Tener red o pilón no garantiza que el agua sea segura ni que llegue todos los días.</p></div>
        <Chart format={format} chart={{ title: `Viviendas sin servicios en ${perfil.nombre}`, label: `INEI, Censo 2025 · ${format(num.viviendas)} viviendas con ocupantes presentes`, unit: 'viviendas', max: num.viviendas, share: num.viviendas, values: [['Sin red pública de agua ni pilón', num.viviendas - num.viv_agua_red - num.viv_pilon], ['Sin baño conectado: al aire libre o al río', num.viv_aire_libre], ['Sin energía eléctrica', num.viv_sin_luz]] }}/><Fuente fuente={censo}/></section>
      <section className="lampa-content lampa-diagnosis"><div className="lampa-section-heading"><div><span className="lampa-section-label">Evidencia</span><h2>Lo que sabemos.</h2></div><p>Cada hallazgo lleva su fecha y su fuente. Cuando algo es antiguo o no pudimos confirmarlo, lo decimos.</p></div><div className="lampa-diagnosis-table">{perfil.hallazgos.map(([titulo, texto, fuente]) => <article key={titulo}><h3>{titulo}</h3><div><p>{texto}</p><Fuente fuente={fuente}/></div></article>)}</div></section>
      {cargarSoluciones ? <section className="lampa-content lampa-diagnosis" id="soluciones"><div className="lampa-section-heading"><h2>Soluciones y alternativas.</h2></div><div dangerouslySetInnerHTML={{ __html: soluciones }}/></section>
      : <DistrictSolutions place={place} name={perfil.nombre} fallback={<section className="lampa-content lampa-diagnosis" id="soluciones"><div className="lampa-section-heading"><div><span className="lampa-section-label">Para estudiar con las comunidades</span><h2>Por dónde empezar.</h2></div><p>Son ideas, no proyectos aprobados. Las comunidades deciden si les sirven. La salud y la electrificación necesitan coordinación con el Gobierno Regional y los ministerios.</p></div><div className="lampa-diagnosis-table">{perfil.ideas.map(([titulo, texto, antes]) => <article key={titulo}><h3>{titulo}</h3><div><p>{texto}</p><p className="perfil-antes"><b>Antes hay que saber:</b> {antes}</p></div></article>)}</div></section>}/>}
      {localidades.length > 0 ? <section className="lampa-content lampa-settlements"><div className="lampa-section-heading"><div><span className="lampa-section-label">El territorio</span><h2>Sus {localidades.length} localidades.</h2></div><p>El directorio de 2017 contó {format(total2017)} habitantes y el Censo 2025, {format(num.pob)}. La cobertura de cada censo pudo ser distinta, así que la diferencia no basta para hablar de crecimiento o pérdida de población.</p></div>
        <details><summary>Ver las {localidades.length} localidades del directorio de 2017</summary><div className="lampa-budget-table-wrap lampa-localities-table"><table className="lampa-budget-table"><thead><tr><th>Localidad</th><th>Habitantes censados</th><th>Altitud (m s. n. m.)</th></tr></thead><tbody>{localidades.map(([lugar, poblacion, altitud], index) => <tr key={`${lugar}-${index}`}><th scope="row">{nombre(lugar)}</th><td>{format(poblacion)}</td><td>{format(altitud)}</td></tr>)}</tbody></table></div></details><Fuente fuente={directorio}/></section>
      : <section className="lampa-content lampa-settlements"><div className="lampa-section-heading"><div><span className="lampa-section-label">El territorio</span><h2>Sus localidades.</h2></div><p>El directorio de 2017 no incluye a {perfil.nombre} como distrito, así que todavía no podemos mostrar su lista de pueblos.</p></div><Fuente fuente={directorio}/></section>}
      <section className="lampa-content lampa-municipal-route"><h2>¿Vives en {perfil.nombre}?</h2><div><p>Si algo está desactualizado o falta tu comunidad, escríbenos. Corregir este perfil con quienes viven allí es el siguiente paso.</p><a href={`mailto:hola@liberalismocomunal.org?subject=${encodeURIComponent(`Perfil de ${perfil.nombre}`)}`}>hola@liberalismocomunal.org <ArrowUpRight size={16}/></a>{hermanos.length > 0 && <p className="perfil-hermanos">Otros perfiles de la provincia: {hermanos.map((ubigeo, index) => <React.Fragment key={ubigeo}>{index > 0 && ' · '}<a href={path.replace(/[^/]+\/$/, `${slug(perfiles[ubigeo].nombre)}/`)}>{perfiles[ubigeo].nombre}</a></React.Fragment>)}</p>}</div></section>
    </main>
    <footer className="puyusca-footer"><b>Liberalismo Comunal</b><span>Banco municipal de iniciativas territoriales</span><a href="/mi-distrito/">Explorar otro distrito ↗</a></footer>
  </div>
}

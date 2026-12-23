import React, { useEffect, useState } from 'react'
import { brechas, formato, peores } from './censo-indicadores.js'
import './territorial-research.css'
import './censo-distrito.css'

const nombrePropio = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s(-])\p{L}/gu, letter => letter.toLocaleUpperCase('es-PE'))
const censo = 'https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos'
const directorio = 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/index.htm'

export default function CensoDistrito({ place, name }) {
  const [estado, setEstado] = useState({ ubigeo: '', datos: null, error: false })
  const ubigeo = place.ubigeo
  useEffect(() => {
    const controller = new AbortController()
    fetch(`/datos/censo/${ubigeo.slice(0, 2)}.json`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('datos no disponibles'); return response.json() })
      .then(archivo => setEstado({ ubigeo, datos: archivo.distritos[ubigeo] ? { ...archivo.distritos[ubigeo], nacional: archivo.nacional } : null, error: false }))
      .catch(error => { if (error.name !== 'AbortError') setEstado({ ubigeo, datos: null, error: true }) })
    return () => controller.abort()
  }, [ubigeo])

  if (estado.ubigeo !== ubigeo) return <section className="territorial-research" id="censo-2025"><div className="container"><p role="status">Cargando datos del Censo 2025…</p></div></section>
  if (!estado.datos) return <section className="territorial-research" id="censo-2025"><div className="container"><p role="status">{estado.error ? 'No se pudieron cargar los datos del Censo 2025. Recarga la página para intentarlo de nuevo.' : `El INEI no publica datos separados de ${name} en los cuadros del Censo 2025.`}</p></div></section>

  const { n, l, nacional } = estado.datos
  const lista = brechas(n, nacional), primeras = peores(lista)
  return <section className="territorial-research" id="censo-2025"><div className="container">
    <div className="research-heading"><div><span className="research-tag">Datos oficiales · Censo 2025</span><h2>Así está<br/><i>{name}.</i></h2></div><p>{formato(n.pob)} habitantes censados: {formato(n.pob0_14)} de 0 a 14 años y {formato(n.pob60)} de 60 o más. Comparamos cada carencia con el promedio del país.</p></div>
    <div className="censo-tabla-wrap"><table className="censo-tabla"><thead><tr><th scope="col">Carencia</th><th scope="col">Cantidad</th><th scope="col">{name}</th><th scope="col">Perú</th></tr></thead><tbody>{lista.map(b => <tr key={b.clave}><th scope="row">{b.titulo}<div className="censo-barra" aria-hidden="true"><i style={{ width: `${b.aqui}%` }}/><em style={{ left: `${b.pais}%` }}/></div></th><td>{formato(b.cantidad)} <span>de {formato(b.total)} {b.unidad}</span></td><td><b>{formato(b.aqui)} %</b></td><td>{formato(b.pais)} %</td></tr>)}</tbody></table></div>
    <p className="censo-nota">La barra muestra el porcentaje del distrito y la marca vertical, el del Perú. Tener red o pilón no garantiza agua segura ni continua.</p>
    {primeras.length > 0 ? <><h3 className="censo-subtitulo">Qué revisar primero</h3><div className="research-priorities">{primeras.map((b, index) => <article key={b.clave}><span className="research-number">{String(index + 1).padStart(2, '0')} / Peor que el promedio</span><h3>{b.titulo}</h3><p>{formato(b.aqui)} % aquí, frente a {formato(b.pais)} % en el país.</p><p><b>Por averiguar:</b> {b.revisar}</p></article>)}</div></> : <p className="censo-nota">En estos siete indicadores el distrito no está peor que el promedio del país. Puede haber diferencias grandes entre sus barrios y localidades.</p>}
    {l && <details className="censo-localidades"><summary>{l[1].length === 1 ? 'Ver la localidad' : `Ver las ${formato(l[1].length)} localidades`} del directorio de 2017</summary><div className="censo-tabla-wrap"><table className="censo-tabla"><thead><tr><th scope="col">Localidad</th><th scope="col">Habitantes en 2017</th><th scope="col">Altitud (m)</th></tr></thead><tbody>{l[1].map(([lugar, poblacion, altitud], index) => <tr key={index}><th scope="row">{nombrePropio(lugar)}</th><td>{formato(poblacion)}</td><td>{formato(altitud)}</td></tr>)}</tbody></table></div></details>}
    <div className="research-footer"><p>Datos generados a partir de los cuadros del INEI, consultados el 23 de diciembre de 2026. Todavía no hay una investigación propia de este distrito ni consulta local. El censo no mide causas.</p><div className="research-sources"><a href={censo} target="_blank" rel="noreferrer">INEI · Censo 2025 ↗</a>{l && <a href={directorio} target="_blank" rel="noreferrer">INEI · Directorio de Centros Poblados 2017 ↗</a>}</div></div>
  </div></section>
}

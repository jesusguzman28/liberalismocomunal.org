import React, { useEffect, useState } from 'react'
import ubigeos from './data/ubigeos.json'
import { districtPath } from './district-url.js'
import { paginasSoluciones, solucionesHtml } from './soluciones.js'
import './district-solutions.css'

const manualTexts = import.meta.glob('../content/soluciones/*.md', { query: '?raw', import: 'default' })
const excludedDepartments = new Set(['01', '16', '17', '22', '25', '07', '24'])

async function json(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('No se pudieron consultar las soluciones')
  return response.json()
}

async function loadSolutions(place, signal) {
  const manual = manualTexts[`../content/soluciones/${place.ubigeo}.md`]
  if (manual) return { name: place.distrito, md: await manual() }
  if (excludedDepartments.has(place.ubigeo.slice(0, 2))) return null
  const available = await json('/datos/soluciones-sierra/index.json', signal)
  if (!available.includes(place.ubigeo)) return null
  return json(`/datos/soluciones-sierra/${place.ubigeo}.json`, signal)
}

function useDistrictSolutions(place) {
  const code = place?.ubigeo
  const [state, setState] = useState(null)
  useEffect(() => {
    if (!code) return
    const controller = new AbortController()
    loadSolutions(place, controller.signal).then(data => {
      if (!controller.signal.aborted) setState({ code, data })
    }).catch(() => {
      if (!controller.signal.aborted) setState({ code, data: null })
    })
    return () => controller.abort()
  }, [code])
  return state?.code === code ? state : null
}

export default function DistrictSolutions({ place: givenPlace, ubigeo, name, fallback = null }) {
  const place = givenPlace || ubigeos.find(row => row.ubigeo === ubigeo)
  const state = useDistrictSolutions(place)
  const code = place?.ubigeo
  useEffect(() => {
    if (state?.data && ['#soluciones', '#problemas-soluciones'].includes(window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [state])
  if (!code) return fallback
  if (!state && excludedDepartments.has(code.slice(0, 2)) && !manualTexts[`../content/soluciones/${code}.md`]) return fallback
  if (!state) return <section className="district-solutions-container" id="soluciones"><p role="status" id="problemas-soluciones">Cargando soluciones para el distrito…</p></section>
  if (!state.data) return fallback

  const route = districtPath(place)
  return <section className="district-solutions" id="soluciones" aria-labelledby="solutions-title">
    <div className="district-solutions-container" id="problemas-soluciones">
      <div className="solutions-header"><h2 id="solutions-title">Soluciones y alternativas<br/><i>para {name || state.data.name}.</i></h2></div>
      <div dangerouslySetInnerHTML={{ __html: solucionesHtml(state.data.md, route) }}/>
    </div>
  </section>
}

// La compilación publica páginas independientes con el mismo HTML. Esta vista
// permite abrir las mismas rutas en el servidor de desarrollo de Vite.
export function DistrictSolutionPage({ place, path, name }) {
  const state = useDistrictSolutions(place)
  const route = districtPath(place)
  const page = state?.data && paginasSoluciones(state.data.md, route, name || state.data.name).find(item => item.ruta === path)
  useEffect(() => {
    const style = document.createElement('link')
    style.rel = 'stylesheet'
    style.href = '/soluciones.css'
    document.head.appendChild(style)
    return () => style.remove()
  }, [])
  useEffect(() => {
    if (page) document.title = `${page.titulo} | Liberalismo Comunal`
  }, [page?.titulo])
  useEffect(() => {
    if (!page || excludedDepartments.has(place.ubigeo.slice(0, 2))) return
    const stylesheet = document.createElement('link')
    stylesheet.rel = 'stylesheet'
    stylesheet.href = '/soluciones-calculos.css'
    const calculations = document.createElement('script')
    calculations.src = '/soluciones-calculos.js'
    document.head.append(stylesheet, calculations)
    return () => { stylesheet.remove(); calculations.remove() }
  }, [page?.ruta, place.ubigeo])
  return <div className="solution-standalone">
    <header><a href="/">Liberalismo Comunal</a></header>
    <p className="migas"><a href="/mi-distrito/">Mi distrito</a> / <a href={route}>{name || state?.data?.name || place.distrito}</a> / <a href={route + '#soluciones'}>Soluciones</a></p>
    {page ? <main id="contenido" dangerouslySetInnerHTML={{ __html: page.cuerpo }}/> : <main><p role="status">{state ? 'Esta alternativa todavía no está disponible.' : 'Cargando la solución…'}</p><a href={route + '#soluciones'}>Ver todas las soluciones del distrito</a></main>}
  </div>
}

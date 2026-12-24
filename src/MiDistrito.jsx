import React, { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, MapPin, Printer } from 'lucide-react'
import ubigeos from './data/ubigeos.json'
import { ideas, problems, rankIdeas } from './municipal-ideas.js'
import { districtPath } from './district-url.js'
import TerritorialResearch from './TerritorialResearch.jsx'
import PausaPage from './PausaPage.jsx'
import PuyuscaPage from './PuyuscaPage.jsx'
import LampaPage from './LampaPage.jsx'
import CensoDistrito from './CensoDistrito.jsx'
import { territorialResearch } from './data/territorial-research.js'
import PerfilPage from './PerfilPage.jsx'
import DistrictSolutions, { DistrictSolutionPage } from './DistrictSolutions.jsx'
import { perfiles } from './data/perfiles-editorial.js'
import { researchStatus } from './data/territorial-research.js'
import './mi-distrito.css'
import './district-overview.css'
import './district-editorial.css'

const titleCase = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s-])\p{L}/gu, match => match.toLocaleUpperCase('es-PE'))
const districtName = row => row.ubigeo === '050801' ? 'Pausa (Pauza)' : titleCase(row.distrito)
const provinceName = row => row.ubigeo.startsWith('0508') ? 'Páucar del Sara Sara' : titleCase(row.provincia)
const unique = values => [...new Set(values)]
const problemName = code => problems.find(([id]) => id === code)?.[1] || 'Todos los temas'
const money = value => new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN', maximumFractionDigits: 0 }).format(value || 0)
const params = new URLSearchParams(window.location.search)
const initialPath = window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`
const solutionRoot = initialPath.match(/^(\/mi-distrito\/[^/]+\/[^/]+\/[^/]+\/)soluciones\/[^/]+\/$/)?.[1]
const initialPlace = ubigeos.find(row => districtPath(row) === (solutionRoot || initialPath)) || ubigeos.find(row => row.ubigeo === params.get('ubigeo'))
const initialUbigeo = initialPlace?.ubigeo || ''
const researchedDistricts = ['050801', '050706', '050804']
const initialProblem = problems.some(([id]) => id === params.get('problema')) ? params.get('problema') : 'all'

export default function MiDistrito() {
  if (solutionRoot && initialPlace) return <DistrictSolutionPage place={initialPlace} name={perfiles[initialUbigeo]?.nombre || districtName(initialPlace)} path={initialPath}/>
  return initialUbigeo === '050801' ? <PausaPage/> : initialUbigeo === '050706' ? <PuyuscaPage/> : initialUbigeo === '050804' ? <LampaPage/> : perfiles[initialUbigeo] ? <PerfilPage place={initialPlace}/> : <MunicipalDistrict/>
}

function MunicipalDistrict() {
  const [department, setDepartment] = useState(initialUbigeo.slice(0, 2))
  const [province, setProvince] = useState(initialUbigeo.slice(0, 4))
  const [district, setDistrict] = useState(initialUbigeo)
  const [problem, setProblem] = useState(initialProblem)
  const [scope, setScope] = useState(['rural', 'urbano'].includes(params.get('ambito')) ? params.get('ambito') : '')
  const [budget, setBudget] = useState(params.get('presupuesto') || '')
  const [months, setMonths] = useState(Number(params.get('plazo')) || 12)
  const [showResults, setShowResults] = useState(Boolean(initialUbigeo))
  const [activeIdea, setActiveIdea] = useState('')
  const [allocation, setAllocation] = useState([50, 20, 20, 10])

  const departments = useMemo(() => unique(ubigeos.map(row => row.ubigeo.slice(0, 2))).map(code => ({ code, name: ubigeos.find(row => row.ubigeo.startsWith(code)).departamento })), [])
  const provinces = useMemo(() => department ? unique(ubigeos.filter(row => row.ubigeo.startsWith(department)).map(row => row.ubigeo.slice(0, 4))).map(code => ({ code, name: ubigeos.find(row => row.ubigeo.startsWith(code)).provincia })) : [], [department])
  const districts = useMemo(() => province ? ubigeos.filter(row => row.ubigeo.startsWith(province)) : [], [province])
  const place = ubigeos.find(row => row.ubigeo === district)
  const status = researchStatus(place?.ubigeo)
  const results = useMemo(() => rankIdeas({ problem, scope, months: Number(months) || 12 }), [problem, scope, months])
  const selected = ideas.find(idea => idea.id === activeIdea)
  const available = Math.max(0, Number(budget) || 0)
  const allocated = allocation.reduce((sum, percent) => sum + Number(percent || 0), 0)

  useEffect(() => {
    if (initialPath !== '/mi-distrito/' || !params.has('ubigeo') || !initialPlace) return
    const next = new URLSearchParams(window.location.search)
    next.delete('ubigeo')
    window.history.replaceState(null, '', `${districtPath(initialPlace)}${next.size ? `?${next}` : ''}`)
  }, [])

  function clearLocation() {
    window.history.replaceState(null, '', '/mi-distrito/')
    setActiveIdea('')
    setShowResults(false)
  }

  function chooseProblem(code) {
    if (!place) return
    if (researchedDistricts.includes(place.ubigeo)) {
      window.location.assign(`${districtPath(place)}?problema=${code}`)
      return
    }
    setProblem(code)
    setActiveIdea('')
    setShowResults(true)
    const next = new URLSearchParams({ problema: code })
    if (scope) next.set('ambito', scope)
    if (Number(months) !== 12) next.set('plazo', String(months))
    if (available) next.set('presupuesto', String(available))
    window.history.replaceState(null, '', `${districtPath(place)}?${next}`)
    window.requestAnimationFrame(() => document.getElementById('resultados')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  function explore(event) {
    event.preventDefault()
    if (!place) return
    const next = new URLSearchParams()
    if (problem !== 'all') next.set('problema', problem)
    if (scope) next.set('ambito', scope)
    if (Number(months) !== 12) next.set('plazo', String(months))
    if (available) next.set('presupuesto', String(available))
    if (researchedDistricts.includes(place.ubigeo) || perfiles[place.ubigeo]) {
      window.location.assign(`${districtPath(place)}${next.size ? `?${next}` : ''}`)
      return
    }
    window.history.replaceState(null, '', `${districtPath(place)}${next.size ? `?${next}` : ''}`)
    setActiveIdea('')
    setShowResults(true)
    window.requestAnimationFrame(() => document.getElementById(problem === 'all' ? 'problemas-soluciones' : 'resultados')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return <div className="district-page">
    <header className="district-nav container"><a className="brand" href="/"><span className="brand-mark">↗</span><span>liberalismo<br/><em>comunal</em></span></a><div><a href="/">Inicio</a><a href="/proyecto/">Nosotros</a><a href="/liberalismo-comunal/">La doctrina</a></div></header>
    <main>
      <section className={`district-hero container ${showResults && place ? 'has-place' : ''}`}><p className="eyebrow"><span></span> Desarrollo desde el territorio</p>{showResults && place ? <><h1>Problemas y soluciones<br/><i>para {districtName(place)}.</i></h1><p>{provinceName(place)}, {titleCase(place.departamento)} · UBIGEO {place.ubigeo}. {status === 'analisis' ? 'Revisa un análisis piloto con datos del INEI, documentos municipales, prioridades para verificar y primeros pasos concretos.' : status === 'datos' ? 'Revisa indicadores oficiales del distrito y las preguntas que deben validarse antes de priorizar una solución.' : `${place.ubigeo === '150144' ? 'Explora' : 'Revisa los datos del Censo 2025 y explora'} ideas iniciales. Aún no hay una investigación propia de este distrito.`}</p><a className="solution-jump" href="#problemas-soluciones">Ver soluciones y alternativas <ArrowUpRight size={16}/></a></> : <><h1>¿Qué podemos hacer<br/><i>por tu distrito?</i></h1><p>Elige un lugar para explorar problemas municipales, soluciones preliminares y una simulación de presupuesto.</p></>}</section>
      {showResults && place && (territorialResearch[place.ubigeo] ? <TerritorialResearch place={place}/> : <CensoDistrito place={place} name={districtName(place)}/>)}
      {showResults && place && <DistrictSolutions place={place} name={districtName(place)} fallback={<section className="district-overview" id="problemas-soluciones"><div className="container"><div className="district-overview-head"><div><p className="eyebrow"><span></span> Banco de propuestas</p><h2>{status === 'pendiente' ? 'Áreas para trabajar' : 'Otras ideas para explorar'}<br/><i>en {districtName(place)}.</i></h2></div><p>{status === 'pendiente' ? 'Estas áreas son una guía para explorar, no un diagnóstico oficial del distrito.' : 'Este catálogo complementa los datos territoriales de arriba. Sus ideas no tienen todavía una evaluación de viabilidad específica para el distrito.'} Elige un tema y revisa sus propuestas con tu equipo y la comunidad.</p></div><div className="problem-grid">{problems.map(([code, name], index) => <article className="problem-card" key={code}><span className="district-step">{String(index + 1).padStart(2, '0')} / TEMA PARA EXPLORAR</span><h3>{name}</h3><div className="problem-solutions"><b>Soluciones preliminares</b>{ideas.filter(idea => idea.problem === code).map(idea => <div key={idea.id}><strong>{idea.title}</strong><p>{idea.summary}</p></div>)}</div><button type="button" onClick={() => chooseProblem(code)}>Ver fichas y simular <ArrowUpRight size={16}/></button></article>)}</div><p className="district-overview-note">Las propuestas no presuponen que este problema exista en {districtName(place)}. Su viabilidad y costo deben validarse localmente.</p></div></section>}/>}
      <section className="district-workspace container" aria-label="Explorar distrito">
        <form className="district-form" onSubmit={explore}>
          <div className="district-form-heading"><span className="district-step">01 / Ubica tu territorio</span><h2>Empecemos por el lugar.</h2><p>Selecciona departamento, provincia y distrito.</p></div>
          <div className="district-fields three">
            <label>Departamento<select value={department} onChange={event => { setDepartment(event.target.value); setProvince(''); setDistrict(''); clearLocation() }} required><option value="">Seleccionar departamento</option>{departments.map(item => <option value={item.code} key={item.code}>{titleCase(item.name)}</option>)}</select></label>
            <label>Provincia<select value={province} onChange={event => { setProvince(event.target.value); setDistrict(''); clearLocation() }} required disabled={!department}><option value="">Seleccionar provincia</option>{provinces.map(item => <option value={item.code} key={item.code}>{titleCase(item.name)}</option>)}</select></label>
            <label>Distrito<select value={district} onChange={event => { setDistrict(event.target.value); clearLocation() }} required disabled={!province}><option value="">Seleccionar distrito</option>{districts.map(item => <option value={item.ubigeo} key={item.ubigeo}>{districtName(item)}</option>)}</select></label>
          </div>
          <div className="district-form-heading second"><span className="district-step">02 / Define el desafío</span><h2>Cuéntanos qué necesitas.</h2><p>Estos datos afinan la selección de ideas. Puedes modificarlos cuando quieras.</p></div>
          <div className="district-fields two">
            <label>Problema principal<select value={problem} onChange={event => setProblem(event.target.value)}><option value="all">Todos los temas</option>{problems.map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>
            <label>Ámbito predominante<select value={scope} onChange={event => setScope(event.target.value)}><option value="">Sin especificar</option><option value="rural">Rural</option><option value="urbano">Urbano</option></select></label>
            <label>Presupuesto disponible en soles <small>(opcional)</small><input type="number" min="0" step="1000" inputMode="numeric" value={budget} onChange={event => setBudget(event.target.value)} placeholder="Ejemplo: 150000" /></label>
            <label>Plazo máximo<select value={months} onChange={event => setMonths(Number(event.target.value))}><option value="3">3 meses</option><option value="6">6 meses</option><option value="12">12 meses</option><option value="24">24 meses</option></select></label>
          </div>
          <button className="district-submit" type="submit" disabled={!district}>Ver problemas y soluciones <ArrowUpRight size={18}/></button>
        </form>
        <aside className="district-aside"><MapPin size={28}/><span>Desde el territorio</span><h3>Una idea sirve cuando responde a un problema concreto.</h3><p>La selección combina el lugar que eliges con el desafío, el ámbito y el plazo que indiques. Cada ficha te muestra qué falta verificar antes de implementarla.</p><a href="https://www.inei.gob.pe/sistemas-consulta/" target="_blank" rel="noreferrer">Consultar datos distritales del INEI ↗</a></aside>
      </section>
      {showResults && place && problem !== 'all' && <section className="district-results" id="resultados"><div className="container">
        <div className="results-head"><div><p className="eyebrow"><span></span> Tu selección</p><h2>Ideas para <i>{districtName(place)}.</i></h2><p>{provinceName(place)}, {titleCase(place.departamento)} · UBIGEO {place.ubigeo}</p></div><a href="#explorar-como" className="results-how">Cómo se eligieron ↓</a></div>
        <div className="district-summary"><span><b>Desafío</b>{problemName(problem)}</span><span><b>Ámbito declarado</b>{scope ? (scope === 'rural' ? 'Rural' : 'Urbano') : 'Sin especificar'}</span><span><b>Plazo</b>{months} meses</span><span><b>Presupuesto</b>{available ? money(available) : 'Sin indicar'}</span></div>
        <div className="results-intro"><h3>Propuestas para explorar</h3><p>Estas son ideas iniciales. Las fichas muestran acciones e indicadores posibles; su viabilidad técnica, legal y presupuestaria requiere evaluación local.</p></div>
        <div className="idea-grid">{results.map((idea, index) => <article className={`idea-card ${selected?.id === idea.id ? 'is-selected' : ''}`} key={idea.id}><div className="idea-top"><span>{String(index + 1).padStart(2, '0')} / IDEA PRELIMINAR</span><span>{idea.months} meses orientativos</span></div><h4>{idea.title}</h4><p>{idea.summary}</p><div className="idea-principle">↗ {idea.principle}</div><button type="button" onClick={() => { setActiveIdea(idea.id); setAllocation([50, 20, 20, 10]); window.requestAnimationFrame(() => document.getElementById('ficha-idea')?.scrollIntoView({ behavior: 'smooth', block: 'start' })) }}>Ver ficha y simular <ArrowUpRight size={16}/></button></article>)}</div>
        {selected && <div className="idea-detail" id="ficha-idea"><div className="idea-detail-head"><div><span className="district-step">Ficha de exploración</span><h3>{selected.title}</h3><p>Aplicación preliminar para {districtName(place)} · {problemName(problem).toLocaleLowerCase('es-PE')}</p></div><button type="button" onClick={() => window.print()}><Printer size={16}/> Imprimir o guardar PDF</button></div>
          <div className="detail-grid"><div><h4>Por qué aparece</h4><p>Elegiste <b>{problemName(problem).toLocaleLowerCase('es-PE')}</b> como problema principal. {scope ? `También indicaste un ámbito ${scope}.` : 'No indicaste un ámbito, así que se muestran opciones rurales y urbanas.'} Su plazo orientativo es de {selected.months} meses{selected.months <= months ? ', dentro del plazo que indicaste.' : '; supera el plazo que indicaste y requiere ajuste.'}</p><h4>Primeros pasos</h4><ol>{selected.steps.map(step => <li key={step}>{step}</li>)}</ol></div><div><h4>Qué medir</h4><ul>{selected.indicators.map(indicator => <li key={indicator}>{indicator}</li>)}</ul><h4>Antes de decidir</h4><p>{selected.check}</p><h4>Principio de Liberalismo Comunal</h4><p>{selected.principle}. Esta orientación se inspira en <a href="/libertad-en-los-andes/">Libertad en los Andes</a>; la ficha técnica debe contrastarse por separado con datos y vecinos del distrito.</p></div></div>
          <div className="budget-simulator"><div><span className="district-step">Simulación sencilla</span><h4>Distribuye el presupuesto que declaraste</h4><p>Los porcentajes iniciales son un ejemplo editable de planificación, no una cotización ni un costo de esta idea.</p></div>{available ? <><div className="allocation-grid">{['Implementación', 'Operación', 'Capacitación', 'Reserva'].map((label, index) => <label key={label}>{label}<span><input type="number" min="0" max="100" value={allocation[index]} onChange={event => setAllocation(allocation.map((value, item) => item === index ? event.target.value : value))} /> %</span><strong>{money(available * Number(allocation[index] || 0) / 100)}</strong></label>)}</div><p className={`allocation-total ${allocated !== 100 ? 'has-warning' : ''}`}>Total asignado: {allocated}% · {money(available * allocated / 100)} {allocated !== 100 && '— ajusta los porcentajes hasta sumar 100%.'}</p></> : <p className="budget-empty">Indica un presupuesto arriba y vuelve a explorar para activar la simulación.</p>}</div>
        </div>}
        <div className="method-note" id="explorar-como"><h3>Cómo se eligen estas ideas</h3><p>El UBIGEO identifica el distrito seleccionado. Este catálogo se filtra por el problema elegido y, si lo indicaste, por el ámbito; se ordena según el plazo. El presupuesto se usa en la simulación editable. {status === 'pendiente' ? 'Todavía no hay indicadores territoriales incorporados para este distrito.' : 'El perfil territorial de arriba sí muestra datos oficiales, pero estas fichas del catálogo aún no calculan costos ni viabilidad específica para el distrito.'}</p><p>La lista de distritos procede de un <a href="https://github.com/RitchieRD/ubigeos-peru-data" target="_blank" rel="noreferrer">catálogo abierto de UBIGEO</a>. Para preparar un proyecto, consulta datos oficiales en <a href="https://www.inei.gob.pe/sistemas-consulta/" target="_blank" rel="noreferrer">INEI</a>, <a href="https://geo.ceplan.gob.pe/" target="_blank" rel="noreferrer">CEPLAN</a> y <a href="https://datosabiertos.mef.gob.pe/" target="_blank" rel="noreferrer">MEF</a>, y valida la propuesta con el equipo municipal.</p></div>
      </div></section>}
    </main>
    <footer className="district-footer"><div className="container"><b>Liberalismo Comunal</b><span>Ideas abiertas para territorios que deciden.</span><a href="/">Volver al inicio ↗</a></div></footer>
  </div>
}

import React, { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import ubigeos from './data/ubigeos.json'
import { perfiles } from './data/perfiles-editorial.js'
import { districtSolutions, isAndeanDistrict, solutionSources } from './data/district-solutions.js'
import './district-solutions.css'

const topicNames = ['Seguridad', 'Limpieza y ambiente', 'Agua y saneamiento', 'Movilidad', 'Territorio y propiedad', 'Economía y empleo', 'Salud y protección social', 'Educación y cultura', 'Riesgos y emergencias', 'Gobierno comunal']

async function json(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('No se pudieron consultar los datos')
  return response.json()
}

function conditionText(code, labels, pending = false) {
  const negative = code.startsWith('!')
  const positive = negative ? code.slice(1) : code
  const label = labels[positive]?.text
  if (label) return negative ? (pending ? `Comprobar si se descarta: ${label}` : `Se ha descartado: ${label}`) : label
  if (positive.startsWith('ti')) return `Capacidad informática municipal ${positive.slice(2)}`
  return positive
}

function Tags({ codes, labels }) {
  return <ul className="solution-tags">{codes.map(code => <li key={code}>{conditionText(code, labels)}</li>)}</ul>
}

function Activations({ result, bank }) {
  if (!bank || !result) return null
  const { catalogue, labels } = bank
  return <div className="solution-activation">
    {result.active?.length > 0 && <>
      <h5>Alternativas que activan las etiquetas del distrito</h5>
      {result.active.map(item => {
        const entry = catalogue[item.id]
        if (!entry) return null
        return <article key={item.id} className="solution-bank-item">
          <h6>{entry.title}</h6>
          <p className="solution-small">{item.preliminary ? 'Se activa con un indicio pendiente de confirmación.' : 'Se activa por las condiciones registradas en el territorio.'}</p>
          <Tags codes={item.reasons} labels={labels}/>
          {item.facts && Object.entries(item.facts).map(([code, fact]) => <p className="solution-small" key={code}>{fact.fuente}{fact.año ? ` · ${fact.año}` : ''}{fact.donde?.length ? ` · ${fact.donde.join(', ')}` : ''}</p>)}
          {item.adjustments?.length > 0 && <><p><b>Adaptación al distrito</b></p><ul>{item.adjustments.map(text => <li key={text}>{text}</li>)}</ul></>}
          {item.review?.length > 0 && <p className="solution-small">Comprobar antes si ya existe la intervención {item.review.map(code => conditionText(code, labels)).join(' · ')}.</p>}
          {entry.experience && <p className="solution-small"><b>Experiencia de referencia.</b> {entry.experience}</p>}
          {entry.evidence && <p className="solution-small"><b>Evidencia del banco ({entry.evidence.nivel}).</b> {entry.evidence.nota}</p>}
          {entry.cost && <p className="solution-small">Nivel de costo orientativo del banco: {entry.cost}.</p>}
        </article>
      })}
    </>}
    {result.covered?.length > 0 && <><h5>Servicios existentes por comprobar</h5>{result.covered.map(item => <article className="solution-bank-item" key={item.id}><h6>{catalogue[item.id]?.title}</h6><Tags codes={item.reasons} labels={labels}/><p>Revisar cobertura y funcionamiento antes de destinar recursos a otra intervención.</p></article>)}</>}
    {result.blocked?.length > 0 && <><h5>Alternativas desaconsejadas por la evidencia</h5>{result.blocked.map(id => <article className="solution-bank-item" key={id}><h6>{catalogue[id]?.title}</h6><p>{catalogue[id]?.evidence?.nota}</p></article>)}</>}
    {result.questions?.length > 0 && <div className="solution-questions"><h5>Qué falta averiguar</h5><ul>{result.questions.map(code => <li key={code}>{conditionText(code, labels, true)}{labels[code.replace(/^!/, '')]?.source && <small>{labels[code.replace(/^!/, '')].source}</small>}</li>)}</ul></div>}
  </div>
}

function SolutionDetail({ item, result, bank, initiallyOpen }) {
  const count = result?.active?.length || 0
  const covered = result?.covered?.length || 0
  return <details className="solution-detail" open={initiallyOpen || undefined}>
    <summary>
      <span className="solution-code">{item.id}</span>
      <span className="solution-summary"><span>{item.title}</span><strong>{item.proposal}</strong></span>
      <span className={`solution-status${count ? ' is-active' : ''}`}>{count ? `${count} ${count === 1 ? 'activada' : 'activadas'}` : covered ? 'Revisar existente' : 'Por estudiar'}</span>
      <ChevronDown size={19} aria-hidden="true"/>
    </summary>
    <div className="solution-detail-inner">
      <p className="solution-scene">{item.scene}</p>
      <Activations result={result} bank={bank}/>
      <div className="solution-detail-grid"><div><h5>Cómo se podría hacer</h5><p>{item.implementation}</p><h5>Quién participa</h5><p>{item.actors}.</p></div><div className="solution-gain"><h5>Qué se ganaría</h5><p>{item.gain}</p><h5>Cómo comprobarlo</h5><p>{item.indicator}</p></div></div>
      {!count && !covered && <p className="solution-small">Esta acción es una posibilidad que requiere investigar la necesidad local antes de comprometer recursos.</p>}
    </div>
  </details>
}

function SolutionsContent({ model, activations, bank, activationError }) {
  const [selected, setSelected] = useState(model.priority)
  const axis = model.axes.find(item => item.id === selected)
  const initialDetail = axis.subaxes.find(item => activations[item.id]?.active?.length)?.id || axis.subaxes[0].id
  const activeCount = axis => new Set(axis.subaxes.flatMap(item => (activations[item.id]?.active || []).map(alternative => alternative.id))).size
  return <section className="district-solutions" id="soluciones" aria-labelledby="solutions-title">
    <div className="district-solutions-container" id="problemas-soluciones">
      <header className="solutions-header">
        <div><p className="solutions-kicker">Liberalismo Comunal · Desarrollo desde la comunidad</p><h2 id="solutions-title">Soluciones y alternativas<br/><i>para {model.name}.</i></h2></div>
        <p>Diez ejes, cien subejes municipales. Elige un tema para conocer las alternativas, los pasos y el beneficio que tendrían para los vecinos.</p>
      </header>
      <p className="solutions-intro-text">{model.introduction}</p>
      <p className="solutions-literary-note">Los personajes y las escenas son ficticios. Las cifras identificadas proceden de fuentes públicas. Las etiquetas activan alternativas que todavía requieren evaluación local.</p>
      {activationError && <p role="status" className="solutions-literary-note">No se pudieron cargar las etiquetas del distrito. Las ideas se muestran como posibilidades por verificar.</p>}
      <div className="solution-axis-tags" role="group" aria-label="Ejes de soluciones">
        {model.axes.map(item => {
          const amount = activeCount(item)
          return <button type="button" key={item.id} aria-pressed={selected === item.id} className={selected === item.id ? 'active' : ''} onClick={() => setSelected(item.id)}>
            {topicNames[item.id - 1]}{amount > 0 && <span aria-label={`${amount} alternativas activadas`}>{amount}</span>}
          </button>
        })}
      </div>
      <article key={axis.id} className="solution-axis-panel" aria-live="polite">
        <header className="solution-axis-heading"><span>{axis.id}. {axis.title}</span><h3>{axis.headline}.</h3></header>
        <p className="solution-axis-story">{axis.story}</p>
        <div className="solution-evidence"><h4>La realidad que debemos examinar</h4><p>{axis.evidence}</p>
          {axis.findings.map(([title, text, source]) => <article key={title}><b>{title}</b><p>{text} {source?.[1] && <a href={source[1]} target="_blank" rel="noreferrer">{source[0]} <ArrowUpRight size={12}/></a>}</p></article>)}
        </div>
        <div className="solution-principle"><h4>Desde el Liberalismo Comunal</h4><p>{axis.principle}</p><a href="/libertad-en-los-andes/" target="_blank" rel="noreferrer">Libertad en los Andes <ArrowUpRight size={14}/></a></div>
        <h4 className="solution-actions-title">Alternativas para este eje</h4>
        <div className="solution-details">{axis.subaxes.map(item => <SolutionDetail key={item.id} item={item} result={activations[item.id]} bank={bank} initiallyOpen={item.id === initialDetail}/>)}</div>
        <div className="solution-funding"><h4>Cómo iniciar y sostener las mejoras</h4><p>{axis.funding}</p></div>
      </article>
      <div className="solution-sources"><b>Fuentes de referencia</b><a href={solutionSources.census} target="_blank" rel="noreferrer">INEI · Censo 2025 ↗</a><a href={solutionSources.places} target="_blank" rel="noreferrer">INEI · Directorio de centros poblados 2017 ↗</a><a href={solutionSources.municipality} target="_blank" rel="noreferrer">Ley Orgánica de Municipalidades ↗</a><a href={solutionSources.jass} target="_blank" rel="noreferrer">PCM · Juntas de saneamiento ↗</a></div>
    </div>
  </section>
}

const excludedDepartments = new Set(['01', '16', '17', '22', '25', '07', '24'])

export default function DistrictSolutions({ place: givenPlace, ubigeo, name, fallback = null }) {
  const place = givenPlace || ubigeos.find(row => row.ubigeo === ubigeo)
  const code = place?.ubigeo
  const [state, setState] = useState(null)
  useEffect(() => {
    if (!code || excludedDepartments.has(code.slice(0, 2))) return
    const controller = new AbortController()
    const signal = controller.signal
    async function load() {
      let data = null
      try {
        const census = await json(`/datos/censo/${code.slice(0, 2)}.json`, signal)
        data = census.distritos[code]
      } catch (error) {
        if (signal.aborted) return
      }
      if (!isAndeanDistrict(place, data)) {
        if (!signal.aborted) setState({ code, eligible: false })
        return
      }
      const loaded = await Promise.allSettled([
        json(`/datos/soluciones-sierra/${code}.json`, signal),
        json('/datos/soluciones-sierra/banco.json', signal),
      ])
      if (signal.aborted) return
      const model = districtSolutions(place, data, name, perfiles[code])
      setState({
        code, model, eligible: true,
        activations: loaded[0].status === 'fulfilled' ? loaded[0].value : {},
        bank: loaded[1].status === 'fulfilled' ? loaded[1].value : null,
        activationError: loaded.some(item => item.status === 'rejected'),
      })
    }
    load()
    return () => controller.abort()
  }, [code, name])

  useEffect(() => {
    if (state?.code !== code || !state.eligible) return
    if (['#soluciones', '#problemas-soluciones'].includes(window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [state, code])

  if (!code || excludedDepartments.has(code.slice(0, 2))) return fallback
  if (state?.code !== code) return <section className="district-solutions-container" id="soluciones"><p role="status" id="problemas-soluciones">Cargando soluciones para el distrito…</p></section>
  if (!state.eligible) return fallback
  return <SolutionsContent key={code} {...state}/>
}

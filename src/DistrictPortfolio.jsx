import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Droplets, GraduationCap, HeartPulse, Landmark, MapPin, Recycle, Siren, Sprout, Stethoscope, Waves, Printer, Fish, Users } from 'lucide-react'
import { getDefaultTotal, getQuantityRule } from './data/portfolio-helpers.js'
import './puyusca-page.css'
import './lampa-page.css'

// Página distrital común: la cartera de proyectos, la ficha de cada proyecto, el simulador
// y el presupuesto. Cada distrito aporta sus datos (d) y su propia portada (Overview).
export const icons = { fish: Fish, users: Users, sprout: Sprout, droplets: Droplets, sirens: Siren, waves: Waves, heart: HeartPulse, stethoscope: Stethoscope, graduation: GraduationCap, recycle: Recycle, landmark: Landmark }
export const format = value => new Intl.NumberFormat('es-PE', { maximumFractionDigits: 2 }).format(value)
export const money = value => new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN', maximumFractionDigits: 2 }).format(value)
const validNumber = value => value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0

export function Sources({ ids, sources }) {
  return <ul className="lampa-source-links">{ids.map(id => <li key={id}><a href={sources[id][1]} target="_blank" rel="noreferrer">{sources[id][0]} <ArrowUpRight size={12}/></a></li>)}</ul>
}

export function Chart({ chart, format: show = format }) {
  const max = chart.max || Math.max(...chart.values.map(([, value]) => value))
  return <figure className="lampa-chart"><figcaption><h3>{chart.title}</h3><p>{chart.label}</p></figcaption><div className="lampa-bars">{chart.values.map(([label, value]) => <div className="lampa-bar-row" key={label}><div className="lampa-bar-label"><span>{label}</span><strong>{show(value)} {chart.unit}{chart.share && ` · ${show(value / chart.share * 100)} %`}</strong></div><div className="lampa-bar-track" aria-hidden="true"><div style={{ width: `${value / max * 100}%` }}/></div></div>)}</div></figure>
}

function Impact({ scenario, count, onChange }) {
  const percentage = count / scenario.maximum * 100
  return <section className="lampa-impact" id="alcance"><div><span className="lampa-section-label">Explora un escenario</span><h3>{scenario.label}</h3><p>Modifica el alcance para comparar esta alternativa con la referencia documentada. Es una meta de planificación editable. Las cantidades vinculadas del presupuesto se ajustan al alcance seleccionado.</p><label htmlFor="lampa-impact-range">Cantidad propuesta: <b>{count} {scenario.unit}</b></label><input id="lampa-impact-range" type="range" min="0" max={scenario.maximum} step="1" value={count} onChange={event => onChange(Number(event.target.value))}/><div className="lampa-range-labels"><span>0</span><span>{scenario.maximum}</span></div></div><div className="lampa-impact-result" aria-live="polite"><strong>{format(percentage)}%</strong><span>de la referencia</span><div className="lampa-bar-track"><div style={{ width: `${percentage}%` }}/></div><p>{scenario.denominator}</p></div></section>
}

function Budget({ d, project, argument, count, scenarioInputs, scenarioValid }) {
  const execution = d.execution[project.id]
  const [edits, setEdits] = useState(() => project.budget.map(([, , quantity, , price]) => ({ quantity: String(quantity), cost: String(price) })))
  const [funding, setFunding] = useState('0')
  const items = project.budget.map((_, index) => {
    const rule = getQuantityRule(d.execution, project, index)
    const quantity = rule ? (rule.scopeOnly || scenarioValid ? String(rule.calculate(scenarioInputs, count)) : '') : edits[index].quantity
    const cost = edits[index].cost
    const subtotal = validNumber(quantity) && validNumber(cost) ? Number(quantity) * Number(cost) : null
    return { quantity, cost, subtotal, rule }
  })
  const entered = items.filter(item => item.subtotal !== null).length
  const complete = entered === items.length
  const totals = project.budget.reduce((sum, [, , , phase], index) => {
    sum[phase] += items[index].subtotal ?? 0
    return sum
  }, { initial: 0, operating: 0 })
  const total = totals.initial + totals.operating
  const scopeText = scenarioValid ? execution.scope(scenarioInputs, count, format) : 'Completa los datos de la simulación.'
  const available = validNumber(funding) ? Number(funding) : null
  const gap = complete && available !== null ? Math.max(0, total - available) : null
  const change = (index, field, value) => setEdits(previous => previous.map((item, i) => i === index ? { ...item, [field]: value } : item))
  return <>
    <section className="lampa-detail-section lampa-execution" id="ejecucion">
      <span className="lampa-section-label">Plan de implementación</span>
      <h2>{argument.implementationHeading}</h2>
      <p className="lampa-story-copy">{argument.implementationNarrative}</p>
      <div className="lampa-execution-summary" aria-live="polite">
        <div><span>Alcance elegido</span><strong>{scopeText}</strong><small>{project.time}</small></div>
        <div><span>{complete ? 'Costo del plan' : 'Subtotal de partidas'}</span><strong>{entered ? money(total) : '—'}</strong><small>Precios referenciales editables</small><a href="#presupuesto">Ver partidas <ArrowUpRight size={14}/></a></div>
      </div>
      <div className="lampa-work-packages">
        {execution.stages.map((stage, index) => {
          const [when, action] = project.steps[index]
          const stageTotal = stage.rows.every(row => items[row].subtotal !== null) ? stage.rows.reduce((sum, row) => sum + items[row].subtotal, 0) : null
          return <article className="lampa-work-package" id={`etapa-${index+1}`} key={stage.title}>
            <div className="lampa-work-header"><span className="lampa-section-label">{when}</span><span className="lampa-work-price">{stage.rows.length ? stageTotal !== null ? money(stageTotal) : 'Completar partidas' : 'Costo en fase previa'}</span></div>
            <h3>{stage.title}</h3><p>{action}</p>
            <dl><div><dt>Responsable</dt><dd>{stage.responsible}</dd></div><div><dt>Entrega que se comprobará</dt><dd>{stage.acceptance}</dd></div></dl>
            {stage.rows.length > 0 && <div className="lampa-work-items"><span>Partidas de esta etapa</span>{stage.rows.map(row => <div key={row}><a href={`#partida-${row}`}>{project.budget[row][0]}</a><b>{items[row].subtotal !== null ? money(items[row].subtotal) : '—'}</b></div>)}</div>}
          </article>
        })}
      </div>
      <div className="lampa-actors"><h3>Quiénes participan</h3><p>{project.actors}</p></div>
    </section>
    <section className="lampa-budget" id="presupuesto">
      <div className="lampa-section-heading"><div><span className="lampa-section-label">Presupuesto de trabajo</span><h2>{argument.budgetHeading}</h2></div></div>
      <p className="lampa-story-copy">{argument.budgetNarrative}</p>
      <p className="lampa-budget-assumptions">Los precios referenciales se pueden editar. Las cantidades marcadas como vinculadas cambian al ajustar el <a href="#simulacion">simulador y el alcance</a>. Las demás cantidades se pueden modificar aquí. Los periodos de operación se indican en cada partida.</p>
      <div className="lampa-budget-table-wrap"><table className="lampa-budget-table">
        <thead><tr><th>Partida</th><th>Unidad</th><th>Cantidad</th><th>Precio unitario (S/)</th><th>Subtotal</th></tr></thead>
        <tbody>{['initial','operating'].map(phase => <React.Fragment key={phase}>
          <tr className="lampa-budget-group"><th colSpan="5">{phase === 'initial' ? 'Implementación inicial' : 'Operación y seguimiento'}</th></tr>
          {project.budget.map(([name, unit, , type], index) => {
            if (type !== phase) return null
            const item = items[index]
            const stage = execution.stages.findIndex(stage => stage.rows.includes(index))
            return <tr key={name} id={`partida-${index}`}><th scope="row">{name}<small className="lampa-budget-stage">{project.steps[stage][0]} · {execution.stages[stage].title}</small></th><td>{unit}</td><td>{item.rule ? <div className="lampa-linked-quantity" title={item.rule.explanation}><b>{item.quantity === '' ? '—' : format(Number(item.quantity))}</b><a href={item.rule.scopeOnly && !argument.scenario.link ? "#alcance" : "#simulacion"} aria-label={`Cambiar el alcance de ${name}`}>Vinculada ↗</a><small>{item.rule.explanation}</small></div> : <input aria-label={`Cantidad de ${name}`} type="number" min="0" step="1" value={item.quantity} onChange={event => change(index, 'quantity', event.target.value)}/>}</td><td><input aria-label={`Precio unitario de ${name}`} type="number" min="0" step="0.01" placeholder="Cotización" value={item.cost} onChange={event => change(index, 'cost', event.target.value)}/></td><td>{item.subtotal !== null ? money(item.subtotal) : '—'}</td></tr>
          })}
        </React.Fragment>)}</tbody>
      </table></div>
      <div className="lampa-budget-totals" aria-live="polite"><div><span>Implementación</span><b>{entered ? money(totals.initial) : '—'}</b></div><div><span>Operación del escenario</span><b>{entered ? money(totals.operating) : '—'}</b></div><div><span>{complete ? 'Costo total del escenario' : 'Subtotal de partidas ingresadas'}</span><b>{entered ? money(total) : '—'}</b><small>{entered} de {items.length} partidas con precio</small></div></div>
      {complete && scenarioValid && <div className="lampa-budget-meaning" aria-live="polite"><p>{argument.budgetMeaning({ total, quantities: items.map(item => Number(item.quantity)) }, scenarioInputs, format, money)}</p></div>}
      <div className="lampa-funding"><label>Aporte previsto o disponible (S/)<input type="number" min="0" step="0.01" placeholder="Monto disponible" value={funding} onChange={event => setFunding(event.target.value)}/></label><div><span>Financiamiento por conseguir</span><b>{gap !== null ? money(gap) : '—'}</b><small>Diferencia entre el costo del escenario y el aporte indicado.</small></div></div>
      <div className="lampa-funding-route"><h3>Cómo conseguir los recursos y empezar</h3><p>{project.finance}</p></div>
      <section className="lampa-decision" aria-label="Decisión municipal propuesta">
        <div className="lampa-decision-copy"><span className="lampa-section-label">Propuesta para la alcaldía de {d.name}</span><h3>{execution.decisionHeading}</h3><p>{execution.kickoff}</p>{scenarioValid && <p className="lampa-decision-outcome">{execution.outcome(scenarioInputs, count, format)}</p>}<small>Ruta propuesta · {execution.modality}</small></div>
        <div className="lampa-decision-cost" aria-live="polite"><span>Inversión y operación previstas</span><strong>{complete ? money(total) : '—'}</strong><span>Aporte indicado {available !== null ? money(available) : '—'}</span><span>Por gestionar {gap !== null ? money(gap) : '—'}</span><button type="button" onClick={() => window.print()}><Printer size={17}/> Imprimir propuesta y presupuesto</button></div>
      </section>
      <div className="lampa-funding-links">{execution.links.map(([label,url])=><a href={url} key={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={12}/></a>)}</div>
    </section>
  </>
}

function Scenario({ scenario, interpretation, count, onCountChange, values, setValues, inputs, valid }) {
  const results = valid ? scenario.result(inputs) : []
  const renderValue = (value, unit) => unit === 'money' ? money(value) : `${format(value)} ${unit}`
  return <section className="lampa-scenario" id="simulacion">
    <span className="lampa-section-label">Simulación de resultados</span>
    <h2>{scenario.title}</h2><p className="lampa-scenario-intro">{scenario.intro}</p>
    <div className="lampa-scenario-inner">
      <div className="lampa-scenario-fields">
        {scenario.fields.map(([key, label, , min, max, unit]) => <label key={key}>{label}<span className="lampa-scenario-input"><input type="number" min={min} max={max} step={unit === 'S/' || unit === 'kg' || unit === '%' ? 'any' : '1'} value={key === scenario.link ? count : values[key]} onChange={event => key === scenario.link ? onCountChange(Math.min(max, Math.max(min, Number(event.target.value) || 0))) : setValues(previous => ({...previous, [key]: event.target.value}))}/><span>{unit}</span></span></label>)}
        {!valid && <p className="lampa-scenario-invalid" role="status">Completa los valores dentro de los rangos de cada campo.</p>}
      </div>
      <div className="lampa-scenario-results" aria-live="polite">
        {results.map(([label, value, unit]) => <div key={label}><strong>{renderValue(value, unit)}</strong><span>{label}</span>{unit === '%' && value >= 0 && value <= 100 && <div className="lampa-bar-track"><div style={{width:`${value}%`}}/></div>}</div>)}
        {!valid && <p>Los resultados aparecerán al completar los datos.</p>}
      </div>
    </div>{valid && <div className="lampa-scenario-meaning" aria-live="polite"><p>{interpretation(inputs, format, money)}</p></div>}<p className="lampa-scenario-note">{scenario.explanation}</p><a className="lampa-scenario-next" href="#ejecucion">Ver el plan y los costos de este escenario <ArrowUpRight size={15}/></a>
  </section>
}

function ProjectDetail({ d, project }) {
  const Icon = icons[project.icon]
  const argument = d.arguments[project.id]
  const [count, setCount] = useState(project.impact?.initial)
  const scenario = argument.scenario
  const [values, setValues] = useState(() => Object.fromEntries(scenario.fields.map(([key, , value]) => [key, String(value)])))
  const scenarioInputs = Object.fromEntries(scenario.fields.map(([key]) => [key, key === scenario.link ? count : Number(values[key])]))
  const scenarioValid = scenario.fields.every(([key, , , min, max]) => (key === scenario.link || values[key] !== '') && Number.isFinite(scenarioInputs[key]) && scenarioInputs[key] >= min && scenarioInputs[key] <= max)
  return <div className="lampa-content lampa-project-detail">
    <a className="lampa-back" href={d.path}><ArrowLeft size={16}/> Todos los proyectos de {d.name}</a>
    <section className="lampa-detail-hero">
      <div><span className="lampa-section-label"><Icon size={18}/> {project.area}</span><h1>{project.title}</h1><p>{argument.heroLead}</p><div className="lampa-detail-meta"><span><MapPin size={15}/>{project.places}</span><span>{project.time}</span></div><div className="lampa-project-actions"><a href="#simulacion">Simular resultados <ArrowUpRight size={15}/></a><a href="#presupuesto">Ver presupuesto <ArrowUpRight size={15}/></a></div></div>
      <aside><strong>{project.highlight}</strong><p>{project.highlightLabel}</p><button type="button" onClick={() => window.print()}><Printer size={16}/> Imprimir proyecto</button></aside>
    </section>
    <section className="lampa-detail-section lampa-problem-story">
      <span className="lampa-section-label">Diagnóstico del problema</span><h2>{argument.heading}</h2>
      <p className="lampa-character-note">Relato ilustrativo de {argument.character}. Personajes ficticios, localidades y cifras documentadas.</p><p className="lampa-story-intro">{argument.story[0]}</p>
      <div className="lampa-story-facts">{argument.facts.map(([value,label,source])=><div key={label}><strong>{value}</strong><span>{label}</span><small>{source}</small></div>)}</div>
      <p className="lampa-story-copy">{argument.story[1]}</p>
      {project.chart && <Chart chart={project.chart}/>}
      {argument.story.slice(2).map(paragraph => <p className="lampa-story-copy" key={paragraph}>{paragraph}</p>)}
      <Sources ids={project.refs} sources={d.sources}/>
    </section>
    <section className="lampa-detail-section lampa-proposal-section">
      <span className="lampa-section-label">Proyecto municipal</span><h2>{argument.proposalHeading}</h2>
      <div className="lampa-objective"><span>Objetivo</span><p>{argument.objective}</p></div>
      {argument.proposalNarrative.map(paragraph => <p className="lampa-story-copy" key={paragraph}>{paragraph}</p>)}
      <h3 className="lampa-deliverable-heading">Qué se implementará</h3><div className="lampa-deliverables">{argument.deliverables.map(([title,description],index)=>{const stage=d.execution[project.id].deliveryStages[index];return <article key={title}><span>{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{description}</p><a className="lampa-deliverable-stage" href={`#etapa-${stage+1}`}>Ver etapa y costo <ArrowUpRight size={14}/></a></article>})}</div>
      <div className="lampa-alternatives"><h3>Alternativas que puede comparar el equipo municipal</h3>{project.alternatives.map((alternative,index)=><article key={alternative}><span>{index+1}</span><p>{alternative}</p></article>)}</div>
      {project.impact && !argument.scenario.link && <Impact scenario={project.impact} count={count} onChange={setCount}/>}
    </section>
    <Scenario scenario={scenario} interpretation={argument.interpretation} count={count} onCountChange={setCount} values={values} setValues={setValues} inputs={scenarioInputs} valid={scenarioValid}/>
    <Budget d={d} project={project} argument={argument} count={count} scenarioInputs={scenarioInputs} scenarioValid={scenarioValid}/>
    <section className="lampa-detail-section"><span className="lampa-section-label">Evaluación</span><h2>{argument.evaluationHeading}</h2><p className="lampa-story-copy">{argument.evaluationNarrative}</p><ul className="lampa-indicators">{project.indicators.map(indicator=><li key={indicator}>{indicator}</li>)}</ul></section>
    <section className="lampa-doctrine"><img src="/tapa-libertad.jpg" alt="Portada de Libertad en los Andes" loading="lazy"/><div><span className="lampa-section-label">{argument.chapter}</span><h2>Libertad en los Andes, aplicada.</h2><p className="lampa-doctrine-principle">{project.principle}</p><p>{argument.closing}</p><a href="/libertad-en-los-andes/">Conocer el libro <ArrowUpRight size={15}/></a></div></section>
    <a className="lampa-back lampa-back-bottom" href={d.path}><ArrowLeft size={16}/> Volver a la cartera de {d.name}</a>
  </div>
}

export const projectHref = (d, id) => `${d.path}?problema=${id}`
export const estimatedTotal = (d, project) => getDefaultTotal(d.execution, project, d.arguments[project.id].scenario)

export function ProjectCards({ d }) {
  return <div className="lampa-cards">{d.projects.map(project => {const Icon = icons[project.icon]; return <a className="lampa-card" key={project.id} href={projectHref(d, project.id)}><div className="lampa-card-top"><span className="lampa-card-icon"><Icon size={24}/></span><span>{project.area}</span><ArrowUpRight className="lampa-card-arrow" size={21}/></div><h3>{project.title}</h3><p>{project.summary}</p><div className="lampa-card-fact"><b>{project.highlight}</b><span>{project.highlightLabel}</span></div><div className="lampa-card-place"><MapPin size={15}/><span>{project.places}</span></div><div className="lampa-card-budget"><span>Presupuesto referencial del piloto</span><b>{money(estimatedTotal(d, project))}</b></div><span className="lampa-card-link">Explorar proyecto <ArrowUpRight size={15}/></span></a>})}</div>
}

export function Diagnosis({ d }) {
  return <div className="lampa-diagnosis-table">{d.diagnosis.map(([area, status, finding, ...refs]) => <article key={area}><div><h3>{area}</h3><span className={`lampa-status ${status === 'Brecha documentada' || status === 'Prioridad documentada' ? 'priority' : status === 'Información insuficiente' ? 'neutral' : 'opportunity'}`}>{status}</span></div><div><p>{finding}</p>{refs.length > 0 && <Sources ids={refs} sources={d.sources}/>}</div></article>)}</div>
}

export default function DistrictPortfolioPage({ d, Overview }) {
  const params = new URLSearchParams(window.location.search)
  const project = d.projects.find(item => item.id === params.get('problema'))
  useEffect(() => {
    document.title = project ? `${project.title} | ${d.name} · Liberalismo Comunal` : d.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', project?.summary || d.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://liberalismocomunal.org${d.path}`)
    if (window.location.pathname !== d.path) window.history.replaceState(null, '', `${d.path}${project ? `?problema=${project.id}` : ''}`)
  }, [project, d])
  return <div className="puyusca-page lampa-page"><header className="puyusca-nav"><a className="brand" href="/"><span className="brand-mark">↗</span><span>liberalismo<br/><em>comunal</em></span></a><nav><a href="/">Inicio</a><a href="/mi-distrito/">Otro distrito</a></nav></header><main>{project ? <ProjectDetail key={project.id} d={d} project={project}/> : <Overview/>}</main><footer className="puyusca-footer"><b>Liberalismo Comunal</b><span>Banco municipal de iniciativas territoriales</span><a href="/mi-distrito/">Explorar otro distrito ↗</a></footer></div>
}

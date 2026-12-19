import React from 'react'
import { territorialResearch, territorialSources, pausaAnalysis, percent } from './data/territorial-research.js'
import './territorial-research.css'

const format = value => new Intl.NumberFormat('es-PE').format(value)
const formatPercent = value => `${new Intl.NumberFormat('es-PE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)}%`
const titleCase = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s-])\p{L}/gu, match => match.toLocaleUpperCase('es-PE'))

function SourceLinks({ ids }) {
  return <div className="research-sources">{ids.map(id => <a key={id} href={territorialSources[id].url} target="_blank" rel="noreferrer">{territorialSources[id].label} ↗</a>)}</div>
}

export default function TerritorialResearch({ place }) {
  const profile = territorialResearch[place?.ubigeo]
  if (!profile) return null
  const name = titleCase(place.distrito)
  const water = percent(profile.waterHomes2017, profile.homes2017)
  const sewer = percent(profile.sewerHomes2017, profile.homes2017)
  const withoutToilet = percent(profile.noToiletHomes2017, profile.homes2017)
  const full = profile.status === 'analisis'

  return <section className="territorial-research" id="analisis-territorial"><div className="container">
    <div className="research-heading"><div><span className="research-tag">{full ? 'Análisis territorial piloto' : 'Perfil estadístico inicial'} · Ayacucho</span><h2>{full ? 'Lo que dicen los datos' : 'Primeros datos'}<br/><i>de {name}.</i></h2></div><p>{full ? 'Tres prioridades de investigación para Pausa, fundamentadas en fuentes públicas. Son hipótesis de trabajo que requieren comprobación en el territorio.' : 'Indicadores públicos para iniciar una conversación local. Este distrito aún no tiene un análisis editorial completo ni prioridades validadas en campo.'}</p></div>
    <div className="research-stats">
      <div><strong>{format(profile.population2023)}</strong><span>habitantes proyectados · 2023</span></div>
      <div><strong>{formatPercent(water)}</strong><span>viviendas con agua por red domiciliaria · 2017</span></div>
      <div><strong>{formatPercent(sewer)}</strong><span>viviendas con alcantarillado por red · 2017</span></div>
      <div><strong>{formatPercent(withoutToilet)}</strong><span>viviendas sin servicio higiénico · 2017</span></div>
    </div>
    {full ? <div className="research-priorities">{pausaAnalysis.map((item, index) => <article key={item.title}><span className="research-number">{String(index + 1).padStart(2, '0')} / PRIORIDAD PARA VERIFICAR</span><h3>{item.title}</h3><dl><dt>Evidencia</dt><dd>{item.evidence}</dd><dt>Lectura</dt><dd>{item.interpretation}</dd><dt>Primer paso</dt><dd>{item.action}</dd><dt>Qué medir</dt><dd>{item.measure}</dd></dl><SourceLinks ids={item.sources}/></article>)}</div> : <div className="research-signal"><div><span className="research-number">SEÑAL CENSAL · 2017</span><h3>{profile.noToiletHomes2017} viviendas sin servicio higiénico</h3><p>El censo también registró {profile.homes2017 - profile.sewerHomes2017} viviendas sin alcantarillado por red. Una vivienda sin red puede usar otra solución sanitaria; estos grupos no son equivalentes.</p></div><div><span className="research-number">SIGUIENTE VERIFICACIÓN</span><h3>Ubicar las viviendas y revisar el servicio actual</h3><p>Contrastar los datos de 2017 con el padrón del operador y una visita por localidad. Revisar continuidad, calidad del agua y condición de las soluciones sanitarias antes de priorizar obras.</p></div></div>}
    <div className="research-footer"><p>Revisión editorial: 18 de diciembre de 2026. Las cifras provienen de 2017 y 2023; no describen automáticamente la situación actual. El orden de intervención requiere consulta local, verificación técnica y revisión de competencias.</p><SourceLinks ids={['population', 'water', 'sewer']}/></div>
  </div></section>
}

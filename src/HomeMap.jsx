import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, MapPin } from 'lucide-react'
import departmentsMap from './data/peru-departments.json'
import ubigeos from './data/ubigeos.json'
import { districtPath } from './district-url.js'
import { territorialResearch, researchStatus, publishedAnalyses, publishedProfiles } from './data/territorial-research.js'
import './home-map.css'

const titleCase = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s-])\p{L}/gu, match => match.toLocaleUpperCase('es-PE'))
const districtName = row => row.ubigeo === '050801' ? 'Pausa (Pauza)' : titleCase(row.distrito)
const countryView = [0, 0, 300, 420]
const aspect = 300 / 420

function fitBounds(bounds, level) {
  if (!bounds) return countryView
  const [x1, y1, x2, y2] = bounds
  const factor = level === 'district' ? 1.8 : 1.35
  let width = Math.max(x2 - x1, level === 'district' ? 2 : 5) * factor
  let height = Math.max(y2 - y1, level === 'district' ? 2 : 5) * factor
  if (width / height > aspect) height = width / aspect
  else width = height * aspect
  return [(x1 + x2 - width) / 2, (y1 + y2 - height) / 2, width, height]
}

function useAnimatedViewBox(target) {
  const [view, setView] = useState(countryView)
  const current = useRef(countryView)
  const targetKey = target.join(',')
  useEffect(() => {
    const end = targetKey.split(',').map(Number)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = end
      setView(end)
      return
    }
    const start = current.current
    const startTime = performance.now()
    let frame
    function tick(now) {
      const t = Math.min((now - startTime) / 420, 1)
      const eased = 1 - (1 - t) ** 3
      const next = start.map((value, index) => value + (end[index] - value) * eased)
      current.current = next
      setView(next)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [targetKey])
  return view.join(' ')
}

export default function HomeMap() {
  const [department, setDepartment] = useState('')
  const [province, setProvince] = useState('')
  const [district, setDistrict] = useState('')
  const [hovered, setHovered] = useState(null)
  const [provinceMaps, setProvinceMaps] = useState({})
  const [districtMaps, setDistrictMaps] = useState({})
  const [mapError, setMapError] = useState('')

  const provinces = useMemo(() => department ? [...new Map(ubigeos.filter(row => row.ubigeo.startsWith(department)).map(row => [row.ubigeo.slice(0, 4), row.provincia])).entries()] : [], [department])
  const districts = useMemo(() => province ? ubigeos.filter(row => row.ubigeo.startsWith(province)) : [], [province])
  const selectedDepartment = departmentsMap.find(item => item.code === department)
  const selectedProvince = provinceMaps[department]?.find(item => item.code === province)
  const selectedDistrict = ubigeos.find(item => item.ubigeo === district)
  const selectedDistrictShape = districtMaps[department]?.find(item => item.code === district)
  const provinceName = provinces.find(([code]) => code === province)?.[1] || ''
  const target = selectedDistrict ? districtPath(selectedDistrict) : '/mi-distrito/'

  useEffect(() => {
    if (!department || provinceMaps[department]) return
    const controller = new AbortController()
    fetch(`/maps/provinces/${department}.json`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('mapa no disponible'); return response.json() })
      .then(data => { setProvinceMaps(previous => ({ ...previous, [department]: data })); setMapError('') })
      .catch(error => { if (error.name !== 'AbortError') setMapError('No se pudo cargar el mapa provincial. Puedes usar la lista.') })
    return () => controller.abort()
  }, [department, provinceMaps])

  useEffect(() => {
    if (!department || !province || districtMaps[department]) return
    const controller = new AbortController()
    fetch(`/maps/districts/${department}.json`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('mapa no disponible'); return response.json() })
      .then(data => { setDistrictMaps(previous => ({ ...previous, [department]: data })); setMapError('') })
      .catch(error => { if (error.name !== 'AbortError') setMapError('No se pudo cargar el mapa distrital. Puedes usar la lista.') })
    return () => controller.abort()
  }, [department, province, districtMaps])

  const provinceFeatures = provinceMaps[department]
  const districtFeatures = districtMaps[department]?.filter(item => item.code.startsWith(province))
  const level = province && districtFeatures ? 'district' : department && provinceFeatures ? 'province' : 'department'
  const features = level === 'district' ? districtFeatures : level === 'province' ? provinceFeatures : departmentsMap
  const targetView = district && selectedDistrictShape ? fitBounds(selectedDistrictShape.bounds, 'district') : province && selectedProvince ? fitBounds(selectedProvince.bounds, 'province') : selectedDepartment ? fitBounds(selectedDepartment.bounds, 'department') : countryView
  const viewBox = useAnimatedViewBox(targetView)
  const label = hovered?.name ? titleCase(hovered.name) : selectedDistrict ? districtName(selectedDistrict) : provinceName ? titleCase(provinceName) : selectedDepartment ? titleCase(selectedDepartment.name) : 'Selecciona un departamento'
  const mapHeading = province ? `DISTRITOS DE ${titleCase(provinceName).toLocaleUpperCase('es-PE')}` : department ? `PROVINCIAS DE ${titleCase(selectedDepartment.name).toLocaleUpperCase('es-PE')}` : 'EXPLORA EL PERÚ'
  const loading = Boolean((department && !provinceFeatures) || (province && !districtMaps[department]))
  const mapStatus = code => level === 'district' ? researchStatus(code) : [...Object.keys(territorialResearch), ...Object.keys(publishedAnalyses), ...Object.keys(publishedProfiles)].some(ubigeo => ubigeo.startsWith(code)) ? 'avance' : 'pendiente'
  const selectedStatus = researchStatus(district)

  function chooseDepartment(code) { setDepartment(code); setProvince(''); setDistrict(''); setHovered(null); setMapError('') }
  function chooseProvince(code) { setProvince(code); setDistrict(''); setHovered(null); setMapError('') }
  function chooseDistrict(code) { setDistrict(code); setHovered(null) }
  function chooseFeature(code) {
    if (level === 'department') chooseDepartment(code)
    else if (level === 'province') chooseProvince(code)
    else chooseDistrict(code)
  }

  return <div className="home-map-shell" id="mapa" aria-label="Mapa interactivo del Perú para explorar ideas municipales">
    <div className="home-map-visual">
      <div className="home-map-overline"><span>{mapHeading}</span><span>↗</span></div>
      {(department || province) && <nav className="map-breadcrumb" aria-label="Niveles del mapa"><button type="button" onClick={() => chooseDepartment('')}>Perú</button>{department && <><span>›</span><button type="button" onClick={() => chooseDepartment(department)}>{titleCase(selectedDepartment.name)}</button></>}{province && <><span>›</span><button type="button" onClick={() => chooseProvince(province)}>{titleCase(provinceName)}</button></>}</nav>}
      <svg className="peru-map" viewBox={viewBox} role="group" aria-label={level === 'district' ? `Distritos de ${titleCase(provinceName)}` : level === 'province' ? `Provincias de ${titleCase(selectedDepartment.name)}` : 'Departamentos del Perú'}>
        {features.map(item => <path key={item.code} d={item.path} fillRule="evenodd" className={`peru-area status-${mapStatus(item.code)} ${item.code === (district || province || department) ? 'is-selected' : ''}`} role="button" tabIndex="0" aria-label={`Seleccionar ${titleCase(item.name)}${mapStatus(item.code) === 'analisis' ? ', análisis publicado' : mapStatus(item.code) === 'datos' ? ', datos incorporados' : mapStatus(item.code) === 'avance' ? ', contiene distritos con avance' : ''}`} aria-pressed={item.code === (district || province || department)} onMouseEnter={() => setHovered(item)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(item)} onBlur={() => setHovered(null)} onClick={() => chooseFeature(item.code)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); chooseFeature(item.code) } }}><title>{titleCase(item.name)} · {mapStatus(item.code) === 'analisis' ? 'análisis publicado' : mapStatus(item.code) === 'datos' ? 'datos incorporados' : mapStatus(item.code) === 'avance' ? 'contiene distritos con avance' : 'pendiente de análisis'}</title></path>)}
      </svg>
      {loading && <div className="map-loading" role="status">Cargando límites…</div>}
      <div className="home-map-label"><MapPin size={14}/><span>{label}</span>{department && <button type="button" onClick={() => province ? chooseProvince('') : chooseDepartment('')} aria-label="Volver al nivel anterior"><ArrowLeft size={15}/></button>}</div>
      <div className="map-progress-legend"><span><i className="is-progress"/>Zona con avances</span><span><i className="is-analysis"/>Análisis</span><span><i className="is-data"/>Datos</span><span><i className="is-pending"/>Pendiente</span></div>
      {(mapError || (district && !selectedDistrictShape && districtMaps[department])) && <div className="map-warning" role="status">{mapError || 'Límite no disponible: usa el selector'}</div>}
      <div className="home-map-source">Fuentes: <a href="https://github.com/juaneladio/peru-geojson" target="_blank" rel="noreferrer">J. Eladio</a> · <a href="https://github.com/Rodasluis/Peru-maps" target="_blank" rel="noreferrer">L. Rodas ↗</a></div>
    </div>
    <div className="home-map-controls">
      <span className="map-step">01 / DESCUBRE TU DISTRITO</span>
      <h2>Las ideas empiezan <i>en un lugar.</i></h2>
      <p>Elige un departamento en el mapa para ver sus provincias. Sigue hasta tu distrito y descubre problemas y soluciones para explorar.</p>
      <label>Departamento<select value={department} onChange={event => chooseDepartment(event.target.value)}><option value="">Selecciona uno</option>{departmentsMap.map(item => <option key={item.code} value={item.code}>{titleCase(item.name)}</option>)}</select></label>
      <label>Provincia<select value={province} disabled={!department} onChange={event => chooseProvince(event.target.value)}><option value="">Selecciona una</option>{provinces.map(([code, name]) => <option key={code} value={code}>{titleCase(name)}</option>)}</select></label>
      <label>Distrito<select value={district} disabled={!province} onChange={event => chooseDistrict(event.target.value)}><option value="">Selecciona uno</option>{districts.map(item => <option key={item.ubigeo} value={item.ubigeo}>{districtName(item)}</option>)}</select></label>
      <div className="home-map-preview"><b>{selectedDistrict ? selectedStatus === 'analisis' ? 'Análisis territorial publicado' : selectedStatus === 'datos' ? 'Perfil con datos oficiales' : 'Datos del Censo 2025' : 'Ayacucho: primer piloto territorial'}</b><span>{selectedDistrict ? selectedStatus === 'pendiente' ? 'Mira cómo está frente al promedio del país. La investigación propia está pendiente.' : 'Datos de INEI con fuente y año visibles en la página.' : 'Hay tres análisis en Ayacucho y doscientos cincuenta y un perfiles iniciales en todo el país. Casi todos los distritos muestran datos del censo.'}</span></div>
      <a className="home-map-button" href={selectedDistrict ? target : undefined} aria-disabled={!selectedDistrict}>Ver problemas y soluciones <ArrowUpRight size={16}/></a>
      <span className="home-map-hint">{selectedDistrict ? `Abrir la página de ${districtName(selectedDistrict)}.` : 'Selecciona un distrito para ver su página.'}</span>
    </div>
  </div>
}

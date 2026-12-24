import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Search } from 'lucide-react'
import departmentsMap from './data/peru-departments.json'
import ubigeos from './data/ubigeos.json'
import { districtPath } from './district-url.js'
import './home-map.css'

const accents = { ANCASH: 'Áncash', APURIMAC: 'Apurímac', HUANUCO: 'Huánuco', JUNIN: 'Junín', 'SAN MARTIN': 'San Martín', 'DATEM DEL MARAÑON': 'Datem del Marañón' }
export const titleCase = value => accents[value] || value.toLocaleLowerCase('es-PE').replace(/(^|[\s(-])\p{L}/gu, match => match.toLocaleUpperCase('es-PE')).replace(/ (De|Del|La|Las|Los|El|Y)(?= )/g, match => match.toLocaleLowerCase('es-PE'))
const districtName = row => row.ubigeo === '050801' ? 'Pausa (Pauza)' : titleCase(row.distrito)
const aspect = 300 / 420
const countryBounds = departmentsMap.reduce((all, { bounds: b }) => [Math.min(all[0], b[0]), Math.min(all[1], b[1]), Math.max(all[2], b[2]), Math.max(all[3], b[3])], [999, 999, 0, 0])
const countryView = fitBounds(countryBounds)

function fitBounds([x1, y1, x2, y2]) {
  let width = Math.max(x2 - x1, 2) * 1.07
  let height = Math.max(y2 - y1, 2) * 1.05
  if (width / height > aspect) height = width / aspect
  else width = height * aspect
  return [(x1 + x2 - width) / 2, (y1 + y2 - height) / 2, width, height]
}

// Busca dentro de cada zona la franja más ancha: ahí va el nombre.
const spots = new Map()
function widestSpots(item) {
  if (spots.has(item.path)) return spots.get(item.path)
  const rings = item.path.split('M').slice(1).map(ring => { const n = ring.match(/-?[\d.]+/g).map(Number); return n.flatMap((x, i) => i % 2 ? [] : [[x, n[i + 1]]]) })
  const [, y1, , y2] = item.bounds, found = []
  for (let k = 1; k < 24; k++) {
    const y = y1 + (y2 - y1) * k / 24, cuts = []
    for (const ring of rings) ring.forEach(([ax, ay], i) => { const [bx, by] = ring[(i + 1) % ring.length]; if ((ay > y) !== (by > y)) cuts.push(ax + (y - ay) * (bx - ax) / (by - ay)) })
    cuts.sort((a, b) => a - b)
    for (let i = 0; i + 1 < cuts.length; i += 2) found.push({ x: (cuts[i] + cuts[i + 1]) / 2, y, room: (cuts[i + 1] - cuts[i]) * (1 - Math.abs(k - 12) / 40), wide: cuts[i + 1] - cuts[i] })
  }
  found.sort((a, b) => b.room - a.room)
  spots.set(item.path, found)
  return found
}

export function placeNames(items, size) {
  const taken = [], names = []
  const area = ({ bounds: b }) => (b[2] - b[0]) * (b[3] - b[1])
  for (const item of [...items].sort((a, b) => area(b) - area(a))) {
    const name = titleCase(item.name), words = name.split(' ')
    const half = words.length > 1 ? words.reduce((best, _, i) => { const pair = [words.slice(0, i).join(' '), words.slice(i).join(' ')]; return i && (!best || Math.max(...pair.map(t => t.length)) < Math.max(...best.map(t => t.length))) ? pair : best }, null) : null
    for (const lines of half ? [[name], half] : [[name]]) {
      const w = Math.max(...lines.map(t => t.length)) * size * .56, h = lines.length * size * 1.1
      const spot = widestSpots(item).find(({ x, y, wide }) => wide * 1.12 >= w && item.bounds[3] - item.bounds[1] > h * .9 && !taken.some(t => Math.abs(t.x - x) < (t.w + w) / 2 && Math.abs(t.y - y) < (t.h + h) / 2))
      if (!spot) continue
      taken.push({ ...spot, w, h }); names.push({ code: item.code, lines, x: spot.x, y: spot.y })
      break
    }
  }
  return names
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

const plain = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es-PE').trim()
const searchable = ubigeos.map(row => ({ row, name: plain(row.ubigeo === '050801' ? 'Pausa Pauza' : row.distrito), place: plain(`${row.provincia} ${row.departamento}`) }))

// Primero los que empiezan igual; al final, los que solo coinciden por su provincia o departamento.
function findDistricts(text) {
  const words = plain(text).split(/\s+/).filter(Boolean)
  if (!words.length || words.join('').length < 2) return []
  const phrase = words.join(' ')
  return searchable.map(item => {
    const all = `${item.name} ${item.place}`
    if (!words.every(word => all.split(' ').some(part => part.startsWith(word)))) return null
    const rank = item.name === phrase ? 0 : item.name.startsWith(phrase) ? 1 : item.name.split(' ').some(part => part.startsWith(words[0])) ? 2 : 3
    return { ...item, rank }
  }).filter(Boolean).sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name)).slice(0, 8).map(item => item.row)
}

export default function HomeMap() {
  const [department, setDepartment] = useState('')
  const [province, setProvince] = useState('')
  const [district, setDistrict] = useState('')
  const [hovered, setHovered] = useState(null)
  const [query, setQuery] = useState('')
  const [listOpen, setListOpen] = useState(false)
  const [provinceMaps, setProvinceMaps] = useState({})
  const [districtMaps, setDistrictMaps] = useState({})
  const [mapError, setMapError] = useState(false)
  const mapBox = useRef(null)

  const provinces = useMemo(() => department ? [...new Map(ubigeos.filter(row => row.ubigeo.startsWith(department)).map(row => [row.ubigeo.slice(0, 4), row.provincia])).entries()] : [], [department])
  const districts = useMemo(() => province ? ubigeos.filter(row => row.ubigeo.startsWith(province)) : [], [province])
  const results = useMemo(() => findDistricts(query), [query])
  const selectedDepartment = departmentsMap.find(item => item.code === department)
  const selectedProvince = provinceMaps[department]?.find(item => item.code === province)
  const selectedDistrict = ubigeos.find(item => item.ubigeo === district)
  const provinceName = provinces.find(([code]) => code === province)?.[1] || ''

  useEffect(() => {
    if (!department || provinceMaps[department]) return
    const controller = new AbortController()
    fetch(`/maps/provinces/${department}.json`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('mapa no disponible'); return response.json() })
      .then(data => { setProvinceMaps(previous => ({ ...previous, [department]: data })); setMapError(false) })
      .catch(error => { if (error.name !== 'AbortError') setMapError(true) })
    return () => controller.abort()
  }, [department, provinceMaps])

  useEffect(() => {
    if (!department || districtMaps[department]) return
    const controller = new AbortController()
    fetch(`/maps/districts/${department}.json`, { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('mapa no disponible'); return response.json() })
      .then(data => { setDistrictMaps(previous => ({ ...previous, [department]: data })); setMapError(false) })
      .catch(error => { if (error.name !== 'AbortError') setMapError(true) })
    return () => controller.abort()
  }, [department, districtMaps])

  const provinceFeatures = provinceMaps[department]
  const districtFeatures = districtMaps[department]?.filter(item => item.code.startsWith(province))
  const level = province && districtFeatures ? 'district' : department && provinceFeatures ? 'province' : 'department'
  const features = level === 'district' ? districtFeatures : level === 'province' ? provinceFeatures : departmentsMap
  // Al tocar un distrito el mapa no se mueve: así se puede corregir con otro toque.
  const targetView = province && selectedProvince ? fitBounds(selectedProvince.bounds) : selectedDepartment ? fitBounds(selectedDepartment.bounds) : countryView
  const viewBox = useAnimatedViewBox(targetView)
  const loading = !mapError && Boolean((department && !provinceFeatures) || (province && !districtMaps[department]))
  const letter = targetView[3] / 36
  const names = useMemo(() => placeNames(features, letter), [features.map(item => item.code).join(), letter])

  const step = province ? 'distrito' : department ? 'provincia' : 'departamento'
  const options = province ? districts.map(row => [row.ubigeo, districtName(row), districtPath(row)]) : department ? provinces.map(([code, name]) => [code, titleCase(name)]) : departmentsMap.map(item => [item.code, titleCase(item.name)])
  const sorted = [...options].sort((a, b) => a[1].localeCompare(b[1], 'es'))

  function showMap() {
    const box = mapBox.current
    if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  function chooseDepartment(code) { setDepartment(code); setProvince(''); setDistrict(''); setHovered(null); setMapError(false); showMap() }
  function chooseProvince(code) { setProvince(code); setDistrict(''); setHovered(null); setMapError(false); showMap() }
  function chooseFeature(code) {
    if (level === 'department') chooseDepartment(code)
    else if (level === 'province') chooseProvince(code)
    else { setDistrict(code); setHovered(null) }
  }
  function openFirst(event) {
    event.preventDefault()
    if (results[0]) window.location.assign(districtPath(results[0]))
  }

  return <div className="home-map-shell" id="mapa">
    <div className="home-map-find">
      <h2 id="buscar-titulo">¿De qué distrito eres?</h2>
      <form className="map-search" role="search" onSubmit={openFirst}>
        <Search size={20} aria-hidden="true"/>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Escribe tu distrito" aria-labelledby="buscar-titulo" autoComplete="off" autoCorrect="off" spellCheck="false" enterKeyHint="go"/>
      </form>
      {query.trim().length > 1 && <div className="map-results" aria-live="polite">{results.length ? <ul>{results.map(row => <li key={row.ubigeo}><a href={districtPath(row)}><b>{districtName(row)}</b><span>{titleCase(row.provincia)}, {titleCase(row.departamento)}</span></a></li>)}</ul> : <p>No encontramos ese distrito. Búscalo tocando el mapa.</p>}</div>}
    </div>
    <div className="home-map-visual" ref={mapBox}>
      <div className="map-bar">
        {department && <button type="button" className="map-back" onClick={() => province ? chooseProvince('') : chooseDepartment('')}><ArrowLeft size={18}/> Volver</button>}
        <p aria-live="polite"><b>{hovered ? titleCase(hovered.name) : `Toca tu ${step}`}</b>{department && <span>{titleCase(selectedDepartment.name)}{province && ` › ${titleCase(provinceName)}`}</span>}</p>
      </div>
      <svg className="peru-map" viewBox={viewBox} role="group" aria-label={`Mapa: elige tu ${step}`}>
        {features.map(item => <path key={item.code} d={item.path} fillRule="evenodd" className={`peru-area ${item.code === district ? 'is-selected' : ''}`} role="button" tabIndex="0" aria-label={titleCase(item.name)} aria-pressed={item.code === district} onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(item) }} onPointerLeave={() => setHovered(null)} onFocus={event => { if (event.target.matches(':focus-visible')) setHovered(item) }} onBlur={() => setHovered(null)} onClick={() => chooseFeature(item.code)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); chooseFeature(item.code) } }}/>)}
        <g className="map-names" aria-hidden="true" fontSize={letter} strokeWidth={letter / 4}>{names.map(({ code, lines, x, y }) => <text key={code} x={x} y={y}>{lines.map((line, i) => <tspan key={line} x={x} dy={i ? '1.05em' : lines.length > 1 ? '-.18em' : '.35em'}>{line}</tspan>)}</text>)}</g>
      </svg>
      {loading && <div className="map-loading" role="status">Cargando el mapa…</div>}
      {mapError && <div className="map-loading" role="status">El mapa no cargó. Usa la lista.</div>}
      {selectedDistrict && <a className="map-go" href={districtPath(selectedDistrict)}><span>Ver {districtName(selectedDistrict)}</span><ArrowRight size={20}/></a>}
    </div>
    <div className="home-map-list">
      <h3>O elige tu {step} en la lista</h3>
      {!department && !listOpen && <button type="button" className="map-list-open" onClick={() => setListOpen(true)}>Ver los 25 departamentos</button>}
      <ul className={!department && !listOpen ? 'is-folded' : ''}>{sorted.map(([code, name, path]) => <li key={code}>{path ? <a href={path} className={code === district ? 'is-selected' : ''}>{name}</a> : <button type="button" onClick={() => department ? chooseProvince(code) : chooseDepartment(code)}>{name}</button>}</li>)}</ul>
    </div>
  </div>
}

import { perfiles } from './perfiles-editorial.js'

// Piloto territorial. Cada cifra procede de la tabla indicada; no representa una medición actual.
export const territorialSources = {
  water: { label: 'INEI · Censos 2017, anexo II.1 (agua por red)', url: 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1538/Libro.pdf' },
  sewer: { label: 'INEI · Censos 2017, anexo II.3 (saneamiento)', url: 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1538/Libro.pdf' },
  population: { label: 'INEI · Directorio de Municipalidades 2023, cuadro 5.2', url: 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1903/libro.pdf' },
  wastePlan: { label: 'Municipalidad Provincial · Programa de Educación Ambiental 2023', url: 'https://sinia.minam.gob.pe/sites/default/files/archivos/public/docs/PME%202023-MP%20PAUCAR%20DEL%20SARA%20SARA%20%28Ayacucho%29.pdf' },
  oefa: { label: 'OEFA · Resolución 00031-2023-DSIS', url: 'https://cdn.www.gob.pe/uploads/document/file/4496693/Resoluci%C3%B3n%2000031-2023-DSIS.pdf' },
  contraloria: { label: 'Contraloría · Operativo de control en Ayacucho, 22/04/2026', url: 'https://www.gob.pe/institucion/contraloria/noticias/1382575-contraloria-auditara-hospital-regional-de-ayacucho-por-pagos-de-guardias-que-no-corresponderian-por-un-millon-de-soles' },
  waterNotice: { label: 'Municipalidad Provincial · Comunicado de agua, 25/05/2023', url: 'https://www.gob.pe/institucion/munipaucardelsarasara/campa%C3%B1as/50879-comunicado-mayo-2023-mppss' },
  ugelUniversity: { label: 'UGEL Páucar del Sara Sara · Orientación vocacional, diciembre 2026', url: 'https://ugelpaucardelsarasara.gob.pe/estudiantes-conocen-nuevas-oportunidades-para-continuar-su-formacion-profesional/' },
  institute: { label: 'Gobierno Regional · Resolución 610-2025 sobre el instituto tecnológico', url: 'https://www.gob.pe/institucion/regionayacucho/normas-legales/7414042-610-2025-gra-ggr-gri' },
  miningRights: { label: 'DREM Ayacucho · Resoluciones de concesiones 2026', url: 'https://dremayacucho.gob.pe/resolucion-2026' },
  miningFormalization: { label: 'MINEM · Resolución 513-2025 sobre IGAFOM en Pausa', url: 'https://www.gob.pe/institucion/minem/normas-legales/7490468-513-2025-minem-dgaam' },
  miningConflict: { label: 'Defensoría del Pueblo · Conflicto Pomacocha–Luicho, 2014', url: 'https://www.defensoria.gob.pe/modules/Downloads/conflictos/2014/Reporte-Mensual-de-Conflictos-Sociales-N-127---Septiembre-2014.pdf' },
  cem: { label: 'MIMP · Directorio del CEM de Páucar del Sara Sara en Pausa', url: 'https://mimp.gob.pe/omep/pdf/resumen2/Resumen-Ayacucho.pdf' },
  cemCases: { label: 'MIMP · Casos atendidos por el CEM, 2017 (documento retirado del portal; enlace a la entidad)', url: 'https://www.gob.pe/mimp' },
  localAlcohol: { label: 'EIA Mirmaca · Diagnóstico social histórico de Pausa', url: 'https://es.scribd.com/document/249315436/Eia-Mirmaca-2014-PLANO' },
  minsaAlcohol: { label: 'MINSA · Prevención y atención del consumo de alcohol', url: 'https://www.gob.pe/institucion/minsa/noticias/1422478-minsa-si-sospecha-que-su-hijo-adolescente-consume-alcohol-siga-estas-recomendaciones' },
  minsaMental: { label: 'MINSA · Programa de prevención en salud mental', url: 'https://www.minsa.gob.pe/presupuestales/doc2021/ANEXO2_9.pdf' },
  essaludDirectory: { label: 'EsSalud · Directorio de redes y establecimientos provinciales', url: 'https://essalud.gob.pe/transparencia/DIRECTORIO_Redes_Provincias.pdf' },
  essaludAssigned: { label: 'EsSalud · Consulta del centro asistencial asignado', url: 'https://www.gob.pe/47765-consultar-donde-atenderte-en-essalud' },
  pausaHealth: { label: 'MINSA · Oferta SERUMS 2026-II: Centro de Salud Pausa I-4', url: 'https://geresaloreto.gob.pe/PanelAdministrativo/uploads/serums/serums_uid4_20260819173210_148dba97aa.pdf' },
  coracoraEssalud: { label: 'EsSalud · Convenio municipal para el CAP I Coracora, 2024', url: 'https://www.gob.pe/institucion/essalud/noticias/926448-essalud-ica-pacientes-del-cap-i-coracora-cuenta-con-nueva-infraestructura-en-beneficio-de-mas-de-7-mil-asegurados' },
  coracoraRoad: { label: 'Andina · Tramos viales Coracora–desvío Pausa–Pausa, 2014', url: 'https://andina.pe/agencia/noticia-presidente-participa-inauguracion-obras-carretera-coracoradesvio-pausa-517587.aspx' },
}

// Viviendas ocupadas, con agua domiciliaria, con alcantarillado y sin servicio higiénico (2017).
// Población proyectada al 30 de junio de 2023. UBIGEO 0508 = Páucar del Sara Sara.
const rows = [
  ['050801', 3390, 1010, 978, 751, 58],
  ['050802', 372, 154, 124, 80, 43],
  ['050803', 413, 169, 157, 84, 71],
  ['050804', 1848, 671, 626, 249, 104],
  ['050805', 577, 229, 221, 158, 28],
  ['050806', 1750, 303, 206, 149, 79],
  ['050807', 336, 160, 158, 59, 33],
  ['050808', 231, 127, 104, 74, 46],
  ['050809', 259, 83, 75, 27, 30],
  ['050810', 417, 202, 170, 143, 18],
]

export const territorialResearch = Object.fromEntries(rows.map(([ubigeo, population2023, homes2017, waterHomes2017, sewerHomes2017, noToiletHomes2017]) => [ubigeo, {
  status: ['050801', '050804'].includes(ubigeo) ? 'analisis' : 'datos',
  population2023, homes2017, waterHomes2017, sewerHomes2017, noToiletHomes2017,
  reviewed: ubigeo === '050804' ? '2026-12-19' : '2026-12-18',
}]))

export const pausaAnalysis = [
  {
    title: 'Localizar primero la brecha de saneamiento',
    evidence: 'En 2017, 751 de 1 010 viviendas ocupadas tenían alcantarillado por red. Otras 58 no declararon servicio higiénico. La cobertura de agua por red domiciliaria era mucho mayor: 978 viviendas.',
    interpretation: 'La diferencia orienta una revisión de saneamiento antes de proponer nuevas redes de agua. No indica por sí sola qué solución técnica corresponde a cada localidad.',
    action: 'Cruzar el padrón actual del prestador con visitas por localidad; distinguir conexiones factibles, sistemas individuales y fallas de operación. Priorizar un expediente solo después del diagnóstico técnico.',
    measure: 'Viviendas verificadas sin solución sanitaria adecuada; intervenciones viables por localidad.',
    sources: ['water', 'sewer'],
  },
  {
    title: 'Revisar lo que ya existe para residuos orgánicos',
    evidence: 'La municipalidad documentó un plan de valorización de residuos orgánicos y OEFA registró en 2023 una infraestructura de valorización en Pausa, sector Tantarpampa, anexo Renco.',
    interpretation: 'Antes de financiar otra planta o un programa nuevo, conviene comprobar el estado, la capacidad y el uso real de esa infraestructura.',
    action: 'Pedir registros de operación y mantenimiento; medir residuos recolectados, valorizados y rechazados durante un mes; evaluar rutas y acuerdos con mercados o ferias.',
    measure: 'Toneladas efectivamente valorizadas al mes; costo operativo por tonelada; continuidad del servicio.',
    sources: ['wastePlan', 'oefa'],
  },
  {
    title: 'Actualizar el tamaño de la demanda antes de presupuestar',
    evidence: 'El INEI proyectó 3 390 habitantes para Pausa al 30 de junio de 2023; el censo de servicios usado aquí describe 1 010 viviendas ocupadas en 2017.',
    interpretation: 'Población y viviendas corresponden a años y métodos distintos; no deben mezclarse para calcular una cobertura actual ni un costo por beneficiario.',
    action: 'Validar padrón de usuarios, viviendas nuevas y población servida con la municipalidad y el operador antes de dimensionar una intervención.',
    measure: 'Padrón actualizado con fecha, localidad y fuente para cada registro.',
    sources: ['population', 'water', 'sewer'],
  },
]

// Distritos con análisis editorial publicado fuera de los perfiles estadísticos de Páucar del Sara Sara.
export const publishedAnalyses = { '050706': '2026-12-19' }

// Distritos con perfil preliminar publicado (evidencia documental, sin proyectos formulados).
export const publishedProfiles = Object.fromEntries(Object.keys(perfiles).map(ubigeo => [ubigeo, '2026-12-23']))

export const researchStatus = ubigeo => publishedAnalyses[ubigeo] ? 'analisis' : publishedProfiles[ubigeo] ? 'datos' : territorialResearch[ubigeo]?.status || 'pendiente'
export const percent = (count, total) => Math.round(count / total * 1000) / 10

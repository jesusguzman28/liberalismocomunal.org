import React, { useState } from 'react'
import { ArrowUpRight, ArrowLeft, MapPin, Droplets, Recycle, Printer, GraduationCap, Pickaxe, HeartPulse, HeartHandshake, Users } from 'lucide-react'
import { territorialSources } from './data/territorial-research.js'
import DistrictSolutions from './DistrictSolutions.jsx'
import './pausa-page.css'

const base = '/mi-distrito/ayacucho/paucar-del-sara-sara/pausa/'
const initial = new URLSearchParams(window.location.search).get('problema')
const money = value => new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN', maximumFractionDigits: 0 }).format(value || 0)

const topics = {
  agua: {
    nav: 'Agua y saneamiento', icon: Droplets,
    eyebrow: '01 / Agua y saneamiento',
    title: 'Agua en Pausa: empezar por Renco.',
    lead: 'La Contraloría informó en abril de 2026 que una obra de agua y saneamiento en Renco no estaba funcionando. La primera tarea es comprobar su estado actual y la causa técnica antes de proponer otra inversión.',
    evidence: [
      ['1 010', 'viviendas ocupadas censadas · 2017'],
      ['978', 'con agua por red domiciliaria · 96,8 %'],
      ['751', 'con alcantarillado por red · 74,4 %'],
      ['58', 'sin servicio higiénico declarado · 5,7 %'],
    ],
    question: '¿Qué impide que la obra de Renco preste servicio y qué hogares siguen sin una solución adecuada?',
    insight: 'El caso de Renco es una alerta concreta, no una estimación. Como contexto distrital, de 1 010 viviendas censadas en 2017, 259 no estaban conectadas al alcantarillado público. No conocemos cuántas de esas viviendas están en Renco ni su situación actual.',
    steps: [
      ['01', 'Verificar Renco con expediente y visita', 'Solicitar expediente, acta de liquidación, informe de control y registro de operación; contrastarlos con una visita técnica y testimonios de usuarios.'],
      ['02', 'Actualizar el mapa de servicio', 'Separar Renco de otras localidades. Registrar conexiones, continuidad, calidad del agua y solución sanitaria de cada sector observado.'],
      ['03', 'Resolver la causa, no repetir la obra', 'Con la entidad competente, comparar reparación, puesta en marcha o alternativa temporal según falla constatada, responsabilidades y costo verificado.'],
    ],
    checks: ['La noticia de Contraloría describe la situación observada en abril de 2026; verificar el estado de Renco hoy.', 'La cobertura de red de 2017 no informa potabilidad ni continuidad actual.', 'No asumir la causa de la falla sin informe técnico y revisión del expediente.'],
    indicators: ['Estado operativo verificado de la obra de Renco', 'Hogares de Renco efectivamente atendidos', 'Continuidad y calidad del servicio medidas', 'Alternativa técnica con responsable y costo validado'],
    sources: ['contraloria', 'waterNotice', 'water', 'sewer'],
    doctrine: { chapter: 'Capítulo 17 · Agua: la guerra más silenciosa', reading: 'La comunidad y quienes usan el servicio deben conocer el estado real de la obra y participar en la decisión. El municipio rinde cuentas; la solución se elige por servicio efectivo, no por el tamaño de la construcción.' },
    case: { kicker: 'CASO DOCUMENTADO / CASERÍO RENCO', title: 'Una obra liquidada. Servicio por comprobar.', text: 'El 22 de abril de 2026, la Contraloría informó que el proyecto de agua potable y unidades básicas de saneamiento de Renco, liquidado en 2022, no estaba en funcionamiento. Reportó una inversión de S/ 873 144 y anunció un control específico. Ese monto es el costo histórico de la obra, no un presupuesto disponible ni una estimación de reparación.', source: 'contraloria', asideTitle: 'OTRA SEÑAL LOCAL · 2023', aside: 'La municipalidad comunicó un corte de agua en el barrio Huánuco, avenida Apóstol Santiago, tras un problema con una válvula y tubería. Es un antecedente de operación, no evidencia de una falla vigente.', asideSource: 'waterNotice' },
  },
  residuos: {
    nav: 'Residuos orgánicos', icon: Recycle,
    eyebrow: '02 / Residuos orgánicos',
    title: 'Medir el sistema que Pausa ya tiene.',
    lead: 'La documentación pública registra un plan municipal para valorizar residuos orgánicos y una infraestructura en Tantarpampa, anexo de Renco. La primera decisión es comprobar cuánto funciona hoy.',
    evidence: [
      ['2020', 'plan municipal de valorización orgánica citado'],
      ['2023', 'registro de infraestructura en OEFA'],
      ['Renco', 'anexo donde se ubica Tantarpampa'],
      ['—', 'toneladas actuales: dato aún por levantar'],
    ],
    question: '¿Cuánto residuo orgánico entra, cuánto se valoriza y cuánto cuesta operar el sistema?',
    insight: 'El registro confirma antecedentes y ubicación de una infraestructura; no demuestra su operación actual ni su capacidad. Financiar otra instalación sin revisar ésta puede duplicar inversiones.',
    steps: [
      ['01', 'Inspeccionar instalación y registros', 'Revisar estado, permisos, personal, maquinaria, mantenimiento y registros de ingreso y salida de material.'],
      ['02', 'Medir un mes completo', 'Registrar residuos orgánicos recolectados, valorizados y rechazados; observar rutas y participación de mercados o ferias.'],
      ['03', 'Ajustar antes de ampliar', 'Comparar costo por tonelada, continuidad y demanda del compost; decidir con datos si conviene mejorar rutas, separación o capacidad.'],
    ],
    checks: ['La existencia documentada de infraestructura no prueba que opere hoy.', 'Verificar permisos ambientales y sanitarios antes de cambios físicos.', 'Confirmar destino y uso del material valorizado.'],
    indicators: ['Toneladas orgánicas recolectadas al mes', 'Toneladas efectivamente valorizadas', 'Costo operativo por tonelada', 'Días de operación y paradas'],
    sources: ['wastePlan', 'oefa'],
    doctrine: { chapter: 'Capítulo 19 · El verdadero ecologista', reading: 'Cuidar el territorio empieza por medir lo que ocurre y asumir responsabilidades locales. Una organización vecinal o de productores puede participar voluntariamente en la separación y vigilancia, con reglas públicas.' },
    case: { kicker: 'CASO DOCUMENTADO / TANTARPAMPA', title: 'Hay una infraestructura registrada.', text: 'OEFA incluyó en 2023 una infraestructura de valorización de residuos orgánicos municipales de Pausa en Tantarpampa, anexo de Renco. El registro identifica el lugar y el titular, pero no confirma cuánto se procesó ni si funciona actualmente.', source: 'oefa', asideTitle: 'ANTECEDENTE MUNICIPAL', aside: 'Un documento municipal de educación ambiental cita un plan anual de valorización de residuos orgánicos de 2020. Conviene pedir los resultados y registros antes de financiar otra instalación.', asideSource: 'wastePlan' },
  },
  universidad: {
    nav: 'Universidad y jóvenes', icon: GraduationCap,
    eyebrow: '03 / Educación superior',
    title: 'Que la universidad en Pausa abra caminos reales.',
    lead: 'La UGEL informó en diciembre de 2026 una oferta de 40 vacantes públicas de la filial de la UNSCH en Pausa: 20 en Economía y 20 en Ingeniería de Sistemas. La pregunta local es quién logra acceder, permanecer y aplicar lo aprendido aquí.',
    evidence: [['40', 'vacantes públicas comunicadas · 2026'], ['20', 'Economía · oferta comunicada'], ['20', 'Ingeniería de Sistemas · oferta comunicada'], ['1', 'instituto tecnológico público en Pausa con proyecto registrado']],
    question: '¿Qué impide que jóvenes de Pausa y los otros distritos de la provincia aprovechen y terminen estas carreras?',
    insight: 'La oportunidad ya no es solo pedir una sede universitaria. Existe una oferta anunciada; faltan datos públicos de postulantes, matrícula efectiva, permanencia, transporte, conectividad y costos familiares por distrito.',
    steps: [
      ['01', 'Publicar una ruta de acceso', 'Con UGEL y UNSCH, reunir calendario, requisitos, becas, preparación y contactos en un punto único que llegue también a colegios de los nueve distritos vecinos.'],
      ['02', 'Medir barreras sin exponer estudiantes', 'Levantar información anónima sobre transporte, vivienda, conectividad y razones de abandono; solicitar cifras agregadas de matrícula y continuidad.'],
      ['03', 'Abrir proyectos del territorio', 'Proponer prácticas voluntarias de Economía y Sistemas sobre agua, presupuesto, productores y servicios municipales, con problemas reales y resultados abiertos.'],
    ],
    checks: ['Verificar convocatoria, cronograma y condiciones vigentes directamente con la UNSCH.', 'La cifra de vacantes no equivale a matriculados ni egresados.', 'No usar datos personales de estudiantes para exhibir resultados.'],
    indicators: ['Postulantes y matriculados por distrito, en datos agregados', 'Permanencia al segundo semestre', 'Estudiantes con apoyo de movilidad o conectividad', 'Proyectos locales completados y publicados'],
    sources: ['ugelUniversity', 'institute'],
    doctrine: { chapter: 'Capítulo 12 · Educación: para pensar, no para obedecer', reading: 'La educación superior amplía opciones personales. El gobierno local puede facilitar información y proyectos abiertos, sin imponer carrera, partido ni obligación de quedarse; los jóvenes deciden su camino.' },
    case: { kicker: 'OPORTUNIDAD DOCUMENTADA / FILIAL UNSCH', title: '40 vacantes comunicadas en Pausa.', text: 'La UGEL informó en diciembre de 2026 una actividad de orientación para escolares de quinto de secundaria y anunció 20 vacantes de Economía y 20 de Ingeniería de Sistemas en la filial de la UNSCH en Pausa. La ficha no confirma matrícula ni continuidad de esas plazas.', source: 'ugelUniversity', asideTitle: 'OTRA PIEZA EDUCATIVA · 2025', aside: 'El Gobierno Regional tramitó la liquidación técnica y financiera de un proyecto de mejora del Instituto Superior Tecnológico Público Páucar del Sara Sara, ubicado en Pausa. Antes de proponer otra sede, revisar qué infraestructura y programas operan hoy.', asideSource: 'institute' },
  },
  mineria: {
    nav: 'Minería y territorio', icon: Pickaxe,
    eyebrow: '04 / Minería',
    title: 'Minería en Pausa: derechos y datos a la vista.',
    lead: 'Existen decisiones mineras documentadas en Pausa y un antecedente de conflicto en Pomacocha–Luicho. Una concesión, un instrumento ambiental y una operación efectiva son situaciones diferentes; la comunidad necesita ver esa diferencia.',
    evidence: [['2026', 'resoluciones de concesiones en Pausa publicadas por DREM'], ['2025', 'IGAFOM para actividad no metálica en Pausa aprobado por MINEM'], ['2014', 'conflicto Pomacocha–Luicho registrado por Defensoría'], ['—', 'impacto ambiental actual: requiere medición']],
    question: '¿Qué derechos están vigentes, qué actividad ocurre realmente y cómo participa cada comunidad afectada?',
    insight: 'Los expedientes identifican derechos y trámites; no prueban contaminación ni garantizan ausencia de impactos. El antecedente de Pomacocha pertenece a 2014 y no debe describirse como conflicto actual sin nueva verificación.',
    steps: [
      ['01', 'Hacer un mapa público de expedientes', 'Ubicar concesiones, titularidad, instrumentos ambientales, áreas comunales y estado de autorizaciones con sus enlaces oficiales y fecha de revisión.'],
      ['02', 'Escuchar antes de pactar', 'Convocar a comunidades, titulares, mineros artesanales, DREM y autoridades competentes; registrar desacuerdos y acuerdos sin sustituir la representación comunal.'],
      ['03', 'Medir con independencia', 'Definir una línea de base de agua y suelo con autoridad competente y laboratorios acreditados; publicar resultados, método y respuestas a observaciones.'],
    ],
    checks: ['Una concesión no es por sí sola permiso de explotación.', 'No afirmar contaminación sin muestreo y evaluación técnica.', 'Revisar competencias de DREM, MINEM, OEFA y municipalidad antes de asignar responsabilidades.'],
    indicators: ['Expedientes y estado publicados con fecha', 'Comunidades informadas y actas accesibles', 'Puntos de agua con línea de base y seguimiento', 'Acuerdos cumplidos con verificación independiente'],
    sources: ['miningRights', 'miningFormalization', 'miningConflict'],
    doctrine: { chapter: 'Capítulo 18 · Recursos y minería: cuando el dueño es el último en enterarse', reading: 'La propiedad comunal y la libertad de trabajar requieren reglas claras, información y participación conforme a la ley. La comunidad debe conocer las decisiones sobre su territorio; el Estado asegura legalidad, derechos y control ambiental.' },
    case: { kicker: 'EXPEDIENTES Y MEMORIA / PAUSA', title: 'Derechos mineros no son impacto medido.', text: 'La DREM Ayacucho publicó resoluciones de concesiones de 2026 ubicadas en Pausa o en el ámbito Pausa–Lampa; el MINEM aprobó en 2025 un IGAFOM para una actividad no metálica en Pausa. Son estados administrativos distintos y deben revisarse por expediente.', source: 'miningRights', asideTitle: 'ANTECEDENTE · POMACOCHA–LUICHO', aside: 'La Defensoría registró en 2014 un conflicto socioambiental en la comunidad de Pomacocha, distrito de Pausa, por cuestionamientos a la actividad minera. Ese reporte histórico no demuestra la situación actual ni una contaminación comprobada.', asideSource: 'miningConflict' },
  },
  essalud: {
    nav: 'EsSalud y acceso', icon: HeartPulse,
    eyebrow: '05 / Acceso a salud',
    title: '¿Por qué salir de Pausa para atenderse en EsSalud?',
    lead: 'Coracora es la opción cercana para quien sale de Pausa, y allí funciona un CAP I de EsSalud. Pausa no figura con sede propia en el directorio consultado. El alcalde debe gestionar el acceso de los asegurados de su provincia al CAP de Coracora y una ruta que evite viajes más largos.',
    evidence: [['Sin sede', 'Pausa no figura en el directorio de EsSalud consultado'], ['Coracora', 'CAP I de EsSalud con convenio municipal · 2024'], ['110 km', 'tramos viales Coracora–desvío Pausa–Pausa · 2014'], ['7 000+', 'asegurados beneficiados por el CAP Coracora · 2024']],
    question: '¿Cómo consigue Pausa atención de EsSalud en Coracora sin obligar a sus vecinos a viajar más lejos?',
    insight: 'Coracora está a unos 110 km de Pausa por los tramos viales documentados y allí funciona un CAP I de EsSalud. El alcalde debe pedir que los asegurados de Pausa puedan resolver allí las consultas que ese centro ofrece, con una respuesta pública sobre requisitos, citas y derivaciones.',
    steps: [
      ['01', 'Que la alcaldía solicite acceso en Coracora', 'Presentar a EsSalud una solicitud formal para atender a los asegurados de Pausa en el CAP I Coracora, con servicios, requisitos y citas definidos. Adjuntar cifras agregadas de asegurados por distrito.'],
      ['02', 'Llevar el costo de los viajes a la mesa', 'Recoger voluntariamente tiempo, pasajes, acompañamiento y citas perdidas. Distinguir consultas que podrían resolverse en Coracora de derivaciones que sí requieren una sede de mayor complejidad. Publicar solo resultados agregados.'],
      ['03', 'Negociar una solución con plazo', 'Pedir una mesa con EsSalud y la comunidad para comparar campañas periódicas, teleorientación, apoyo al asegurado, convenio o sede. El caso de Coracora muestra que un municipio puede aportar un local; EsSalud debe definir personal, servicios y viabilidad.'],
    ],
    checks: ['La alcaldía necesita un acuerdo formal con EsSalud para definir acceso, citas y derivaciones.', 'El Centro de Salud Pausa pertenece al Gobierno Regional; EsSalud administra su propia red.', 'El alcance de una sede o convenio depende de asegurados, personal y servicios disponibles.'],
    indicators: ['Respuesta oficial sobre asignación y asegurados por distrito', 'Tiempo y costo de viaje por tipo de atención', 'Acuerdo con EsSalud, responsable y plazo publicados', 'Atenciones resueltas en Pausa o sin viajes evitables'],
    sources: ['essaludDirectory', 'essaludAssigned', 'pausaHealth', 'coracoraEssalud', 'coracoraRoad'],
    doctrine: { chapter: 'Capítulo 10 · Salud: curar cerca', reading: 'La libertad de elegir y trabajar pierde valor cuando recibir atención exige viajes largos. El alcalde debe representar a los vecinos ante EsSalud, exigir una respuesta pública y explorar cooperación local; EsSalud decide los servicios y responde por su prestación.' },
    case: { kicker: 'PRECEDENTE MUNICIPAL / CORACORA', title: 'En Coracora, el municipio sí actuó.', text: 'EsSalud informó que en 2024 el CAP I Coracora recibió un local cedido por la Municipalidad Provincial de Parinacochas mediante convenio. El centro beneficiaba a más de 7 000 asegurados. Pausa puede llevar una propuesta propia a EsSalud con cifras de asegurados, necesidades y viajes.', source: 'coracoraEssalud', asideTitle: 'GESTIÓN PARA PAUSA', aside: 'El alcalde debe solicitar un acuerdo de atención para sus vecinos en el CAP I Coracora, con requisitos, citas y derivaciones claros.', asideSource: 'essaludAssigned' },
  },
  alcohol: {
    nav: 'Alcohol y salud mental', icon: HeartHandshake,
    eyebrow: '06 / Salud mental',
    title: 'Alcohol en Pausa: escuchar antes de etiquetar.',
    lead: 'Un diagnóstico local antiguo mencionó el alcoholismo entre problemas sociales de Pausa, pero no publicó una tasa que permita describir 2026. La respuesta responsable empieza con datos actuales, atención voluntaria y confidencial.',
    evidence: [['Histórico', 'mención en diagnóstico del EIA Mirmaca'], ['Sin tasa', 'prevalencia distrital actual no verificada'], ['MINSA', 'red pública con atención para consumo problemático'], ['Pausa', 'primer nivel de salud que debe confirmar su oferta actual']],
    question: '¿Cuántas personas piden ayuda, qué barreras encuentran y qué apoyos quieren usar?',
    insight: 'No es válido convertir una mención antigua en una cifra actual ni asociar automáticamente alcohol con violencia. El primer trabajo es escuchar a jóvenes, familias y personal de salud sin señalar personas ni barrios.',
    steps: [
      ['01', 'Confirmar la ruta de atención', 'Consultar al establecimiento de salud de Pausa y a la red de salud cómo se atiende hoy el consumo problemático y cómo se deriva a mayor complejidad.'],
      ['02', 'Escuchar con privacidad', 'Promover espacios voluntarios de orientación para jóvenes y familias; levantar solo datos agregados de demanda y barreras, sin listas de personas.'],
      ['03', 'Probar apoyo y alternativas', 'Con profesionales de salud, ofrecer orientación breve y actividades elegidas por jóvenes: deporte, música, formación y redes de pares; evaluar uso y satisfacción.'],
    ],
    checks: ['No hay tasa distrital actual confirmada en las fuentes revisadas.', 'El tamizaje, diagnóstico y tratamiento corresponden a personal de salud.', 'Privacidad y consentimiento son indispensables, especialmente con adolescentes.'],
    indicators: ['Ruta de derivación publicada y revisada', 'Solicitudes de orientación agregadas y anónimas', 'Tiempo hasta primera atención', 'Participación voluntaria en actividades alternativas'],
    sources: ['localAlcohol', 'minsaAlcohol', 'minsaMental'],
    doctrine: { chapter: 'Capítulo 25 · Alcohol: cuando la botella se tragó la fiesta', reading: 'La libertad personal incluye recibir ayuda sin humillación ni control arbitrario. La comunidad puede crear espacios de apoyo voluntario; salud atiende a las personas, y la política local protege su dignidad y privacidad.' },
    case: { kicker: 'SEÑAL HISTÓRICA / SIN CIFRA ACTUAL', title: 'No convertir una mención antigua en diagnóstico.', text: 'Un EIA del proyecto de riego Mirmaca, difundido en un repositorio de terceros, menciona el alcoholismo en su descripción social de Pausa. No presenta aquí una medición distrital actual ni permite afirmar que el problema creció. Esta fuente debe contrastarse con la red de salud.', source: 'localAlcohol', asideTitle: 'RUTA DE ATENCIÓN / MINSA', aside: 'El MINSA recomienda escuchar sin castigos ni confrontación y acudir a un establecimiento de salud cuando el consumo afecta la vida familiar, escolar o social. La atención clínica y la confidencialidad corresponden a profesionales.', asideSource: 'minsaAlcohol' },
  },
  convivencia: {
    nav: 'Familias y convivencia', icon: Users,
    eyebrow: '07 / Protección y convivencia',
    title: 'Hacer visible la ruta de apoyo en Pausa.',
    lead: 'El MIMP registra un Centro Emergencia Mujer en Pausa. La existencia del servicio es una base para revisar si las personas de la capital y de los otros distritos de la provincia pueden llegar a él y recibir atención oportuna.',
    evidence: [['1', 'CEM provincial ubicado en Pausa'], ['2017', 'última serie de casos consultada para esta ficha'], ['10', 'distritos en Páucar del Sara Sara'], ['—', 'acceso efectivo actual: requiere verificación']],
    question: '¿Cómo llega una persona de Colta, Oyolo o Sara Sara a una atención segura y confidencial?',
    insight: 'El MIMP reportó 231 casos atendidos por el CEM provincial durante 2017; esa cifra refleja atenciones registradas, no la prevalencia de violencia en Pausa ni una tendencia actual. No debe mezclarse con el tema de alcohol como si hubiera causalidad demostrada.',
    steps: [
      ['01', 'Verificar los canales vigentes', 'Confirmar horario, ubicación y forma de contacto del CEM en Pausa y los canales de derivación con salud, comisaría y DEMUNA.'],
      ['02', 'Resolver el trayecto de acceso', 'Escuchar a usuarias, líderes y servicios de otros distritos sobre transporte, privacidad, idioma y costos para llegar a Pausa. Publicar una ruta sencilla de orientación.'],
      ['03', 'Medir calidad, no exposición', 'Solicitar datos agregados de tiempos de atención y derivación; recibir mejoras propuestas sin publicar identidades ni historias personales.'],
    ],
    checks: ['Los 231 casos son atenciones provinciales de 2017, no casos del distrito de Pausa en 2026.', 'Nunca publicar nombres, ubicaciones sensibles ni detalles de víctimas.', 'Coordinar protección y atención con servicios competentes; no reemplazarlos con voluntarios.'],
    indicators: ['Ruta de ayuda vigente y accesible', 'Tiempo de acceso y derivación por distrito, agregado', 'Barreras de transporte y lenguaje documentadas', 'Personas atendidas sin publicar datos identificables'],
    sources: ['cem', 'cemCases'],
    doctrine: { chapter: 'Capítulo 20 · La mujer andina: la que sostiene todo', reading: 'Igual dignidad y libertad significan poder pedir protección sin miedo ni dependencia política. El municipio facilita acceso y fiscaliza el servicio; la decisión y la voz de cada persona afectada permanecen en el centro.' },
    case: { kicker: 'SERVICIO EXISTENTE / PAUSA', title: 'Un CEM para una provincia de diez distritos.', text: 'El directorio del MIMP ubica el Centro Emergencia Mujer de Páucar del Sara Sara en Jr. Miguel de Cervantes 455, Plaza de Armas de Pausa. La ubicación es concreta; el acceso desde otras localidades, sus horarios y la capacidad actual deben verificarse.', source: 'cem', asideTitle: 'DATO HISTÓRICO · 2017', aside: 'El programa registró 231 casos atendidos por el CEM provincial en 2017. Cuenta atenciones del servicio, no la incidencia de violencia del distrito ni una cifra vigente. No debe usarse para señalar personas o comunidades.', asideSource: 'cemCases' },
  },
}

function Sources({ ids }) {
  return <div className="pausa-sources">{ids.map(id => <a key={id} href={territorialSources[id].url} target="_blank" rel="noreferrer">{territorialSources[id].label} <ArrowUpRight size={13}/></a>)}</div>
}

function InvestigationBudget({ topic }) {
  const [budget, setBudget] = useState('')
  const [visits, setVisits] = useState('')
  const [costVisit, setCostVisit] = useState('')
  const [tests, setTests] = useState('')
  const [costTest, setCostTest] = useState('')
  const [technical, setTechnical] = useState('')
  const total = Math.max(0, Number(visits) || 0) * Math.max(0, Number(costVisit) || 0) + Math.max(0, Number(tests) || 0) * Math.max(0, Number(costTest) || 0) + Math.max(0, Number(technical) || 0)
  const available = Math.max(0, Number(budget) || 0)
  return <section className="pausa-budget" aria-label="Simular diagnóstico"><div className="pausa-budget-head"><div><span className="pausa-kicker">HERRAMIENTA / PLANIFICACIÓN</span><h2>Presupuesta la verificación,<br/><i>con tus costos reales.</i></h2></div><p>{topic === 'agua' ? 'Calcula visitas, pruebas y asistencia técnica para levantar un diagnóstico sanitario. La herramienta no estima el costo de una obra.' : 'Calcula visitas, mediciones y asistencia técnica para comprobar la operación del sistema de residuos. La herramienta no estima el costo de una planta.'}</p></div><div className="pausa-budget-grid"><label>Presupuesto disponible (S/)<input type="number" min="0" inputMode="decimal" value={budget} onChange={event => setBudget(event.target.value)} placeholder="Ingresa tu monto"/></label><label>Visitas de campo<input type="number" min="0" inputMode="numeric" value={visits} onChange={event => setVisits(event.target.value)} placeholder="Cantidad"/></label><label>Costo por visita (S/)<input type="number" min="0" inputMode="decimal" value={costVisit} onChange={event => setCostVisit(event.target.value)} placeholder="Cotización local"/></label><label>{topic === 'agua' ? 'Pruebas de agua' : 'Jornadas de medición'}<input type="number" min="0" inputMode="numeric" value={tests} onChange={event => setTests(event.target.value)} placeholder="Cantidad"/></label><label>Costo por prueba o jornada (S/)<input type="number" min="0" inputMode="decimal" value={costTest} onChange={event => setCostTest(event.target.value)} placeholder="Cotización local"/></label><label>Asistencia técnica (S/)<input type="number" min="0" inputMode="decimal" value={technical} onChange={event => setTechnical(event.target.value)} placeholder="Cotización local"/></label></div><div className="pausa-budget-total"><div><span>Costo ingresado</span><strong>{money(total)}</strong></div><div><span>{budget ? 'Saldo frente al presupuesto' : 'Ingresa un presupuesto para ver el saldo'}</span><strong className={budget && available < total ? 'is-over' : ''}>{budget ? money(available - total) : '—'}</strong></div></div><p className="pausa-budget-note">Los campos empiezan vacíos: ninguna cifra es un precio de referencia. Solicita cotizaciones y valida el alcance con el equipo técnico.</p></section>
}

export default function PausaPage() {
  const [topic, setTopic] = useState(topics[initial] ? initial : '')
  const data = topics[topic]
  function selectTopic(next) {
    setTopic(next)
    window.history.replaceState(null, '', `${base}${next ? `?problema=${next}` : ''}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <div className="pausa-page">
    <header className="pausa-nav container"><a className="brand" href="/"><span className="brand-mark">↗</span><span>liberalismo<br/><em>comunal</em></span></a><div><a href="/">Inicio</a><a href="/#mapa">Explorar mapa</a><a href="/mi-distrito/">Otro distrito</a></div></header>
    <main>
      <div className="container pausa-breadcrumb"><a href="/">Perú</a><span>›</span><a href="/#mapa">Ayacucho</a><span>›</span><span>Páucar del Sara Sara</span><span>›</span><strong>Pausa</strong></div>
      <section className="pausa-hero container"><div><span className="pausa-kicker"><MapPin size={13}/> AYACUCHO / UBIGEO 050801</span><h1>{data ? data.title : <>Pausa<br/><i>Páucar del Sara Sara</i></>}</h1>{data && <p>{data.lead}</p>}{data && <div className="pausa-hero-actions"><button type="button" onClick={() => selectTopic('')}><ArrowLeft size={16}/> Ver panorama de Pausa</button></div>}{!data && <div className="pausa-hero-actions"><a href="#prioridades">Explorar prioridades <ArrowUpRight size={16}/></a><a href="#soluciones">Ver soluciones y alternativas <ArrowUpRight size={16}/></a></div>}</div><figure className="pausa-place-photo"><img src="/plaza-pausa.jpg" alt="Plaza principal de Pausa con su pileta, jardines y la iglesia al fondo"/><figcaption><span>PLAZA PRINCIPAL DE PAUSA</span><a href="https://radiotauroperu.blogspot.com/2017/06/recuerdan-escenificacion-del-quijote-de-la-mancha-en-pauza.html" target="_blank" rel="noreferrer">Fotografía · Radio Tauro Perú ↗</a></figcaption></figure></section>
      {data ? <>
        <section className="pausa-focus container"><div className="pausa-focus-main"><span className="pausa-kicker">{data.eyebrow}</span><h2>La pregunta que importa<br/><i>en Pausa.</i></h2><p className="pausa-question">{data.question}</p><p className="pausa-insight">{data.insight}</p></div><div className="pausa-evidence">{data.evidence.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>
        <section className="pausa-local-case container"><div><span className="pausa-kicker">{data.case.kicker}</span><h2>{data.case.title}</h2><p>{data.case.text}</p><a href={territorialSources[data.case.source].url} target="_blank" rel="noreferrer">Abrir documento fuente <ArrowUpRight size={15}/></a></div><aside><span>{data.case.asideTitle}</span><p>{data.case.aside}</p><a href={territorialSources[data.case.asideSource].url} target="_blank" rel="noreferrer">Ver antecedente ↗</a></aside></section>
        <section className="pausa-doctrine container"><div><span className="pausa-kicker">LECTURA DESDE LIBERTAD EN LOS ANDES</span><h2>{data.doctrine.chapter}</h2></div><p>{data.doctrine.reading} <a href="/libertad-en-los-andes/#indice">Ver índice del libro ↗</a></p></section>
        {topic === 'agua' && <section className="pausa-breakdown container" aria-label="Distribución de saneamiento en Pausa en 2017"><div><span className="pausa-kicker">CENSO 2017 / 1 010 VIVIENDAS</span><h2>La brecha no es<br/><i>una sola cifra.</i></h2><p>La categoría «sin alcantarillado» reúne situaciones distintas. Este desglose evita recomendar una misma obra para todos los hogares.</p></div><div className="pausa-bar-wrap"><div className="pausa-bar" role="img" aria-label="751 viviendas con alcantarillado, 48 con pozo séptico o letrina, 153 con pozo negro o ciego y 58 sin servicio higiénico"><i style={{width:'74.4%'}}/><i style={{width:'4.8%'}}/><i style={{width:'15.1%'}}/><i style={{width:'5.7%'}}/></div><ul><li><i/>751 · Alcantarillado por red</li><li><i/>48 · Pozo séptico o letrina</li><li><i/>153 · Pozo negro o ciego</li><li><i/>58 · Sin servicio higiénico</li></ul></div></section>}
        <section className="pausa-actions" id="acciones"><div className="container"><div className="pausa-section-head"><span className="pausa-kicker">RUTA DE TRABAJO</span><h2>De la evidencia<br/><i>a una decisión.</i></h2><p>Una secuencia de investigación y prueba. La solución final depende de datos actuales y evaluación técnica.</p></div><div className="pausa-action-grid">{data.steps.map(([number,title,description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
        <section className="pausa-measure container"><div><span className="pausa-kicker">QUÉ MEDIR</span><h2>Resultados que sí<br/><i>pueden comprobarse.</i></h2><ul>{data.indicators.map(item => <li key={item}>{item}</li>)}</ul></div><aside><span className="pausa-kicker">ANTES DE INVERTIR</span><ul>{data.checks.map(item => <li key={item}>{item}</li>)}</ul></aside></section>
        {['agua', 'residuos'].includes(topic) && <div className="container"><InvestigationBudget topic={topic}/></div>}
      </> : <section className="pausa-overview container" id="prioridades"><div className="pausa-section-head"><span className="pausa-kicker">SIETE TEMAS DE INVESTIGACIÓN LOCAL</span><h2>Por dónde empezar<br/><i>en Pausa.</i></h2><p>Agua, residuos, universidad, minería, EsSalud y vida social. Cada ficha separa hechos documentados, antecedentes históricos y preguntas pendientes.</p></div><div className="pausa-overview-grid">{Object.entries(topics).map(([code, item], index) => { const Icon = item.icon; return <button type="button" key={code} onClick={() => selectTopic(code)}><span className="pausa-card-top"><Icon size={28}/><small>0{index+1} / {code === 'alcohol' ? 'POR INVESTIGAR' : 'ANÁLISIS'}</small></span><h3>{item.title}</h3><p>{item.insight}</p><span className="pausa-card-link">Abrir investigación <ArrowUpRight size={17}/></span></button> })}</div><div className="pausa-overview-note"><b>Contexto demográfico:</b> el INEI proyectó 3 390 habitantes para Pausa al 30 de junio de 2023. Las viviendas analizadas son del censo 2017: ambos datos tienen años y métodos distintos y no deben combinarse para calcular cobertura actual.</div></section>}
      {!data && <DistrictSolutions ubigeo="050801" name="Pausa"/>}
      <section className="pausa-method" id="fuentes"><div className="container pausa-method-grid"><div><span className="pausa-kicker">FUENTES Y LÍMITES</span><h2>Qué sabemos.<br/><i>Qué falta comprobar.</i></h2><p>Este es un análisis documental, no un diagnóstico oficial ni un expediente de inversión. Las cifras de viviendas son del censo 2017; los demás documentos tienen fechas y alcances distintos. Faltan mediciones locales actuales sobre consumo de alcohol, impactos mineros, acceso universitario, atención social y demanda de EsSalud. Las propuestas requieren verificación local y evaluación de competencias.</p></div><div><h3>Documentos utilizados</h3><Sources ids={data ? data.sources : ['water','sewer','population','contraloria','oefa','ugelUniversity','miningRights','miningConflict','essaludDirectory','pausaHealth','cem','localAlcohol']}/><p className="pausa-review">Revisión editorial: 18 de diciembre de 2026. Para ejecutar cualquier acción, validar datos, competencias y alternativas con el municipio, prestadores y comunidad.</p></div></div></section>
    </main>
    <footer className="pausa-footer"><div className="container"><b>Liberalismo Comunal</b><span>Investigación desde los territorios.</span><a href="/">Volver al inicio ↗</a></div></footer>
  </div>
}

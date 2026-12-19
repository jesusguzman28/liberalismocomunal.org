import { getDefaultTotal, getQuantityRule } from './portfolio-helpers.js'

// Cada paquete corresponde a una etapa del plan, una entrega verificable
// y las partidas del presupuesto que se ponen en marcha en esa etapa.
// Cada partida aparece una sola vez. Las capacidades son supuestos editables del piloto.
export const puyuscaExecution = {
  residuos: {
    decisionHeading: 'Que el humo deje de entrar a la cocina de Hilda en Lacaya.',
    outcome: (v, count, n) => `Incorporar ${n(count)} hogares al recojo o al compost y medir cuántos dejan de quemar. Quedarían ${n(Math.max(0, 602 - count))} hogares por alcanzar frente a la referencia de 2025.`,
    links: [['MINAM · SIGERSOL municipal', 'https://sistemas.minam.gob.pe/SigersolMunicipal/'], ['OEFA · inventarios de residuos sólidos', 'https://www.gob.pe/25416-inventarios-de-residuos-solidos-del-oefa']],
    deliveryStages: [0, 1, 2],
    modality: 'Servicio municipal de limpieza pública y plan de recuperación del área degradada',
    kickoff: 'Encargar al área de servicios municipales la caracterización de residuos y la encuesta de quema por localidad. Aprobar la ruta ampliada y la entrega de composteras a familias voluntarias, e iniciar las acciones del plan de recuperación del botadero Puchcco Yacu.',
    scope: (v, count, n) => `${n(count)} de 602 hogares que declararon quemar basura · ${n(v.kg)} kg por hogar y día`,
    stages: [
      { title: 'Pesar la basura y preguntar qué se quema', rows: [0], responsible: 'Área de servicios municipales y gestión ambiental, con autoridades de anexo', acceptance: 'Peso y composición de los residuos de Incuyo y Lacaya, encuesta de prácticas por localidad y estado del botadero documentado con fotos y coordenadas.' },
      { title: 'Llevar el servicio hasta la puerta', rows: [1, 2], responsible: 'Servicios municipales y familias voluntarias', acceptance: 'Rutas y horarios publicados, composteras entregadas con guía de uso y puntos de acopio instalados donde los anexos los aceptaron.' },
      { title: 'Recuperar Puchcco Yacu', rows: [5], responsible: 'Gerencia municipal, área ambiental y OEFA', acceptance: 'Acciones iniciales del plan de recuperación ejecutadas y verificables; ingreso de nuevas cargas al área degradada controlado.' },
      { title: 'Sostener la ruta y volver a preguntar', rows: [3, 4], responsible: 'Servicios municipales', acceptance: 'Doce meses de recojo con registro de salidas, peso y destino. Encuesta final de quema por localidad publicada.' },
    ],
  },
  riesgos: {
    decisionHeading: 'Que la familia de Mario en Cayaracc escuche el aviso antes que el río.',
    outcome: (v, count, n) => `Probar el aviso en ${n(count)} localidades, empezando por Incuyo y Cayaracc. Exigir cobertura comprobada, baterías que funcionen sin luz y simulacros con los vecinos.`,
    links: [['CENEPRED · SIGRID', 'https://sigrid.cenepred.gob.pe/sigridv3/'], ['INDECI · reporte de la emergencia de 2026', 'https://portal.indeci.gob.pe/wp-content/uploads/2026/02/REPORTE-COMPLEMENTARIO-N.%C2%BA-2968-4MAR2026-LLUVIAS-INTENSAS-EN-EL-DISTRITO-DE-PUYUSCA-AYACUCHO-2.pdf']],
    deliveryStages: [0, 2, 3],
    modality: 'Preparación ante emergencias de la Oficina de Gestión del Riesgo y equipamiento por la vía de inversión aplicable',
    kickoff: 'Encargar a la Oficina de Gestión del Riesgo el estudio de exposición y cobertura de las localidades elegidas, el protocolo de aviso con el COER y la formación de brigadas vecinales contra incendios.',
    scope: (v, count, n) => `${n(count)} de 6 localidades con aviso probado · ${n(Math.max(0, v.manual - v.connected))} minutos ganados por aviso en el escenario`,
    stages: [
      { title: 'Caminar el río, el canal y los pastizales', rows: [0], responsible: 'Oficina de Gestión del Riesgo, COEL y vecinos de cada localidad', acceptance: 'Mapa de zonas expuestas, tiempos actuales de aviso medidos y puntos sin comunicación identificados.' },
      { title: 'Acordar quién avisa y qué se dice', rows: [], responsible: 'COEL, autoridades de anexo, centro de salud y COER Ayacucho', acceptance: 'Protocolo de validación aprobado, mensajes en quechua y castellano y calendario de quemas acordado. Su costo está en la etapa anterior.' },
      { title: 'Instalar y probar', rows: [1, 2, 4], responsible: 'Municipalidad y proveedor técnico, con brigadas vecinales', acceptance: 'Puntos de aviso funcionando con batería, simulacros realizados y brigadas con su kit.' },
      { title: 'Mantener durante la temporada', rows: [3], responsible: 'Oficina de Gestión del Riesgo', acceptance: 'Equipos, baterías y contactos revisados cada mes de lluvias. Tiempos y fallas publicados.' },
    ],
  },
  riego: {
    decisionHeading: 'Que el agua que sale de la toma llegue a la chacra de Teodoro.',
    outcome: (v, count, n) => `Rehabilitar ${n(count)} tramos críticos, empezando por el canal Pusccu Yacu, y publicar el estado del proyecto Poltotoca–Incuyo.`,
    links: [['MEF · consulta pública de inversiones', 'https://ofi5.mef.gob.pe/invierte/consultaPublica/consultaAvanzada'], ['ANA · organizaciones de usuarios', 'https://www.gob.pe/ana']],
    deliveryStages: [0, 1, 2],
    modality: 'Gestión con la organización de usuarios e IOARR o mantenimiento de un activo existente',
    kickoff: 'Encargar a Desarrollo Económico y Obras el inventario de canales con los regantes y solicitar al titular del CUI 2340792 el estado físico y financiero del proyecto Poltotoca–Incuyo.',
    scope: (v, count, n) => `${n(count)} tramos rehabilitados · ${n(v.hectares)} ha bajo riego en el escenario`,
    stages: [
      { title: 'Medir el agua tramo por tramo', rows: [0], responsible: 'Obras y Desarrollo Económico, con comités de regantes', acceptance: 'Inventario de canales y tomas, aforos al inicio y final de cada tramo y estado del CUI 2340792 documentado.' },
      { title: 'Acordar turnos y mantenimiento', rows: [2], responsible: 'Asamblea de usuarios y Agencia Agraria', acceptance: 'Padrón, calendario de turnos y cuenta de mantenimiento aprobados en asamblea y publicados.' },
      { title: 'Reparar lo que más agua pierde', rows: [1], responsible: 'Municipalidad con supervisión técnica y faenas voluntarias', acceptance: 'Tramos priorizados rehabilitados y aforados después de la obra.' },
      { title: 'Comprobar en la temporada', rows: [3], responsible: 'Comité de regantes y área municipal', acceptance: 'Agua medida en parcelas, turnos cumplidos y fallas atendidas durante doce meses.' },
    ],
  },
  economia: {
    decisionHeading: 'Que Rosa de Yuracchuasi pueda elegir a quién vende su leche.',
    outcome: (v, count, n) => `Acompañar a ${n(count)} productores con ${n(Math.ceil(count / v.groupSize))} jornadas y medir el precio neto que reciben antes y después.`,
    links: [['PROCOMPITE · convocatorias', 'https://www.gob.pe/81181-procompite-iniciativas-de-apoyo-a-la-competitividad-productiva'], ['SENASA · trámites para alimentos agropecuarios', 'https://www.gob.pe/senasa']],
    deliveryStages: [0, 1, 1],
    modality: 'Actividad de desarrollo económico local y acuerdos voluntarios de venta',
    kickoff: 'Encargar a Desarrollo Económico el padrón voluntario de productores de leche, trucha y granos y el directorio de compradores y transportistas. Las ventas y precios los deciden los productores.',
    scope: (v, count, n) => `${n(count)} productores · ${n(v.liters)} litros diarios por productor en el escenario`,
    quantityRules: { 2: { calculate: (v, count) => Math.ceil(count / v.groupSize), explanation: 'Productores participantes ÷ productores por jornada, redondeado hacia arriba.' } },
    stages: [
      { title: 'Conocer el precio que hoy reciben', rows: [0], responsible: 'Desarrollo Económico con productores de cada localidad', acceptance: 'Padrón voluntario con producto, volumen, precio recibido, flete y pérdidas por localidad.' },
      { title: 'Abrir compradores y requisitos', rows: [1, 2], responsible: 'Desarrollo Económico, SENASA y autoridad de acuicultura', acceptance: 'Directorio en funcionamiento por celular y en Incuyo; jornadas realizadas con los grupos inscritos.' },
      { title: 'Las primeras ventas elegidas', rows: [], responsible: 'Productores, compradores y transportistas', acceptance: 'Ventas y envíos registrados con precio, volumen y flete. Su costo está en las etapas anteriores.' },
      { title: 'Volver a la cuenta del productor', rows: [3], responsible: 'Desarrollo Económico y representantes de productores', acceptance: 'Comparación pública del precio neto por producto y soporte durante doce meses.' },
    ],
  },
  agua: {
    decisionHeading: 'Que la familia de Felícita en Sallasalla tenga un baño que funcione.',
    outcome: (v, count, n) => `Entregar ${n(count)} soluciones sanitarias en uso, comprobadas casa por casa. Quedarían ${n(Math.max(0, 125 - count))} viviendas frente a la referencia de 2025.`,
    links: [['PNSR · saneamiento rural', 'https://www.gob.pe/pnsr'], ['MEF · FIDT', 'https://www.mef.gob.pe/es/fidt']],
    deliveryStages: [0, 2, 3],
    modality: 'Inversión municipal en saneamiento rural y fortalecimiento de JASS',
    kickoff: 'Encargar al ATM, UF y OPMI el padrón de viviendas sin solución sanitaria y la selección técnica por vivienda. Financiar solo soluciones aprobadas y darlas por atendidas cuando estén en uso.',
    scope: (v, count, n) => `${n(count)} de 125 viviendas · ${n(Math.round(count * v.people))} personas en el escenario`,
    quantityRules: { 3: { calculate: (_v, count) => count > 0 ? 2 : 0, explanation: 'Dos campañas de capacitación y verificación cuando hay viviendas en la fase.', scopeOnly: true } },
    stages: [
      { title: 'Tocar cada puerta sin servicio', rows: [0], responsible: 'ATM, JASS y centro de salud de Incuyo', acceptance: 'Padrón por localidad con fuente de agua, solución sanitaria y preferencia de cada familia.' },
      { title: 'Elegir la solución de cada casa', rows: [], responsible: 'UF, OPMI y ATM con las familias', acceptance: 'Tipo de solución por vivienda y vía de financiamiento definidos. Su costo está en el diagnóstico.' },
      { title: 'Construir con la familia', rows: [1, 2], responsible: 'Municipalidad y responsable técnico', acceptance: 'Unidades construidas conforme al diseño y registradas por vivienda.' },
      { title: 'Comprobar el uso y el cloro', rows: [3, 4], responsible: 'ATM y JASS', acceptance: 'Dos campañas de verificación, sistemas con kit de cloro y resultados publicados por localidad.' },
    ],
  },
  mayores: {
    decisionHeading: 'Que don Justino de Ccolloni no deje de controlar su presión.',
    outcome: (v, count, n) => `Programar controles para ${n(count)} adultos mayores y ${n(Math.ceil(v.essalud * v.trips / v.seats))} viajes coordinados a Coracora. Publicar controles cumplidos por localidad.`,
    links: [['EsSalud · ¿dónde me atiendo?', 'https://www.gob.pe/47765-consultar-donde-atenderte-en-essalud'], ['MIMP · Centro Integral del Adulto Mayor', 'https://www.gob.pe/institucion/mimp']],
    deliveryStages: [0, 2, 2],
    modality: 'Programa social municipal coordinado con MINSA y EsSalud',
    kickoff: 'Encargar al área social, con el Centro de Salud de Incuyo, el registro voluntario de adultos mayores y solicitar a EsSalud Coracora la programación de citas agrupadas.',
    scope: (v, count, n) => `${n(count)} de 653 adultos mayores · ${n(v.essalud)} asegurados de EsSalud con viajes coordinados`,
    quantityRules: { 2: { calculate: v => Math.ceil(v.essalud * v.trips / v.seats), explanation: 'Asegurados × viajes por persona ÷ asientos por viaje, redondeado hacia arriba.' } },
    stages: [
      { title: 'Saber quién necesita qué', rows: [0], responsible: 'Área social y Centro de Salud de Incuyo', acceptance: 'Registro voluntario por localidad con seguro, controles pendientes y dificultad de traslado.' },
      { title: 'Acordar el calendario', rows: [4], responsible: 'Área social, C. S. Incuyo, P. S. Yuracchuasi y EsSalud Coracora', acceptance: 'Calendario de visitas y de citas agrupadas aprobado; coordinación del programa contratada.' },
      { title: 'Llevar la atención y el viaje', rows: [1, 2, 3], responsible: 'Personal de salud con logística municipal', acceptance: 'Visitas realizadas, viajes con cita confirmada y punto de teleconsulta operativo.' },
      { title: 'Escuchar a los mayores', rows: [], responsible: 'Área social y familias', acceptance: 'Controles cumplidos, costos y opiniones publicados en forma agregada. Su costo está en la coordinación.' },
    ],
  },
  educacion: {
    decisionHeading: 'Que Yeny, en quinto de secundaria en Lacaya, sepa qué puede estudiar.',
    outcome: (v, count, n) => `Orientar a ${n(count)} estudiantes y abrir un espacio de estudio en Incuyo. Registrar postulaciones e ingresos al cierre del año.`,
    links: [['PRONABEC · becas', 'https://www.gob.pe/pronabec'], ['MINEDU · institutos licenciados', 'https://www.gob.pe/institucion/minedu/informes-publicaciones/4718331-lista-de-105-institutos-superiores-tecnologicos-licenciados-por-el-minedu']],
    deliveryStages: [0, 2, 2],
    modality: 'Servicio municipal de educación y juventud coordinado con la UGEL',
    kickoff: 'Encargar al área de Educación y Juventud la habilitación del espacio de estudio en Incuyo y el programa de orientación con los tres colegios secundarios y los institutos de Coracora.',
    scope: (v, count, n) => `${n(count)} estudiantes · ${n(Math.ceil(count / v.seats))} viajes a Coracora`,
    quantityRules: { 2: { calculate: (v, count) => Math.ceil(count / v.seats), explanation: 'Estudiantes ÷ asientos por viaje, redondeado hacia arriba.' } },
    stages: [
      { title: 'Preguntar a los estudiantes', rows: [], responsible: 'Educación y Juventud con los tres colegios', acceptance: 'Encuesta de intereses y barreras de quinto de secundaria. Sin costo adicional.' },
      { title: 'Abrir el espacio de estudio', rows: [0, 1], responsible: 'Municipalidad', acceptance: 'Espacio con equipos e internet funcionando en Incuyo, con horario publicado.' },
      { title: 'Conocer los institutos', rows: [2, 3], responsible: 'Educación y Juventud, institutos de Coracora y PRONABEC', acceptance: 'Visitas realizadas y sesiones de orientación completadas con cada grupo.' },
      { title: 'Contar quién siguió estudiando', rows: [], responsible: 'Educación y Juventud y colegios', acceptance: 'Registro de postulaciones, ingresos y opiniones de los egresados.' },
    ],
  },
  laguna: {
    decisionHeading: 'Que las comunidades de la orilla decidan cómo se visita su laguna.',
    outcome: (v, count, n) => `Formar ${n(count)} guías y guardaparques comunales y recibir visitas en ${n(v.dates)} fechas acordadas. Publicar conteos de aves y visitas.`,
    links: [['SERFOR · fauna silvestre', 'https://www.gob.pe/serfor'], ['SERNANP · áreas de conservación regional', 'https://www.gob.pe/sernanp']],
    deliveryStages: [0, 1, 2],
    modality: 'Actividad de ambiente y turismo con acuerdos comunales',
    kickoff: 'Convocar a las comunidades de la orilla para decidir el piloto. Con su acuerdo, formar guías y guardaparques, coordinar con SERFOR y retomar con Chumpi, Pullo y el Gobierno Regional la propuesta de conservación de 2009.',
    scope: (v, count, n) => `${n(count)} guías y guardaparques · ${n(v.dates)} fechas con ${n(v.visitors)} visitantes cada una`,
    stages: [
      { title: 'Preguntar a las comunidades', rows: [0], responsible: 'Municipalidad y comunidades de la orilla', acceptance: 'Actas de asamblea con la decisión, zonas permitidas y reglas de visita.' },
      { title: 'Formar a quienes cuidan y guían', rows: [1, 2], responsible: 'Comunidades, SERFOR y área ambiental municipal', acceptance: 'Guías y guardaparques formados y equipos de monitoreo entregados.' },
      { title: 'Señalizar y abrir', rows: [3], responsible: 'Comunidades y municipalidad', acceptance: 'Señalización acordada instalada y registro de visitas abierto.' },
      { title: 'Medir y decidir', rows: [4], responsible: 'Comunidades y área de desarrollo económico', acceptance: 'Conteos, visitas, ingresos y basura recogida publicados; decisión comunal de continuar.' },
    ],
  },
}

export const getPuyuscaQuantityRule = (project, index) => getQuantityRule(puyuscaExecution, project, index)
export const getPuyuscaDefaultTotal = (project, scenario) => getDefaultTotal(puyuscaExecution, project, scenario)

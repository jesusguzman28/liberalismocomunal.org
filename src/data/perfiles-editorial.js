// Perfiles preliminares: evidencia documental, sin consulta de campo. Los números censales están en perfiles.json.
const geresa = ['GERESA Loreto · sala situacional, semana 37 de 2026', 'https://geresaloreto.gob.pe/PanelAdministrativo/uploads/sala/sala_uid10_20260929132838_2fd5b8317e.pdf']
const radio = ['Radio La Voz de la Selva · 2/6/2026', 'https://radiolavozdelaselva.org/2026/06/02/alarma-en-datem-del-maranon-casos-de-malaria-superan-cifras-previas-y-exigen-rol-activo-de-la-comunidad/']
const infobae = ['Infobae, con datos del CDC-MINSA · 12/10/2025', 'https://www.infobae.com/peru/2025/10/12/la-enfermedad-que-parece-olvidada-por-el-peru-tos-ferina-sigue-arrasando-comunidades-indigenas-en-loreto/']
const ana = ['ANA · 3/7/2026', 'https://www.gob.pe/institucion/ana/noticias/1414703-loreto-ana-lidero-primera-reunion-multisectorial-para-fortalecer-la-gestion-del-agua-en-datem-del-maranon']
const luz = ['Energiminas · 17/2/2025', 'https://energiminas.com/2025/02/17/objetivo-energia-electrica-para-44-mil-habitantes-de-la-amazonia-durante-el-transcurso-de-2025']
const pnsr = ['Andina · 4/2/2023', 'https://andina.pe/agencia/noticia-loreto-ministerio-vivienda-dotara-agua-a-4900-pobladores-manseriche-927942.aspx']
const directorio = ['INEI · Directorio de Centros Poblados 2017, tomo IV', 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/tomo4.pdf']
const tosFerina = ['Tos ferina en la provincia', 'Hasta el 8 de octubre de 2025, Datem del Marañón acumulaba 2 077 contagios y 28 muertes, según cifras del CDC-MINSA citadas por la prensa. Son datos provinciales, no del distrito.', infobae]
const electrificacion = ['Electrificación ya financiada', 'En febrero de 2025 se informó un proyecto de más de S/ 69,9 millones para 96 localidades de Andoas, Morona, Tigre y Trompeteros. No hallamos el avance por comunidad.', luz]
const promotores = ['Promotores de malaria en cada comunidad', 'Prueba rápida el mismo día, aviso por radio y acompañamiento hasta terminar el tratamiento.', 'Qué puede sostener la GERESA, que dirige el diagnóstico y las medicinas. El municipio puede aportar traslado, radio y combustible.']
const vacunas = ['Vacunación por río con regreso asegurado', 'Un calendario por cuenca, acordado con las comunidades, para completar todas las dosis.', 'Cobertura actual por comunidad y cadena de frío disponible en cada puesto de salud.']
const luzIdea = ['Mapa de las comunidades que siguen sin luz', 'Cruzar la lista del proyecto nacional con las viviendas sin energía antes de pedir otra inversión.', 'Avance por localidad en la Dirección General de Electrificación Rural.']
const banos = ['Baños decididos por cada comunidad', 'Acordar en asamblea la solución y el cuidado de cada baño, según el suelo y el espacio de cada familia.', 'Zonas inundables y altura del agua subterránea: un hoyo común puede contaminar.']

const progreso = ['PNSR · 19/5/2025', 'https://www.gob.pe/institucion/pnsr/noticias/1170932-pnsr-invierte-mas-de-s-12-millones-en-sistema-de-agua-y-saneamiento-para-comunidad-nativa-de-progreso-en-loreto']

export const perfiles = {
  160305: {
    nombre: 'Urarinas',
    intro: 'Urarinas es uno de los distritos con más carencias del país según el Censo 2025. En 2026 fue además el centro del brote de tos ferina en Loreto, que golpeó a las comunidades del río Chambira.',
    dato: ['202', 'casos de tos ferina · enero a setiembre 2026'],
    hallazgos: [
      ['Tos ferina', 'Urarinas registró 202 casos hasta la semana 37 de 2026, más de un tercio de los de Loreto. De las 16 muertes que notificó la región, entre confirmadas y probables, 11 fueron del distrito.', geresa],
      ['La alerta de las federaciones', 'En abril de 2026, dos federaciones urarinas del Chambira denunciaron falta de respuesta y exigieron la emergencia sanitaria. Hablaron de decenas de muertes, una cifra mayor que la oficial.', ['El Búho · 30/4/2026', 'https://elbuho.pe/2026/04/pueblos-urarina-exigen-emergencia-sanitaria-ante-brote-de-tos-ferina-y-malaria-en-el-rio-chambira/']],
      ['Emergencia por 90 días', 'El 14 de mayo de 2026 el Gobierno declaró la emergencia sanitaria en la provincia de Loreto. No hallamos si se prorrogó ni su informe final.', ['Presidencia · 14/5/2026', 'https://www.gob.pe/institucion/presidencia/noticias/1391435-gobierno-declara-emergencia-sanitaria-en-loreto-por-riesgo-de-tosferina']],
      ['Brigadas desplegadas', 'En julio de 2026 el MINSA informó que doce brigadas atendían a las comunidades de la red Loreto-Nauta y que evaluaría la vacunación lograda. No hallamos ese resultado.', ['MINSA · 7/7/2026', 'https://www.gob.pe/institucion/minsa/noticias/1415946-loreto-minsa-supervisa-el-cumplimiento-de-metas-sanitarias-ante-emergencia-por-tos-ferina-en-comunidades-nativas']],
      ['Malaria', '962 casos hasta la semana 37 de 2026. Los de falciparum bajaron de 740 a 260 frente al mismo periodo de 2025.', geresa],
    ],
    ideas: [vacunas, ['Publicar el balance de la emergencia', 'Que se conozca cuántos niños completaron sus vacunas, qué se gastó y qué comunidades faltan.', 'El informe que el decreto obliga a presentar al terminar la emergencia.'], ['Agua segura comunidad por comunidad', 'Comparar lluvia recogida en techos, pozo y filtro en casa.', 'De dónde toma agua cada comunidad y qué calidad tiene.'], banos, promotores],
  },
  160202: {
    nombre: 'Balsapuerto',
    intro: 'En Balsapuerto viven comunidades shawi. En una de ellas, Progreso, se inauguraron en 2025 sistemas de agua de lluvia y baños: una experiencia cercana que se puede evaluar antes de repetirla.',
    dato: ['49', 'casos de tos ferina · enero a setiembre 2026'],
    hallazgos: [
      ['Una obra para aprender', 'En mayo de 2025 el PNSR inauguró en Progreso 134 baños de tipo compostera y 134 sistemas de agua de lluvia para 497 personas, con S/ 12,3 millones. Falta conocer cómo funcionan hoy.', progreso],
      ['Tos ferina en aumento', '49 casos hasta la semana 37 de 2026, frente a 2 en el mismo periodo de 2025. El boletín cuenta tres fallecidos del distrito: dos confirmados y uno probable.', geresa],
      ['Sequía de 2024', 'En noviembre de 2024 la municipalidad repartió ayuda en el distrito a las familias afectadas por la sequía. Un sistema de lluvia debe prever esos meses.', ['Municipalidad de Balsapuerto · 12/11/2024', 'https://www.gob.pe/institucion/munibalsapuerto/noticias/1061137-inicia-distribucion-de-ayuda-humanitaria-en-balsapuerto-para-comunidades-afectadas-por-la-sequia']],
      ['Saneamiento anunciado en 2017', 'Ese año se destinaron S/ 37,9 millones a una obra de agua y saneamiento en el distrito. No hallamos su resultado.', ['Andina · 9/8/2017', 'https://andina.pe/agencia/noticia-loreto-destinan-s-379-millones-para-obra-saneamiento-balsapuerto-677950.aspx']],
      ['Malaria', '74 casos hasta la semana 37 de 2026.', geresa],
    ],
    ideas: [['Evaluar Progreso antes de repetirlo', 'Preguntar a las familias qué usan, qué se dañó y cuánto cuesta mantenerlo.', 'La obra costó cerca de S/ 24 750 por habitante: hay que comparar opciones más económicas.'], ['Cuentas claras de la obra de 2017', 'Publicar qué comunidades recibieron agua y baños, y cuáles siguen esperando.', 'Liquidación y estado de cada sistema en el PNSR.'], vacunas, banos, ['Reserva de agua para la sequía', 'Tanques y fuentes de respaldo definidos con cada comunidad.', 'Qué comunidades se quedaron sin agua en 2024 y por cuánto tiempo.']],
  },
  160706: {
    nombre: 'Andoas',
    intro: 'Andoas reúne 83 localidades en la cuenca del Pastaza y sus afluentes, muchas de pueblos indígenas. Ninguna pasaba de 825 habitantes en 2017: aquí una sola obra central no alcanza a todos.',
    dato: ['3 880', 'casos de malaria · enero a setiembre 2026'],
    hallazgos: [
      ['Malaria', 'Andoas registró 3 880 casos hasta la semana 37 de 2026, el 22,8 % de Loreto y el mayor número de la región. De ellos, 966 fueron de falciparum. En el mismo periodo de 2025 fueron 4 019.', geresa],
      ['Tratamientos incompletos', 'La red de salud de la provincia informó en junio de 2026 que hay pacientes que no terminan el tratamiento y que faltan medicamentos esenciales.', radio],
      ['Petróleo en el Pastaza', 'El 3 de octubre de 2024 hubo un derrame en el Ramal Norte del Oleoducto Norperuano. OEFA verificó crudo en el río y en la vegetación de la orilla.', ['OEFA · 6/10/2024', 'https://www.gob.pe/institucion/oefa/noticias/1035044-derrame-de-petroleo-en-rio-pastaza-esta-controlado-y-el-oefa-mantiene-supervision-en-la-zona']],
      ['Alcance del derrame', 'Según la respuesta de OEFA a la federación FEDIQUEP, el crudo recorrió 75 km y perjudicó a 11 comunidades, con rastros cerca de las tomas de sus plantas de agua. No hallamos el estado actual.', ['PUINAMUDT · 28/10/2024', 'https://observatoriopetrolero.org/oefa-derrame-de-petroleo-en-el-rio-pastaza-se-extendio-por-75-km-y-no-fue-debidamente-atendido-por-petroperu/']],
      ['Agua: un espacio para decidir', 'En 2026 se formó el grupo de trabajo GETRAM Pastaza, con diez instituciones públicas y organizaciones indígenas.', ana],
      electrificacion, tosFerina,
    ],
    ideas: [promotores, ['Agua según la fuente de cada comunidad', 'Mapear de dónde toma agua cada comunidad y publicar los análisis, incluidos hidrocarburos. El cloro no los elimina.', 'Qué plantas funcionan hoy y los últimos resultados de DIGESA y OEFA.'], banos, luzIdea, vacunas],
  },
  160702: {
    nombre: 'Cahuapanas',
    intro: 'Cahuapanas tiene la mayor falta de agua de los cinco distritos revisados en la provincia: solo 70 de 2 230 viviendas usan red pública o pilón. La mayoría de sus habitantes aprendió a hablar en una lengua indígena.',
    dato: ['2 064', 'viviendas sin baño, al aire libre · 2025'],
    hallazgos: [
      ['Brigadas de salud', 'En junio de 2025 una brigada del MINSA atendió comunidades de la provincia, entre ellas Yamakai Entsa y Najaem, en Cahuapanas.', ['Andina · 29/6/2025', 'https://andina.pe/agencia/noticia-brigadas-del-minsa-brindaron-647-atenciones-comunidades-nativas-del-datem-del-maranon-1035368.aspx']],
      ['Malaria baja, por ahora', 'Solo 3 casos hasta la semana 37 de 2026, frente a miles en Andoas y Pastaza. Conviene vigilar, no copiar el mismo programa.', geresa],
      tosFerina,
      ['Pueblo muy disperso', 'El directorio de 2017 registró 51 localidades. La mayor, Santa María de Cahuapanas, tenía 780 habitantes.', directorio],
    ],
    ideas: [['Agua segura comunidad por comunidad', 'Comparar lluvia recogida en techos, pozo o manantial protegido y filtro en casa.', 'Calidad de cada fuente y meses de escasez. No hallamos un proyecto de agua vigente.'], banos, vacunas, ['Paneles solares para puestos y escuelas', 'Empezar por la conservación de vacunas, la radio y la luz para estudiar.', 'Qué locales tienen equipos y quién los mantendría.']],
  },
  160704: {
    nombre: 'Morona',
    intro: 'Morona llega hasta la frontera con Ecuador. Algunas comunidades están a tres días por río de San Lorenzo, la capital de la provincia, y eso define cómo debe funcionar cualquier servicio.',
    dato: ['1 265', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Muertes por diarrea en 2023', 'La Nación Chapra denunció cinco muertes, cuatro de ellas de niños, y unos 40 enfermos. El puesto de Shoroya Nuevo tenía un solo técnico para diez comunidades y le faltaban medicinas.', ['Actualidad Ambiental · 11/7/2023', 'https://www.actualidadambiental.pe/?p=84242']],
      ['Tres días por río', 'El MINSA describió Yankuntich, con 647 habitantes, como una comunidad sin saneamiento básico y a tres días de San Lorenzo.', ['Actualidad Ambiental · julio de 2023', 'https://www.actualidadambiental.pe/?p=84227']],
      ['Derrame de 2016', 'El 3 de febrero de 2016 el oleoducto derramó crudo que llegó a los ríos Mayuriaga y Morona. OEFA observó hidrocarburos en el agua. Es un antecedente: no conocemos el estado actual.', ['Actualidad Ambiental · 9/2/2016', 'https://www.actualidadambiental.pe/loreto-derrame-de-crudo-de-petroperu-afecta-a-3500-personas-en-datem-del-maranon/']],
      ['Malaria', '328 casos hasta la semana 37 de 2026, casi todos de vivax.', geresa],
      ['Agua de lluvia, en evaluación', 'En 2023 el Ministerio de Vivienda anunció que evaluaría sistemas de agua de lluvia para 23 comunidades de Morona. No hallamos el resultado.', pnsr],
      electrificacion, tosFerina,
    ],
    ideas: [['Respuesta rápida ante diarreas', 'Radio, sales de rehidratación y traslado fluvial listos en cada cuenca, con un aviso que tenga hora de respuesta.', 'Personal, medicinas y equipos de radio actuales en cada puesto.'], ['Retomar el agua de lluvia para 23 comunidades', 'Pedir el resultado de la evaluación anunciada en 2023 y publicar qué falta.', 'Estado del expediente en el Programa Nacional de Saneamiento Rural.'], banos, promotores, luzIdea],
  },
  160705: {
    nombre: 'Pastaza',
    intro: 'El distrito de Pastaza está en la parte baja del río del mismo nombre. Ullpayacu era su localidad más poblada en 2017. Hoy su urgencia mejor documentada es la malaria, que está subiendo.',
    dato: ['2 421', 'casos de malaria · enero a setiembre 2026'],
    hallazgos: [
      ['La malaria sube', '2 421 casos hasta la semana 37 de 2026, un 44,9 % más que en el mismo periodo de 2025. Es la tasa más alta de Loreto según la GERESA.', geresa],
      ['Falciparum concentrado', 'Pastaza registró 893 casos de falciparum. Junto con Andoas reúne el 58,4 % de los casos de ese tipo en la región.', geresa],
      ['Tratamientos incompletos', 'La red de salud de la provincia informó en junio de 2026 que hay pacientes que no terminan el tratamiento y que faltan medicamentos esenciales.', radio],
      ['Agua: un espacio para decidir', 'En 2026 se formó el grupo de trabajo GETRAM Pastaza, con diez instituciones públicas y organizaciones indígenas.', ana],
      tosFerina,
    ],
    ideas: [promotores, ['Reserva de medicinas por cuenca', 'Entregas fluviales programadas y existencias a la vista de las comunidades.', 'Qué falta hoy en cada puesto y quién responde por la reposición.'], ['Agua segura fuera del río', 'Comparar lluvia, pozo y pilón según cada comunidad.', 'Si funcionan los pilones que usan 534 viviendas y qué calidad tiene su agua.'], banos, vacunas],
  },
  160703: {
    nombre: 'Manseriche',
    intro: 'Manseriche combina un centro poblado grande, Saramiriza, con decenas de comunidades. El awajún es la lengua materna de 7 072 personas. La ciudad y las comunidades necesitan soluciones distintas.',
    dato: ['1 108', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Módulos de agua de lluvia', 'En febrero de 2023 el Ministerio de Vivienda anunció 1 023 módulos familiares para 4 900 personas de 24 comunidades, por S/ 3,5 millones. No hallamos cuántos se instalaron ni cuántos funcionan.', pnsr],
      ['Malaria en descenso', '89 casos hasta la semana 37 de 2026, un 68,9 % menos que en el mismo periodo de 2025.', geresa],
      ['Una localidad concentra población', 'Saramiriza tenía 2 475 de los 8 421 habitantes censados en 2017. El resto vivía en otras 41 localidades.', directorio],
      tosFerina,
    ],
    ideas: [['Revisar los 1 023 módulos de lluvia', 'Visitar las 24 comunidades y publicar cuáles funcionan, cuáles fallan y cuánto cuesta repararlos.', 'Actas de entrega del Programa Nacional de Saneamiento Rural.'], ['Agua por red en Saramiriza', 'En una localidad concentrada la red puede ser viable; en las dispersas, la solución es otra.', 'Proyectos existentes en Invierte.pe y caudal disponible.'], banos, ['Atención en awajún', 'Avisos y trámites municipales en la lengua de la gente, con personal que la hable.', 'Qué oficinas y puestos de salud ya cuentan con intérpretes.']],
  },
}

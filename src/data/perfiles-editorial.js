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

const opsCondorcanqui = ['OPS · 25/6/2025', 'https://www.paho.org/es/noticias/25-6-2025-peru-refuerza-abordaje-vih-tuberculosis-comunidades-indigenas-amazonicas']
const defensoria287 = ['Defensoría del Pueblo · Informe 287, setiembre de 2026', 'https://www.defensoria.gob.pe/wp-content/uploads/2026/09/Informe-Defensorial-287-El-servicio-educativo-brindado-a-adolescentes-ind%C3%ADgenas-en-la-provincia-de-Condorcanqui.pdf']
const corredor24 = ['El Peruano · 2/9/2026', 'https://elperuano.pe/noticia/303924-mtc-impulsara-conectividad-vial-de-ucayali-con-una-inversion-superior-a-s-217-millones']
const microrredes = ['Energías Renovables · 14/10/2025', 'https://www.energias-renovables.com/fotovoltaica/solartia-impulsa-la-electrificaci-n-rural-en-20251014']
const cuentasPacaipampa = ['Municipalidad de Pacaipampa · 5/6/2026', 'https://www.gob.pe/institucion/munipacaipampa/noticias/1402163-alcalde-de-pacaipampa-rinde-cuentas-2025-2026-destacando-el-trabajo-capacidad-y-eficiencia-para-la-transformacion-del-distrito']
const cuentasPisacoma = ['Municipalidad de Pisacoma · rendición de cuentas 2026', 'https://www.gob.pe/institucion/munipisacoma/informes-publicaciones/8796308-rendicion-de-cuentas-de-titulares-por-cese-en-el-cargo-2026']
const aguaPorLocalidad = ['Agua segura localidad por localidad', 'Hacer una lista de fuentes, calidad y averías antes de elegir entre red, pozo, manantial protegido o lluvia.', 'De dónde toma agua cada localidad y si se clora.']

const ondaAzul = ['Radio Onda Azul · 15/10/2025', 'https://radioondaazul.com/pobladores-de-kelluyo-exigen-cumplimiento-de-promesas-para-el-nuevo-centro-de-salud/']
const altoNapo = ['Evaluación del proyecto de Tarea e InteRed · mayo de 2025', 'https://intered.org/sites/default/files/2026-01/2_informe_evaluacion_final_kichwa_genval.pdf']
const censo2025 = ['INEI · Censo 2025', 'https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos']
const directorioNacional = ['INEI · Directorio de Centros Poblados 2017', 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/index.htm']

const fronteraYurua = ['Mongabay Latam, en La Mula · 17/9/2026', 'https://mongabay-latam.lamula.pe/2026/09/17/comunidades-en-la-frontera-peru-brasil-enfrentan-la-drogadiccion-el-narco-y-las-invasiones-con-una-nueva-guardia-indigena/mongabaylatam/']
const callaru = ['Caretas · 4/9/2026', 'https://caretas.pe/nacional/loreto-ticunas-de-la-triple-frontera-denuncian-amenazas-de-narcotraficantes-y-piden-presencia-del-estado/']
const mamagpampa = ['Perú Construye, con informe de la Contraloría · 11/5/2026', 'https://peruconstruye.net/2026/05/11/lambayeque-obra-de-salud-paralizada-canaris/']
const balanceZepita = ['Radio Onda Azul · 10/10/2026', 'https://radioondaazul.com/alcalde-de-zepita-reconoce-compromisos-incumplidos-y-deja-obras-clave-para-la-proxima-gestion/']

const contraloriaMazan = ['Contraloría · 20/1/2026', 'https://www.gob.pe/institucion/contraloria/noticias/1337896-contraloria-supervisa-obras-y-programas-sociales-en-mazan']
const dragasLoreto = ['Energiminas, con el reporte MAAP · 17/8/2026', 'https://energiminas.com/2026/08/17/mas-de-700-dragas-mineras-en-loreto-entre-2025-y-2026-pese-a-controles-del-estado/']
const sismo2019 = ['El Comercio · 28/5/2019', 'https://elcomercio.pe/peru/loreto/sector-educativo-afectado-sismo-loreto-noticia-ecpm-639272-noticia/']
const yomibato = ['Actualidad Ambiental · 2/9/2024', 'https://www.actualidadambiental.pe/bebe-yomibato-comunidad-nativa/']
const planManu = ['Actualidad Ambiental · 4/3/2026', 'https://www.actualidadambiental.pe/culminan-talleres-plan-de-desarrollo-manu/']

const oa = 'https://radioondaazul.com/'
const diresaAmantani = ['DIRESA Puno · informe de febrero de 2025', 'https://sinia.minam.gob.pe/documentos/informe-vigilancia-calidad-agua-las-localidades-ayari-ocuviri-llalli']
const shiwilu = ['Ministerio de Cultura · Pueblo shiwilu', 'https://bdpi.cultura.gob.pe/pueblos/shiwilu']

const macronorte = 'https://macronorte.pe/2026/'
const laRegion = 'https://diariolaregion.com/'

const inforegion = 'https://inforegion.pe/'
const diarioHuanuco = 'https://tudiariohuanuco.pe/actualidad/'

const sunassNieva = ['Sunass · Informe 2-2025', 'https://cdn.www.gob.pe/uploads/document/file/7535470/6406280-informe-n-00002-2025-sunass-dap.pdf']
const elBuho = 'https://elbuho.pe/'

const jornada = 'https://jornada.com.pe/'
const vozSelva = 'https://radiolavozdelaselva.org/2026/'

const radioUno = 'https://radiouno.pe/noticias/'
const correoIca = 'https://diariocorreo.pe/edicion/ica/'

const elTiempo = 'https://eltiempo.pe/local/'

const pachamama = 'https://pachamamaradio.org/'

export const perfiles = {
  200202: {
    nombre: 'Frías',
    intro: 'Frías es un distrito de la sierra de Ayabaca con 148 localidades dispersas. Las lluvias de diciembre de 2026 causaron muertes allí, y su salida a la costa espera una obra mayor.',
    dato: ['2 446', 'viviendas sin red de agua ni pilón, de un total de 5 840 · 2025'],
    hallazgos: [
      ['Dos muertes en la quebrada', 'En diciembre de 2026 un padre y su hijo, que trabajaban en el campo, murieron arrastrados por una quebrada. El balance regional aún es preliminar.', ['El Tiempo · 19/12/2026', elTiempo + 'lluvias-en-piura-dejan-cinco-fallecidos-y-mas-de-20-000-afectados-indeci-alerta-por-quebradas-activadas/']],
      ['La carretera a Chulucanas', 'El proyecto cubre más de 39 kilómetros y cuesta S/ 395,7 millones. En abril de 2026 figuraba en la cartera de la autoridad nacional de infraestructura.', ['El Tiempo · 24/4/2026', elTiempo + 'megaproyectos-de-piura-requieren-estabilidad-en-el-nuevo-gobierno/']],
      ['Vías cortadas', 'En febrero de 2026 las lluvias interrumpieron vías a Frías y a otros distritos.', ['El Tiempo · 20/2/2026', elTiempo + 'fuertes-lluvias-aislan-caserios-destruyen-cultivos-y-carreteras/']],
      ['Laderas inestables', 'En noviembre de 2025 Frías figuró entre los distritos de Ayabaca con mayor riesgo de deslizamientos.', ['El Tiempo · 16/11/2025', elTiempo + 'nueve-distritos-estan-en-riesgo-por-deslizamientos/']],
      ['Fuera de las aulas', '1 846 de 8 159 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
    ],
    ideas: [['Aviso de quebradas', 'Vigías, radio y sirena para quienes trabajan junto al cauce.', 'Qué quebradas crecen más rápido.'], ['Caseríos listos para el aislamiento', 'Alimentos, medicinas y herramientas guardados antes de las lluvias.', 'Cuántos días quedó aislado cada caserío.'], ['Seguir la carretera', 'Publicar plazos, dinero y ruta del proyecto Chulucanas–Frías.', 'Estado actual y fecha de inicio.'], ['Escuela cercana en época de lluvia', 'Alojamiento o clases en el caserío cuando no hay paso.', 'Dónde se abandona más.'], aguaPorLocalidad],
  },
  200604: {
    nombre: 'Lancones',
    intro: 'Lancones es un distrito de bosque seco en la frontera con Ecuador. Vive entre la sequía y las crecidas, y su economía sintió siete meses de frontera cerrada.',
    dato: ['1 536', 'viviendas sin baño conectado, de un total de 4 598 · 2025'],
    hallazgos: [
      ['Días sin luz', 'En diciembre de 2026 las lluvias dañaron postes y dejaron a Lancones y a otros distritos varios días sin electricidad.', ['El Tiempo · 13/12/2026', elTiempo + 'distritos-de-sullana-piura-y-ayabaca-no-tienen-luz/']],
      ['Colegios y salud en riesgo', 'En agosto de 2026 la Fiscalía encontró daños en colegios y en el centro de salud, incluido el almacén donde se guardan las vacunas.', ['El Tiempo · 17/8/2026', elTiempo + 'lancones-en-riesgo-colegios-y-un-centro-de-salud/']],
      ['El río Alamor crece', 'En marzo de 2026 alcanzó el nivel rojo, con 610 metros cúbicos por segundo. Parte de los vecinos se trasladó a zonas altas.', ['El Tiempo · 8/3/2026', elTiempo + 'rio-alamor-alcanza-umbral-rojo-debido-a-las-intensas-lluvias-en-lancones/']],
      ['Frontera reabierta', 'En julio de 2026 se reabrió el paso con Ecuador tras siete meses. Comerciantes y agricultores reportaron una fuerte caída de ingresos.', ['El Tiempo · 8/7/2026', 'https://eltiempo.pe/nacional/reabren-la-frontera-con-ecuador-tras-permanecer-cerrada-7-meses/']],
      ['Agua de pozo', '1 508 de 4 598 viviendas usan agua de pozo.', censo2025],
    ],
    ideas: [['Vacunas protegidas', 'Reparar el almacén y darle energía solar de respaldo.', 'Si las observaciones de la Fiscalía se corrigieron.'], ['Alerta en el Alamor', 'Medidor visible, mensajes por radio y refugio en zona alta.', 'Cuánto tarda la crecida en llegar.'], ['Colegios seguros', 'Reparar techos y muros antes de marzo.', 'Qué daños dejaron las lluvias de diciembre.'], ['Comercio de frontera estable', 'Mercado formal y acuerdos con los vecinos de Loja.', 'Qué productos cruzan y con qué trabas.'], banos],
  },
  160103: {
    nombre: 'Fernando Lores',
    intro: 'Fernando Lores tiene su capital en Tamshiyacu, pueblo del Amazonas conocido por la piña, el umarí y el cacao. Tiene un colegio nuevo que en noviembre de 2026 aún no se había entregado.',
    dato: ['4 757', 'menores de 15 años, de 14 146 habitantes · 2025'],
    hallazgos: [
      ['Un colegio en espera', 'En noviembre de 2026 todavía se corregían observaciones en el colegio Agustín Rivas, antes de recibir la obra.', ['La Región · 23/11/2026', laRegion + 'opipp-verifica-in-situ-el-levantamiento-de-observaciones-de-la-moderna-infraestructura-educativa-agustin-rivas-de-tamshiyacu/']],
      ['Trabajadores sin cobrar', 'En diciembre, proveedores y cerca de 80 trabajadores de esa obra reclamaron pagos atrasados de cuatro a seis meses.', ['La Región · 18/12/2026', laRegion + 'trabajadores-y-proveedores-de-constructora-jvc-protestan-y-exigen-pago-de-deuda-de-medio-millon-de-soles/']],
      ['Un juicio por la tierra', 'En junio de 2026 se anunció el inicio del juicio a una empresa cacaotera, acusada por agricultores de usurpar sus predios. No encontramos una sentencia.', ['La Voz de la Selva · 8/6/2026', vozSelva + '06/08/tras-casi-12-anos-de-espera-inicia-juicio-oral-por-usurpacion-agravada-contra-cacaotera-tamshi-s-a-c/']],
      ['Energía del sol', 'Tamshiyacu tiene una central solar desde noviembre de 2024. La empresa eléctrica afirma que redujo los cortes.', ['La Región · 2/12/2025', laRegion + 'con-energia-solar-en-tamshiyacu-electro-oriente-impulsa-un-sistema-sostenible-y-seguro/']],
      ['Agua que falta en casa', '2 113 de 3 626 viviendas no tienen red pública ni pilón.', censo2025],
    ],
    ideas: [['Abrir el colegio', 'Fecha pública de entrega y pagos al día para quienes lo construyeron.', 'Qué observaciones siguen pendientes.'], ['Títulos claros', 'Asesoría legal gratuita y mapa de predios revisado con cada familia.', 'Cuántos agricultores no tienen título.'], ['Piña y umarí con valor', 'Pulpa, frío y venta directa en Iquitos.', 'Cuánta fruta se pierde en cada cosecha.'], ['Luz solar río adentro', 'Llevar paneles a los caseríos fuera de la red.', 'Dónde están las 630 viviendas sin electricidad.'], aguaPorLocalidad],
  },
  210901: {
    nombre: 'Moho',
    intro: 'Moho es una capital provincial aimara junto al Titicaca. Casi un tercio de sus habitantes tiene 60 años o más, y su principal carretera avanza con retraso.',
    dato: ['3 702', 'personas de 60 años o más, de 11 575 habitantes · 2025'],
    hallazgos: [
      ['La carretera, a medias', 'En noviembre de 2026 el tramo Jipata–Moho iba en 47 %, cuando debía llegar a 94 % en setiembre. La obra supera los S/ 65 millones.', ['Pachamama Radio · 30/11/2026', pachamama + 'moho-carretera-jipata-moho-tiene-47-de-avance-pese-a-que-debia-alcanzar-el-94/']],
      ['Obras sin coordinador', 'La Contraloría advirtió que el municipio provincial ejecutó siete proyectos, por unos S/ 6 millones, sin designar al responsable de los contratos.', ['Pachamama Radio · 21/12/2026', pachamama + 'moho-ejecuto-s-6-millones-en-obras-sin-coordinador/']],
      ['Conflicto por el agua', 'En noviembre de 2026 los usuarios defendieron a su junta de agua, denunciada por presunta usurpación de cargo.', ['Pachamama Radio · 27/11/2026', pachamama + 'moho-usuarios-de-agua-potable-exigen-al-alcalde-retirar-denuncia-contra-dirigentes-de-la-jasap/']],
      ['Cortes de luz', 'En enero de 2026 los oyentes de una radio denunciaron apagones prolongados en toda la provincia.', ['Radio Onda Azul · 3/1/2026', oa + 'pobladores-denuncian-prolongados-cortes-de-energia-y-exigen-respuestas-a-electro-puno/']],
      ['Baños que faltan', '2 360 de 6 303 viviendas no tienen baño conectado.', censo2025],
    ],
    ideas: [['Vigilar Jipata–Moho', 'Avance, pagos y calidad publicados cada mes.', 'Nuevo plazo y causas del retraso.'], ['Acuerdo por el agua', 'Mediación entre junta y municipio, con cuentas abiertas.', 'Quién administra, quién paga y quién debe.'], ['Salud para mayores', 'Visitas en aimara, control de presión y medicinas en casa.', 'Cuántos viven solos y lejos de un puesto.'], ['Registro de apagones', 'Los vecinos anotan fecha, duración y daños para reclamar juntos.', 'Qué sectores se cortan más.'], banos],
  },
  100702: {
    nombre: 'Cholón',
    intro: 'Cholón es un distrito de Marañón donde familias que antes sembraban coca hoy producen café premiado. En diciembre de 2026 las lluvias lo dejaron aislado.',
    dato: ['1 723', 'viviendas sin red de agua ni pilón, de un total de 2 401 · 2025'],
    hallazgos: [
      ['El río arrasó cultivos', 'El 19 y 20 de diciembre de 2026 el río Frijol se desbordó en Paraíso por segunda vez en unos quince días.', ['Tu Diario · 21/12/2026', diarioHuanuco + 'pueblos-paraiso-desborde-inundacion-rio-frijol/']],
      ['Paso controlado en Crisnejas', 'El puente colapsó a inicios de diciembre y aisló a tres distritos. A mitad de mes se permitió el paso de camionetas.', ['Tu Diario · 16/12/2026', diarioHuanuco + 'habilitan-transito-controlado-sector-puente-crisnejas/']],
      ['Un café entre los mejores', 'Un café de San Vicente logró el segundo lugar en la Taza de Excelencia Perú 2026 y se vendió a más de US$ 100 por libra.', ['Tu Diario · 11/12/2026', diarioHuanuco + 'taza-excelencia-2026-cafe-cholon-maranon-alcides-rodriguez-precios-subasta/']],
      ['Salud con poco personal', 'En noviembre de 2026 el alcalde de Paraíso denunció que el puesto tenía un solo médico y horario limitado, en pleno brote de dengue.', ['Tu Diario · 19/11/2026', diarioHuanuco + 'denuncian-abandono-y-carencias-en-el-puesto-de-salud-de-paraiso/']],
      ['Un límite en disputa', 'Unas 5 000 personas de 15 caseríos podrían pasar a la jurisdicción de San Martín, según el alcalde de Paraíso.', ['Tu Diario · 19/11/2026', 'https://tudiariohuanuco.pe/politica/pobladores-de-15-caserios-piden-evitar-la-perdida-de-200-km2-de-territorio-en-paraiso/']],
    ],
    ideas: [['Defensa del río Frijol', 'Limpiar el cauce, proteger orillas y ubicar zonas seguras.', 'Familias y hectáreas afectadas.'], ['Café de Cholón', 'Laboratorio de taza, secadores y venta conjunta.', 'Cuántas familias producen y a qué precio venden.'], ['Atención de noche en Paraíso', 'Turnos, ambulancia y pruebas de dengue.', 'Personal que falta y casos por semana.'], ['Escuchar a los 15 caseríos', 'Consulta informada antes de fijar el límite.', 'Qué prefieren y qué servicios perderían.'], aguaPorLocalidad],
  },
  '060202': {
    nombre: 'Cachachi',
    intro: 'Cachachi es un distrito joven y rural de Cajabamba. En el cerro Algamarca la minería ilegal de oro crece, y en 2026 el Gobierno declaró el distrito en emergencia.',
    dato: ['9 195', 'menores de 15 años, de 26 580 habitantes · 2025'],
    hallazgos: [
      ['En emergencia por seguridad', 'En agosto de 2026 se incluyó a Cachachi entre diez distritos de Cajamarca afectados por minería ilegal y crimen organizado.', ['Inforegión · 1/9/2026', inforegion + 'cajamarca-gobierno-declara-en-emergencia-10-distritos-por-el-avance-de-la-mineria-ilegal-crimen-organizado-y-hechos-de-violencia/']],
      ['Algamarca, bajo presión', 'En octubre de 2026 un reportaje contó 12 campamentos en un sector del cerro. Trabajan cerca mineros legales, en formalización e ilegales.', ['Infobae · 12/10/2026', 'https://www.infobae.com/peru/2026/10/12/la-nueva-pataz-algamarca-y-el-riesgo-de-una-disputa-minera-por-el-control-del-territorio/']],
      ['Agua para Tabacal', 'En agosto de 2026 el municipio publicó la convocatoria para mejorar el agua y el saneamiento de este centro poblado.', ['Municipalidad de Cachachi · 26/8/2026', 'https://www.gob.pe/institucion/municachachi/informes-publicaciones/8522360-convocatoria-para-ejecucion-de-la-obra-mejoramiento-y-ampliacion-del-servicio-de-agua-potable-y-saneamiento-del-c-p-tabacal-del-distrito-de-cachachi-provincia-de-cajabamba-departamento-de-cajamarca-cui-n-2493373']],
      ['Fuera de las aulas', '3 515 de 12 079 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
      ['Noches sin luz', '1 396 de 7 314 viviendas no tienen energía eléctrica.', censo2025],
    ],
    ideas: [['Proteger el agua de Algamarca', 'Análisis de manantiales y quebradas, con resultados abiertos.', 'Qué fuentes están debajo de los socavones.'], ['Trabajo sin socavón', 'Riego, ganado y oficios para jóvenes, con compra asegurada.', 'Cuántos jóvenes trabajan hoy en la mina.'], ['Diálogo antes de la violencia', 'Mesa con comunidades, rondas, empresas y Estado.', 'Qué acuerdos existen y quién los incumple.'], ['Vigilar la obra de Tabacal', 'Comité de vecinos con copia del expediente.', 'Fecha de inicio y plazo real.'], ['Volver a la escuela', 'Transporte, alimentación y horarios para quienes trabajan.', 'En qué caseríos se abandona más.']],
  },
  210608: {
    nombre: 'Vilque Chico',
    intro: 'Vilque Chico es un distrito aimara de Huancané. En diciembre de 2026 celebró que su danza Mercedes Achachi es Patrimonio Cultural de la Nación.',
    dato: ['2 881', 'personas de 60 años o más, de 8 152 habitantes · 2025'],
    hallazgos: [
      ['Una danza reconocida', 'La declaratoria llegó después de tres años de gestiones del distrito.', ['Radio Onda Azul · 20/12/2026', oa + 'tras-tres-anos-de-gestion-la-danza-mercedes-achachi-de-vilquechico-alcanza-reconocimiento-nacional/']],
      ['La carretera, en papeles', 'En octubre de 2026 el expediente de los 15 kilómetros Chuqueguillo–Vilquechico iba en 45 %, sin presupuesto asegurado para la obra.', ['Radio Onda Azul · 14/10/2026', oa + 'huancane-exige-avances-en-dos-proyectos-viales-y-pide-garantizar-su-presupuesto/']],
      ['Obras nuevas y ya gastadas', 'En marzo de 2026 los pobladores denunciaron fisuras en obras recién inauguradas y pidieron la intervención de la Contraloría.', ['Radio Onda Azul · 4/3/2026', oa + 'pobladores-de-vilquechico-denuncian-deterioro-en-obras-recien-inauguradas/']],
      ['Presión sobre los mayores', 'En agosto de 2026 una vecina denunció que se pedía apoyo político a beneficiarios de Pensión 65. Es una denuncia, no un hecho probado.', ['Radio Onda Azul · 27/8/2026', oa + 'denuncian-presunta-presion-politica-a-adultos-mayores-beneficiarios-de-pension-65-en-vilquechico/']],
      ['Baños que faltan', '1 743 de 4 752 viviendas no tienen baño conectado.', censo2025],
    ],
    ideas: [['Pensión 65 sin condiciones', 'Aviso en aimara de que nadie puede quitarla por el voto, y una línea de denuncia.', 'Quién visita hoy a los beneficiarios.'], ['Revisión pública de las obras', 'Recorrido con ingenieros y vecinos, y reclamo de garantías.', 'Contratos y fechas de recepción.'], ['Escuela de Mercedes Achachi', 'Danza, música y trajes enseñados por los mayores.', 'Cómo quieren cuidarla sus portadores.'], ['Seguimiento de la carretera', 'Publicar cada mes el avance del expediente.', 'Cuánto costará y quién lo financiará.'], banos],
  },
  160206: {
    nombre: 'Lagunas',
    intro: 'Lagunas es un pueblo de raíz kukama a orillas del Huallaga. En 2026 los casos de dengue se multiplicaron, y la mayoría de viviendas sigue sin red de agua ni pilón.',
    dato: ['217', 'casos de dengue hasta la semana 37 de 2026; en el mismo periodo de 2025 fueron 86'],
    hallazgos: [
      ['Dengue en alza', 'Lagunas fue el tercer distrito de Loreto con más casos.', geresa],
      ['Sin dinero para prevenir', 'En junio de 2025 una consejera regional encontró que los puestos de salud no recibían presupuesto para dengue y malaria.', ['La Región · 19/6/2025', laRegion + 'identifican-varias-situaciones-adversas-en-microrred-de-salud-de-lagunas-y-santa-cruz/']],
      ['El río es peligroso', 'En febrero de 2026 una canoa naufragó cerca del puerto de Santa Gema. Un agricultor que volvía de su chacra desapareció.', ['La Voz de la Selva · 11/2/2026', vozSelva + '02/11/continua-busqueda-de-agricultor-desaparecido-tras-naufragio-en-lagunas/']],
      ['Una carretera anunciada', 'En mayo de 2025 la región anunció la viabilidad de la vía Yurimaguas–Santa Cruz–Lagunas, de 129 kilómetros.', ['La Región · 5/5/2025', laRegion + 'gobierno-regional-de-loreto-inaugura-tres-obras-en-alto-amazonas-y-anuncia-carretera-que-conectara-yurimaguas-con-lagunas/']],
      ['Agua sin red', '2 757 de 3 230 viviendas no tienen red pública ni pilón.', censo2025],
    ],
    ideas: [['Barrios sin zancudo', 'Tanques tapados y recojo de recipientes cada semana, con promotores pagados.', 'Barrios con más casos.'], ['Agua constante', 'Con agua de red hay menos baldes donde se cría el zancudo.', 'Qué sistema existe y por qué no alcanza.'], ['Viaje seguro en canoa', 'Chalecos, luces y atracadero protegido en Santa Gema.', 'Puntos y horas con más accidentes.'], ['Carretera con cuidado del bosque', 'Discutir ruta, tala y títulos antes de abrir la vía.', 'Estado del proyecto y opinión de las comunidades.'], aguaPorLocalidad],
  },
  210213: {
    nombre: 'San Juan de Salinas',
    intro: 'San Juan de Salinas es un distrito quechua junto a una laguna de sal. En 2026 una obra vial de dos kilómetros, prometida para abril, complicó hasta el ingreso a votar.',
    dato: ['1 202', 'viviendas sin red de agua ni pilón, de un total de 1 417 · 2025'],
    hallazgos: [
      ['Dos kilómetros sin terminar', 'En julio de 2026 el asfaltado Pucará–Salinas seguía en 49 % de avance financiero. No encontramos un reporte posterior.', ['Pachamama Radio · 1/7/2026', pachamama + 'azangaro-asfaltado-en-pucara-salinas-sigue-en-49-y-genera-malestar/']],
      ['Enfermeras de casa en casa', 'En mayo un vecino denunció que los mayores no podían llegar al centro de salud por la obra y que hubo caídas de estudiantes en moto.', ['Pachamama Radio · 1/5/2026', pachamama + 'azangaro-obra-vial-abandonada-al-40-aisla-distrito-san-juan-de-salinas/']],
      ['Vaso de Leche sin cuentas', 'La Contraloría advirtió que el municipio no reportó gastos ni raciones del primer trimestre de 2026. El programa atiende a 255 personas.', ['Pachamama Radio · 27/7/2026', pachamama + 'azangaro-san-juan-de-salinas-deja-sin-reporte-al-vaso-de-leche-y-expone-a-255-beneficiarios/']],
      ['Basura sin plan', 'En julio de 2026 la Contraloría halló cuatro fallas graves en el manejo de residuos y del botadero Primer Orurillo.', ['Pachamama Radio · 16/7/2026', pachamama + 'azangaro-san-juan-de-salinas-expone-4-fallas-graves-en-manejo-de-residuos-solidos/']],
      ['Pozos en las casas', '639 de 1 417 viviendas usan agua de pozo.', censo2025],
    ],
    ideas: [['Terminar los dos kilómetros', 'Plazo nuevo, pasos seguros y avance publicado cada semana.', 'Estado de la obra en diciembre.'], ['Vaso de Leche transparente', 'Lista de raciones y compras pegada en cada comité.', 'Si el reporte ya fue entregado.'], ['Cerrar bien el botadero', 'Recojo programado, separación y un lugar autorizado.', 'Cuánta basura se genera y dónde termina.'], ['Pozos sin sal ni bacterias', 'Análisis de los pozos cercanos a la laguna.', 'Cuáles se usan para beber.'], banos],
  },
  100108: {
    nombre: 'San Pedro de Chaulán',
    intro: 'San Pedro de Chaulán es un distrito quechua de laderas altas, cerca de la ciudad de Huánuco. Sus 151 localidades dependen de caminos angostos.',
    dato: ['2 567', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Un auto al abismo', 'En septiembre de 2026 una mujer murió y dos personas quedaron heridas al caer un auto por una pendiente de más de 500 metros.', ['Tu Diario · 21/9/2026', 'https://tudiariohuanuco.pe/policial/caida-de-auto-a-una-pendiente-de-500-metros-deja-un-muerto-y-dos-heridos-en-chaulan/']],
      ['Un camino para 2027', 'La región programó S/ 1,67 millones para el camino Chogorragra–Cuchihuasi.', ['Tu Diario · 7/12/2026', diarioHuanuco + 'varios-proyectos-del-gorehco-comprometen-presupuesto-hasta-el-2029/']],
      ['Emergencia por falta de agua', 'Chaulán figura entre los 71 distritos de Huánuco en emergencia por déficit hídrico.', ['Tu Diario · 16/12/2026', diarioHuanuco + '71-distritos-huanuco-declarados-emergencia-deficit-hidrico/']],
      ['Agua que falta en casa', '640 de 1 220 viviendas no tienen red ni pilón.', censo2025],
      ['Fuera de las aulas', '376 de 1 329 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
    ],
    ideas: [['Caminos con protección', 'Guardavías y plazoletas de cruce en los tramos sobre el abismo.', 'Lugares de accidentes, empezando por Chinchopata.'], ['Seguir la obra de 2027', 'Comité de vecinos y avance visible en cada centro poblado.', 'Si el dinero se confirma en el nuevo presupuesto.'], ['Sembrar agua', 'Zanjas, qochas y árboles nativos en las cabeceras.', 'Qué manantiales bajaron este año.'], ['Cocinas sin humo', 'Cocinas mejoradas con chimenea: 1 154 hogares usan leña.', 'Cuáles se instalaron antes y siguen en uso.'], aguaPorLocalidad],
  },
  210309: {
    nombre: 'San Gabán',
    intro: 'San Gabán vive un duelo. La noche del 21 de diciembre de 2026 un huaico sepultó casas y vehículos en el sector Thiuni, un lugar que ya había sido golpeado en febrero.',
    dato: ['54', 'fallecidos por el huaico, según el reporte preliminar del 23 de diciembre de 2026'],
    hallazgos: [
      ['La emergencia', 'El reporte de las 10:30 del 23 de diciembre contaba 54 fallecidos, 60 desaparecidos y 60 heridos. Son cifras preliminares y pueden cambiar.', ['Pachamama Radio · 23/12/2026', 'https://pachamamaradio.org/huaico-en-san-gaban-deja-54-fallecidos-y-60-desaparecidos-segun-coer-puno/']],
      ['Servicios cortados', 'Se destruyeron 19 viviendas y quedaron dañados unos dos kilómetros de la Interoceánica. También se cortaron el agua, la luz y las comunicaciones.', ['Correo · 23/12/2026', 'https://diariocorreo.pe/edicion/puno/puno-huaico-en-san-gaban-deja-54-fallecidos-60-heridos-y-60-desaparecidos-noticia/']],
      ['Ya había pasado en febrero', 'El huaico del 4 de febrero de 2026 afectó a unas 190 familias de Tunquini, Tiuni y Chacaneque.', ['Radio Onda Azul · 19/2/2026', oa + 'huaico-en-san-gaban-deja-graves-perdidas-agricolas-y-mas-de-190-familias-afectadas/']],
      ['Una advertencia pública', 'Ese mismo mes el jefe regional de riesgos alertó que las quebradas podían activarse en minutos y nombró a San Gabán.', ['Radio Onda Azul · 25/2/2026', oa + 'alertan-que-quebradas-pueden-activarse-en-minutos-y-causar-graves-danos-en-diferentes-puntos-de-la-region-de-puno/']],
      ['Un centro de salud insuficiente', 'Un representante local señaló que no tenía ambientes ni equipos para una emergencia así, y que el proyecto para mejorarlo quedó olvidado.', ['Radio Onda Azul · 23/12/2026', oa + 'huaico-en-san-gaban-evidencia-falta-de-preparacion-y-urgencia-de-mejorar-el-centro-de-salud/']],
    ],
    ideas: [['Primero, las familias', 'Búsqueda, identificación digna, techo, agua segura y apoyo en quechua.', 'Qué piden hoy las familias y qué falta en la zona.'], ['No reconstruir en el cauce', 'Estudio de la quebrada y un terreno seguro acordado con los vecinos.', 'Qué zonas pueden volver a sepultarse.'], ['Alerta en las quebradas', 'Vigías, sirena y radio, con poder para cerrar la carretera cuando llueve fuerte.', 'Qué avisos hubo el 21 de diciembre.'], ['Un centro de salud capaz', 'Retomar el proyecto con ambulancia, energía propia y personal permanente.', 'En qué estado está el expediente.'], ['Saber qué se hizo desde febrero', 'Un informe público de medidas, responsables y gastos.', 'Documentos de la región, el municipio y los ministerios.']],
  },
  210605: {
    nombre: 'Pusi',
    intro: 'Pusi es un distrito quechua junto al lago Titicaca. Su camino a Juliaca y un proyecto de riego compartido con Samán y Taraco siguen entre sus grandes pendientes.',
    dato: ['5 089', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Una vía peligrosa', 'En junio de 2026 una madre murió y su esposo y su hijo quedaron graves en un choque camino a Pusi, en el sector Salinas.', ['Radio Onda Azul · 16/6/2026', oa + 'tragedia-en-la-via-a-pusi-madre-de-familia-pierde-la-vida-y-su-esposo-e-hijo-quedan-gravemente-heridos/']],
      ['El camino por Coata', 'Ese mes las comunidades de Coata exigieron a la región plazos para la carretera que une ambos distritos.', ['Radio Onda Azul · 2/6/2026', oa + 'pobladores-de-coata-exigen-al-gobierno-regional-iniciar-construccion-del-puesto-de-salud-y-viabilizar-carretera-a-pusi/']],
      ['Riego en espera', 'En enero de 2025 los pobladores pidieron el expediente técnico del riego Samán–Taraco–Pusi, de más de S/ 80 millones.', ['Radio Onda Azul · 23/1/2025', oa + 'pobladores-de-huancane-y-azangaro-piden-la-formulacion-del-expediente-del-proyecto-de-riego-saman-taraco-pusi/']],
      ['Cushuro contra la anemia', 'En julio de 2025 se presentó Kumara, un proyecto que usa esta alga andina en comidas para la niñez.', ['Radio Onda Azul · 17/7/2025', oa + 'galeria-de-fotos-presentan-proyecto-kumara-para-contribuir-en-la-disminucion-de-la-anemia-infantil-en-el-distrito-de-pusi-huancane/']],
      ['Pozos en las casas', '1 206 de 2 748 viviendas usan agua de pozo.', censo2025],
    ],
    ideas: [['Camino seguro', 'Bermas, señales y control de velocidad en Muni Grande.', 'Dónde y a qué hora ocurren los accidentes.'], ['Riego por etapas', 'Empezar por un tramo pequeño mientras avanza el proyecto grande.', 'Estado del expediente y derechos de agua.'], ['Evaluar Kumara', 'Medir la hemoglobina antes y después, y seguir solo si funciona.', 'Resultados del primer año.'], ['Pozos seguros', 'Análisis, tapa y cloro, sobre todo cerca del lago.', 'Calidad del agua de cada comunidad.'], banos],
  },
  210202: {
    nombre: 'Achaya',
    intro: 'El río Ramis parte en dos a Achaya, un distrito quechua y lechero de Azángaro. Falta un puente, y nueve de cada diez viviendas figuran sin red de agua ni pilón.',
    dato: ['1 763', 'viviendas sin red de agua ni pilón, de un total de 1 920 · 2025'],
    hallazgos: [
      ['Una obra de agua observada', 'En febrero de 2025 la Contraloría halló partidas inconclusas pagadas al 100 % en una obra de S/ 9,3 millones para cinco comunidades.', ['Radio Onda Azul · 18/2/2025', oa + 'contraloria-alerta-sobre-deficiencias-en-obra-de-agua-potable-que-beneficiara-a-mas-de-9-mil-habitantes-en-azangaro/']],
      ['Números que no calzan', 'Se anunció para más de 9 800 habitantes, pero el Censo 2025 contó 3 739 en todo el distrito.', censo2025],
      ['El puente que falta', 'En noviembre de 2025 el alcalde pidió S/ 6 millones para un puente de 210 metros sobre el Ramis.', ['Radio Onda Azul · 9/11/2025', oa + 'alcalde-de-achaya-pide-financiamiento-para-construir-puente-carrozable-sobre-el-rio-ramis/']],
      ['Ríos desbordados', 'En marzo de 2025 colapsaron viviendas y se perdieron cultivos en Chuquillano, Collana, Huayrapata y Licas.', ['Radio Onda Azul · 16/3/2025', oa + 'achaya-desborde-de-rios-pucara-y-azangaro-deja-familias-damnificadas-y-viviendas-colapsadas/']],
      ['Apuesta por la leche', 'En diciembre de 2025 se lanzó un proyecto de S/ 6,4 millones para más de 900 productores.', ['Radio Onda Azul · 20/12/2025', oa + 'lanzan-proyecto-de-cadena-lactea-en-achaya-con-inversion-superior-a-s-6-4-millones/']],
    ],
    ideas: [['Probar la obra de agua', 'Visita casa por casa con vecinos para saber dónde sale agua.', 'Si las fallas se corrigieron.'], ['Cruce seguro del Ramis', 'Una solución temporal mientras se financia el puente.', 'Dónde cruza hoy la gente y con qué riesgo.'], ['Leche con cuentas públicas', 'Publicar compras, asistencia técnica y resultados por comunidad.', 'Avance del proyecto a un año.'], ['Preparar las crecidas', 'Aviso temprano, zonas altas para el ganado y limpieza del cauce.', 'Viviendas que siguen en riesgo.'], banos],
  },
  170203: {
    nombre: 'Madre de Dios',
    intro: 'El distrito de Madre de Dios, con capital en Boca Colorado, es tierra harakbut marcada por el oro. En Puerto Luz una escuela recupera su lengua y su arte.',
    dato: ['2 299', 'viviendas sin red de agua ni pilón, de un total de 3 366 · 2025'],
    hallazgos: [
      ['El río Colorado cambió', 'Es uno de los tres tramos que concentran más del 80 % de las nuevas pozas detectadas en Madre de Dios, ligadas a la minería.', ['El Clip y Mongabay Latam · 14/9/2026', 'https://www.elclip.org/mineria-oro-madre-de-dios-agua-contaminada-pueblos-indigenas/']],
      ['Comprar el agua', 'En toda la región, dos de cada tres comunidades indígenas deben comprar agua, según la misma investigación.', ['El Clip y Mongabay Latam · 14/9/2026', 'https://www.elclip.org/mineria-oro-madre-de-dios-agua-contaminada-pueblos-indigenas/']],
      ['Territorio invadido', 'En febrero de 2025 la nación Harakbut denunció el avance de la minería ilegal en San José de Karene, Puerto Luz y otras comunidades.', ['Inforegión · 4/2/2025', inforegion + 'nacion-harakbut-alerta-el-avance-descontrolado-de-la-mineria-ilegal/']],
      ['Una carretera rechazada', 'En octubre de 2025 cuatro comunidades nativas rechazaron la vía Boca Manu–Boca Colorado por falta de consulta.', ['Inforegión · 2/11/2025', inforegion + 'madre-de-dios-comunidades-nativas-rechazan-proyecto-de-carretera-boca-manu-boca-colorado/']],
      ['Una escuela que teje', 'En Puerto Luz los estudiantes aprenden a hacer el machinue, atuendo tradicional harakbut.', ['Inforegión · 19/12/2025', inforegion + 'el-renacer-del-machinue-como-una-escuela-en-madre-de-dios-esta-sanando-la-identidad-harakbut/']],
    ],
    ideas: [['Agua limpia en cada comunidad', 'Fuentes sin mercurio, tratamiento local y análisis publicados.', 'Qué toma hoy cada familia y cuánto paga.'], ['Control de salud por mercurio', 'Pruebas a gestantes y niños, con resultados en su lengua y seguimiento.', 'Qué laboratorio y presupuesto existen.'], ['Consulta antes de la carretera', 'Ruta, impactos y alternativas explicados antes de decidir.', 'Qué quieren las comunidades y los centros poblados.'], ['Sostener la escuela de Puerto Luz', 'Pagar a los sabios que enseñan y abrir venta directa de artesanía.', 'Qué necesita la escuela.'], ['Trabajo fuera de la mina ilegal', 'Castaña, cacao, pesca y recuperación de suelos con pago justo.', 'Qué actividades ya sostienen familias.']],
  },
  160402: {
    nombre: 'Pebas',
    intro: 'En Pebas conviven comunidades bora, yagua y huitoto a orillas del Amazonas. El distrito volverá a votar en 2027 y su municipio enfrenta una investigación por corrupción.',
    dato: ['4 364', 'menores de 15 años, de 11 307 habitantes · 2025'],
    hallazgos: [
      ['Elección repetida', 'El Jurado anuló los comicios de octubre de 2026. Pebas volverá a las urnas el 4 de julio de 2027.', ['La Región · 18/12/2026', laRegion + 'en-cinco-distritos-de-loreto-volveran-a-las-urnas-el-4-de-julio/']],
      ['Dinero bajo investigación', 'La fiscalía investiga el presunto desvío de más de S/ 1,8 millones en dos obras. En octubre de 2026 se ordenó prisión preventiva; no hay sentencia.', ['La Región · 15/10/2026', laRegion + 'sala-penal-ordena-12-meses-de-prision-preventiva-para-alcaldesa-de-pebas/']],
      ['Menos malaria', '481 casos hasta la semana 37 de 2026. En el mismo periodo de 2025 fueron 1 253.', geresa],
      ['Robo de un bote escolar', 'En junio de 2026 hombres armados se llevaron una embarcación de transporte escolar. La policía la recuperó.', ['La Región · 25/6/2026', laRegion + 'recuperan-embarcacion-escolar-robada-en-el-rio-amazonas/']],
      ['Chambira y maloca', 'En 2026 los artesanos se capacitaron en fibra de chambira. Un año antes, San José de Pirí anunció la inauguración de su maloca comunal.', ['La Región · 19/9/2026', laRegion + 'artesanos-de-pebas-fortalecen-sus-capacidades-en-el-manejo-de-la-fibra-de-chambira/']],
    ],
    ideas: [['Un municipio que rinde cuentas', 'Publicar cada pago y el estado de las dos obras hasta que haya nuevas autoridades.', 'Quién gobierna el distrito durante la transición.'], ['Viaje escolar seguro', 'Radio en cada bote, horarios comunicados y apoyo de la comisaría.', 'Rutas con más asaltos.'], promotores, ['Artesanía con precio justo', 'Venta conjunta y manejo de la chambira para que no se agote.', 'Cuántas artesanas participan y dónde venden.'], aguaPorLocalidad],
  },
  140308: {
    nombre: 'Olmos',
    intro: 'Olmos tiene un gran proyecto de riego para la agroexportación. Sin embargo, 8 793 de sus viviendas no cuentan con red pública de agua ni pilón.',
    dato: ['7 442', 'viviendas que usan agua de pozo, de un total de 19 530 · 2025'],
    hallazgos: [
      ['Defensas a medio camino', 'En julio de 2026 la protección contra inundaciones del río Olmos tenía 27,31 % de avance y retrasos, con El Niño en camino.', ['Correo · 23/7/2026', 'https://diariocorreo.pe/edicion/lambayeque/lambayeque-siete-obras-contra-inundaciones-a-paso-lento-ante-alerta-por-el-nino-costero-noticia/']],
      ['Goteras en salud', 'En marzo de 2026 la Contraloría encontró filtraciones en áreas sensibles del centro de salud, como la observación de emergencia.', ['El Huerequeque · 28/3/2026', 'https://elhuerequeque.com/noticias/contraloria-advierte-deficiencias-en-establecimientos-de-salud-de-lambayeque/']],
      ['Dengue', 'En junio de 2026 se programó fumigar 4 676 viviendas. En muchas nadie abrió o la familia no aceptó.', ['Gobierno Regional de Lambayeque · 5/6/2026', 'https://www.gob.pe/institucion/regionlambayeque/noticias/1402098-se-intensifican-acciones-contra-el-dengue-con-fumigacion-de-mas-de-4-600-viviendas-en-olmos']],
      ['Agua para la ciudad', 'En diciembre de 2024 se informó la mejora de tres pozos y un reservorio. Aun así, el Censo 2025 registró miles de viviendas sin red.', ['Congreso · 19/12/2024', 'https://comunicaciones.congreso.gob.pe/despacho-informa/congresista-aguinaga-verifica-rehabilitacion-de-pozos-y-reservorio-del-sistema-de-agua-potable-en-olmos/']],
      ['Fuera de las aulas', '8 238 de 26 802 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
    ],
    ideas: [['Agua para la gente, no solo para el riego', 'Un plan por caserío, con fuente, costo y fecha.', 'Qué puede aportar el trasvase y qué permite la ley.'], ['Prepararse para El Niño', 'Refugios, rutas de salida y limpieza de cauces en los puntos sin defensa.', 'Avance actual de la obra.'], ['Techo seguro en el centro de salud', 'Reparar las filtraciones antes de las lluvias.', 'Qué se corrigió desde marzo.'], ['Dengue con vecinos', 'Tapar y lavar depósitos casa por casa, con promotores del barrio.', 'Por qué algunas familias no abren.'], ['Volver a estudiar', 'Horarios flexibles y cuidado infantil para jóvenes que trabajan en el campo.', 'Cuántos dejaron la escuela por trabajo.']],
  },
  210214: {
    nombre: 'Santiago de Pupuja',
    intro: 'Santiago de Pupuja es un distrito quechua de Azángaro, en tierra de ceramistas. Casi un tercio de su gente tiene 60 años o más y la mayoría de viviendas no tiene red de agua ni pilón.',
    dato: ['1 369', 'personas de 60 años o más, de 4 576 habitantes · 2025'],
    hallazgos: [
      ['Pozos en lugar de red', '2 137 de 2 488 viviendas no tienen red ni pilón. De ellas, 1 146 usan pozo.', censo2025],
      ['Fuego en octubre', 'El distrito figuró entre los afectados por los 13 incendios forestales que Puno registró en octubre de 2026.', ['Radio Onda Azul · 12/10/2026', oa + 'puno-registra-13-incendios-forestales-y-cinco-continuan-activos/']],
      ['Cerámica que se enseña', 'En 2025 un maestro con 55 años de oficio enseñaba cerámica de la cultura Pucará en varias localidades, entre ellas Santiago de Pupuja.', ['Radio Onda Azul · 10/8/2025', oa + 'maestro-ceramista-con-55-anos-de-trayectoria-impulsa-la-cultura-pucara-mediante-arte-y-ensenanza/']],
      ['Sin luz', '531 de 2 488 viviendas no tienen energía eléctrica.', censo2025],
      ['Poca información pública', 'Encontramos muy pocas noticias de 2026 sobre sus servicios. Falta preguntar en cada comunidad.', directorioNacional],
    ],
    ideas: [['Pozos seguros', 'Tapa, cerco, análisis y cloro para los pozos familiares.', 'Calidad del agua en las 49 localidades.'], ['Cuidado de los mayores', 'Visitas de salud en quechua y transporte programado.', 'Quiénes viven solos.'], ['Taller y venta de cerámica', 'Horno compartido, aprendices pagados y venta directa.', 'Cuántos artesanos hay y qué necesitan.'], ['Pastos sin fuego', 'Brigada comunal y aviso por radio en los meses secos.', 'Dónde empezó el incendio de octubre.'], luzIdea],
  },
  210402: {
    nombre: 'Desaguadero',
    intro: 'Desaguadero es la ciudad aimara de la frontera con Bolivia. Mueve comercio todos los días, pero en 2026 sus barrios se quedaron sin agua más de una vez.',
    dato: ['2 802', 'viviendas sin energía eléctrica, de un total de 8 338 · 2025'],
    hallazgos: [
      ['Una semana sin agua', 'En junio de 2026 una falla eléctrica dejó sin bombeo a la ciudad durante cerca de una semana.', ['Radio Onda Azul · 12/6/2026', oa + 'restablecen-paulatinamente-el-servicio-de-agua-potable-en-desaguadero-tras-una-semana-de-restriccion/']],
      ['Cortada por una deuda', 'En julio hubo una nueva reunión por la suspensión del agua. Un dirigente la atribuyó a una deuda cercana al medio millón de soles.', ['Radio Onda Azul · 15/7/2026', oa + 'desaguadero-convoca-reunion-para-informar-sobre-la-situacion-del-servicio-de-agua-potable/']],
      ['Agua de lluvia que se guarda', 'En junio de 2026 se inauguraron cinco reservorios para 71 familias de Unión Huallatiri, Collana y Totoruma.', ['Radio Onda Azul · 6/6/2026', oa + 'mas-de-70-familias-de-desaguadero-contaran-con-agua-para-cultivos-y-ganado-gracias-a-nueva-infraestructura/']],
      ['Inseguridad en los barrios', 'En agosto de 2026 la Central de Barrios denunció locales nocturnos sin licencia y pidió más fiscalización.', ['Radio Onda Azul · 1/8/2026', oa + 'la-central-de-barrios-alerta-incremento-de-locales-nocturnos-y-actos-delictivos-en-desaguadero/']],
      ['Un río de dos países', 'En abril de 2026 vecinos e instituciones de Perú y Bolivia limpiaron juntos el río y alertaron por la basura.', ['Radio Onda Azul · 27/4/2026', oa + 'alertan-por-contaminacion-en-zona-fronteriza-durante-campana-binacional-de-limpieza-del-rio-desaguadero/']],
    ],
    ideas: [['Cuentas claras del agua', 'Publicar deuda, cobros y pagos de luz de la empresa cada mes.', 'Quién debe y desde cuándo.'], ['Bombeo de respaldo', 'Generador y reserva para que una falla no deje sin agua a la ciudad.', 'Potencia necesaria y horas de reserva.'], ['Licencias a la vista', 'Mapa público de locales autorizados e inspecciones con vecinos.', 'Cuántos funcionan sin permiso.'], ['Limpieza binacional estable', 'Un calendario común de recojo y puntos de acopio con Bolivia.', 'De dónde viene la basura.'], ['Más reservorios', 'Repetir en otras comunidades lo que funcione en las tres primeras.', 'Resultados de la primera época seca.']],
  },
  210505: {
    nombre: 'Conduriri',
    intro: 'Conduriri es un distrito aimara y alpaquero de El Collao. En 2026 bajó el precio de la fibra, y en sus parcialidades hay quienes suben a un cerro para poder llamar.',
    dato: ['3 339', 'personas que declararon haber aprendido a hablar en aimara · 2025'],
    hallazgos: [
      ['La fibra vale menos', 'En marzo de 2026 una cooperativa local alertó que la libra bajó de 24 a 22 soles y que también cayó el precio de la carne.', ['Radio Onda Azul · 24/3/2026', oa + 'alpaqueros-de-conduriri-alertan-caida-del-precio-de-la-fibra-y-piden-mayor-intervencion-del-estado/']],
      ['Subir al cerro para llamar', 'En agosto de 2025 un poblador denunció la falta de telefonía e internet en parcialidades de Conduriri, Mazocruz y Capazo.', ['Radio Onda Azul · 2/8/2025', oa + 'exigen-acceso-urgente-a-telefonia-e-internet-en-zonas-rurales/']],
      ['Ningún hogar con internet fijo', 'El Censo 2025 no registró ningún hogar con internet fijo.', censo2025],
      ['Ocho kilómetros esperados', 'En julio de 2025 una delegación pidió asfaltar el tramo Untave–Sales Grande, difícil de transitar con lluvia.', ['Radio Onda Azul · 23/7/2025', oa + 'conduriri-exige-al-gobierno-regional-el-asfaltado-de-la-carretera-untave-sales-grande/']],
      ['Miedo a la sequía', 'En diciembre de 2026 vecinos reclamaron que las autoridades salientes no dejaban planes. Pidieron pozos y tanques.', ['Radio Onda Azul · 9/12/2026', oa + 'ciudadanos-cuestionan-falta-de-prevencion-ante-posible-sequia-por-el-fenomeno-el-nino-en-puno/']],
    ],
    ideas: [['Vender la fibra clasificada', 'Acopio de la cooperativa, categorías y precio publicado.', 'Cuánto se paga hoy por cada calidad.'], ['Señal en las parcialidades', 'Antenas comunitarias o internet satelital en escuelas y postas.', 'Dónde hay luz y dónde no llega la señal.'], ['Plan para la sequía', 'Qochas, tanques y forraje antes de los meses secos.', 'Fuentes que resistieron el último año.'], luzIdea, aguaPorLocalidad],
  },
  200303: {
    nombre: 'El Carmen de la Frontera',
    intro: 'El Carmen de la Frontera guarda páramos y bosques de neblina en la sierra de Piura. Cada temporada de lluvias, varios de sus caseríos quedan aislados.',
    dato: ['1 741', 'viviendas sin baño conectado, de un total de 4 289 · 2025'],
    hallazgos: [
      ['Caseríos aislados', 'En febrero de 2026 quedaron sin paso Hormigueros, Chaupe Alto, Chaupe Bajo, Cerro Negro y otros.', ['El Tiempo · 10/2/2026', elTiempo + 'piura-lluvias-dejan-882-damnificados-362-casas-inhabitables-y-pueblos-aislados/']],
      ['Una escuela con riesgos', 'En noviembre de 2026 el órgano de control halló fallas en techos, paredes, drenaje y baños del colegio Virgen de las Mercedes.', ['El Tiempo · 19/12/2026', elTiempo + 'piura-alertan-falta-de-mantenimiento-de-colegios-de-la-frontera-ante-proximas-lluvias/']],
      ['El puesto de Hormigueros', 'En abril de 2025 las lluvias lo dejaron en riesgo de colapso. No encontramos si fue reparado.', ['El Tiempo · 9/4/2025', elTiempo + 'piura-e-s-de-caserio-de-hormigueros-en-riesgo-de-colapso-por-lluvias-en-carmen-de-la-frontera/']],
      ['Un no a la minería', 'En la consulta vecinal de 2007 votó en contra cerca del 95 % en tres distritos, incluido este. El proyecto Río Blanco sigue en agenda.', ['Red Muqui · 5/5/2026', 'https://muqui.org/del-voto-rural-al-territorio-comunidades-y-rondas-de-piura-defienden-el-agua-frente-a-la-presion-del-estado-y-el-avance-minero/']],
      ['Minería ilegal en las alturas', 'En septiembre de 2026 un especialista advirtió que las lluvias pueden arrastrar sus residuos a los ríos.', ['El Tiempo · 29/9/2026', elTiempo + 'lluvias-podrian-arrastrar-contaminacion-de-la-mineria-ilegal-hacia-los-rios-de-piura/']],
    ],
    ideas: [['Prepararse para el aislamiento', 'Medicinas, alimentos y radio en cada caserío antes de enero.', 'Qué caseríos se cortan primero.'], ['Reparar escuela y puesto', 'Techos y drenaje primero, con fotos públicas del avance.', 'Estado actual de ambos locales.'], ['Respetar la consulta', 'Ninguna decisión minera sin información completa y acuerdo de las comunidades.', 'Qué piensan hoy los vecinos, a casi 20 años.'], ['Vigilar los ríos', 'Análisis de agua antes y después de las lluvias.', 'Puntos con residuos y laboratorio disponible.'], banos],
  },
  211206: {
    nombre: 'Quiaca',
    intro: 'Quiaca es un distrito quechua de Sandia que exporta granadilla a Alemania. En octubre de 2026 su alcalde murió en la carretera cuando viajaba a gestionar mejores caminos.',
    dato: ['1 664', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Una carretera mortal', 'La camioneta del alcalde cayó a un barranco de unos 200 metros. Iba a Juliaca a pedir la mejora de las vías.', ['Radio Onda Azul · 17/10/2026', oa + 'alcalde-de-quiaca-pierde-la-vida-tras-caer-a-un-barranco-de-200-metros/']],
      ['Granadilla para Europa', 'En 2026 los productores acordaron enviar dos toneladas cada quince días a Alemania. El distrito tiene más de 400 hectáreas de este cultivo.', ['Radio Onda Azul · 4/6/2026', oa + 'granadilla-punena-conquista-europa-exportaran-mas-de-dos-toneladas-cada-quince-dias/']],
      ['Emergencias sin ambulancia segura', 'En abril de 2026 un concejal advirtió que en Sandia faltan ambulancias en buen estado y que el riesgo es mayor en zonas alejadas como Quiaca.', ['Radio Onda Azul · 22/4/2026', oa + 'denuncian-ambulancia-inoperativa-en-sandia-desde-2022-y-alertan-riesgo-sanitario/']],
      ['Tierras disputadas en Untuca', 'En mayo de 2026 comuneros denunciaron un intento de quedarse con un predio de unas 900 hectáreas y cuestionaron a la fiscalía.', ['Radio Onda Azul · 21/5/2026', oa + 'comuneros-de-untuca-exigen-separacion-de-fiscal-por-presunta-parcializacion-en-investigacion/']],
      ['Lluvias y derrumbes', 'En febrero de 2026 Quiaca estaba entre los distritos de Sandia en emergencia.', ['Radio Onda Azul · 13/2/2026', oa + 'derrumbes-y-vias-bloqueadas-mantienen-en-emergencia-a-distritos-de-la-provincia-de-sandia/']],
    ],
    ideas: [['Asegurar los barrancos', 'Guardavías y señales en los puntos críticos de la ruta a Juliaca.', 'Tramos con más accidentes y quién los administra.'], ['Granadilla con cadena corta', 'Centro de selección, frío y compra conjunta de cajas.', 'Precio en chacra y pérdidas en el camino.'], ['Traslado médico garantizado', 'Un vehículo operativo, combustible y chofer de turno.', 'Qué unidad existe en el distrito.'], ['Defensa legal de la tierra', 'Asesoría para revisar títulos y linderos con todas las partes.', 'Qué figura en Registros Públicos.'], aguaPorLocalidad],
  },
  210210: {
    nombre: 'Samán',
    intro: 'Samán es un distrito quechua y ganadero a orillas del Ramis. El río se desborda, llega contaminado según las rondas, y casi ninguna vivienda tiene red de agua ni pilón.',
    dato: ['9 950', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Una defensa sin terminar', 'En agosto de 2026 la comunidad de Chucaripo pidió acabar los 300 a 400 metros que faltan de protección frente al Ramis.', ['Radio Onda Azul · 29/8/2026', oa + 'pobladores-de-chucaripo-exige-culminar-defensas-riberenas-del-rio-ramis-ante-riesgo-de-nuevos-desbordes/']],
      ['Un río cuestionado', 'En junio de 2026 las rondas de Azángaro, con delegados de Samán, denunciaron que la contaminación del Ramis daña la salud, el ganado y los cultivos.', ['Radio Onda Azul · 26/6/2026', oa + 'mas-de-800-ronderos-campesinos-de-azangaro-exigen-acciones-urgentes-para-frenar-la-contaminacion-del-rio-ramis/']],
      ['Ganaderos sin veterinario', 'En noviembre de 2026 los organizadores de la feria ganadera reclamaron que el municipio no tenía personal técnico para atenderlos.', ['Radio Onda Azul · 20/11/2026', oa + 'cuestionan-al-alcalde-de-saman-por-falta-de-apoyo-al-sector-agropecuario/']],
      ['Agua de pozo', '4 680 de 5 037 viviendas no tienen red ni pilón. De ellas, 2 512 usan pozo.', censo2025],
      ['Un templo que se levanta', 'En 2025 empezó la reconstrucción de las torres del templo San Agustín, dañadas por un sismo, con aportes de los fieles.', ['Radio Onda Azul · 24/7/2025', oa + 'inician-reconstruccion-de-torres-del-templo-san-agustin-en-saman-con-apoyo-de-la-comunidad/']],
    ],
    ideas: [['Cerrar el tramo de Chucaripo', 'Priorizar los últimos metros antes de las lluvias fuertes.', 'Costo, permisos y responsable de la obra.'], ['Saber qué trae el Ramis', 'Análisis periódicos de agua, publicados en quechua y por radio.', 'Quién mide hoy y qué encontró.'], ['Pozos seguros', 'Tapa, distancia a corrales, análisis y cloro para los pozos familiares.', 'Calidad del agua en cada comunidad.'], ['Un veterinario por campaña', 'Atención compartida entre comunidades, con calendario fijo.', 'Enfermedades y pérdidas más comunes.'], banos],
  },
  230107: {
    nombre: 'Palca',
    intro: 'Palca es la frontera alta de Tacna con Bolivia y Chile. En agosto de 2026 las nevadas dejaron a sus pueblos ganaderos cerca de una semana sin luz.',
    dato: ['175', 'viviendas sin energía eléctrica, de un total de 525 · 2025'],
    hallazgos: [
      ['Nieve, viento y oscuridad', 'Alto Perú, Ancomarca y El Ayro perdieron la electricidad al caer los postes. También murieron alpacas y vacunos, según el alcalde.', ['Radio Uno · 24/8/2026', radioUno + '281185/vientos-y-nevadas-dejan-familias-sin-techo-y-ganado-afectado-en-palca/']],
      ['Ayuda frenada por un registro', 'El Gobierno Regional dijo que no podía entregar ayuda porque el municipio no había completado la lista de familias afectadas.', ['Radio Uno · 24/8/2026', radioUno + '281238/inaccion-municipal-frena-entrega-de-ayuda-a-damnificados-en-tacna/']],
      ['Caminos deteriorados', 'En junio de 2026 se reportó el mal estado de las carreteras hacia Ancomarca y Alto Perú.', ['Radio Uno · 7/6/2026', radioUno + '274689/elecciones-se-desarrollan-con-normalidad-en-palca-pese-al-mal-estado-de-carreteras/']],
      ['Cuentas con la mina', 'En noviembre de 2026 el alcalde electo dijo que la minera Minsur tiene obligaciones sociales pendientes. La nota no recoge la respuesta de la empresa.', ['Radio Uno · 23/11/2026', radioUno + '288846/minsur-tiene-obligaciones-pendientes-en-el-aspecto-social-con-palca/']],
      ['Baños que faltan', '244 de 525 viviendas no tienen baño conectado.', censo2025],
    ],
    ideas: [['Lista de familias siempre lista', 'Padrón de viviendas y ganado actualizado antes del invierno.', 'Quién lo maneja en cada pueblo.'], ['Refugio para el ganado', 'Cobertizos, forraje y botiquín en Alto Perú, Ancomarca y El Ayro.', 'Pérdidas reales de agosto.'], ['Luz y radio de respaldo', 'Paneles y baterías en postas, escuelas y radios comunitarias.', 'Qué equipos existen y cuáles funcionan.'], ['Compromisos mineros publicados', 'Lista de acuerdos, montos y fechas, revisada en asamblea.', 'Qué documentos firmó la empresa.'], aguaPorLocalidad],
  },
  160303: {
    nombre: 'Tigre',
    intro: 'El distrito de Tigre, con capital en Intuto, vive a lo largo del río del mismo nombre. En 2026 bajó la malaria, pero las dragas mineras llegaron hasta las cercanías de Intuto.',
    dato: ['3 346', 'menores de 15 años, de 7 737 habitantes · 2025'],
    hallazgos: [
      ['Dragas cerca de Intuto', 'En mayo de 2026 la Marina y la fiscalía destruyeron tres dragas y detuvieron a cinco personas.', ['La Región · 28/5/2026', laRegion + 'destruyen-tres-dragas-ilegales-y-detienen-a-cinco-personas-durante-operativo-contra-mineria-ilegal-en-loreto/']],
      ['Mercurio sin medir', 'En agosto de 2026 la Defensoría alertó que no había presupuesto para tomar muestras de mercurio a la población de la cuenca del Tigre.', ['Defensoría del Pueblo · agosto de 2026', 'https://www.defensoria.gob.pe/wp-content/uploads/2026/08/NP-470-2026-1.pdf']],
      ['Menos malaria, aún mucha', '866 casos hasta la semana 37 de 2026. En el mismo periodo de 2025 fueron 1 953.', geresa],
      ['Comunidades en protesta', 'En octubre de 2025 las comunidades del Bajo Tigre llevaban 48 días de protesta contra la minería ilegal. Las de Intuto y el Alto Tigre se sumaron, según sus dirigentes.', ['La Región · 10/10/2025', laRegion + 'comunidades-del-bajo-tigre-anuncian-radicalizacion-de-protesta-tras-48-dias-de-abandono-del-estado/']],
      ['Noches sin luz', '700 de 1 764 viviendas no tienen energía eléctrica.', censo2025],
    ],
    ideas: [['Medir el mercurio', 'Muestras en personas, peces y agua, con resultados entregados a cada familia.', 'Qué laboratorio puede hacerlo y con qué fondos.'], promotores, ['Vigilancia del río', 'Reportes comunales reservados y respuesta con plazo de la Marina y la fiscalía.', 'Qué protección necesitan los vigilantes.'], ['Ingresos sin oro', 'Pesca manejada, aguaje y artesanía con compra asegurada.', 'Qué productos ya se venden en Nauta e Iquitos.'], aguaPorLocalidad],
  },
  110208: {
    nombre: 'San Juan de Yanac',
    intro: 'San Juan de Yanac es un distrito pequeño de la sierra de Chincha. Cuando un huaico corta su carretera, también queda detenido el paso hacia San Pedro de Huacarpana.',
    dato: ['315', 'personas de 60 años o más, de 1 110 habitantes · 2025'],
    hallazgos: [
      ['Carretera destruida', 'En febrero de 2025 los huaicos cortaron la vía y dejaron a decenas de personas varadas.', ['Correo · 15/2/2025', correoIca + 'chincha-huaicos-destruyen-carretera-de-san-juan-de-yanac-y-alto-laran-noticia/']],
      ['Una vía para dos pueblos', 'El Gobierno declaró en emergencia el distrito, junto con Chavín y San Pedro de Huacarpana. A este último se llega por la misma carretera.', ['Correo · 28/2/2025', correoIca + 'chincha-requieren-maquinarias-para-recuperar-las-vias-en-zonas-altas-noticia/']],
      ['Agua y baños', '402 de 536 viviendas no tienen red de agua ni pilón, y 250 no tienen baño conectado.', censo2025],
      ['Un tercio sin luz', '180 de 536 viviendas no tienen energía eléctrica.', censo2025],
      ['Poca información pública', 'No encontramos noticias de 2026 sobre sus servicios u obras. Hace falta preguntar en cada anexo.', directorioNacional],
    ],
    ideas: [['Maquinaria antes de enero', 'Un equipo y combustible listos cerca de los puntos de huaico, compartidos con San Pedro.', 'Tramos que se cortan cada año.'], ['Reserva para días aislados', 'Agua, alimentos y medicinas en un local seguro.', 'Cuántos días duró el último corte.'], ['Agua por anexo', 'Revisar captaciones y tuberías con un operador capacitado.', 'Qué se dañó en 2025 y qué se reparó.'], luzIdea, ['Cuidado de los mayores', 'Visitas de salud y lista de quienes viven solos.', 'Quiénes no pueden salir si se corta la vía.']],
  },
  210503: {
    nombre: 'Pilcuyo',
    intro: 'Pilcuyo es un distrito aimara junto al Titicaca. Casi ninguna vivienda tiene red de agua ni pilón, y más de un tercio de su gente tiene 60 años o más.',
    dato: ['3 967', 'personas de 60 años o más, de 10 864 habitantes · 2025'],
    hallazgos: [
      ['El agua, casi todo por hacer', '6 418 de 6 501 viviendas no tienen red ni pilón. En febrero de 2026 el municipio anunció que se destrababa un proyecto para más de 300 familias.', ['Radio Onda Azul · 26/2/2026', oa + 'autoridades-de-pilcuyo-logran-compromisos-para-mantenimiento-de-carreteras-y-proyecto-de-agua-tras-gestiones-en-lima/']],
      ['Granizo en los cultivos', 'En febrero de 2026 el viento y la granizada destecharon 20 viviendas y dañaron más de 57 hectáreas.', ['Radio Onda Azul · 11/2/2026', oa + 'fuertes-vientos-y-granizada-dejan-20-viviendas-destechadas-y-mas-de-57-hectareas-de-cultivos-danados-en-pilcuyo/']],
      ['Después, la sequía', 'En noviembre de 2026 Agro Rural validaba a los productores que recibirán alimento para ganado, medicinas veterinarias y riego.', ['Radio Onda Azul · 21/11/2026', oa + 'productores-de-pilcuyo-recibiran-kits-agricolas-y-veterinarios-para-enfrentar-la-escasez-de-agua/']],
      ['Un mercado convertido en almacén', 'En noviembre de 2025 los comerciantes vendían afuera porque el municipio usaba el mercado central como depósito.', ['Radio Onda Azul · 15/11/2025', oa + 'comerciantes-de-pilcuyo-reclaman-apertura-del-mercado-central-y-atencion-a-necesidades-basicas-en-su-cuarto-aniversario/']],
      ['La carretera reclamada', 'En febrero de 2026 autoridades y vecinos acordaron viajar a Lima para exigir el mantenimiento de la vía a Chasqui.', ['Radio Onda Azul · 5/2/2026', oa + 'autoridades-y-pobladores-de-pilcuyo-anuncian-viaje-a-lima-para-exigir-mantenimiento-de-carretera/']],
    ],
    ideas: [['Pozos seguros primero', 'Proteger y analizar los 3 251 pozos mientras avanza la red.', 'Cuáles tienen sales, metales o bacterias.'], ['Abrir el mercado', 'Retirar el almacén y acordar puestos, limpieza y cuotas con los comerciantes.', 'Qué falta para que funcione.'], ['Cuidado de los mayores', 'Visitas de salud en aimara y ayuda con trámites y transporte.', 'Quiénes viven solos.'], ['Avisos de granizo y helada', 'Mensajes de radio en aimara y semilla de reserva.', 'Qué parcelas se pierden con más frecuencia.'], banos],
  },
  100804: {
    nombre: 'Umari',
    intro: 'Umari es un distrito quechua y agrícola de Pachitea. Uno de sus caseríos tiene arsénico en el agua, y el bosque que su gente protege desde 2011 fue abierto con maquinaria.',
    dato: ['6 286', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Arsénico en Cucho', 'En diciembre de 2026 la autoridad de salud informó que halló arsénico en el agua de este caserío.', ['Tu Diario · 10/12/2026', 'https://tudiariohuanuco.pe/actualidad/salud-advierte-metales-pesados-en-agua-de-consumo-humano-en-ocho-localidades-de-huanuco/']],
      ['Tala en San Marcos', 'En agosto de 2026 los pobladores denunciaron tala y maquinaria en su área de conservación privada. La fiscalía ambiental investiga una trocha abierta allí.', ['Tu Diario · 21/8/2026', diarioHuanuco + 'investigan-danos-causados-al-abrir-trocha-carrosables-en-bosques-de-san-marcos/']],
      ['Emergencia por falta de agua', 'Umari está entre los 71 distritos de Huánuco declarados en emergencia por déficit hídrico.', ['Tu Diario · 16/12/2026', diarioHuanuco + '71-distritos-huanuco-declarados-emergencia-deficit-hidrico/']],
      ['Desvíos sin terminar', 'En julio de 2026 la ruta Chullqui–Umari, alterna a la vía Rancho–Panao en obras, seguía sin habilitarse.', ['Tu Diario · 1/7/2026', diarioHuanuco + 'preocupacion-por-lento-avance-del-asfaltado-en-la-via-rancho-panao/']],
      ['Una obra paralizada', 'El Gobierno Regional reconoció en diciembre de 2026 que una de sus obras en Umari llevaba más de seis meses detenida. La nota no dice cuál.', ['Tu Diario · 17/12/2026', 'https://tudiariohuanuco.pe/politica/de-las-20-obras-paralizadas-del-gorehco-17-son-de-picon-y-alvarado-y-tres-de-la/']],
    ],
    ideas: [['Agua sin arsénico en Cucho', 'Una fuente alterna de inmediato y análisis público cada trimestre.', 'Nivel medido y cuántas familias la beben.'], ['Guardianes de San Marcos', 'Vigilancia comunal con mapas, fotos fechadas y aviso directo a la fiscalía.', 'Situación legal del área y de la trocha.'], ['Guardar la lluvia', 'Reservorios pequeños y riego por aspersión en las chacras.', 'Qué manantiales bajaron este año.'], ['Saber qué obra está parada', 'Publicar nombre, avance, causa y fecha de reinicio.', 'Informe del Gobierno Regional.'], aguaPorLocalidad],
  },
  160701: {
    nombre: 'Barranca',
    intro: 'Barranca tiene como centro a San Lorenzo, la ciudad que atiende a todo el Datem del Marañón. Está junto al gran río, pero nueve de cada diez viviendas no tienen red de agua ni pilón.',
    dato: ['8 669', 'menores de 15 años, de 21 751 habitantes · 2025'],
    hallazgos: [
      ['Sin cirujano', 'En diciembre de 2026 la Defensoría advirtió que al centro de salud de San Lorenzo le faltan especialistas, sobre todo en cirugía, además de equipos.', ['La Voz de la Selva · 5/12/2026', vozSelva + '12/05/defensoria-del-pueblo-advierte-deficiencias-en-servicios-de-salud-en-datem-del-maranon/']],
      ['Pacientes rechazados', 'Algunas referencias a Yurimaguas no son aceptadas y hay que llevar a los pacientes hasta Iquitos.', ['La Voz de la Selva · 5/12/2026', vozSelva + '12/05/defensoria-del-pueblo-advierte-deficiencias-en-servicios-de-salud-en-datem-del-maranon/']],
      ['Un hospital en camino', 'El nuevo hospital, de más de S/ 179 millones, tenía 70 % de avance en septiembre de 2026, según el director de la red de salud.', ['La Región · 12/9/2026', laRegion + 'el-equipo-de-la-red-de-salud-de-datem-del-maranon-estaba-desarticulado/']],
      ['Alerta por la minería', 'En noviembre de 2026 el Frente de Defensa alertó sobre una presunta concesión minera frente a la ciudad. Aún reunía información para confirmarla.', ['La Región · 4/11/2026', laRegion + 'frente-de-defensa-del-datem-del-maranon-alerta-sobre-presuntas-concesiones-mineras-en-rios-maranon-y-cahuapanas/']],
      ['Agua, la mayor falta', '4 525 de 4 943 viviendas no tienen red pública ni pilón, y 1 373 no tienen baño conectado.', censo2025],
    ],
    ideas: [['Agua para San Lorenzo', 'Planta, red por etapas y cloro, con una tarifa que cubra la operación.', 'Qué proyecto existe y por qué no avanza.'], ['Personal antes que edificio', 'Contratar y alojar especialistas antes de inaugurar el hospital.', 'Plazas aprobadas y presupuesto para 2027.'], ['Referencias que no se rechacen', 'Acuerdo escrito entre San Lorenzo, Yurimaguas e Iquitos.', 'Cuántos rechazos hubo y por qué.'], ['Concesiones a la vista', 'Mapa público de pedidos mineros, explicado en lenguas indígenas.', 'Qué figura en el catastro oficial.'], aguaPorLocalidad],
  },
  120203: {
    nombre: 'Andamarca',
    intro: 'Andamarca está en la sierra de Concepción que baja hacia la selva. Siete de cada diez viviendas no tienen red de agua ni pilón, y una de sus comunidades espera su reubicación desde 2013.',
    dato: ['901', 'personas de 60 años o más, de 4 155 habitantes · 2025'],
    hallazgos: [
      ['Una mudanza pendiente', 'El reasentamiento de Antacaya empezó en 2013. En septiembre de 2026 todavía faltaba actualizar los datos de su población.', ['Jornada · 1/9/2026', jornada + 'junin-pumpunya-no-podra-ser-reconstruida-hasta-determinar-si-el-suelo-es-seguro-advierte-cenepred/']],
      ['Caminos peligrosos', 'En noviembre de 2025 dos personas murieron y dos menores quedaron graves al caer un auto a un abismo en San Ignacio.', ['Jornada · 24/11/2025', jornada + 'chofer-y-pasajera-mueren-al-caer-auto-a-un-abismo-en-andamarca-dos-menores-estan-graves/']],
      ['Truchas en Santa Rosa', 'Familias de Santa Rosa de Cullpapata crían truchas con apoyo de Devida. En 2025 recibieron nuevos alevinos, junto con dos localidades de Pangoa.', ['Inforegión · 10/10/2025', inforegion + 'familias-del-vraem-fortalecen-la-acuicultura-con-la-crianza-de-mas-de-73-mil-truchas-en-pangoa-y-andamarca/']],
      ['Agua de pozo', '1 106 de 1 535 viviendas no tienen red ni pilón. De ellas, 475 usan pozo.', censo2025],
      ['Poca información pública', 'Encontramos pocas noticias recientes sobre el distrito. Este perfil necesita más que otros la voz de su gente.', directorioNacional],
    ],
    ideas: [['Cerrar el caso Antacaya', 'Padrón de familias, terreno seguro y un calendario firmado.', 'Quiénes siguen viviendo en la zona de riesgo.'], ['Curvas seguras', 'Guardavías, espejos y plazoletas de cruce en los tramos más angostos.', 'Dónde ocurrieron los accidentes.'], ['Pozos y manantiales protegidos', 'Tapa, cerco, análisis y cloro mientras llega la red.', 'Calidad del agua de los 475 pozos.'], ['Vender mejor la trucha', 'Frío, registro sanitario y venta conjunta.', 'Producción y precio actuales.'], ['Escuchar primero', 'Una reunión por anexo para ordenar las necesidades.', 'Fechas y lugares que convienen a cada anexo.']],
  },
  130906: {
    nombre: 'Sanagorán',
    intro: 'Sanagorán es un distrito joven y rural de Sánchez Carrión. Tiene dinero asignado para luz y salud, pero en octubre de 2026 no había gastado nada de esos fondos.',
    dato: ['5 298', 'menores de 15 años, de 14 952 habitantes · 2025'],
    hallazgos: [
      ['S/ 1,6 millones sin usar', 'La Contraloría advirtió que dos proyectos seguían en 0 % de gasto: electricidad para cuatro sectores y atención de salud en 24 de Junio.', ['Macronorte · 5/11/2026', macronorte + '11/05/sanagoran-contraloria-alerta-que-dos-proyectos-financiados-con-foncomun-no-registran-ejecucioon/']],
      ['Agua mal construida', 'En 2024 la obra de Yerba Buena estaba paralizada y el órgano de control halló trabajos mal hechos en captaciones y reservorios. No encontramos su estado actual.', ['Macronorte · 13/11/2024', 'https://macronorte.pe/2024/11/13/contraloria-consorcio-yerdisa-ejecuta-obra-de-saneamiento-con-deficiencias-tecnicas-en-sanagoran/']],
      ['Más agua anunciada', 'En octubre de 2025 se convocó una obra de más de S/ 11 millones para Los Loros y Pampa Verde.', ['Macronorte · 3/11/2025', 'https://macronorte.pe/2025/11/03/municipio-de-sanagoran-lanza-convocatoria-para-ejecutar-obra-por-mas-de-11-millones-de-soles/']],
      ['Explosivos entre las casas', 'En octubre de 2025 la policía halló 12 300 cartuchos de dinamita en un inmueble de Chugurbamba. Se presume que eran para minería ilegal.', ['Macronorte · 13/10/2025', 'https://macronorte.pe/2025/10/13/pnp-incauta-12-300-explosivos-en-almacen-clandestino-en-sanagoran/']],
      ['Una carretera esperada', 'En febrero de 2026 la región buscaba una empresa que financie la vía a Markahuamachuco mediante obras por impuestos.', ['Macronorte · 9/2/2026', macronorte + '02/09/la-libertad-construccion-de-carretera-markahuamachuco-sanagoran-sera-una-realidad/']],
    ],
    ideas: [['Gastar lo ya asignado', 'Un cronograma público para la luz y la salud, revisado cada mes.', 'Qué trámite detuvo los dos proyectos.'], ['Revisar Yerba Buena', 'Prueba de funcionamiento con vecinos y corrección a cargo del contratista.', 'Si la obra se reinició y quién la recibió.'], ['Vecinos que vigilan obras', 'Un comité por caserío, con copia del expediente.', 'Avance real en Los Loros y Pampa Verde.'], ['Alejar los explosivos', 'Denuncia reservada y charlas de riesgo en escuelas.', 'Qué protección tendría quien denuncia.'], aguaPorLocalidad],
  },
  210307: {
    nombre: 'Ituata',
    intro: 'Ituata es un distrito quechua de Carabaya, entre la cordillera y la zona minera. En 2026 un río desbordado dejó aislada a Caxile, que ya vivía sin luz ni agua potable.',
    dato: ['5 381', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Caxile, incomunicada', 'A fines de marzo de 2026 el río arrasó puentes y cortó el camino a Macusani, según el presidente de la comunidad.', ['Radio Onda Azul · 2/4/2026', oa + 'mas-de-1500-familias-quedan-aisladas-tras-desborde-de-rio-en-carabaya/']],
      ['Seis años de espera', 'En abril de 2026 un rondero denunció que Caxile llevaba unos seis años sin luz, agua potable ni desagüe, y sin señal de celular.', ['Radio Onda Azul · 24/4/2026', oa + 'pobladores-del-centro-poblado-de-caxile-ituata-denuncian-seis-anos-sin-servicios-basicos-y-vias-en-mal-estado/']],
      ['Campamentos sepultados', 'Las mismas lluvias causaron un deslizamiento en una zona minera entre Ituata y Ayapata. El primer reporte fue de dos muertos.', ['Radio Onda Azul · 31/3/2026', oa + 'deslizamiento-en-carabaya-deja-fallecidos-y-graves-danos/']],
      ['Un puesto cerrado', 'En abril de 2025 un consejero encontró cerrado el puesto de Tambillo. La red de salud respondió que el personal había salido a almorzar.', ['Radio Onda Azul · 18/5/2025', oa + 'consejero-de-carabaya-denuncia-ausencia-de-medicos-en-puesto-de-salud-de-ituata-y-genera-compromiso-para-su-mejora/']],
      ['Pozos, no red', '1 966 de 3 410 viviendas no tienen red ni pilón. De ellas, 1 185 usan pozo.', censo2025],
    ],
    ideas: [['Reconectar Caxile', 'Puente seguro, ruta alterna y reserva de alimentos antes de cada temporada de lluvias.', 'Si los puentes ya fueron repuestos.'], ['Radio para emergencias', 'Equipos de radio y un responsable en cada centro poblado.', 'Dónde no hay señal.'], ['Puesto de salud con turnos visibles', 'Rol de personal y teléfono de emergencia en la puerta.', 'Cuántos trabajan hoy en Tambillo.'], ['Campamentos fuera de las quebradas', 'Mapa de riesgo y aviso por lluvia para quienes trabajan en la zona.', 'Qué lugares siguen ocupados.'], aguaPorLocalidad],
  },
  110203: {
    nombre: 'Chavín',
    intro: 'Chavín es un distrito pequeño de la sierra de Chincha, vecino de Cerro Lindo, una gran mina de zinc. Más de la mitad de sus viviendas no tiene red de agua ni pilón.',
    dato: ['237', 'personas de 60 años o más, de 859 habitantes · 2025'],
    hallazgos: [
      ['Tierra comunal en disputa', 'En julio de 2026 un grupo de comuneros denunció que se quería vender 28 hectáreas a la minera Nexa contra la voluntad de la mayoría. La nota no recoge la versión de la empresa.', ['Servindi · 14/7/2026', 'https://www.servindi.org/14/07/2026/denuncian-maniobras-para-mutilar-comunidad-favor-de-minera']],
      ['Compromisos cuestionados', 'Según la misma denuncia, una asamblea de mayo de 2026 concluyó que la empresa no cumplió sus compromisos sociales.', ['Servindi · 14/7/2026', 'https://www.servindi.org/14/07/2026/denuncian-maniobras-para-mutilar-comunidad-favor-de-minera']],
      ['Riego a medias', 'La obra de Chacrabaja, en Huirpina, quedó en 41,63 %. En 2026 la Contraloría advirtió dudas técnicas sobre los S/ 1,1 millones previstos para terminarla.', ['Correo · 27/10/2026', 'https://diariocorreo.pe/edicion/ica/chincha-riesgos-tecnicos-en-reactivacion-de-obra-de-riego-por-mas-de-s1-millon-en-chavin-noticia/']],
      ['La mina seguirá', 'En octubre de 2026 se informó que Senace aprobó un plan de US$ 117,4 millones para Cerro Lindo.', ['Minería Pan-Americana · 23/10/2026', 'https://mineria-pa.com/2026/10/23/peru-senace-aprueba-plan-de-usd-117-4-millones-de-cerro-lindo/']],
    ],
    ideas: [['Compromisos a la vista', 'Tabla pública con cada promesa de la empresa, fecha, monto y estado.', 'Qué convenios firmados existen.'], ['Venta de tierra con garantías', 'Padrón de comuneros al día, asesoría independiente y voto verificable.', 'Qué dice el estatuto y qué se inscribió en Registros Públicos.'], ['Terminar el riego de Huirpina', 'Resolver el terreno del reservorio antes de volver a contratar.', 'Qué parte de lo construido todavía sirve.'], ['Agua en cada anexo', 'Usar el canon para sistemas pequeños y un operador pagado.', 'Cuánto canon recibe el distrito y en qué se gasta.'], ['Cuidado de los mayores', 'Visitas de salud y transporte programado a Chincha.', 'Quiénes viven solos.']],
  },
  '010401': {
    nombre: 'Nieva',
    intro: 'Nieva, capital de Condorcanqui, es territorio awajún. En la provincia, las mujeres organizadas sostienen un refugio para niñas víctimas de violencia sexual que ya no alcanza.',
    dato: ['33 012', 'personas que declararon haber aprendido a hablar en awajún · 2025'],
    hallazgos: [
      ['Una emergencia de protección', 'En septiembre de 2026 una misión de la OEA concluyó que la violencia sexual contra niñas awajún y wampis es estructural y no se reduce a casos aislados.', ['Inforegión · 16/9/2026', inforegion + 'mision-internacional-de-la-oea-que-visito-condorcanqui-concluye-que-la-violencia-sexual-contra-ninas-awajun-y-wampis-es-estructural-y-persiste-entre-graves-brechas-del-estado/']],
      ['Un refugio que no alcanza', 'El Consejo de Mujeres Awajún Wampis aloja a víctimas en la Casa del Buen Vivir. En diciembre de 2026 pidió apoyo porque el espacio es insuficiente.', ['Inforegión · 14/12/2026', inforegion + 'condorcanqui-enfrenta-mas-de-1400-casos-de-violencia-sexual-mientras-lideresas-indigenas-exigen-refugios-para-las-victimas/']],
      ['Agua por horas', 'En tres sectores de la ciudad el agua llegaba 8 horas al día, y cuatro sectores no tenían planta de tratamiento de agua potable.', sunassNieva],
      ['Desnutrición crónica', 'Alcanzaba al 31 % de la niñez menor de cinco años evaluada en Nieva, con datos a febrero de 2026.', ['Gobierno Regional de Amazonas · 29/5/2026', 'https://www3.congreso.gob.pe/Docs/comisiones2021/CEM-proteccion-infancia-emergencia-/files/exposiciones/sed-41-exposicion-gore_amazonas-29.05.2026.pdf']],
      ['Lejos de la escuela', '6 880 de 22 230 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
    ],
    ideas: [['Sostener la Casa del Buen Vivir', 'Presupuesto público estable, con dirección de las propias mujeres y total reserva.', 'Qué necesitan ellas y qué riesgos corren.'], ['Residencias escolares seguras', 'Personal evaluado, visitas sin aviso y un canal de denuncia en awajún.', 'Cuáles funcionan hoy y quién las supervisa.'], ['Agua tratada en todos los sectores', 'Tratamiento y cloro para los cuatro sectores que no tienen planta.', 'Si algo cambió desde el informe de Sunass.'], ['Comida y salud en la infancia', 'Seguimiento por comunidad, con alimentos locales y agua segura.', 'Dónde se concentran los casos.'], aguaPorLocalidad],
  },
  211210: {
    nombre: 'San Pedro de Putina Punco',
    intro: 'San Pedro de Putina Punco está en la selva cafetalera de Puno. Su café gana premios en París, pero en 2026 el viaje a Juliaca podía pasar de 24 horas.',
    dato: ['1 134', 'viviendas sin energía eléctrica, de un total de 4 380 · 2025'],
    hallazgos: [
      ['Café premiado', 'Productores de este y otros distritos de Sandia ganaron medallas de oro y plata en París en 2026.', ['Radio Onda Azul · 15/8/2026', oa + 'caficultores-de-sandia-seran-reconocidos-por-el-cafe-puneno-premiado-en-paris/']],
      ['Un día entero de viaje', 'En febrero de 2026 los transportistas denunciaron el abandono de la vía PE-34 y anunciaron un paro.', ['Inforegión · 3/2/2026', inforegion + 'puno-sandia-anuncia-paro-para-el-4-de-marzo-por-abandono-de-la-carretera-nacional-pe-34/']],
      ['Sin comisaría', 'En junio de 2026 el alcalde denunció asaltos y secuestros en las rutas. La comisaría más cercana está en San Juan del Oro.', ['Radio Onda Azul · 15/6/2026', oa + 'pobladores-de-putina-punco-exige-comisaria-propia-ante-incremento-de-asaltos-y-hechos-delictivos/']],
      ['Sarampión', 'En abril de 2026 la provincia confirmó 19 casos. En el distrito, la vacunación de menores de un año llegó al 91 %.', ['Radio Onda Azul · 19/4/2026', oa + 'sandia-confirma-19-casos-de-sarampion-y-refuerza-vacunacion-ante-brote-en-la-provincia/']],
      ['Cuántos viven aquí', 'El Censo 2025 contó 8 809 personas. El alcalde habla de más de 40 mil. La diferencia importa para pedir servicios.', censo2025],
    ],
    ideas: [['Aclarar la población', 'Registro de residentes y de quienes llegan por la cosecha.', 'Qué cifra usa el Estado para asignar policías y personal de salud.'], ['Ruta segura', 'Horarios de convoy, puntos con señal de radio y rondas coordinadas con la policía.', 'Tramos y horas de los asaltos.'], ['Café con valor local', 'Laboratorio, secado y venta conjunta de las cooperativas.', 'Precio que recibe hoy cada familia.'], ['Mantenimiento antes de las lluvias', 'Exigir el calendario de la vía nacional y publicar su cumplimiento.', 'Qué obliga el contrato vigente.'], aguaPorLocalidad],
  },
  '040517': {
    nombre: 'Tisco',
    intro: 'Tisco es un distrito alpaquero y quechua de las alturas de Caylloma. En 2026 las heladas y la sequía golpearon al ganado, del que vive casi toda su gente.',
    dato: ['704', 'personas de 60 años o más, de 2 838 habitantes · 2025'],
    hallazgos: [
      ['Uno de cada cinco animales', 'En julio de 2026 el alcalde estimó en 20 % la mortandad del ganado por friaje y nevadas. Dijo que el 95 % de la población depende de esa actividad.', ['El Búho · 11/7/2026', elBuho + '2026/07/alcalde-de-tisco-en-caylloma-pide-ayuda-tras-registrarse-20-de-mortandad-en-ganado/']],
      ['Sin agua ni pasto', 'En octubre de 2026 advirtió que las heladas y la sequía dejaban a las alpacas con poca comida.', ['El Búho · 7/10/2026', elBuho + '2026/10/caylloma-heladas-y-sequia-amenazan-la-ganaderia-en-el-distrito-de-tisco/']],
      ['Camino cortado', 'En enero de 2026 los deslizamientos limitaron el paso. Los pobladores limpiaron la vía con herramientas de mano.', ['El Búho · 15/1/2026', elBuho + '2026/01/arequipa-lluvias-provocan-deslizamientos-y-restringen-paso-vehicular-hacia-tisco/']],
      ['Fuego en los pastizales', 'Un incendio quemó pastos naturales en septiembre de 2025. Se había iniciado para espantar a un puma, según el alcalde.', ['El Búho · 17/9/2025', elBuho + '2025/09/caylloma-incendio-en-tisco-consumio-pastizales-pero-ya-fue-controlado/']],
      ['Casas muy dispersas', 'El directorio de 2017 registra 517 localidades. Fuera de Tisco y Cota Cota casi todas son muy pequeñas.', directorioNacional],
    ],
    ideas: [['Cobertizos antes del friaje', 'Techos, forraje guardado y botiquín veterinario listos en abril.', 'Cuántas familias no tienen cobertizo.'], ['Guardar agua en la altura', 'Qochas y zanjas para recuperar bofedales, trabajadas por las comunidades.', 'Qué fuentes se secaron en 2026.'], ['Convivir con el puma', 'Corrales seguros y aviso rápido, para no usar fuego.', 'Dónde ocurren los ataques.'], ['Pozos protegidos', 'Mejorar los pozos familiares: 677 viviendas dependen de ellos.', 'Calidad del agua y distancia a los corrales.'], ['Vender fibra juntos', 'Acopio, clasificación y precio público por calidad.', 'Quién compra hoy y a cuánto.']],
  },
  211205: {
    nombre: 'Phara',
    intro: 'Phara es un distrito quechua entre la puna y la selva de Sandia. Sus problemas más visibles están en los caminos: barro, asaltos y conflictos por el territorio.',
    dato: ['1 102', 'viviendas sin red de agua ni pilón, de un total de 2 130 · 2025'],
    hallazgos: [
      ['Caminos con huecos', 'En abril de 2025 un poblador contó que las lluvias habían dañado las vías y que los escolares llegaban con dificultad.', ['Radio Onda Azul · 11/4/2025', oa + 'las-continuas-lluvias-estarian-ocasionado-el-completo-deterioro-de-las-carreteras-en-el-distrito-de-phara/']],
      ['Asalto en Aricoma', 'En diciembre de 2025 un grupo armado asaltó varios vehículos en la vía a Juliaca, en una zona sin señal.', ['Radio Onda Azul · 21/12/2025', oa + 'asalto-masivo-en-la-via-juliaca-phara-deja-vehiculos-robados-y-un-conductor-desaparecido/']],
      ['Tierras en disputa', 'En junio de 2025 comuneros de Phara Toldoqueri denunciaron intentos de mineros ilegales de ocupar sus tierras. Otros distritos y comunidades también reclaman la zona.', ['Radio Onda Azul · 4/6/2025', oa + 'comuneros-de-phara-toldoqueri-denuncian-intentos-de-invasion-de-sus-tierras-por-ello-anuncian-vigilancia-permanente/']],
      ['Máquinas de café sin luz suficiente', 'En 2025 un consejero denunció que las tostadoras y peladoras entregadas no funcionaban bien por el servicio eléctrico.', ['Radio Onda Azul · 1/9/2025', oa + 'consejero-de-sandia-denuncia-graves-deficiencias-en-el-proyecto-cafe-que-ejecuto-casi-7-millones-de-soles-sin-resultados-concretos/']],
      ['Dinero por venir', 'En abril de 2026 la región anunció unos S/ 30 millones para proyectos de cinco distritos, entre ellos Phara.', ['Radio Onda Azul · 17/4/2026', oa + 'gobierno-regional-transferira-s-30-millones-a-distritos-de-la-region-puno/']],
    ],
    ideas: [['Seguir el dinero anunciado', 'Publicar cuánto llegó a Phara, para qué obra y con qué plazo.', 'Si la transferencia se concretó.'], ['Comunicación en Aricoma', 'Radio o antena en el paso y viajes en grupo de madrugada.', 'Horas y lugares de los asaltos.'], ['Diálogo por los límites', 'Mesa con todas las comunidades, planos originales y presencia de la Defensoría.', 'Qué títulos están inscritos.'], ['Hacer funcionar las máquinas', 'Revisar la conexión eléctrica y llevarlas a un local común.', 'Cuáles sirven y qué potencia requieren.'], aguaPorLocalidad],
  },
  190306: {
    nombre: 'Puerto Bermúdez',
    intro: 'Puerto Bermúdez, en el valle del Pichis, tiene mujeres que ganan premios de chocolate en París y estudiantes que en 2025 cruzaban ríos con el agua a la cintura.',
    dato: ['2 038', 'viviendas sin energía eléctrica, de un total de 6 466 · 2025'],
    hallazgos: [
      ['Chocolate premiado', 'Treinta productoras del valle del Pichis ganaron en julio de 2026 un “Gourmet de Oro” en París.', ['Inforegión · 9/7/2026', inforegion + 'productoras-de-puerto-bermudez-ganan-el-gourmet-de-oro-en-paris-y-posicionan-al-cacao-amazonico-de-pasco-ante-el-mundo/']],
      ['Cruzar el río para estudiar', 'Al empezar las clases de 2025, estudiantes y docentes cruzaban ríos crecidos a pie. Además faltaban maestros.', ['Inforegión · 4/4/2025', inforegion + 'rios-desbordados-obligan-a-estudiantes-y-docentes-a-arriesgar-sus-vidas-para-llegar-a-clases-en-puerto-bermudez/']],
      ['Un hospital a medias', 'El de Oxapampa, que atendería a toda la provincia, tenía 29 % de avance en septiembre de 2026 y llevaba dos años detenido.', ['Defensoría del Pueblo · Nota 568, 2026', 'https://www.defensoria.gob.pe/wp-content/uploads/2026/09/NP-568-2026.pdf']],
      ['Bosque protegido y comunidades', 'El área protegida San Matías-San Carlos se superpone con territorios asháninkas y yaneshas. En 2026 se abrió una mesa para tratarlo.', ['Congreso · mesa de trabajo, 2026', 'https://comunicaciones.congreso.gob.pe/?p=470329']],
      ['Una carretera en papeles', 'El expediente de la vía Villa Rica-Puerto Bermúdez terminaría en septiembre de 2027.', ['Energiminas · 29/10/2026', 'https://energiminas.com/?p=53153']],
    ],
    ideas: [['Cruces seguros a la escuela', 'Pasarelas o botes en los puntos peligrosos, antes de marzo.', 'Qué escuelas quedan aisladas con cada crecida.'], ['Más chocolate propio', 'Compartir la experiencia de las productoras con otras comunidades que cultivan cacao.', 'Qué necesitan ellas para crecer sin perder el control.'], aguaPorLocalidad, ['Acuerdo por el bosque', 'Reglas de uso escritas con las comunidades y beneficios que lleguen a ellas.', 'Qué restricciones afectan hoy su alimentación e ingresos.'], ['Emergencias mientras llega el hospital', 'Ambulancia, radio y personal estable en el centro de salud.', 'Cuánto tarda un traslado y cuántos se hacen al mes.']],
  },
  100801: {
    nombre: 'Panao',
    intro: 'Panao, capital andina y quechua de Pachitea, fue el distrito de Huánuco con más damnificados por el sismo de noviembre de 2026. Su carretera avanza con problemas y en Tipsa Alta se halló arsénico en el agua.',
    dato: ['126', 'personas damnificadas por el sismo · noviembre de 2026'],
    hallazgos: [
      ['El sismo', 'Dejó 21 viviendas inhabitables en Panao, según el reporte del 21 de noviembre de 2026.', ['Tu Diario Huánuco, con datos de Indeci · 22/11/2026', diarioHuanuco + 'sismo-6-7-huanuco-damnificados-viviendas-inhabitables-distrito-por-distrito/']],
      ['Arsénico en Tipsa Alta', 'La DIRESA informó en diciembre de 2026 que lo encontró en el agua de esa zona. Lo atribuye a la minería informal.', ['Tu Diario Huánuco · 10/12/2026', diarioHuanuco + 'salud-advierte-metales-pesados-en-agua-de-consumo-humano-en-ocho-localidades-de-huanuco/']],
      ['Carretera en riesgo', 'Para los 42 kilómetros entre Rancho y Panao solo se había comprado el 9,26 % de los predios.', ['Tu Diario Huánuco, con informe de control · 15/12/2026', diarioHuanuco + 'obra-carretera-rancho-panao-riesgo-paralizarse/']],
      ['Emergencia por falta de agua', 'En diciembre de 2026 Panao fue incluido entre los distritos en emergencia por déficit hídrico.', ['Tu Diario Huánuco · 16/12/2026', diarioHuanuco + '71-distritos-huanuco-declarados-emergencia-deficit-hidrico/']],
      ['Un estadio de S/ 27,7 millones', 'Es el costo de terminar el estadio municipal. En el distrito, 3 363 viviendas no tienen red de agua ni pilón.', ['Tu Diario Huánuco · 20/11/2026', diarioHuanuco + 'realizan-nueva-convocatoria-para-saldo-de-obra-del-estadio-de-panao/']],
    ],
    ideas: [['Techo seguro para los damnificados', 'Lista pública de familias, ayuda recibida y fecha de reconstrucción.', 'Quiénes siguen fuera de su casa.'], ['Agua sin arsénico en Tipsa Alta', 'Fuente alternativa ya, y análisis repetido con resultados en quechua.', 'Cuánto arsénico hay y cuántas familias beben de ahí.'], ['Discutir las prioridades', 'Poner en una misma asamblea el costo del estadio y el del agua que falta.', 'Qué fondos se pueden mover y cuáles no.'], ['Guardar agua para la papa', 'Pequeños reservorios y protección de manantiales, por caserío.', 'Qué cultivos se perdieron con la sequía.'], aguaPorLocalidad],
  },
  250104: {
    nombre: 'Masisea',
    intro: 'Masisea es un distrito de ríos y lagos en Ucayali, con comunidades shipibas y asháninkas. En diciembre de 2026 la caída de un puente dejó aisladas a varias comunidades de la zona.',
    dato: ['4 647', 'personas que declararon haber aprendido a hablar en shipibo-konibo · 2025'],
    hallazgos: [
      ['Diez comunidades aisladas', 'La crecida del río Shuyal derribó un puente en la vía que une Honoria con Masisea e Iparía. La cosecha no podía salir.', ['Inforegión · 10/12/2026', inforegion + 'crecida-del-rio-shuyal-provoca-colapso-de-puente-y-deja-aisladas-a-diez-comunidades-shipibo-konibo-entre-huanuco-y-ucayali/']],
      ['Posta sin personal', 'Una ONG contó que la posta de Santa Elisa funcionó mucho tiempo sin personal ni vacunas.', ['Inforegión · 6/9/2026', inforegion + 'la-salud-empieza-donde-termina-el-mapa-ong-alerta-sobre-la-grave-crisis-sanitaria-en-comunidades-indigenas-de-ucayali/']],
      ['Presión sobre el territorio', 'En octubre de 2026 un profesor shipibo denunció el avance de la coca, el narcotráfico y la tala en las comunidades.', ['Inforegión · 2/10/2026', inforegion + 'ucayali-comunidades-nativas-de-masisea-denuncian-expansion-de-coca-inseguridad-y-presion-sobre-sus-bosques/']],
      ['Bosque perdido', 'El monitoreo satelital registró 929 hectáreas deforestadas en la colonia menonita de Masisea. La mayor parte ocurrió entre 2017 y 2019.', ['Inforegión, con datos de MAAP · 5/7/2024', inforegion + 'ucayali-deforestacion-amenaza-a-la-comunidad-shipibo-konibo-caimito/']],
      ['Tierras inscritas', 'En abril de 2026 se inscribieron territorios de 20 comunidades de Ucayali, algunas de Masisea.', ['Inforegión · 22/4/2026', inforegion + 'ucayali-formalizan-territorios-de-20-comunidades-y-reordenan-bosques-de-produccion-permanente/']],
    ],
    ideas: [['Paso provisional y puente firme', 'Bote o puente temporal para enfermos, estudiantes y cosecha, con fecha para la obra.', 'Qué comunidades siguen aisladas.'], ['Postas con personal', 'Publicar quién atiende en cada posta, qué días y qué falta.', 'Situación actual de Santa Elisa.'], ['Cuidar el territorio', 'Apoyo legal y monitoreo comunal, sin exponer a quienes denuncian.', 'Qué comunidades aún no tienen título inscrito.'], aguaPorLocalidad, ['Servicios en shipibo', 'Personal o intérpretes pagados en salud, justicia y municipalidad.', 'Dónde falta hoy.']],
  },
  140310: {
    nombre: 'Salas',
    intro: 'Salas va del bosque seco a los caseríos de la sierra de Lambayeque. En algunos hay que caminar más de tres horas para llegar a Colaya. Cada temporada de lluvias pone a prueba los caminos.',
    dato: ['1 925', 'viviendas que se abastecen de pozo, de un total de 5 208 · 2025'],
    hallazgos: [
      ['Tres horas a pie', 'En agosto de 2026 se abría una vía de 11 kilómetros entre Colaya, San José de Huanama y Laguna Huanama. Hasta entonces se caminaba.', ['Gobierno Regional de Lambayeque · 31/8/2026', 'https://www.gob.pe/institucion/regionlambayeque/noticias/1436411-aperturan-trocha-carrozable-que-beneficiara-a-mas-de-100-familias-en-salas']],
      ['Ayuda vencida', 'En abril de 2026 la Contraloría informó de bienes vencidos y mascarillas sin registro en el almacén de emergencia de Salas.', ['La República · 13/4/2026', 'https://larepublica.pe/sociedad/2026/04/13/diez-municipios-de-lambayeque-sin-planes-ni-capacidad-para-atender-desastres-por-lluvias-alerta-contraloria-1234194']],
      ['Limpieza de ríos', 'En diciembre de 2026 la ANA retiraba sedimentos de los ríos Motupe, La Leche y Salas por El Niño.', ['El Peruano · 12/12/2026', 'https://elperuano.pe/noticia/310875-comando-fen-intensifican-limpieza-de-los-rios-motupe-la-leche-y-salas-para-reducir-riesgos']],
      ['Cocinar con leña', '4 154 de 5 323 hogares usan leña.', censo2025],
      ['Uno de cada cuatro sin baño', '1 249 viviendas no tienen baño conectado.', censo2025],
    ],
    ideas: [['Terminar y cuidar la vía', 'Cunetas, pasos de agua y mantenimiento pagado a los propios caseríos.', 'Si la trocha resiste las lluvias.'], ['Almacén listo antes de la lluvia', 'Inventario público, sin productos vencidos, y un punto de ayuda en la sierra.', 'Qué se corrigió después de abril.'], ['Analizar los pozos', 'Medir la calidad del agua y proteger los pozos que se usan para beber.', 'Profundidad, uso y riesgo de cada pozo.'], ['Cocinas con menos humo', 'Cocinas mejoradas elegidas y probadas por las familias.', 'Qué modelos anteriores se abandonaron y por qué.'], banos],
  },
  140203: {
    nombre: 'Incahuasi',
    intro: 'Incahuasi es el gran distrito quechua de la sierra de Lambayeque. Cuando llueve, el camino a la costa se corta y con él la salida de los enfermos.',
    dato: ['11 828', 'personas que declararon haber aprendido a hablar en quechua · 2025'],
    hallazgos: [
      ['Una madre entre dos ambulancias', 'En febrero de 2026 un cargador frontal pasó a una mujer con hemorragia posparto por una quebrada crecida. Ella y su bebé sobrevivieron.', ['Andina · 24/2/2026', 'https://andina.pe/agencia/noticia-lambayeque-salvan-vida-madre-y-recien-nacido-natural-incahuasi-ante-vias-danadas-1064385.aspx']],
      ['El camino se vuelve a cortar', 'En diciembre de 2026 hubo que reabrir la ruta en Colán con maquinaria. Los trabajos durarían unos 15 días.', ['Andina · 4/12/2026', 'https://andina.pe/agencia/noticia-lambayeque-restablecen-transito-via-a-incahuasi-tras-emergencia-vial-sector-colan-1102602.aspx']],
      ['Tambuñí aislado', 'En enero de 2026 las lluvias hundieron la vía al caserío.', ['El Comercio · 22/1/2026', 'https://elcomercio.pe/peru/lambayeque/ferrenafe-colapso-de-carretera-por-lluvias-deja-aislado-al-caserio-tambuni-en-incahuasi-ultimas-noticia/']],
      ['Paneles que no cumplían', 'La Contraloría halló que en el jardín 375 de Machaycaj se pagó un sistema solar distinto al contratado.', ['Correo · 28/12/2025', 'https://diariocorreo.pe/edicion/lambayeque/contraloria-detecta-perjuicio-de-s-318-mil-en-obras-educativas-del-gore-lambayeque-noticia/']],
      ['Cocinar con leña', '4 428 de 4 673 hogares usan leña.', censo2025],
    ],
    ideas: [['Casa de espera para gestantes', 'Lugar digno cerca de un hospital antes de las lluvias, con atención en quechua.', 'Si ya existe una y por qué algunas mujeres no la usan.'], ['Maquinaria antes de la emergencia', 'Equipo y combustible en los puntos críticos de la ruta desde diciembre.', 'Qué quebradas cortan el paso cada año.'], ['Que funcione la luz del jardín', 'Revisión en Machaycaj y reparación a cargo de quien corresponda.', 'Estado actual del sistema solar.'], ['Servicios en quechua', 'Personal que hable el quechua de la zona en salud y municipalidad.', 'En qué servicios faltan.'], aguaPorLocalidad],
  },
  130504: {
    nombre: 'Huaso',
    intro: 'Huaso es un distrito andino y campesino de Julcán. La Contraloría halló en 2026 fallas en tres puentes y falta de preparación ante desastres. En enero de 2027 entra una nueva gestión municipal.',
    dato: ['384', 'viviendas sin energía eléctrica, de un total de 1 843 · 2025'],
    hallazgos: [
      ['Dos puentes observados', 'Jaulabamba y Paibal costaron cerca de S/ 2 millones. Se reportaron terminados, pero el 29 de enero de 2026 aún faltaban trabajos.', ['Contraloría · 26/2/2026', 'https://www.gob.pe/institucion/contraloria/noticias/1359142-renovacion-de-dos-puentes-en-julcan-registra-deficiencias-y-suspensiones-con-inconsistencias']],
      ['Un tercer puente con grietas', 'En octubre de 2026 la Contraloría vio grietas y concreto desprendido en el puente de Pampa Baja, camino a Huaynas.', ['Macronorte · 9/12/2026', macronorte + '12/09/contraloria-advierte-deficiencias-constructivas-en-puente-ejecutado-por-el-municipio-de-huaso/']],
      ['Sin plan ante emergencias', 'Al 17 de septiembre de 2026 la municipalidad no tenía plan de respuesta ante desastres.', ['Macronorte · 18/10/2026', macronorte + '10/18/contraloria-municipio-distrital-de-huaso-no-cuenta-con-plan-de-gestion-reactiva-ante-desastres/']],
      ['Dinero sin usar', 'Hasta mediados de octubre de 2026 se había ejecutado el 30,9 % de los S/ 5,6 millones para proyectos.', ['Macronorte, con datos del MEF · 14/10/2026', macronorte + '10/14/julcan-municipio-de-huaso-es-la-peor-en-ejecucion-presupuestal-en-lo-que-va-del-2026/']],
      ['Una presa que no termina', 'En 2020 las rondas de Cerro Grande pedían revisar la presa La Huacatina, inconclusa tras 20 años. No hallamos su estado actual.', ['La República · 23/9/2020', 'https://larepublica.pe/sociedad/2020/09/23/la-libertad-obra-de-megaproyecto-de-irrigacion-esta-paralizada-lrnd']],
    ],
    ideas: [['Entrega pública de la gestión', 'Que la nueva municipalidad publique en enero sus obras, saldos y observaciones de control.', 'Qué recibe de la gestión que termina.'], ['Revisar los tres puentes', 'Visita técnica con las rondas y reparación a cargo del contratista cuando corresponda.', 'Si son seguros en la temporada de lluvias.'], ['Plan sencillo ante emergencias', 'Rutas, almacén y responsables por caserío, preparado con las rondas.', 'Qué caseríos quedan aislados.'], aguaPorLocalidad, ['La verdad sobre la presa', 'Reunir expediente, dinero gastado y obra faltante antes de prometer más.', 'Cuánta agua y tierra regaría de verdad.']],
  },
  250201: {
    nombre: 'Raymondi',
    intro: 'Raymondi reúne a la ciudad de Atalaya y a decenas de comunidades asháninkas, ashéninkas y yines. Las del Gran Pajonal, lejos de la capital, piden ser distrito.',
    dato: ['2 949', 'viviendas sin energía eléctrica, de un total de 9 552 · 2025'],
    hallazgos: [
      ['Gran Pajonal quiere ser distrito', 'En agosto de 2026 la Defensoría reunió al INEI con Oventeni y otras organizaciones para avanzar en el pedido.', ['Defensoría del Pueblo · Nota 476, 19/8/2026', 'https://www.defensoria.gob.pe/wp-content/uploads/2026/08/NP-476-2026.pdf']],
      ['Un hospital intercultural', 'El Hospital de Atalaya se inauguró en junio de 2023 con 32 camas, para unas 60 000 personas de cuatro distritos. No hallamos una evaluación reciente.', ['El Peruano · 21/6/2023', 'https://www.elperuano.pe/noticia/215892-inauguran-el-primer-hospital-intercultural']],
      ['Cacao que cuida el bosque', 'En Santa Clara de Raimondi, 35 familias producen chocolate y cacao en polvo y conservan más de 8 200 hectáreas.', ['Programa Bosques · 15/6/2026', 'https://www.gob.pe/institucion/bosques/noticias/1406472-atalaya-comunidades-nativas-presentan-resultados-de-produccion-sostenible-de-cacao-y-conservacion-de-mas-de-15-mil-hectareas-de-bosques']],
      ['Turismo en Sapani', 'La comunidad asháninka abrió en abril de 2026 una ruta de 3,7 kilómetros que beneficia a 65 familias.', ['Inforegión · 10/4/2026', 'https://inforegion.pe/ucayali-atalaya-inaugura-ruta-turistica-liderada-por-la-comunidad-ashaninka-sapani/']],
      ['Muchos fuera de la escuela', '5 883 de 19 450 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
    ],
    ideas: [['Servicios en Oventeni desde ahora', 'Una oficina municipal y presupuesto propio para el Gran Pajonal, sin esperar la ley.', 'Qué trámites obligan hoy a viajar hasta Atalaya.'], aguaPorLocalidad, ['Preguntar por el hospital', 'Encuesta a pacientes en su lengua: trato, intérpretes, traslado y medicinas.', 'Cuánto personal habla asháninka, ashéninka o yine.'], ['Vender juntos', 'Unir el cacao y el turismo de varias comunidades con una sola marca y cuentas claras.', 'Quién compra, a qué precio y cuánto queda en cada familia.'], ['Escuela cerca', 'Residencias, transporte por río y maestros bilingües donde falta secundaria.', 'En qué edad y comunidades se deja de estudiar.']],
  },
  160211: {
    nombre: 'Teniente César López Rojas',
    intro: 'El río Huallaga se ha llevado parte de Shucushyacu, la capital del distrito, y dos veces su plaza. Cualquier obra debe empezar por una pregunta: dónde es seguro vivir.',
    dato: ['1 205', 'viviendas sin red de agua ni pilón, de un total de 1 719 · 2025'],
    hallazgos: [
      ['El río se llevó la plaza', 'En septiembre de 2020 más de la mitad de la plaza cayó al Huallaga. La anterior ya había desaparecido.', ['Diario La Región · 10/9/2020', laRegion + 'barranco-destruye-plaza-principal-de-la-capital-del-distrito-de-teniente-cesar-lopez-rojas/']],
      ['Una mudanza pendiente', 'En 2017 el alcalde buscaba comprar 25 hectáreas para una nueva capital. No hallamos si se concretó.', ['Diario La Región · 30/3/2017', laRegion + 'capital-del-distrito-de-teniente-cesar-lopez-a-punto-de-desaparecer/']],
      ['Emergencia por lluvias', 'En julio de 2026 el distrito fue incluido en la emergencia por el riesgo asociado a El Niño.', ['Diario La Región · 3/7/2026', laRegion + 'declaran-estado-de-emergencia-en-30-distritos-de-loreto-por-riesgo-de-lluvias-asociadas-al-fenomeno-el-nino/']],
      ['Luz que falla', 'En abril de 2026 la población y Electro Oriente se reunieron para mejorar el servicio eléctrico.', ['Diario La Región · 15/4/2026', laRegion + 'electro-oriente-fortalece-dialogo-con-autoridades-y-poblacion-de-shucusyacu-para-mejorar-servicio-electrico/']],
      ['Mordeduras de serpiente', '14 casos hasta la semana 37 de 2026.', geresa],
    ],
    ideas: [['Decidir dónde vivir', 'Estudio de riesgo actualizado y asamblea antes de cualquier mudanza.', 'Cuánto avanza el río y si hay terreno seguro.'], ['Alerta temprana en el Huallaga', 'Vigías, radio y ruta de salida en cada localidad ribereña.', 'Qué pueblos se inundan primero.'], ['Suero contra serpientes', 'Suero disponible, frío seguro y bote listo en los puestos de salud.', 'Dónde ocurren los casos y cuánto demora el traslado.'], aguaPorLocalidad, banos],
  },
  210607: {
    nombre: 'Taraco',
    intro: 'Taraco vive a orillas del río Ramis, que inundó comunidades en 2025. De cada cien viviendas, 92 no tienen red de agua ni pilón, y casi la mitad del distrito saca agua de pozo.',
    dato: ['2 608', 'viviendas que se abastecen de pozo · 2025'],
    hallazgos: [
      ['Arsénico en los pozos de la zona', 'Un estudio de 2023 halló exceso de arsénico en 96 de 372 pozos de cuatro zonas de Puno; 45 estaban en la del Ramis. No da un resultado propio de Taraco.', ['Ciencia Latina · estudio de 372 pozos', 'https://ciencialatina.org/index.php/cienciala/article/download/27123/38128/']],
      ['El Ramis se desborda', 'En marzo de 2025 inundó la escuela primaria de Collana, viviendas y cultivos, y aisló a varios sectores.', ['Radio Onda Azul · 18/3/2025', oa + 'el-desborde-del-rio-ramis-inunda-un-centro-educativo-en-taraco-y-afecta-a-agricultores/']],
      ['Defensa sin terminar', 'En agosto de 2026 la comunidad vecina de Chucaripo pedía completar 300 a 400 metros de protección. El tramo también expone a Collana.', ['Radio Onda Azul · 29/8/2026', oa + 'pobladores-de-chucaripo-exige-culminar-defensas-riberenas-del-rio-ramis-ante-riesgo-de-nuevos-desbordes/']],
      ['Un centro de salud en obra', 'La región contrató su ampliación en febrero de 2025, por S/ 58,6 millones. El contrato vencía en marzo de 2026 y no hallamos el avance.', ['Mesa de Concertación · informe de integridad', 'https://intranet.mesadeconcertacion.org.pe/storage/documentos/2026-01-16/informe-de-integridad-estandar-3-y-9-modificado-23-diciembre-1-final.pdf']],
      ['Una escuela de los años 60', 'En julio de 2025 la escuela César Vallejo, con más de 500 estudiantes, pedía un local nuevo.', ['Radio Onda Azul · 31/7/2025', oa + 'retraso-en-obra-educativa-por-desidia-municipal-en-taraco/']],
    ],
    ideas: [['Analizar cada pozo', 'Medir arsénico y bacterias, marcar los pozos seguros y dar otra fuente a los demás.', 'Qué pozos se usan para beber.'], ['Terminar la defensa del Ramis', 'Pedido conjunto de Taraco y Samán, con metros, costo y fecha.', 'Qué tramos siguen abiertos antes de las lluvias.'], ['Vigilar el centro de salud', 'Avance, pagos y plazo publicados cada mes en la plaza y la radio.', 'Estado de la obra y personal previsto para atender.'], ['Agua para los mayores', 'Empezar por las casas de personas de 60 años o más, que son 2 957.', 'Quiénes viven solos y cargan agua.'], banos],
  },
  160803: {
    nombre: 'Teniente Manuel Clavero',
    intro: 'Teniente Manuel Clavero es un distrito de frontera sobre el Putumayo, con comunidades kichwas, secoyas y muruis. Vive entre la distancia y la presencia de grupos armados.',
    dato: ['310', 'viviendas sin energía eléctrica, de un total de 629 · 2025'],
    hallazgos: [
      ['Comer bien no es seguro', 'De 39 familias secoyas encuestadas, el 64 % dijo que sus alimentos nativos no alcanzan. Es una muestra pequeña.', ['Proyecto Putumayo-Içá · encuestas, 2026', 'https://cuencaputumayoica.com/wp-content/uploads/2026/06/Resultados-de-encuestas-de-Necesidades-basicas-Proyecto-GEF-Putumayo-Ica.docx.pdf']],
      ['Violencia en la frontera', 'En abril de 2026 se prorrogó la emergencia en la provincia. La prensa informó del hallazgo de seis extranjeros asesinados en Puerto Lupita.', ['La República · 2/4/2026', 'https://larepublica.pe/sociedad/2026/04/02/intensifican-operaciones-de-combate-contra-el-narcotrafico-y-mineria-ilegal-en-pataz-y-putumayo-operativos-hnews-147986']],
      ['Votar más lejos', 'Por seguridad, la ONPE retiró en abril de 2026 el local de votación de Nueva Angusilla y llevó las mesas a otro punto del distrito.', ['Diario La Región · 6/4/2026', laRegion + 'onpe-retira-cuatro-locales-de-votacion-en-loreto-por-riesgos-de-seguridad-en-zonas-de-frontera/']],
      ['Minería en el río', 'En diciembre de 2026 las fuerzas del orden inutilizaron una draga artesanal en Soplín Vargas, la primera en ese sector.', ['Desde Adentro · 14/12/2026', 'https://www.desdeadentro.pe/2026/12/interdiccion-draga-soplin-vargas/']],
      ['Menos malaria', '87 casos hasta la semana 37 de 2026. En el mismo periodo de 2025 fueron 401.', geresa],
      ['En bote a la escuela', 'En 2026 el servicio Movitambos incluyó a estudiantes de Nueva Angusilla, Soplín Vargas y Tres Fronteras.', ['Diario La Región · 21/3/2026', laRegion + 'implementan-servicio-fluvial-movitambos-para-trasladar-a-mas-de-300-estudiantes-en-comunidades-amazonicas/']],
    ],
    ideas: [['Chacra y pesca para comer', 'Semillas nativas, crianza de peces y huertos elegidos por cada comunidad.', 'Qué alimentos faltan y en qué meses.'], ['Protección sin exponer a nadie', 'Canal reservado para pedir ayuda, con la Defensoría y las federaciones.', 'Qué medidas consideran seguras las propias comunidades.'], aguaPorLocalidad, ['Bote escolar todo el año', 'Combustible y conductor asegurados desde marzo hasta diciembre.', 'Qué estudiantes siguen sin transporte.'], luzIdea],
  },
  160404: {
    nombre: 'San Pablo',
    intro: 'San Pablo, a orillas del Amazonas, cumplió cien años en 2026. Nació como colonia para personas con lepra, y su gente la convirtió en pueblo. Hallamos pocos documentos recientes sobre sus servicios: hacen falta voces locales.',
    dato: ['1 909', 'personas sin seguro de salud · 2025'],
    hallazgos: [
      ['Cien años de historia', 'En 1926 el Estado compró una hacienda azucarera para alojar a personas con lepra. De allí nació el pueblo, con sus escuelas y organizaciones.', ['Vicariato San José del Amazonas · 2/7/2026', 'https://www.sanjosedelamazonas.org/2026/07/02/san-pablo-cien-anos-de-vida-resiliencia-y-esperanza-1926-2026/']],
      ['Cacao en marcha', 'Dos proyectos públicos trabajan con cacao: uno con 182 familias de 10 comunidades y otro con unos 311 productores de 25 comunidades.', ['De Noticias Perú · 27/8/2026', 'https://denoticiasperu.com/cacao-amazonico-loreto-pebdicp-festival-cacao-2026/']],
      ['Menos malaria', '80 casos hasta la semana 37 de 2026. En el mismo periodo de 2025 fueron 237.', geresa],
      ['Uno de cada cuatro no estudia', '1 709 de 6 671 personas de 3 a 24 años no asisten a un centro educativo.', censo2025],
      ['Pueblo disperso', 'En 2017 la capital reunía a 3 137 de los 10 449 habitantes censados. El resto vivía en otras 40 localidades.', directorioNacional],
    ],
    ideas: [aguaPorLocalidad, ['Afiliar a quienes no tienen seguro', 'Jornadas por río con Reniec y el SIS, comunidad por comunidad.', 'Si falta el DNI, la información o el traslado.'], ['Cacao con comprador', 'Unir a los productores para vender juntos y negociar mejor precio.', 'Precio pagado hoy, calidad y costo del transporte.'], ['Memoria de San Pablo', 'Recoger la historia de las familias del antiguo leprosorio, contada por ellas.', 'Qué documentos y testimonios se están perdiendo.'], banos],
  },
  120608: {
    nombre: 'Río Tambo',
    intro: 'Río Tambo es un distrito extenso y mayoritariamente asháninka de la selva de Junín. En 2026 empezaron varias obras de agua y luz, y en octubre un incendio forestal golpeó a comunidades de Cutivireni.',
    dato: ['3 372', 'viviendas sin energía eléctrica, de un total de 11 271 · 2025'],
    hallazgos: [
      ['Luz para 42 localidades', 'En octubre de 2026 comenzó la obra eléctrica de la cuenca baja del Ene, para 8 540 personas.', ['El Peruano · 8/10/2026', 'https://elperuano.pe/noticia/306441-ministro-shinno-dio-inicio-a-obras-de-electrificacion-para-42-localidades-de-la-cuenca-del-ene']],
      ['Agua en Betania', 'En marzo de 2026 se inició un sistema de agua y 288 baños para 975 habitantes, por más de S/ 12 millones.', ['Perú Construye · 26/3/2026', 'https://peruconstruye.net/2026/03/26/satipo-proyecto-agua-saneamiento-ashaninka-betania/']],
      ['Quempiri y Yoyato', 'En mayo de 2026 se entregaron 131 viviendas en Quempiri y se inició una obra de agua y baños para 861 personas.', ['Perú Construye · 4/5/2026', 'https://peruconstruye.net/2026/05/04/junin-entregan-131-viviendas-wasiymi-y-colocan-primera-piedra-de-obra-de-agua-potable-y-saneamiento/']],
      ['Incendios en Cutivireni', 'La Defensoría contó 25 familias afectadas y unas 60 damnificadas, y advirtió que la zona no tiene bomberos especializados en incendios forestales.', ['Defensoría del Pueblo · Nota 639, octubre de 2026', 'https://www.defensoria.gob.pe/wp-content/uploads/2026/10/NP-639-026-DP.pdf.pdf']],
      ['Lengua asháninka', '20 347 personas declararon haber aprendido a hablar en asháninka.', censo2025],
    ],
    ideas: [['Obras que se terminan', 'Una página con avance, plazo y responsable de cada obra de agua y luz iniciada en 2026.', 'Avance real en Betania, Quempiri, Yoyato y las 42 localidades.'], ['Brigadas comunales contra incendios', 'Equipo, seguro y formación para brigadistas de cada cuenca.', 'Qué necesitan quienes combatieron el fuego en octubre.'], aguaPorLocalidad, ['Cuidar los sistemas de agua', 'Formar y pagar a los operadores de cada comunidad desde el inicio de la obra.', 'Cuota posible y repuestos disponibles cerca.'], ['Servicios en asháninka', 'Personal bilingüe o intérpretes pagados en salud, justicia y municipalidad.', 'En qué servicios faltan hoy.']],
  },
  210103: {
    nombre: 'Amantaní',
    intro: 'Amantaní es una isla quechua del lago Titicaca que recibe visitantes en casas de familias. Un análisis oficial encontró que el agua de dos de sus reservorios no tenía el cloro exigido.',
    dato: ['1 203', 'viviendas sin red de agua ni pilón, de un total de 1 440 · 2025'],
    hallazgos: [
      ['Agua sin cloro suficiente', 'En diciembre de 2024 la DIRESA tomó muestras en los reservorios de Pueblo Central y de Qeachi, en Sancayuni. Ninguno cumplía con el cloro residual.', diresaAmantani],
      ['La buena noticia: los metales', 'En esas dos muestras, el resto de lo analizado, incluidos los metales, cumplía con la norma.', diresaAmantani],
      ['El lago baja', 'Entre mayo y el 6 de octubre de 2026 el Titicaca perdió 53 centímetros. Se advirtieron dificultades para la agricultura y la navegación en las islas.', ['ProActivo · 6/10/2026', 'https://proactivo.com.pe/lago-titicaca-pierde-53-centimetros-de-nivel-y-aumenta-el-riesgo-de-sequia-en-puno/']],
      ['Basura en una isla', '1 342 de 1 498 hogares queman su basura.', censo2025],
      ['Población mayor', '800 de sus 3 387 habitantes tienen 60 años o más, y solo 593 son menores de 15.', censo2025],
    ],
    ideas: [['Clorar los reservorios', 'Dosificadores simples, un responsable pagado y registro visible de cada medición.', 'Si se corrigió después del análisis de 2024.'], ['Agua para el tiempo seco', 'Proteger los manantiales y guardar lluvia en los techos grandes.', 'Caudal de cada manantial en los meses secos.'], ['Basura que vuelve al puerto', 'Que cada visita saque sus residuos y que se composte lo orgánico.', 'Cuánta basura genera el turismo y quién puede recibirla.'], ['Turismo con reglas de la isla', 'Turnos y precios acordados por las comunidades, con cuentas públicas.', 'Cuánto queda hoy en las familias anfitrionas.'], ['Cuidado de los mayores', 'Visitas en quechua a quienes viven solos y traslado seguro por lago.', 'Cuántos son y cómo salen en una emergencia.']],
  },
  160205: {
    nombre: 'Jeberos',
    intro: 'Jeberos es la tierra del pueblo shiwilu, cuya lengua está en serio peligro de desaparecer. De cada cien viviendas, 97 no tienen red de agua ni pilón.',
    dato: ['1 101', 'viviendas sin red de agua ni pilón, de un total de 1 134 · 2025'],
    hallazgos: [
      ['Una lengua en riesgo', 'En el censo de 2017 solo 53 personas en todo el país declararon haber aprendido a hablar en shiwilu.', shiwilu],
      ['Un patrimonio vivo', 'En 2016 el Ministerio de Cultura la declaró Patrimonio Cultural. El pueblo creó antes un grupo de teatro con su tradición oral y una federación de comunidades.', shiwilu],
      ['Otras lenguas', '2 164 personas del distrito declararon una lengua originaria distinta de las más extendidas. El cuadro censal no indica cuál.', censo2025],
      ['Tos ferina y serpientes', '11 casos de tos ferina y 14 mordeduras de serpiente hasta la semana 37 de 2026.', geresa],
      ['Un centro de salud sin agua', 'En mayo de 2018 los pobladores denunciaron que el establecimiento no tenía agua ni equipos básicos. Es un dato antiguo: no conocemos la situación actual.', ['Diario La Región · 14/5/2018', 'https://diariolaregion.com/terrible-situacion-del-centro-de-salud-de-jeberos/']],
    ],
    ideas: [['Transmitir el shiwilu', 'Abuelas y abuelos hablantes, pagados como maestros, con grabaciones que queden en la comunidad.', 'Cuántos hablantes quedan y qué quieren hacer ellos.'], aguaPorLocalidad, ['Visita al centro de salud', 'Lista pública de agua, luz, equipos y personal, revisada con la población.', 'Qué cambió desde 2018.'], vacunas, luzIdea],
  },
  210107: {
    nombre: 'Coata',
    intro: 'Coata recibe en su río los desagües de Juliaca. Parte de su población depende de cisternas, y en 2026 seguía reclamando un nuevo puesto de salud.',
    dato: ['2 829', 'viviendas sin red de agua ni pilón · 2025'],
    hallazgos: [
      ['Un fallo por cumplir', 'En 2023 un juzgado ordenó dar agua apta a Coata, Huata, Capachica y Caracoto, y dejar de verter aguas servidas sin tratar.', ['Servindi · 24/10/2023', 'https://servindi.org/actualidad-noticias/24/10/2023/fallo-exige-detener-contaminacion-en-cuenca-de-coata']],
      ['Menos cisternas', 'En junio de 2025 un dirigente denunció que el reparto bajó de tres cisternas diarias a una y media, solo para personas empadronadas.', ['Radio Onda Azul · 5/6/2025', oa + 'denuncian-reduccion-en-la-entrega-de-agua-potable-mediante-cisterna-afectando-a-poblacion-del-distrito-de-coata/']],
      ['Proyecto ambiental detenido', 'En noviembre de 2026 un exdirigente denunció que se desactivó el proyecto de recuperación de la cuenca, de más de S/ 28 millones, pese a tener expediente.', ['Radio Onda Azul · 10/11/2026', oa + 'dirigentes-de-puno-cuestionan-trato-de-congresistas-y-exigen-transparencia-presupuestal-y-reactivacion-del-proyecto-ambiental-de-la-cuenca-coata/']],
      ['Puesto de salud y carretera', 'En junio de 2026 representantes de 11 comunidades exigieron plazos a la región para el nuevo establecimiento y la vía a Pusi.', ['Radio Onda Azul · 2/6/2026', oa + 'pobladores-de-coata-exigen-al-gobierno-regional-iniciar-construccion-del-puesto-de-salud-y-viabilizar-carretera-a-pusi/']],
      ['Escuelas sin agua', 'En marzo de 2026 una directora advirtió que varias escuelas empezarían el año sin agua potable.', ['Radio Onda Azul · 12/3/2026', oa + 'directora-de-escuela-rural-en-coata-advierte-problemas-de-agua-electricidad-y-alza-del-combustible/']],
      ['Agua para Carata', 'En noviembre de 2023 se puso la primera piedra de una obra de agua en Ángel Carata, con vigilancia de las rondas. No hallamos si terminó.', ['Radio Onda Azul · 17/11/2023', oa + 'rondas-campesinas-autoridades-y-dirigentes-de-coata-vigilaran-plazos-de-obra-de-saneamiento-basico/']],
    ],
    ideas: [['Cisternas para todas las familias', 'Padrón abierto, ruta y horario publicados, y escuelas primero.', 'Cuántas familias quedan fuera y cuántos litros recibe cada una.'], ['Tablero del fallo judicial', 'Junto con Caracoto, Huata y Capachica: cada orden, su responsable y lo cumplido.', 'Si la sentencia está firme y qué informes hay.'], ['Atención por metales pesados', 'Análisis, seguimiento médico y resultados entregados en privado a cada persona.', 'Cuántas personas fueron evaluadas y qué tratamiento reciben.'], ['Un plazo para el puesto de salud', 'Acta pública con la región: sí o no, fecha y presupuesto.', 'Estado del expediente técnico.'], ['Terminar el agua de Carata', 'Visita de las rondas y la JASS, y calendario para las comunidades que siguen.', 'Si la obra de 2023 funciona hoy.']],
  },
  160107: {
    nombre: 'Napo',
    intro: 'El distrito del Napo se organiza alrededor de Santa Clotilde, donde está el principal establecimiento de salud del río. Casi ocho de cada diez viviendas no tienen red de agua ni pilón, y más de la mitad no tiene baño.',
    dato: ['1 560', 'viviendas sin baño, de un total de 2 793 · 2025'],
    hallazgos: [
      ['Malaria', '469 casos hasta la semana 37 de 2026, frente a 565 en el mismo periodo de 2025. El distrito está en riesgo alto.', geresa],
      ['Dragas en el río', 'Un monitoreo satelital publicado en 2026 incluye al Napo entre los ríos de Loreto con dragas de minería ilegal. No da una cifra propia para el distrito.', dragasLoreto],
      ['Obras en la capital', 'En agosto de 2026 la región entregó más de 2 km de pistas y veredas en Santa Clotilde, por más de S/ 24 millones.', ['Diario La Región · 18/8/2026', 'https://diariolaregion.com/rene-chavez-cumple-con-santa-clotilde-y-entrega-obra-esperada-por-mas-de-70-anos/']],
      ['Historias clínicas digitales', 'En enero de 2025 la PUCP anunció un plan piloto en el hospital de Santa Clotilde que funciona sin internet. No hallamos sus resultados.', ['Justo Medio · 6/1/2025', 'https://justomedio.com/estudiantes-peruanos-desarrollan-sistema-digital-de-historias-clinicas-para-comunidades-rurales/']],
      ['Jóvenes que se organizan', 'En 2026 Santa Clotilde reunió a estudiantes de tres colegios en el primer congreso de jóvenes líderes napurunas.', ['Vicariato San José del Amazonas · 21/10/2026', 'https://www.sanjosedelamazonas.org/2026/10/21/1o-congreso-de-jovenes-lideres-napurunas-nuestra-identidad-nos-une-nuestro-liderazgo-nos-impulsa-y-nuestras-acciones-transforman/']],
    ],
    ideas: [aguaPorLocalidad, ['Análisis de mercurio', 'Medir agua, peces y personas en las comunidades cercanas a las dragas, y devolver los resultados en palabras claras.', 'Últimos estudios y qué laboratorio puede hacerlos.'], promotores, ['Invertir también fuera de la capital', 'Comparar en público cuánto se gasta en Santa Clotilde y cuánto en las otras 85 localidades.', 'Presupuesto ejecutado por localidad en los últimos cuatro años.'], banos],
  },
  160210: {
    nombre: 'Santa Cruz',
    intro: 'Santa Cruz vive a orillas del río Huallaga, en Alto Amazonas. De cada cien viviendas, 93 no tienen red de agua ni pilón, y casi la mitad no tiene luz.',
    dato: ['541', 'viviendas sin energía eléctrica, de un total de 1 137 · 2025'],
    hallazgos: [
      ['Tos ferina', '38 casos hasta la semana 37 de 2026. Es el sexto distrito de Loreto con más casos, pese a su poca población.', geresa],
      ['Expuesto a la crecida', 'En marzo de 2026 el Huallaga llegó al nivel de alerta roja en Yurimaguas. El Senamhi incluyó a Santa Cruz entre los centros poblados que podían afectarse.', ['Infobae · 22/3/2026', 'https://www.infobae.com/peru/2026/03/22/rio-huallaga-alcanza-nivel-critico-y-activa-alerta-roja-en-loreto-ocho-centros-poblados-en-riesgo-segun-el-senamhi/']],
      ['También falta agua en la sequía', 'En 2023 la Defensoría identificó comunidades del distrito aisladas y con falta de alimentos y agua potable.', ['Defensoría del Pueblo · Informe 227', 'https://www.defensoria.gob.pe/wp-content/uploads/2024/10/Informe-defensorial-n.%C2%B0-227-.pdf']],
      ['El sismo de 2019', 'El terremoto destruyó el puesto de salud de Huatapi y dañó la escuela y el puesto de Progreso. No hallamos si fueron reconstruidos.', sismo2019],
      ['Pueblo indígena', '805 personas declararon haber aprendido a hablar en una lengua originaria distinta de las más extendidas. El cuadro censal no indica cuál.', censo2025],
    ],
    ideas: [vacunas, ['Agua para crecida y sequía', 'Lluvia almacenada y pozos elevados que sirvan en las dos temporadas.', 'Qué comunidades se quedan sin agua y en qué meses.'], ['Revisar lo que dañó el sismo', 'Visita a Huatapi y Progreso, y lista pública de lo que falta reconstruir.', 'Estado actual de cada escuela y puesto de salud.'], ['Aviso de crecida', 'Radio comunal conectada con la estación de Yurimaguas y puntos altos acordados.', 'Cuántas horas tarda la crecida en llegar a cada caserío.'], luzIdea],
  },
  160605: {
    nombre: 'Sarayacu',
    intro: 'En Sarayacu el río Ucayali se lleva pueblos enteros. En 2025 la erosión dejó sin casa a cientos de personas en Juancito, su localidad más poblada según el censo de 2017.',
    dato: ['3 083', 'viviendas sin red de agua ni pilón · 2025'],
    hallazgos: [
      ['Juancito perdió sus casas', 'Hasta marzo de 2025, 930 personas habían perdido su vivienda por la erosión, según el centro regional de emergencias.', ['Andina · 22/3/2025', 'https://andina.pe/agencia/noticia-lluvias-loreto-suman-mas-20-mil-afectados-distritos-declarados-emergencia-1023256.aspx']],
      ['Lejos de la ayuda', 'Desde Iquitos hasta Juancito se tarda unas 20 horas en deslizador.', ['Canal N · 4/3/2025', 'https://canaln.pe/peru/300-casas-colapsan-crecida-rio-ucayali-n481303']],
      ['Reubicación en evaluación', 'En febrero de 2025 el alcalde dijo que buscaban alternativas para reubicar a las familias en riesgo, y que hacía falta mucha inversión. No hallamos un proyecto aprobado.', ['Exitosa · 9/2/2025', 'https://www.exitosanoticias.pe/exitosa-peru/loreto-erosion-terrenos-desborde-rio-ucayali-destruye-47-viviendas-san-juancito-n144812']],
      ['Deforestación en Tierra Blanca', 'En marzo de 2025 se informó que la fiscalía ambiental investigaba el desbosque en tres colonias menonitas de la zona. No conocemos una sentencia.', ['Resumen Latinoamericano · 21/3/2025', 'https://www.resumenlatinoamericano.org/2025/03/21/peru-menonitas-el-desafio-pendiente-de-autoridades/']],
      ['Miles sin estudiar', '2 353 de 7 640 personas de 3 a 24 años no asisten a un centro educativo: casi una de cada tres.', censo2025],
    ],
    ideas: [['Reubicación decidida por Juancito', 'Terreno seguro elegido con las familias, con agua, escuela y títulos antes de mudarse.', 'Avance del río cada año y dónde viven hoy los damnificados.'], ['Mapa de pueblos en riesgo', 'Medir la orilla después de cada creciente y avisar a tiempo.', 'Qué otras localidades pierden terreno.'], aguaPorLocalidad, ['Reglas claras para el bosque', 'Aplicar la misma ley a todos y publicar los permisos de cambio de uso.', 'Qué autorizaciones existen y cómo van las investigaciones.'], ['Volver a estudiar', 'Buscar casa por casa a quienes dejaron la escuela y ofrecer horarios y transporte posibles.', 'Por qué dejaron de ir y en qué localidades.']],
  },
  170202: {
    nombre: 'Fitzcarrald',
    intro: 'Fitzcarrald tiene poco más de 1 200 habitantes en 11 localidades, varias dentro del Parque Nacional del Manu. Una emergencia médica en Yomibato puede exigir más de una semana de viaje.',
    dato: ['145', 'viviendas sin energía eléctrica, de un total de 353 · 2025'],
    hallazgos: [
      ['Una emergencia sin salida rápida', 'En agosto de 2024 murió un bebé en Yomibato, y su hermana fue evacuada en helicóptero días después. Por río, con poca agua, el viaje puede pasar de una semana.', yomibato],
      ['Dos trabajadores de salud', 'En ese momento Yomibato, con más de 500 habitantes según la nota, no tenía médico: atendían un licenciado y un técnico en enfermería.', yomibato],
      ['Un plan hasta 2040', 'En 2026 un taller en Boca Manu reunió a comunidades y autoridades para definir prioridades, con dos intérpretes matsigenkas.', planManu],
      ['Vecinos en aislamiento', 'Los mashco piro viven en la zona y aparecen con regularidad junto al río Manu. El puesto Nomole, del Ministerio de Cultura y Fenamad, busca evitar conflictos.', ['La Nación · 3/11/2025', 'https://www.lanacion.com.ar/el-mundo/la-lucha-para-proteger-a-los-mashco-piro-la-tribu-aislada-en-la-amazonia-de-peru-nid03112025/']],
      ['Una carretera discutida', 'En 2023 el Congreso impulsó una vía de Boca Manu a Boca Colorado. La SPDA advirtió riesgos para seis comunidades y para pueblos en aislamiento. No conocemos su estado actual.', ['Inforegión · 25/11/2023', 'https://inforegion.pe/madre-de-dios-carretera-afectara-pueblos-en-aislamiento-comunidades-nativas-y-areas-naturales-protegidas/']],
    ],
    ideas: [['Evacuación acordada de antemano', 'Un convenio escrito con salud y Fuerzas Armadas que diga quién autoriza el vuelo y en cuánto tiempo.', 'Cuántas emergencias hubo y cuánto tardó cada una.'], ['Nutrición infantil en las cabeceras', 'Controles y alimentos acordados con las familias matsigenkas, en su lengua.', 'Cuántos niños tienen bajo peso en cada comunidad.'], ['No contacto, sin excepciones', 'Personal, radio y vacunas al día para los puestos y las comunidades vecinas a los mashco piro.', 'Qué puestos funcionan y con cuántas personas.'], ['Luz y agua a pequeña escala', 'Sistemas solares y de agua que cada comunidad pueda mantener.', 'Reglas del parque y repuestos disponibles.'], ['Cumplir el plan de 2040', 'Publicar cada año qué prioridad de cada comunidad recibió presupuesto.', 'Versión aprobada del plan y sus proyectos.']],
  },
  160106: {
    nombre: 'Mazán',
    intro: 'En Mazán la malaria bajó mucho en 2026, pero las dragas se multiplicaron en su río. En enero, alimentos para más de 600 niños y adultos mayores seguían guardados sin repartir.',
    dato: ['1 900', 'viviendas sin red de agua ni pilón · 2025'],
    hallazgos: [
      ['Alimentos que no llegaron', 'La Contraloría halló unas 2 000 latas de leche y 600 kilos de mezcla de cereales sin distribuir desde diciembre de 2025, en condiciones de almacenamiento inadecuadas.', contraloriaMazan],
      ['Fallas en un colegio nuevo', 'En el inicial 334 Arriba Perú, con más de S/ 6 millones de inversión, encontró pisos dañados por humedad y polillas en las puertas.', contraloriaMazan],
      ['Un centro de salud en un hotel', 'En 2023 el establecimiento funcionaba en un hospedaje municipal. Se anunció un proyecto de S/ 37 millones a cargo de la región; no hallamos su avance.', ['Congreso · 19/7/2023', 'https://comunicaciones.congreso.gob.pe/noticias/mesa-de-trabajo-analiza-problematicas-sociales-en-el-distrito-de-mazan-loreto']],
      ['Más dragas en 2026', 'De las 72 detecciones satelitales de dragas en el río Mazán desde 2021, 55 son de 2026.', ['Conservación Amazónica · 21/9/2026', 'https://acca.org.pe/en/loreto-suma-263-nuevas-concesiones-mineras-en-2026-mientras-aumenta-la-presion-sobre-sus-rios/']],
      ['Menos malaria', '159 casos hasta la semana 37 de 2026. En el mismo periodo de 2025 fueron 524.', geresa],
      ['Concesión eléctrica', 'En marzo de 2026 el Estado otorgó una concesión rural para distribuir electricidad en el centro poblado Mazán.', ['Rubén Félix, con la RD 0034-2026-MINEM/DGE · 1/5/2026', 'https://rubenfelix.ing/2026/05/01/concesion-electrica-rural-esde-selva-mazan-loreto/']],
    ],
    ideas: [['Calendario del Vaso de Leche', 'Publicar entregas por comité y planificar los viajes según el nivel del río.', 'Si los 36 comités ya recibieron lo pendiente.'], ['Seguimiento al centro de salud', 'Expediente, terreno y cronograma a la vista, con visita pública cada tres meses.', 'En qué etapa está el proyecto anunciado en 2023.'], ['Vigilar el río Mazán', 'Aviso rápido de dragas a la autoridad, sin exponer a los vecinos.', 'Qué respuesta tuvieron las alertas de 2026.'], ['No bajar la guardia con la malaria', 'Mantener pruebas y promotores aunque haya menos casos.', 'Qué explica la bajada y si se detectan todos los casos.'], aguaPorLocalidad],
  },
  250204: {
    nombre: 'Yurúa',
    intro: 'Yurúa, en la frontera con Brasil, tiene menos de dos mil habitantes y seis pueblos indígenas. Para llegar a Pucallpa se depende del avión, y una emergencia médica puede esperar días.',
    dato: ['252', 'viviendas sin energía eléctrica, de un total de 499 · 2025'],
    hallazgos: [
      ['Cuatro establecimientos de salud', 'El principal está en Puerto Breu, sin laboratorio y con dos médicos recién titulados que rotan al terminar su servicio. Los otros están en Sawawo, Dulce Gloria y Paititi.', fronteraYurua],
      ['Traslados que tardan', 'Los pacientes graves deben ir en avión a Pucallpa y muchas veces esperan varios días. Cuando llueve, el barro cierra la pista.', fronteraYurua],
      ['Tres horas de luz', 'En setiembre de 2026 se informó que Puerto Breu tenía electricidad solo de 6 a 9 de la noche.', fronteraYurua],
      ['La carretera divide opiniones', 'Una ley de diciembre de 2025 habilitó la vía Nueva Italia - Puerto Breu. Una comisión de 28 territorios indígenas de Perú y Brasil había pedido no construirla y denunció narcotráfico en la ruta.', fronteraYurua],
      ['Una alerta que resultó falsa', 'En agosto de 2026 se anunció el asesinato de un líder de Onconashari. Una comisión indígena fue hasta la zona y comprobó que estaba vivo. Las organizaciones mantienen su denuncia de amenazas.', ['La República · 26/8/2026', 'https://larepublica.pe/politica/2026/08/26/lider-asheninka-dado-por-muerto-reaparecio-en-su-comunidad-defensores-ambientales-hnews-1140880']],
      ['Guardia indígena', 'Una asociación que reúne a 13 comunidades creó en noviembre de 2025 una guardia para cuidar su territorio.', fronteraYurua],
    ],
    ideas: [['Traslado médico con plazo', 'Un protocolo que fije cuántas horas puede tardar cada autorización y quién responde.', 'Cuántos traslados hubo este año y cuánto esperó cada paciente.'], ['Luz primero para la salud', 'Paneles y baterías en los cuatro establecimientos, y luego en escuelas y viviendas.', 'Qué equipos existen y quién los mantiene.'], ['Salud mental y consumo de drogas', 'Recuperar la plaza de psicología y formar promotores de cada pueblo, sin castigar a los jóvenes.', 'Cuántas familias piden ayuda, preguntado con reserva.'], ['Decidir la carretera con información', 'Consulta con las comunidades sobre sus efectos y sobre las alternativas aéreas y fluviales.', 'Estado real de la obra, estudio ambiental y controles previstos.'], aguaPorLocalidad],
  },
  160403: {
    nombre: 'Yavarí',
    intro: 'Yavarí está en la triple frontera con Brasil y Colombia. Los casos de malaria bajaron a la mitad en un año, pero siguen siendo muchos, y casi tres de cada cuatro viviendas no tienen red de agua ni pilón.',
    dato: ['963', 'casos de malaria · enero a setiembre 2026'],
    hallazgos: [
      ['Malaria a la mitad, aún grave', '963 casos hasta la semana 37 de 2026, frente a 1 929 en el mismo periodo de 2025. El distrito sigue en riesgo muy alto.', geresa],
      ['Ticunas piden protección', 'Pobladores de Bellavista Callarú denunciaron que grupos criminales los presionan para sembrar coca. El Ministerio Público recogió sus testimonios en junio de 2026.', callaru],
      ['Quieren dejar la coca', 'Según el fiscal que los escuchó, los pobladores rechazan seguir con esos cultivos. Piden otras formas de ganarse la vida y ofrecieron terrenos para una presencia policial permanente.', callaru],
      ['Centro de salud con paneles', 'En diciembre de 2023 se informó la instalación de paneles solares en el centro de salud de Islandia, que antes no podía atender de noche. No conocemos su estado actual.', ['Socios En Salud · 21/12/2023', 'https://sociosensalud.org.pe/en/noticias/iceland-health-center-now-has-electricity-supply-after-implementation-solar-panels']],
      ['Un distrito que se dividió', 'En julio de 2025 se creó Santa Rosa de Loreto con territorio de Yavarí. Las comparaciones con años anteriores deben hacerse con cuidado.', ['El Peruano · Ley 32403, 3/7/2025', 'https://busquedas.elperuano.pe/dispositivo/NL/2415565-1']],
    ],
    ideas: [promotores, ['Ingresos distintos a la coca', 'Empezar con lo que cada comunidad ya produce y con comprador asegurado antes de sembrar.', 'Precios, transporte y qué familias quieren participar sin exponerse.'], ['Protección acordada', 'Presencia estable del Estado definida con las comunidades, con un canal seguro para denunciar.', 'Qué riesgos corre quien denuncia y qué medidas de protección ya existen.'], ['Agua para pueblos inundables', 'Plantas pequeñas o lluvia almacenada, elevadas sobre la crecida.', 'Altura de la inundación y calidad del agua en cada localidad.'], ['Revisar los paneles de Islandia', 'Comprobar baterías y dejar un presupuesto anual de mantenimiento.', 'Si hoy el centro atiende de noche.']],
  },
  140202: {
    nombre: 'Cañaris',
    intro: 'Cañaris, o Kañaris, es un distrito quechua de la sierra de Lambayeque. En Mamagpampa se pagó casi todo el presupuesto de un puesto de salud que quedó a menos de la mitad.',
    dato: ['2 504', 'viviendas sin red de agua ni pilón · 2025'],
    hallazgos: [
      ['Un puesto pagado y sin terminar', 'La Contraloría informó que se desembolsó el 97,49 % de los S/ 5,8 millones, pero la obra avanzó 47,29 %. Está parada desde noviembre de 2023.', mamagpampa],
      ['Equipos que no llegaron', 'También identificó cerca de S/ 1 millón pagado por equipamiento médico no entregado. El contrato se resolvió en febrero de 2025.', mamagpampa],
      ['Atención en un local precario', 'Más de 1 100 personas de Mamagpampa se atienden en ambientes de adobe y material prefabricado.', mamagpampa],
      ['Caminos en marcha', 'En setiembre de 2026 el proyecto Olmos Tinajones y la municipalidad firmaron un convenio para el camino Yerma - Faiquepampa.', ['PEOT · 21/9/2026', 'https://www.gob.pe/institucion/peot/noticias/1446849-peot-y-municipalidad-de-kanaris-firman-convenio-para-mejorar-la-transitabilidad-vial-en-tramo-yerma-faiquepampa']],
      ['Deslizamientos que aíslan', 'Un análisis regional ubica a Cañaris, Incahuasi y Salas entre las zonas de Lambayeque con más deslizamientos repetidos.', ['GORE Lambayeque, Profonanpe y MINAM · 2026', 'https://sinia.minam.gob.pe/sites/default/files/archivos/public/docs/Riesgos%20clim%C3%A1ticos%20en%20Lambayeque%20hallazgos.pdf']],
      ['Lengua quechua', '8 022 personas declararon haber aprendido a hablar en quechua.', censo2025],
    ],
    ideas: [['Terminar el puesto de Mamagpampa', 'Peritaje de lo construido, expediente del saldo y avance publicado cada mes.', 'Qué parte puede aprovecharse y cómo va la recuperación del dinero pagado.'], ['Vigilancia comunal de obras', 'Un comité elegido que revise avance y pagos antes de cada desembolso.', 'Qué otras obras están paradas en el distrito.'], aguaPorLocalidad, ['Caminos antes de las lluvias', 'Limpiar cunetas y vigilar los puntos de deslizamiento con cada comunidad.', 'Qué tramos se cortan cada año y a quién aíslan.'], ['Atención en quechua', 'Personal de salud que hable quechua o intérpretes locales pagados.', 'Cuántos trabajadores de salud lo hablan hoy.']],
  },
  211104: {
    nombre: 'Caracoto',
    intro: 'Caracoto está junto a Juliaca, y aun así 94 de cada 100 viviendas no tienen red de agua ni pilón. Sus pobladores viven en una cuenca contaminada por las aguas servidas de la ciudad.',
    dato: ['3 966', 'viviendas sin red de agua ni pilón · 2025'],
    hallazgos: [
      ['Un fallo a favor de la población', 'En 2023 un juzgado de Juliaca ordenó dar agua apta a Coata, Huata, Capachica y Caracoto, y dejar de verter aguas servidas sin tratar. No hallamos cuánto se ha cumplido.', ['Servindi · 24/10/2023', 'https://servindi.org/actualidad-noticias/24/10/2023/fallo-exige-detener-contaminacion-en-cuenca-de-coata']],
      ['Cisternas que dejaron de llegar', 'En marzo de 2021 los dirigentes denunciaron que el reparto de agua se cortó al terminar la emergencia. También señalaron metales pesados en los pozos.', ['La República · 6/3/2021', 'https://larepublica.pe/sociedad/2021/03/07/puno-afectados-por-contaminacion-del-rio-coata-ya-no-reciben-agua-de-cisternas-lrsd']],
      ['Convenio de saneamiento', 'En julio de 2025 la municipalidad, la región y la empresa Calcesur firmaron un convenio de obras por impuestos. No hallamos si la obra empezó.', ['Radio Onda Azul · 18/7/2025', 'https://radioondaazul.com/caracoto-esperan-ejecucion-de-obra-de-saneamiento-basico-tras-firma-de-convenio/']],
      ['Relleno sanitario suspendido', 'En 2022 el alcalde informó que el proyecto en San Francisco de Buena Vista se detuvo por el hallazgo de restos arqueológicos.', ['Radio Onda Azul · 10/6/2022', 'https://radioondaazul.com/debido-al-hallazgo-de-restos-arqueologicos-suspendieron-proyecto-de-relleno-sanitario-en-caracoto/']],
      ['Límites con Juliaca', 'En abril de 2022 un regidor reclamó que la demarcación seguía detenida en el Gobierno Regional. No conocemos su estado actual.', ['Radio Onda Azul · 20/4/2022', 'https://radioondaazul.com/delimitacion-territorial-entre-juliaca-y-caracoto-paralizado-por-constante-cambio-de-gerentes-en-gore-puno/']],
    ],
    ideas: [['Tablero del fallo judicial', 'Una lista pública de cada orden, su responsable, su plazo y lo cumplido.', 'Si la sentencia está firme y qué informes hay en el juzgado.'], ['Agua segura mientras llega la red', 'Reparto estable y análisis de los pozos, con resultados entregados a cada familia.', 'Qué pozos tienen metales: hervir el agua no los elimina.'], ['Seguimiento al convenio de 2025', 'Publicar expediente, cronograma y qué barrios y comunidades incluye.', 'Si cubre las zonas rurales o solo la capital.'], ['Baños que no contaminen los pozos', 'Priorizar las viviendas donde el pozo de agua está cerca del pozo ciego.', 'Altura del agua subterránea y zonas que se inundan.'], ['Acuerdo de basura con Juliaca', 'Un sitio técnicamente apto, aceptado por la población y con control.', 'Qué alternativas se estudiaron después de 2022.']],
  },
  210407: {
    nombre: 'Zepita',
    intro: 'Zepita, distrito aimara junto al lago Titicaca, estrenó centro de salud en 2026. Su población recibe agua unas dos horas al día, según reconoció el propio alcalde.',
    dato: ['5 289', 'viviendas sin baño, de un total de 12 784 · 2025'],
    hallazgos: [
      ['Dos horas de agua al día', 'El alcalde lo reconoció en octubre de 2026. El proyecto de agua y alcantarillado sigue pendiente por problemas de propiedad de los terrenos.', balanceZepita],
      ['Nuevo centro de salud', 'Se inauguró a mediados de 2026. El de Camiraya Molino, que la red de salud considera prioritario, seguía en etapa de proyecto.', ['Radio Onda Azul · 1/8/2026', 'https://radioondaazul.com/tras-inauguracion-del-centro-de-salud-del-distrito-de-zepita-piden-acelerar-la-construccion-del-establecimiento-de-camiraya-molino/']],
      ['Sicuyani: obra con contrato terminado', 'El Estado contrató agua y baños para dos sectores en 2017 y terminó el contrato en 2019 por incumplimientos. En enero de 2024 seguía tramitando lo que faltaba construir.', ['PNSR · RD 009-2024', 'https://cdn.www.gob.pe/uploads/document/file/5703006/5063107-resolucion-directoral-n-009-2024-r-r-r-r.pdf']],
      ['Granizada de abril de 2026', 'Dañó cebada, avena y quinua en Vilacaya y San Pedro, e inundó el patio de una escuela.', ['Radio Onda Azul · 20/4/2026', 'https://radioondaazul.com/fuertes-granizadas-afectaron-cultivos-vias-y-una-institucion-educativa-en-el-distrito-de-zepita/']],
      ['Un distrito que envejece', '4 979 de sus 21 577 habitantes tienen 60 años o más, y 18 838 personas declararon haber aprendido a hablar en aimara.', censo2025],
    ],
    ideas: [['Resolver primero los terrenos del agua', 'Publicar qué predios faltan sanear y acordar un plazo con sus dueños.', 'Estado del expediente de saldos y situación de cada predio.'], ['Más horas con la red actual', 'Buscar fugas y medir cuánta agua entra y cuánta se pierde.', 'Caudal de la fuente y barrios con menos horas.'], ['Terminar Sicuyani', 'Visita con la comunidad y calendario público del saldo de obra.', 'Si se terminó después de la resolución de 2024.'], ['Salud cerca de las personas mayores', 'Visitas en aimara a quienes viven solos o lejos del nuevo centro.', 'Dónde viven y quién los acompaña.'], ['Baños con mantenimiento', 'Empezar por las viviendas ocupadas todo el año y cercanas al lago.', 'Cuántas viviendas se usan solo por temporadas.']],
  },
  160304: {
    nombre: 'Trompeteros',
    intro: 'Trompeteros vive junto al río Corrientes, en una zona petrolera donde hay comunidades achuar. Tiene una de las tasas de malaria más altas de Loreto, y solo 425 de sus 2 253 viviendas usan red pública o pilón.',
    dato: ['2 109', 'casos de malaria · enero a setiembre 2026'],
    hallazgos: [
      ['Malaria', '2 109 casos hasta la semana 37 de 2026, 467 de ellos de falciparum. Son menos que en 2025, pero el distrito sigue en riesgo muy alto.', geresa],
      ['Tos ferina', '43 casos hasta la semana 37 de 2026. Es el quinto distrito con más casos de la región.', geresa],
      ['Un operativo con un fallecido', 'En abril de 2026 un policía murió y varias personas resultaron heridas en un operativo para liberar embarcaciones con petróleo retenidas en Providencia.', ['La República · 28/4/2026', 'https://larepublica.pe/sociedad/2026/04/27/loreto-policia-fallece-durante-operativo-para-liberar-barcazas-retenidas-por-comunidad-indigena-851391']],
      ['Comunidades que se deslindaron', 'Comunidades achuar de Trompeteros rechazaron la retención. No corresponde atribuir el hecho a todo un pueblo.', ['El Búho · abril de 2026', 'https://elbuho.pe/?p=420724']],
      ['Pucacuro pidió personal médico', 'En agosto de 2021 la comunidad denunció que su puesto, que atiende a varias comunidades, no tenía médico. No conocemos la situación actual.', ['PUINAMUDT · 20/8/2021', 'https://observatoriopetrolero.org/mala-gestion-en-la-micro-red-del-distrito-trompeteros-genera-alarma-en-comunidad/']],
      electrificacion,
    ],
    ideas: [promotores, ['Personal de salud a la vista de todos', 'Publicar cada mes quién atiende en cada puesto y avisar cuando una plaza queda vacía.', 'Plazas cubiertas hoy en Pucacuro y los demás puestos.'], aguaPorLocalidad, vacunas, ['Diálogo antes de la próxima crisis', 'Una mesa con comunidades, empresa y Estado, con acuerdos públicos y plazos.', 'Qué compromisos siguen pendientes y quién representa a cada comunidad.']],
  },
  210404: {
    nombre: 'Kelluyo',
    intro: 'En Kelluyo, distrito aimara de la frontera con Bolivia, 60 de cada 100 viviendas no tienen red de agua ni pilón. Su nuevo centro de salud se gestiona desde 2022.',
    dato: ['2 005', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Un centro de salud en espera', 'En octubre de 2025 el alcalde denunció que el expediente técnico no estaba aprobado, pese a que debía entregarse en setiembre. No hallamos si ya se aprobó.', ondaAzul],
      ['El terreno está listo', 'Según el alcalde, la municipalidad ya entregó un terreno saneado y la obra costaría S/ 30 millones. El expediente depende del Gobierno Regional.', ondaAzul],
      ['Carretera a Pisacoma', 'En julio de 2019 se inició el tramo II, de más de 27 km y S/ 42 millones, con un plazo de 12 meses. En abril de 2022 todavía se informaba que estaba en ejecución.', ['Radio Onda Azul · 22/4/2022', 'https://radioondaazul.com/exigen-a-la-contraloria-los-resultados-de-la-intervencion-a-la-obra-del-primer-tramo-de-la-carretera-desaguadero-a-kelluyo/']],
      ['Basura sin recojo', '5 115 de 6 613 hogares queman su basura.', censo2025],
      ['Lengua aimara', '8 468 personas aprendieron a hablar en aimara. La atención y los avisos públicos deben darse también en esa lengua.', censo2025],
    ],
    ideas: [['Calendario público del centro de salud', 'Publicar en qué paso está el expediente, quién lo tiene y qué falta.', 'Estado actual del expediente en el Gobierno Regional de Puno.'], aguaPorLocalidad, ['Recojo por rutas', 'Empezar por los centros poblados más grandes y las ferias, y separar los residuos orgánicos.', 'Cuánta basura se genera y dónde puede disponerse legalmente.'], ['Mapa de viviendas sin luz', 'Separar las que pueden conectarse a la red de las que necesitan paneles.', 'Cuántas están ocupadas todo el año.'], ['Baños con mantenimiento', 'Mejorar primero los pozos cercanos a las fuentes de agua.', 'Profundidad del agua subterránea y estado de los 2 074 pozos ciegos.']],
  },
  211203: {
    nombre: 'Limbani',
    intro: 'Limbani es un distrito quechua de la provincia de Sandia, con 90 localidades entre la altura y la ceja de selva. Hallamos pocos documentos recientes sobre él: este perfil es un punto de partida, y necesita sobre todo voces locales.',
    dato: ['440', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Límites en disputa con Coasa', 'La Defensoría informó que un enfrentamiento del 29 de noviembre de 2023 dejó una persona fallecida y varias heridas. En marzo de 2024 se acordó crear una mesa de diálogo.', ['Defensoría del Pueblo · Reporte 241, marzo de 2024', 'https://www.defensoria.gob.pe/wp-content/uploads/2024/04/ReporteConflictos_marzo2024.pdf']],
      ['Minería ilegal como trasfondo', 'En la reunión del 26 de marzo de 2024 las partes dijeron que la disputa tendría detrás la minería ilegal. Es una afirmación de los participantes.', ['Defensoría del Pueblo · Reporte 241, marzo de 2024', 'https://www.defensoria.gob.pe/wp-content/uploads/2024/04/ReporteConflictos_marzo2024.pdf']],
      ['Puentes por renovar', 'En 2025 el Gobierno Regional dio conformidad ambiental a la renovación de los puentes San Miguel, en Huancasayani Bellavista, y Chamacani I. No hallamos si las obras se hicieron.', ['SINIA · Resolución 052-2025', 'https://sinia.minam.gob.pe/normas/conformidad-fitsa-ioarr-renovacion-puente-ella-camino-vecinal-pu-578']],
      ['La provincia puede quedar aislada', 'En marzo de 2025 las lluvias cortaron la vía nacional a Sandia en Huayllabamba. Es un dato provincial.', ['La República · 5/3/2025', 'https://larepublica.pe/sociedad/2025/03/05/poblaciones-aisladas-tras-colapso-de-puentes-y-carreteras-por-intensas-lluvias-en-puno-409515']],
      ['Pueblo disperso', 'Limbani, la capital, reunía en 2017 a 1 497 de los 2 970 habitantes censados. El resto vivía en otras 89 localidades.', directorioNacional],
    ],
    ideas: [aguaPorLocalidad, ['Estado de los puentes y trochas', 'Revisar cada paso antes de la temporada de lluvias y publicar el resultado.', 'Si se renovaron San Miguel y Chamacani I.'], ['Plan para quedar aislados', 'Reservas de medicinas, combustible y alimentos, con una radio que funcione.', 'Cuántos días dura un corte de vía y qué localidades quedan sin salida.'], ['Diálogo por los límites', 'Retomar la mesa con Coasa, la región y la PCM, sin violencia.', 'Qué ocurrió con la mesa acordada en 2024.'], ['Atención en quechua', '3 013 personas aprendieron a hablar en quechua: salud y trámites deben darse en su lengua.', 'Cuántos trabajadores públicos del distrito hablan quechua.']],
  },
  160105: {
    nombre: 'Las Amazonas',
    intro: 'En abril de 2026 un derrame de petróleo contaminó el río Amazonas y la zona de Yanashi, la localidad más poblada del distrito. Casi nueve de cada diez viviendas no tienen red de agua ni pilón, así que un río contaminado deja a las familias sin alternativa.',
    dato: ['1 527', 'viviendas sin red de agua ni pilón · 2025'],
    hallazgos: [
      ['Derrame de abril de 2026', 'Una embarcación que transportaba crudo del Lote 95 tuvo un accidente cerca de la boca del Napo. La primera versión habló de unos 200 galones, cifra sin confirmar.', ['Vicariato San José del Amazonas · 13/4/2026', 'https://www.sanjosedelamazonas.org/2026/04/13/derrame-de-petroleo-en-el-rio-amazonas/']],
      ['Dos informes que no coincidían', 'La ANA encontró hidrocarburos en el agua, mientras que un primer informe de salud ambiental decía que no había contaminación. La diferencia indignó a la población.', ['Diario La Región · 16/6/2026', 'https://diariolaregion.com/por-controversia-generada-desde-los-informes-de-ana-y-la-direccion-de-salud-ambiental-prefecta-de-loreto-convoco-a-una-reunion/']],
      ['Reparación en disputa', 'En agosto de 2026 los pobladores reclamaban alimentos e indemnizaciones para más de mil familias. La empresa decía que cumplía y que faltaba el empadronamiento.', ['Diario La Región · 13/8/2026', 'https://diariolaregion.com/poblacion-de-yanashi-nuevamente-muestra-la-intencion-de-cerrar-el-rio-amazonas/']],
      ['Un proyecto de agua de 2020', 'La ANA autorizó a la municipalidad obras de agua para Apayacu, Yanayacu, Sabalillo y Cuzco, con plazo de dos años. No hallamos si se construyeron.', ['ANA · RA 174-2020', 'https://www.ana.gob.pe/sites/default/files/normatividad/files/36-RA-0174-2020-06.pdf']],
      ['Malaria baja', '46 casos hasta la semana 37 de 2026, menos que en el mismo periodo de 2025.', geresa],
    ],
    ideas: [['Un solo resultado sobre el agua', 'Muestreo conjunto de ANA, salud y la comunidad, publicado por punto y fecha.', 'Últimos análisis y si hoy se recomienda usar el agua.'], ['Agua que no dependa del río', 'Comparar pozo protegido, lluvia almacenada y plantas pequeñas para Yanashi, Orán y Francisco de Orellana.', 'Calidad del agua subterránea y costo de operación.'], ['Padrón público de afectados', 'Lista acordada por comunidad, con entregas y pendientes, sin exponer datos personales.', 'Qué se pactó con la empresa y quién lo verifica.'], ['Aclarar el proyecto de 2020', 'Visitar las cuatro comunidades y publicar qué se hizo.', 'Expediente, presupuesto y estado de las obras.'], banos],
  },
  160110: {
    nombre: 'Torres Causana',
    intro: 'Torres Causana está en el Alto Napo, en la frontera con Ecuador, y es mayoritariamente kichwa. Siete de sus escuelas ya tienen paneles solares, agua bombeada y baños: una experiencia local para aprender y extender.',
    dato: ['964', 'viviendas sin baño, de un total de 1 161 · 2025'],
    hallazgos: [
      ['Siete escuelas con luz y baños', 'Un proyecto educativo instaló paneles solares y reparó los servicios higiénicos en siete escuelas. Una visita de fines de 2024 los encontró limpios y en uso.', altoNapo],
      ['Por qué funcionó', 'Autoridades y familias participaron desde el diagnóstico, y las asociaciones de padres cuidan los baños en vacaciones.', altoNapo],
      ['Baños: no basta construir', 'La evaluación advierte que muchas familias no quieren baños cerca de la vivienda, porque contradicen sus prácticas. Hay que conversar antes de diseñar.', altoNapo],
      ['Clases perdidas', 'El mismo informe describe inasistencia de profesores y pérdida importante de días de clase.', altoNapo],
      ['Derrames que llegan desde Ecuador', 'En noviembre de 2025 un representante vecinal alertó de un derrame río arriba. Pidió proteger a 410 pobladores de Cabo Pantoja que toman agua del Napo.', ['Rotafono de RPP · 12/11/2025', 'https://rotafono.pe/emergencias/loreto-pobladores-de-cabo-pantoja-preocupados-por-contaminacion-del-rio-napo-tras-derrame-de-petroleo-en-ecuador-1663469']],
      ['Malaria', '90 casos hasta la semana 37 de 2026, algo más que los 83 del mismo periodo de 2025.', geresa],
    ],
    ideas: [['Extender lo que funcionó en siete escuelas', 'Llevar paneles, agua y baños a las demás escuelas y a los puestos de salud.', 'Cómo están hoy los equipos y cuánto cuesta reponer una batería o una bomba.'], ['Aviso temprano por derrames', 'Un acuerdo con las comunidades de río arriba para avisar por radio y cerrar las tomas a tiempo.', 'Qué canal usan hoy Perú y Ecuador y cuánto tarda el aviso.'], ['Agua de respaldo', 'Lluvia almacenada en Cabo Pantoja y Angoteros para cuando el río no se pueda usar.', 'Capacidad de los techos y meses de menos lluvia.'], banos, ['Control de asistencia docente', 'Registro comunal, vivienda digna para profesores y respuesta de la UGEL con plazo.', 'Días de clase perdidos por escuela.']],
  },
  250203: {
    nombre: 'Tahuanía',
    intro: 'Más de la mitad de las viviendas de Tahuanía no tiene electricidad, y la capital, Bolognesi, depende de un motor. Hay dos microrredes solares proyectadas: la prioridad es que se construyan y que alcancen también a las comunidades.',
    dato: ['1 310', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Emergencia por el motor de luz', 'En mayo de 2026 el concejo declaró en emergencia al distrito para comprar el grupo electrógeno que abastece a la población. No hallamos si ya funciona.', ['Municipalidad de Tahuanía · 15/5/2026', 'https://www.gob.pe/institucion/munitahuania/normas-legales/8895060-023-2026-alc']],
      ['Energía solar para Bolognesi', 'En enero de 2026 el MINEM otorgó una concesión para una microrred solar de 2,4 MW que atendería 1 155 lotes. Es un permiso, no una obra terminada.', ['MINEM · RD 0005-2026, El Peruano', 'https://busquedas.elperuano.pe/dispositivo/NL/2481974-1']],
      ['Segunda microrred, en Nueva Italia', 'En noviembre de 2026 el concejo cedió un terreno por diez años para la compensación ambiental de ese proyecto.', ['Municipalidad de Tahuanía · 30/11/2026', 'https://www.gob.pe/institucion/munitahuania/normas-legales/8893942-57-2026-alc']],
      ['Carretera anunciada', 'El MTC anunció más de S/ 217 millones para un corredor vial que uniría Nueva Italia, Bolognesi y el puente Sheshea. Beneficiaría a 32 475 personas de Tahuanía e Iparía.', corredor24],
      ['Hospital de referencia', 'Desde junio de 2023 el Hospital Atalaya atiende a comunidades de Tahuanía y otros tres distritos, con 32 camas. Falta conocer cuánto cuesta y demora llegar.', ['El Peruano · 21/6/2023', 'https://www.elperuano.pe/noticia/215892-inauguran-el-primer-hospital-intercultural']],
    ],
    ideas: [['Seguimiento público de las microrredes', 'Publicar plazo, tarifa, lotes conectados y qué pasa con el motor actual.', 'Cronograma de la empresa y contrato con quien distribuirá la energía.'], ['Luz para las comunidades que quedan fuera', 'Listar las localidades que ninguna microrred cubre y estudiar paneles por vivienda.', 'Qué localidades incluye cada concesión.'], aguaPorLocalidad, banos, ['Carretera con acuerdos previos', 'Definir con las comunidades el trazo, los cruces de agua y el control de nuevas ocupaciones de tierras.', 'Si hubo consulta y qué estudios ambientales existen.']],
  },
  '010403': {
    nombre: 'Río Santiago',
    intro: 'Río Santiago está en la frontera con Ecuador y es territorio wampis y awajún. El río es a la vez camino, fuente de vida y zona de minería ilegal. Agua, salud y seguridad no pueden tratarse por separado.',
    dato: ['2 274', 'viviendas sin baño conectado · 2025'],
    hallazgos: [
      ['Minería ilegal en el río', 'En enero de 2025 un reportaje registró dragas a lo largo del río, entre Nieva y Villa Gonzalo, e informó que no había ningún policía destacado en el distrito.', ['La República y Convoca · 18/1/2025', 'https://larepublica.pe/politica/2025/01/18/los-charip-autodefensas-wampis-contra-la-mineria-ilegal-310176']],
      ['La posición wampis', 'En julio de 2025 el Gobierno Territorial Autónomo de la Nación Wampís anunció acciones propias contra la minería ilegal ante la falta de respuesta del Estado.', ['La República · 12/7/2025', 'https://larepublica.pe/sociedad/2025/07/12/amazonas-ante-abandono-del-estado-wampis-anuncian-desalojo-de-mineros-ilegales-mineria-ilegal-hnews-253944']],
      ['Escuelas sin agua', 'La Defensoría supervisó en 2024 18 colegios con residencia en Condorcanqui: solo 4 tenían agua potable y 8, electricidad. Es un dato de la provincia, no del distrito.', defensoria287],
      ['Residencias estudiantiles', 'De las 18 residencias donde viven los adolescentes, 5 tenían agua potable y 9, electricidad. También es un dato provincial.', defensoria287],
      ['VIH y tuberculosis en la provincia', 'Condorcanqui notificó 756 casos de VIH entre 2019 y 2024, y la adherencia al tratamiento era del 28 %. Río Santiago es el segundo distrito con más tuberculosis.', opsCondorcanqui],
    ],
    ideas: [['Agua y baños en las residencias', 'Empezar por los lugares donde los adolescentes viven toda la semana.', 'Qué residencias del distrito siguen sin servicio y quién dará mantenimiento.'], ['Análisis del agua y del pescado', 'Medir mercurio y publicar los resultados en wampis, awajún y castellano.', 'Mediciones existentes, laboratorio y acuerdo con las comunidades.'], ['Tratamientos que no se interrumpan', 'Entregas por río y acompañamiento confidencial, en la lengua de cada persona.', 'Existencias de medicinas y personal en cada puesto. La DIRESA dirige la atención.'], ['Presencia del Estado acordada', 'Pedir policía, fiscalía y control fluvial, coordinados con las autoridades wampis y awajún.', 'Qué puestos existen hoy y qué acuerdos ya se firmaron. La interdicción no corresponde al municipio.'], banos],
  },
  200206: {
    nombre: 'Pacaipampa',
    intro: 'Pacaipampa guarda páramos donde nacen dos de los principales afluentes del río Quiroz. Sin embargo, casi dos de cada tres viviendas del distrito no tienen red de agua ni pilón.',
    dato: ['1 159', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Obras de agua en marcha', 'En junio de 2026 el alcalde informó proyectos ejecutados o en ejecución en San Luis, Tierra Colorada, Bellavista de Cachiaco, Tazajeras y Livín – El Royo. Suman cerca de S/ 50 millones. No detalló el avance de cada uno.', cuentasPacaipampa],
      ['Agua y saneamiento pendientes en Matalacas', 'El mismo mes el alcalde dijo en Tulmán de Matalacas que se abocará a hacer realidad el proyecto de agua y saneamiento.', ['Municipalidad de Pacaipampa · 2/6/2026', 'https://www.gob.pe/institucion/munipacaipampa/noticias/1400554-alcalde-entrega-mobiliario-a-establecimiento-de-salud-tulman-de-matalacas-pacaipampa']],
      ['Curilcas: un expediente de 2022', 'La ANA acreditó agua del manantial Piedra Bola para la primera etapa de un proyecto en El Carmen de Curilcas. La acreditación valía dos años.', ['ANA · 2/8/2022', 'https://www.ana.gob.pe/sites/default/files/normatividad/files/RA.125.2022.pdf']],
      ['Páramos que dan agua', 'Los páramos del distrito están entre 2 900 y 3 800 metros, con lluvias de hasta 2 550 mm al año en promedio, y son reconocidos por su buen estado.', ['Red GLORIA-Andes', 'https://redgloria.condesan.org/sitios-piloto/en_paramos-pacaipampa-pe-pac/']],
      ['Caminos', 'La municipalidad informó S/ 5,4 millones en vías vecinales y puentes.', cuentasPacaipampa],
    ],
    ideas: [['Tablero de las obras de agua', 'Publicar avance, plazo, viviendas conectadas y responsable de cada proyecto.', 'Código de inversión y estado real de los cinco proyectos anunciados.'], ['Retomar Curilcas', 'Confirmar si la obra se hizo o si hay que renovar la acreditación del agua.', 'Estado del expediente y caudal actual del manantial.'], ['Cuidar el páramo con quienes viven allí', 'Acuerdos de pastoreo y vigilancia, con aporte de los usuarios de la cuenca baja.', 'Situación actual del fondo de agua y acuerdos de las comunidades campesinas.'], ['Cocinas con salida de humo', 'Unos 6 150 hogares cocinan con leña: empezar por los que tienen niños pequeños.', 'Cuántas cocinas mejoradas hay y cuántas siguen en uso.'], ['Baños según el terreno', 'Elegir la solución de cada caserío junto con el proyecto de agua.', 'Tipo de suelo, pendiente y distancia a manantiales.']],
  },
  250103: {
    nombre: 'Iparía',
    intro: 'Iparía tiene comunidades nativas y caseríos a lo largo del Ucayali. Una de ellas, Amaquiría, consiguió agua potable después de once años de gestión. En la zona del Caco, diez comunidades esperan electricidad solar.',
    dato: ['868', 'viviendas sin energía eléctrica · 2025'],
    hallazgos: [
      ['Energía para diez comunidades', 'En 2025 el MINEM otorgó la concesión de la microrred solar El Caco, de S/ 25 millones, para diez comunidades y más de 7 000 habitantes, según la nota. No hallamos el avance de la obra.', ['ProActivo · 1/8/2025', 'https://proactivo.com.pe/minem-otorga-concesion-electrica-para-10-comunidades-nativas-en-iparia/']],
      ['Otra microrred en la capital', 'La empresa informó en octubre de 2025 que también obtuvo la concesión para la localidad de Iparía.', microrredes],
      ['Amaquiría: agua tras once años', 'El 2 de agosto de 2023 se inauguró el sistema de agua y saneamiento de la comunidad. Conviene saber cómo funciona hoy.', ['Municipalidad de Iparía · 9/8/2023', 'https://www.gob.pe/institucion/muniiparia/noticias/815935-el-alcalde-pedro-saldana-balarezo-trabaja-para-brindar-el-servicio-de-agua-las-24-horas-del-dia-en-la-c-n-amaquiria-del-distrito-de-iparia']],
      ['Una junta que se formaliza', 'La junta de agua del caserío Cunchuri pidió en octubre de 2025 su licencia de uso de agua, y la ANA la resolvió en noviembre.', ['ANA · RD 0852-2025', 'https://www.ana.gob.pe/sites/default/files/normatividad/files/RESOLUCI%C3%93N%20DIRECTORAL%20N%C2%B0%200852-2025-ANA-AAA.U.pdf']],
      ['Carretera anunciada', 'El corredor vial de más de S/ 217 millones anunciado por el MTC beneficiaría a Iparía y Tahuanía.', corredor24],
    ],
    ideas: [['Seguimiento de la microrred El Caco', 'Publicar plazo, tarifa y viviendas conectadas en cada una de las diez comunidades.', 'Cronograma, y cuántas personas viven realmente en la zona.'], ['Aprender de Amaquiría', 'Revisar horas de servicio, cloro, cuota y averías antes de repetir el modelo.', 'Quién opera el sistema y cuánto recauda.'], ['Apoyo a las juntas de agua', 'Ayudar con licencias, cloro, repuestos y cuentas claras, como en Cunchuri.', 'Lista de juntas activas y estado de cada sistema.'], banos, ['Plan ante la creciente', 'Marcar con las comunidades las zonas que se inundan y dónde proteger agua, semillas y medicinas.', 'Niveles del río y daños de los últimos años por localidad.']],
  },
  210405: {
    nombre: 'Pisacoma',
    intro: 'Pisacoma es un distrito aimara de altura, con 184 localidades en el directorio de 2017. Una de cada cuatro personas no tiene seguro de salud, cinco veces la proporción del país.',
    dato: ['2 072', 'personas sin seguro de salud · 2025'],
    hallazgos: [
      ['Presupuesto sin gastar', 'Según la rendición de cuentas de 2026, la municipalidad contaba con S/ 13,3 millones y había ejecutado S/ 6,1 millones, el 46 %, a la fecha de corte.', cuentasPisacoma],
      ['Obras paralizadas', 'De 17 obras públicas informadas, 2 estaban paralizadas, 5 en ejecución, 2 sin iniciar y 8 terminadas.', cuentasPisacoma],
      ['En qué se destacó la gestión', 'Los logros de 2026 que enumera el informe son vías, un mirador, un local comunal, un pontón y aulas. La lista no incluye obras de agua, desagüe ni electricidad.', cuentasPisacoma],
      ['Canales por limpiar', 'En 2025 la ANA aprobó un plan para mantener 14 sistemas de riego, con 176,2 km y un presupuesto de S/ 531 082.', ['ANA · RA 0200-2025', 'https://www.ana.gob.pe/sites/default/files/normatividad/files/68-RA-00200-2025-03.pdf']],
      ['Población mayor', 'En 2025 se censaron 1 456 personas de 60 años o más, frente a 1 086 menores de 15. Los servicios deben llegar a quienes viven solos y lejos.', ['INEI · Censo 2025', 'https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos']],
    ],
    ideas: [['Afiliación casa por casa', 'Campaña en aimara y castellano, unida a las jornadas de DNI y salud.', 'Por qué no están afiliadas esas 2 072 personas: documentos, distancia, residencia en Bolivia u otra causa.'], ['Agua y luz primero en el presupuesto', 'Reservar parte de la inversión de 2027 para las localidades sin servicio.', 'Proyectos con expediente listo y saldo real al cierre de 2026.'], ['Mapa de viviendas sin luz', 'Separar las que pueden conectarse a la red de las que necesitan paneles.', 'Cuántas están ocupadas todo el año y qué prevé Electrificación Rural.'], ['Destrabar las dos obras paralizadas', 'Publicar causa, costo de terminar y responsable de cada una.', 'Informe técnico y legal de cada obra.'], ['Visitas a personas mayores', 'Ruta de salud, abrigo y compañía durante las heladas.', 'Quiénes viven solos, con su consentimiento y sin publicar datos personales.']],
  },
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

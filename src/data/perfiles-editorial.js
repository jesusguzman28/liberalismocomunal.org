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

export const perfiles = {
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

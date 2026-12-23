// Vocabulario de etiquetas para clasificar distritos. Uso interno.
// Organizado por familias; cada familia dice DÓNDE se verifica.
// activar.mjs avisa si se usa una etiqueta que no está aquí, y cuando una
// solución queda "por confirmar" muestra la fuente para averiguarla.

export const familias = {
  agua: {
    titulo: 'Agua en el paisaje',
    fuente: 'ANA (cuencas, fajas marginales), IGN, Directorio de centros poblados, visita',
    tags: {
      'agua:rio': 'Río permanente que atraviesa o bordea localidades pobladas',
      'agua:rio-cauce-ocupado': 'Viviendas o chacras dentro de la faja marginal del río',
      'agua:laguna': 'Laguna o lago dentro del distrito o en su borde',
      'agua:mar': 'Distrito con litoral',
      'agua:manantiales': 'Manantiales usados para consumo o riego',
      'agua:glaciar': 'Nevado o glaciar del que depende el agua del distrito',
      'agua:bofedales': 'Bofedales o humedales altoandinos',
    },
  },
  alt: {
    titulo: 'Piso altitudinal (Pulgar Vidal). Se calculan solos desde alt_min/alt_max',
    fuente: 'Directorio Nacional de Centros Poblados (altitud por localidad)',
    tags: {
      'alt:baja': 'Alguna localidad por debajo de 500 m s. n. m. (costa o selva baja)',
      'alt:yunga': 'Alguna localidad entre 500 y 2 300 m',
      'alt:quechua': 'Alguna localidad entre 2 300 y 3 500 m',
      'alt:suni': 'Alguna localidad entre 3 500 y 4 000 m',
      'alt:puna': 'Alguna localidad por encima de 4 000 m',
    },
  },
  region: {
    titulo: 'Región natural',
    fuente: 'INEI',
    tags: { 'region:costa': 'Distrito costeño', 'region:sierra': 'Distrito andino', 'region:selva': 'Distrito amazónico' },
  },
  tipo: {
    titulo: 'Tipo de municipalidad del MEF (Programa de Incentivos)',
    fuente: 'MEF, clasificación de municipalidades del PI del año (las letras cambian entre años: revisar el anexo vigente)',
    tags: {
      'tipo:ciudad-principal': 'Municipalidad de ciudad principal (tipos A a D según el año)',
      'tipo:urbana-70': 'No es ciudad principal y tiene 70 % o más de población urbana (tipo E)',
      'tipo:mixta-35-70': 'No es ciudad principal, entre 35 % y 70 % urbana (tipo F)',
      'tipo:rural-35': 'No es ciudad principal, menos de 35 % urbana (tipo G)',
    },
  },
  pob: {
    titulo: 'Población y asentamiento',
    fuente: 'Censos 2025 (cuadros interactivos), Directorio de centros poblados 2017',
    tags: {
      'pob:dispersa': 'Más de 20 centros poblados o la mitad de la gente fuera de la capital',
      'pob:concentrada': 'La mayoría vive en la capital distrital',
      'pob:urbana': 'Capital con trama urbana, más de 5 000 habitantes',
      'pob:envejecida': 'Más del 20 % tiene 60 años o más',
      'pob:joven': 'Más del 35 % tiene menos de 15 años',
      'pob:migracion-salida': 'Población que cae entre censos 2017 y 2025',
      'pob:crece-rapido': 'Población que crece más de 20 % entre censos',
      'pob:migrantes-venezolanos': 'Presencia significativa de población migrante extranjera',
    },
  },
  lengua: {
    titulo: 'Lengua y pueblos',
    fuente: 'Censo 2025 (lengua materna), BDPI del Ministerio de Cultura (bdpi.cultura.gob.pe)',
    tags: {
      'lengua:quechua': 'Más del 30 % aprendió a hablar en quechua',
      'lengua:aimara': 'Más del 30 % aprendió a hablar en aimara',
      'lengua:amazonica': 'Presencia de pueblos con lengua amazónica',
      'pueblos:bdpi': 'Localidades del distrito registradas en la BDPI (implica consulta previa ante medidas que los afecten)',
    },
  },
  org: {
    titulo: 'Organización social',
    fuente: 'Directorio de comunidades campesinas (COFOPRI, SICCAM), registro de rondas, registro de mancomunidades de la PCM',
    tags: {
      'org:comunidades-campesinas': 'Comunidades campesinas reconocidas',
      'org:comunidades-nativas': 'Comunidades nativas reconocidas',
      'org:rondas': 'Rondas campesinas activas',
      'org:mancomunidad': 'La municipalidad integra una mancomunidad inscrita',
      'org:asociaciones-productores': 'Asociaciones o cooperativas de productores activas',
    },
  },
  acceso: {
    titulo: 'Ubicación y acceso',
    fuente: 'MTC/Provías (red vial), Google Maps, transportistas, visita',
    tags: {
      'acceso:capital-provincia': 'El distrito es la capital de la provincia',
      'acceso:carretera-asfaltada': 'La capital distrital llega por vía asfaltada',
      'acceso:solo-trocha': 'Acceso principal por trocha o afirmado',
      'acceso:aislado-lluvias': 'Accesos que se cortan en temporada de lluvias',
      'acceso:lejos-capital-prov': 'Más de 3 horas a la capital de provincia',
      'acceso:fluvial': 'Se llega principalmente por río',
    },
  },
  ambito: {
    titulo: 'Ámbitos especiales por norma',
    fuente: 'DS 040-2016-PCM y modificatorias (VRAEM); Ley 29778 y listas de distritos de frontera; El Peruano',
    tags: {
      'ambito:vraem-directo': 'Distrito del ámbito de intervención directa del VRAEM',
      'ambito:vraem-influencia': 'Distrito del ámbito de influencia del VRAEM',
      'ambito:frontera': 'Distrito de frontera según la norma vigente',
      'ambito:zona-emergencia': 'Declarado en estado de emergencia este año (lluvias, heladas, seguridad...)',
    },
  },
  eco: {
    titulo: 'Economía',
    fuente: 'Censo 2025 (PEA por rama), CENAGRO, CENEC 2022, MIDAGRI, agencias agrarias, ferias',
    tags: {
      'eco:agricultura': 'Agricultura como ocupación principal',
      'eco:ganaderia-leche': 'Producción de leche relevante',
      'eco:camelidos': 'Crianza de alpacas o llamas',
      'eco:cuy': 'Crianza de cuyes con venta',
      'eco:truchas': 'Piscigranjas de truchas',
      'eco:cafe': 'Café como cultivo comercial',
      'eco:cacao': 'Cacao como cultivo comercial',
      'eco:frutales': 'Frutales (palta, lúcuma, cítricos) para venta',
      'eco:pesca-artesanal': 'Pesca artesanal marítima o de río',
      'eco:forestal': 'Madera o productos del bosque',
      'eco:tuna-cochinilla': 'Tuna y cochinilla',
      'eco:mineria': 'Mediana o gran minería operando en el distrito',
      'eco:mineria-artesanal': 'Minería artesanal o pequeña (REINFO)',
      'eco:comercio': 'Comercio como actividad fuerte',
      'eco:feria-semanal': 'Feria o mercado semanal que atrae a otros pueblos',
      'eco:turismo-activo': 'Ya llegan visitantes de forma regular',
      'eco:artesania': 'Artesanía con venta (textil, cerámica, tallado)',
      'riego:canales': 'Canales de riego en uso',
      'riego:obra-en-curso': 'Proyecto de riego con inversión registrada (Invierte.pe)',
      'riego:secano': 'Mayoría de la agricultura depende de la lluvia',
      'mineria:concesiones': 'Concesiones mineras sobre el distrito (GEOCATMIN), aunque no operen',
    },
  },
  turismo: {
    titulo: 'Atractivos y cultura',
    fuente: 'Inventario turístico MINCETUR, Ministerio de Cultura (Qhapaq Ñan, declaratorias), SERNANP',
    tags: {
      'turismo:paisaje': 'Paisaje o naturaleza con potencial (sin demanda medida)',
      'turismo:fauna': 'Fauna notable (aves, vicuñas, etc.)',
      'turismo:arqueologia': 'Sitio arqueológico identificado',
      'turismo:aguas-termales': 'Aguas termales',
      'patrimonio:qhapaq-nan': 'Tramo del Qhapaq Ñan en el distrito',
      'cultura:fiesta-patronal': 'Fiesta o danza con convocatoria fuera del distrito',
      'cultura:patrimonio-edificado': 'Iglesia o construcción con valor patrimonial',
      'cultura:patrimonio-inmaterial': 'Expresión declarada Patrimonio Cultural de la Nación',
    },
  },
  ambiente: {
    titulo: 'Ambiente y áreas protegidas',
    fuente: 'SERNANP (visor de ANP y zonas de amortiguamiento), MINEM (inventario de pasivos ambientales mineros, RM 338-2025), OEFA, gobierno regional',
    tags: {
      'ambiente:anp': 'Área natural protegida dentro del distrito',
      'ambiente:zona-amortiguamiento': 'Zona de amortiguamiento de un ANP',
      'ambiente:acr-propuesta': 'Área de conservación regional pedida o en trámite',
      'ambiente:pasivos-mineros': 'Pasivos ambientales mineros inventariados',
      'ambiente:contaminacion-agua': 'Contaminación del agua comprobada (OEFA, DIGESA, ANA)',
      'ambiente:deforestacion': 'Pérdida de bosque registrada (Geobosques)',
    },
  },
  peligro: {
    titulo: 'Peligros con eventos registrados',
    fuente: 'INDECI (reportes de emergencia, SINPAD), prensa local',
    tags: {
      'peligro:lluvias': 'Lluvias intensas con daños registrados',
      'peligro:huaicos': 'Huaicos o deslizamientos registrados',
      'peligro:inundacion': 'Desborde de río o laguna registrado',
      'peligro:heladas': 'Heladas con afectados registrados',
      'peligro:friaje': 'Friaje con afectados registrados',
      'peligro:granizo': 'Granizadas con daños',
      'peligro:sequia': 'Déficit hídrico declarado',
      'peligro:incendio-pastos': 'Incendios por quema de pastos o forestales',
      'peligro:volcan': 'Volcán activo cercano (IGP)',
      'peligro:sismo': 'Sismo con daños registrados (INDECI, declaratoria de emergencia)',
    },
  },
  riesgo: {
    titulo: 'Riesgo según escenarios oficiales (aunque no haya pasado nada reciente)',
    fuente: 'CENEPRED/SIGRID (Plan Multisectorial ante Heladas y Friaje 2025-2027, escenarios de sequía y El Niño), Norma E.030 2026 (zona sísmica)',
    tags: {
      'riesgo:heladas-alto': 'Distrito en riesgo alto o muy alto por heladas (Plan Multisectorial 2025-2027)',
      'riesgo:friaje-alto': 'Distrito en riesgo alto o muy alto por friaje',
      'riesgo:sequia-alto': 'Distrito en riesgo alto en el escenario de sequía vigente',
      'riesgo:nino-alto': 'Distrito expuesto en el escenario de El Niño vigente',
      'riesgo:movimiento-masa': 'Susceptibilidad alta a movimientos en masa (INGEMMET)',
      'sismo:zona-4': 'Zona sísmica 4 (E.030)',
      'sismo:zona-3': 'Zona sísmica 3',
      'sismo:zona-2': 'Zona sísmica 2',
      'sismo:zona-1': 'Zona sísmica 1',
    },
  },
  servicio: {
    titulo: 'Servicios básicos y brechas',
    fuente: 'Censo 2025 (vivienda y hogar), DATASS, SUNASS, SIGERSOL, OEFA',
    tags: {
      'servicio:agua-red-alta': 'Más del 80 % de viviendas con red pública de agua',
      'servicio:agua-no-clorada': 'Sistemas de agua sin cloración adecuada (DATASS)',
      'servicio:saneamiento-brecha': 'Más del 25 % de viviendas sin red de desagüe',
      'servicio:jass': 'Agua rural gestionada por JASS',
      'residuos:quema-alta': 'Más del 30 % de hogares quema su basura',
      'residuos:botadero': 'Botadero o área degradada inscrita por OEFA',
      'residuos:relleno-sanitario': 'Dispone en relleno sanitario autorizado',
      'energia:sin-red-anexos': 'Anexos sin electricidad de red',
      'energia:cortes': 'Cortes de luz frecuentes documentados',
      'vivienda:adobe-alto': 'Más del 50 % de viviendas de adobe o tapia (Censo 2025)',
      'catastro:desactualizado': 'Catastro inexistente o con más de 10 años',
    },
  },
  limpieza: {
    titulo: 'Limpieza pública y ambiente urbano (eje 2)',
    fuente: 'SIGERSOL y Plan de Manejo de Residuos (PMRS) del distrito, estudio de caracterización (ECRS), OEFA (inventario de botaderos), MEF Programa de Incentivos (meta de residuos), quejas vecinales, OEFA/DIGESA/ANA, SENAMHI (calidad del aire), recorrido propio',
    tags: {
      'residuos:sin-recojo-anexos': 'Anexos o barrios sin recojo municipal',
      'residuos:recojo-irregular': 'El camión no cumple días ni horarios; quejas por recojo omitido',
      'residuos:puntos-criticos': 'Esquinas, quebradas o terrenos donde se acumula basura',
      'residuos:basura-en-rio': 'Basura arrojada a ríos, acequias o quebradas',
      'residuos:organicos-altos': 'Más de la mitad de los residuos son orgánicos (ECRS)',
      'residuos:segregacion-existe': 'Programa de segregación en la fuente en marcha',
      'residuos:recicladores-informales': 'Recicladores trabajando sin formalizar',
      'residuos:vehiculo-insuficiente': 'Compactadora o volquete viejo, averiado o insuficiente',
      'residuos:sin-pmrs': 'No hay Plan de Manejo de Residuos o está vencido',
      'residuos:escombros': 'Desmonte y escombros arrojados en vía pública o riberas',
      'residuos:voluminosos': 'Muebles, colchones y llantas abandonados',
      'residuos:peligrosos': 'Pilas, envases de agroquímicos, aceites o residuos de salud sin manejo',
      'residuos:agroquimicos': 'Envases de plaguicidas tirados en chacras o canales',
      'residuos:camal-mercado': 'Mercado o camal que genera residuos sin manejo',
      'residuos:plasticos-alto': 'Plástico de un solo uso abundante (bolsas, botellas, tecnopor)',
      'residuos:limpieza-fiestas': 'Ferias y fiestas dejan basura por días',
      'residuos:arbitrios-baja-cobranza': 'Se cobra poco del arbitrio de limpieza',
      'residuos:transporte-largo': 'El relleno o planta queda a más de una hora',
      'ambiente:ruido-quejas': 'Quejas por ruido de locales, parlantes o talleres',
      'ambiente:humo-quejas': 'Humo de quemas, ladrilleras, pollerías o vehículos',
      'ambiente:aire-malo': 'Polvo o aire contaminado medido o evidente (vías sin asfaltar, ladrilleras)',
      'ambiente:ladrilleras': 'Ladrilleras artesanales en el distrito',
      'ambiente:vertimientos': 'Desagües o efluentes vertidos a ríos o acequias',
      'ambiente:perros-callejeros': 'Perros sin dueño que rompen bolsas y atacan',
      'ambiente:pocas-areas-verdes': 'Pocas áreas verdes por habitante o mal repartidas',
      'ambiente:parques-descuidados': 'Parques sin riego, juegos rotos o mobiliario dañado',
      'ambiente:arbolado-escaso': 'Calles sin árboles o con árboles mal escogidos',
      'ambiente:agua-escasa-riego': 'Riego de parques compite con el agua potable',
      'ambiente:calor-urbano': 'Islas de calor en calles sin sombra',
    },
  },
  aguasan: {
    titulo: 'Agua potable y saneamiento (eje 3)',
    fuente: 'DATASS (MVCS, sistemas rurales y JASS), SUNASS (prestadores y metas), DIGESA y DIRESA (vigilancia de calidad), Censo 2025 (vivienda), Invierte.pe, ENDES (diarrea infantil), recorrido propio y libro de la JASS',
    tags: {
      'potable:anexos-sin-red': 'Anexos o sectores sin sistema de agua por red',
      'potable:pocas-horas': 'Agua menos de 12 horas al día en algún sector',
      'potable:presion-baja-altos': 'Sectores altos con poca presión o sin agua en horas punta',
      'potable:calidad-mala': 'Muestras con coliformes o cloro residual bajo (DIGESA, DATASS)',
      'potable:metales': 'Arsénico, plomo u otros metales sobre el límite en alguna fuente',
      'potable:turbidez-lluvias': 'Agua turbia o cortes por lluvias en la captación',
      'potable:fuentes-amenazadas': 'Captaciones sin cerco, con ganado, cultivos, minería o erosión cerca',
      'potable:estiaje-critico': 'Manantiales o captaciones que bajan mucho en estiaje',
      'potable:fugas-altas': 'Mucha agua se pierde o no se factura (más del 30 %)',
      'potable:sin-medidores': 'Conexiones sin medidor',
      'potable:reservorio-sin-limpieza': 'Reservorios sin limpieza ni desinfección periódica',
      'potable:prestador-eps': 'El servicio urbano lo presta una EPS',
      'potable:prestador-municipal': 'La municipalidad presta el servicio directamente o por una unidad de gestión',
      'potable:atm-debil': 'Área Técnica Municipal (ATM) inexistente o sin personal ni presupuesto',
      'potable:agua-por-cisterna': 'Familias que compran agua de cisterna o acarrean',
      'potable:neblina-costera': 'Lomas o cerros con neblina persistente en invierno',
      'potable:amunas-qochas-antiguas': 'Vestigios de amunas, qochas o canales prehispánicos de infiltración',
      'jass:sin-cuota': 'JASS sin cuota familiar o con cuota que no cubre la operación',
      'jass:sin-operador': 'JASS sin operador capacitado o pagado',
      'jass:sistemas-inoperativos': 'Sistemas rurales colapsados o con daños graves (DATASS)',
      'jass:sin-cloracion': 'JASS que no clora o clora a ojo',
      'sanea:letrinas-colapsadas': 'Letrinas o unidades básicas de saneamiento llenas o en mal estado',
      'sanea:defecacion-aire-libre': 'Familias que hacen sus necesidades al aire libre',
      'sanea:napa-alta': 'Napa freática alta o suelo inundable donde no sirve un hoyo',
      'sanea:atoros-reboses': 'Atoros y reboses de desagüe frecuentes',
      'sanea:sin-ptar': 'Desagüe sin planta de tratamiento',
      'sanea:ptar-inoperativa': 'Planta de tratamiento que existe pero no funciona',
      'sanea:lodos-sin-manejo': 'Lodos de pozos, tanques o plantas sin destino seguro',
      'sanea:escuelas-sin-banos': 'Colegios o postas sin baños funcionales ni lavamanos',
      'salud:diarrea-infantil-alta': 'Diarrea en menores de 5 años por encima del promedio regional',
      'cubre:agua-proyecto': 'Proyecto de agua o saneamiento con CUI en ejecución en los mismos anexos',
      'cubre:merese': 'Mecanismo de retribución por servicios ecosistémicos hídricos vigente',
    },
  },
  social: {
    titulo: 'Salud, nutrición y pobreza',
    fuente: 'INEI Mapa de pobreza distrital (última edición), INS Observatorio nutricional (SIEN/HIS), CNV del MINSA, MIDIS (padrones de programas), RENIPRESS',
    tags: {
      'pobreza:alta': 'Pobreza monetaria estimada sobre 40 %',
      'pobreza:media': 'Entre 20 % y 40 %',
      'pobreza:baja': 'Menos de 20 %',
      'salud:anemia-alta': 'Anemia infantil (6-35 meses) sobre 40 %',
      'salud:alcohol-problema': 'Consumo problemático de alcohol documentado (denuncias, plan local, centro de salud)',
      'salud:dci-alta': 'Desnutrición crónica infantil sobre 20 %',
      'salud:embarazo-adolescente-alto': 'Proporción de nacidos de madres adolescentes por encima del promedio regional',
      'salud:malaria-alta': 'Malaria con riesgo alto o muy alto en la sala situacional regional (T.I.A.), o entre los distritos que concentran los casos',
      'salud:malaria-tratamiento-incompleto': 'La red de salud reporta pacientes que no terminan el tratamiento',
      'salud:desabastecimiento': 'Falta de medicinas esenciales denunciada por la red de salud o una entidad de control',
      'salud:tos-ferina': 'Casos confirmados de tos ferina en los últimos dos años',
      'salud:vacunacion-baja': 'Menos de 80 % de menores de un año con esquema completo',
      'salud:solo-puesto': 'Solo establecimientos del primer nivel I-1 o I-2',
      'salud:essalud-en-provincia': 'Hay atención de EsSalud dentro de la provincia',
      'salud:essalud-fuera': 'El asegurado debe salir de la provincia',
      'educacion:superior-en-provincia': 'Instituto o universidad dentro de la provincia',
      'educacion:eib': 'Escuelas de educación intercultural bilingüe (ESCALE)',
      'educacion:multigrado': 'Mayoría de primarias multigrado o unidocentes',
      'educacion:pocos-siguen-estudios': 'Menos de un tercio de 17 a 24 años estudia o terminó estudios superiores (Censo 2025, nivel educativo)',
    },
  },
  fiscal: {
    titulo: 'Finanzas municipales',
    fuente: 'MEF Consulta Amigable y Transparencia Económica (PIM por fuente), índices de distribución del canon',
    tags: {
      'fiscal:canon-alto': 'Canon y regalías superan el 30 % del PIM',
      'fiscal:depende-foncomun': 'FONCOMUN es la principal fuente; casi sin recursos propios',
      'fiscal:baja-ejecucion': 'Ejecución de inversiones bajo 60 % al cierre del año anterior',
    },
  },
  ti: {
    titulo: 'Tecnología. ti:0 a ti:4 es el nivel de la MUNICIPALIDAD',
    fuente: 'RENAMU (módulo de equipamiento y TIC: internet, computadoras, red local, sistemas y aplicativos del Estado), portal de la municipalidad; OSIPTEL "Checa tu señal" y lista de centros poblados con cobertura; Censo 2025 (TIC en el hogar)',
    tags: {
      'ti:0': 'Municipalidad sin internet estable (RENAMU)',
      'ti:1': 'Internet y pocas computadoras, solo sistemas obligatorios (SIAF, SIGA), trámites en papel',
      'ti:2': 'Web o redes activas, mesa de partes virtual o pagos en línea',
      'ti:3': 'Sistemas propios con datos (catastro, padrones digitales, reportes) y red local',
      'ti:4': 'Sistemas integrados, datos abiertos, central con analítica',
      'tic:internet-hogar-bajo': 'Menos del 40 % de hogares con internet',
      'tic:internet-hogar-medio': 'Entre 40 % y 70 %',
      'tic:internet-hogar-alto': 'Más del 70 %',
      'tic:celular-alto': 'Más del 80 % de hogares con celular',
      'tic:sin-senal-anexos': 'Anexos sin cobertura móvil garantizada (OSIPTEL)',
      'tic:radio-local': 'Radio local con audiencia en los anexos',
    },
  },
  seguridad: {
    titulo: 'Seguridad y conflictos',
    fuente: 'MININTER Observatorio de Seguridad Ciudadana, PNP, RENAMU; Defensoría del Pueblo (reporte mensual de conflictos sociales)',
    tags: {
      'seguridad:serenazgo': 'La municipalidad tiene serenazgo',
      'seguridad:camaras': 'Hay cámaras municipales instaladas',
      'seguridad:delitos-altos': 'Incidencia delictiva por encima del promedio provincial',
      'seguridad:abigeato': 'Robo de ganado reportado',
      'seguridad:sin-comisaria': 'El distrito no tiene comisaría ni puesto policial',
      'seguridad:violencia-familiar-alta': 'Casos del CEM por encima del promedio provincial',
      'conflicto:activo': 'Conflicto social activo o latente en el reporte de la Defensoría',
      // problemas específicos (eje 1)
      'seguridad:robo-viviendas': 'Robos en viviendas reportados por encima de lo usual en la provincia',
      'seguridad:robo-al-paso': 'Arrebatos de celulares y carteras en la calle',
      'seguridad:robo-vehiculos': 'Robo de autos, motos o autopartes',
      'seguridad:robo-cosechas': 'Robo de cosechas o productos en chacra',
      'seguridad:robos-ferias': 'Robos y carteristas en ferias o mercados',
      'seguridad:extorsion': 'Extorsión a transportistas, comercios u obras',
      'seguridad:homicidios-altos': 'Tasa de homicidios por encima del promedio regional',
      'seguridad:pandillas': 'Pandillas o grupos juveniles violentos identificados',
      'seguridad:violencia-juvenil': 'Riñas y agresiones entre jóvenes recurrentes',
      'seguridad:drogas-espacio-publico': 'Consumo o venta de drogas en espacios públicos',
      'seguridad:acoso-callejero': 'Acoso sexual callejero reportado',
      'seguridad:violencia-sexual': 'Casos de violencia sexual por encima del promedio provincial (CEM, Fiscalía)',
      'seguridad:violencia-escolar': 'Acoso o violencia escolar reportada (SíseVe)',
      'seguridad:trata': 'Casos o alertas de trata de personas',
      'seguridad:estafas-telefonicas': 'Estafas por teléfono o redes a vecinos',
      'seguridad:rinas-fiestas': 'Riñas y agresiones en fiestas y celebraciones',
      'seguridad:locales-nocturnos-problema': 'Bares o discotecas con incidentes recurrentes',
      'seguridad:accidentes-transito-altos': 'Accidentes de tránsito con heridos frecuentes',
      'seguridad:mototaxis-informales': 'Mototaxis sin registro usados en robos o sin control',
      'seguridad:conflictos-vecinales': 'Conflictos por ruido, basura, mascotas o espacios comunes',
      'seguridad:conflictos-linderos': 'Conflictos por linderos de terrenos o entre comunidades',
      'seguridad:conflictos-agua-riego': 'Conflictos por turnos o fuentes de agua',
      'seguridad:justicia-mano-propia': 'Casos de castigo o linchamiento por vecinos o rondas',
      'seguridad:percepcion-alta': 'Más de la mitad de vecinos se siente inseguro (encuesta)',
      'seguridad:denuncia-baja': 'La gente no denuncia (lejanía, desconfianza o costo)',
      'seguridad:datos-dispersos': 'No hay un registro único de incidentes del distrito',
      'seguridad:zonas-oscuras': 'Calles, pasajes o paraderos sin alumbrado',
      'seguridad:espacios-abandonados': 'Lotes, casas o locales abandonados usados para delinquir',
      'seguridad:vandalismo': 'Daños a bienes públicos o pintas recurrentes',
      'educacion:alumnos-caminan-lejos': 'Escolares que caminan más de 30 minutos solos al colegio',
      'org:juntas-vecinales': 'Juntas vecinales de seguridad ciudadana activas con la PNP',
      'eco:mototaxis': 'El mototaxi es transporte común en el distrito',
    },
  },
  entorno: {
    titulo: 'Entorno físico que cambia el DISEÑO de una solución (no la activa)',
    fuente: 'Se derivan solos de población y altitud cuando se puede; el resto con visita, SUNARP/MTC (parque vehicular), Google Street View',
    tags: {
      'entorno:ruido-alto': 'Avenidas con tráfico intenso o comercio ruidoso: el sonido se pierde (derivada: pob:urbana o ciudad principal)',
      'entorno:silencioso': 'Pueblos sin tráfico: un parlante pequeño se oye lejos (derivada: población menor a 10 000 y no urbana)',
      'entorno:trafico-pesado': 'Paso de carretera nacional o de camiones por el centro poblado',
      'relieve:accidentado': 'Quebradas y cerros entre localidades (derivada: más de 800 m entre la localidad más baja y la más alta)',
      'relieve:plano': 'Pampa o valle plano',
      'distancia:anexos-lejos': 'Anexos a más de 1 hora de la capital distrital',
      'seguridad:robo-equipos': 'Robos de equipos públicos (paneles, cables, cámaras) reportados',
    },
  },
  clima: {
    titulo: 'Clima que exige equipos o calendarios distintos',
    fuente: 'SENAMHI (normales climáticas), se derivan de altitud y región cuando se puede',
    tags: {
      'clima:frio-extremo': 'Noches bajo cero frecuentes (derivada: alt:puna)',
      'clima:salino': 'Aire salino que corroe equipos (derivada: agua:mar)',
      'clima:humedo-calido': 'Humedad y calor que dañan electrónica (derivada: region:selva)',
      'clima:tormentas-electricas': 'Rayos frecuentes (puna y selva alta); exige pararrayos',
      'clima:lluvias-dic-mar': 'Temporada de lluvias que detiene obras y corta caminos (derivada: region:sierra)',
      'clima:viento-fuerte': 'Vientos que tumban estructuras livianas',
    },
  },
  cubre: {
    titulo: 'Ya atendido: un programa u obra vigente cubre la necesidad (frena la activación, obliga a revisar antes)',
    fuente: 'Invierte.pe (consulta por distrito y CUI), MIDIS (padrones de Juntos, Pensión 65, Cuna Más), PRONATEL, FONCODES, MINEM (electrificación rural), MVCS/PNSR',
    tags: {
      'cubre:residuos': 'Proyecto de residuos con CUI vigente o en ejecución',
      'cubre:relleno-provincial': 'Relleno sanitario provincial o mancomunado que recibe al distrito',
      'cubre:segregacion-meta': 'La municipalidad cumple la meta de segregación del Programa de Incentivos',
      'cubre:saneamiento': 'Proyecto de saneamiento rural en ejecución que llega a los mismos anexos',
      'cubre:alerta-temprana': 'Sistema de alerta temprana instalado y operativo',
      'cubre:malaria': 'Intervención de malaria con promotores, pruebas y medicinas llegando a todas las comunidades',
      'cubre:anemia': 'Programa con visitas domiciliarias de anemia que llega a todos los anexos',
      'cubre:internet': 'PRONATEL u operador llevando internet a los anexos',
      'cubre:electrificacion': 'Electrificación rural en ejecución para los anexos',
      'cubre:termico': 'Programa de viviendas térmicas (FONCODES, MVCS) en el distrito',
      'cubre:adultos-mayores': 'CIAM municipal activo o servicio de cuidado que llega a los anexos',
      'cubre:catastro': 'Catastro reciente financiado por otro programa',
    },
  },
  comunidad: {
    titulo: 'Cómo participa la gente (cambia el formato)',
    fuente: 'Actas comunales, entrevistas, radio local, visita',
    tags: {
      'comunidad:faenas-activas': 'Las faenas comunales siguen convocando',
      'comunidad:asambleas-regulares': 'Asambleas comunales mensuales o más',
      'comunidad:desconfianza-municipio': 'Desconfianza documentada hacia la municipalidad',
    },
  },
}

export const etiquetas = Object.fromEntries(
  Object.values(familias).flatMap((f) => Object.entries(f.tags)),
)

export const fuenteDe = (tag) => {
  for (const f of Object.values(familias)) if (tag in f.tags) return f.fuente
}

// Nivel TI: 'ti:2' cuenta como ti>=1 y ti>=2 en las reglas
export const nivelTI = (tags) => {
  const t = [...tags].find((x) => /^ti:\d$/.test(x))
  return t ? Number(t.slice(3)) : undefined
}

// Pisos altitudinales que cubre un rango de altitudes
export function pisos(altMin, altMax) {
  if (altMin == null || altMax == null) return []
  const rangos = [['alt:baja', -Infinity, 500], ['alt:yunga', 500, 2300], ['alt:quechua', 2300, 3500], ['alt:suni', 3500, 4000], ['alt:puna', 4000, Infinity]]
  return rangos.filter(([, a, b]) => altMin < b && altMax >= a).map(([t]) => t)
}

// ---------------------------------------------------------------
// Etiquetas que se calculan solas desde números (para escalar a todo el Perú).
// Cada distrito puede traer `num` con datos del Censo 2025 y del directorio de
// centros poblados; lo que se derive aquí NO se escribe a mano.
// Devuelve { si: [...], no: [...] } con lo que se pudo decidir.
export function derivadas(d) {
  const n = d.num ?? {}, si = [], no = []
  const pon = (tag, v) => { if (v === true) si.push(tag); else if (v === false) no.push(tag) }
  const pct = (a, b) => (a != null && b ? a / b : undefined)
  const umbral = (x, u) => (x == null ? undefined : x > u)

  // altitud
  for (const t of pisos(d.alt_min, d.alt_max)) si.push(t)
  if (d.alt_min != null) for (const t of pisos(-Infinity, Infinity)) if (!si.includes(t)) no.push(t)
  if (d.alt_min != null && d.alt_max != null) pon('relieve:accidentado', d.alt_max - d.alt_min > 800)

  // población
  pon('pob:envejecida', umbral(pct(n.pob60, n.pob), 0.20))
  pon('pob:joven', umbral(pct(n.pob0_14, n.pob), 0.35))
  pon('pob:urbana', n.pob_capital == null ? (n.pob != null && n.pob < 5000 ? false : undefined) : n.pob_capital > 5000)
  pon('pob:dispersa', n.centros_poblados == null ? undefined : n.centros_poblados > 20)
  if (n.pob != null && n.pob2017 != null) { pon('pob:migracion-salida', n.pob < n.pob2017); pon('pob:crece-rapido', n.pob > n.pob2017 * 1.2) }
  pon('lengua:quechua', umbral(pct(n.quechua, n.pob3), 0.30))
  pon('lengua:aimara', umbral(pct(n.aimara, n.pob3), 0.30))

  // servicios
  pon('residuos:quema-alta', umbral(pct(n.hog_quema, n.hogares), 0.30))
  pon('servicio:agua-red-alta', umbral(pct(n.viv_agua_red, n.viviendas), 0.80))
  pon('servicio:saneamiento-brecha', umbral(pct(n.viv_sin_desague_red, n.viviendas), 0.25))
  const inet = n.hog_internet ?? (n.hog_internet_movil != null ? Math.min(n.hogares, n.hog_internet_movil + (n.hog_internet_fijo ?? 0)) : undefined)
  const pi = pct(inet, n.hogares)
  if (pi != null) { pon('tic:internet-hogar-bajo', pi < 0.4); pon('tic:internet-hogar-medio', pi >= 0.4 && pi <= 0.7); pon('tic:internet-hogar-alto', pi > 0.7) }
  pon('tic:celular-alto', umbral(pct(n.hog_celular, n.hogares), 0.80))
  pon('vivienda:adobe-alto', umbral(pct(n.viv_adobe, n.viviendas), 0.50))
  return { si, no }
}

// Etiquetas de contexto que se deducen de otras (después de juntar si/no)
export function deducidas(si, no, n = {}) {
  const add = (t) => { if (!no.has(t)) si.add(t) }
  if (si.has('pob:urbana') || si.has('tipo:ciudad-principal')) add('entorno:ruido-alto')
  if (no.has('pob:urbana') && !si.has('entorno:trafico-pesado') && (n.pob ?? Infinity) < 10000) add('entorno:silencioso')
  if (si.has('alt:puna')) add('clima:frio-extremo')
  if (si.has('agua:mar')) add('clima:salino')
  if (si.has('region:selva')) add('clima:humedo-calido')
  if (si.has('region:sierra')) add('clima:lluvias-dic-mar')
  // negativos evidentes, para que no aparezcan como "dato que falta"
  const nop = (t) => { if (!si.has(t)) no.add(t) }
  if (no.has('alt:puna')) nop('clima:frio-extremo')
  if (no.has('agua:mar')) nop('clima:salino')
  if (no.has('region:selva')) { nop('clima:humedo-calido'); nop('acceso:fluvial'); nop('lengua:amazonica'); nop('org:comunidades-nativas') }
  if (si.has('entorno:silencioso')) { nop('entorno:ruido-alto') }
  if (si.has('pob:dispersa')) nop('pob:concentrada')
  if (si.has('pob:concentrada')) nop('pob:dispersa')
}

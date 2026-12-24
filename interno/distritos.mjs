// Perfil de cada distrito. Uso interno.
//
//   num:  números del Censo 2025 y del directorio de centros poblados. De aquí se
//         calculan solas las etiquetas de población, servicios, TIC, altitud y
//         relieve (ver derivadas() en etiquetas.mjs). Así se podrá llenar todo el
//         Perú con un script, sin escribir etiquetas a mano.
//   si:   lo comprobado que no sale de números. 'etiqueta?' = indicio, no confirmado.
//   no:   lo comprobado que no hay.
//   ev:   evidencia por etiqueta: dónde (localidades), año y fuente.
//   Lo que no esté en ningún lado queda DESCONOCIDO.

import { numerosDe, perfilCensal } from './censo.mjs'

const NO_DATEM = ['agua:mar', 'region:costa', 'region:sierra', 'acceso:capital-provincia', 'ambito:vraem-directo', 'ambito:vraem-influencia']

const pisacomaCenso = perfilCensal('210405')
const kelluyoCenso = perfilCensal('210404')
const limbaniCenso = perfilCensal('211203')
const pacaipampaCenso = perfilCensal('200206')

export const distritos = {
  andoas: {
    nombre: 'Andoas (Datem del Marañón, Loreto)',
    ubigeo: '160706',
    alt_min: 145, alt_max: 246,
    num: { ...numerosDe('160706'), centros_poblados: 83 }, // sin pob2017: el censo de 2017 dejó comunidades fuera
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'lengua:amazonica', 'ambito:frontera', 'ambiente:contaminacion-agua', 'salud:malaria-alta', 'salud:malaria-tratamiento-incompleto', 'salud:desabastecimiento', 'salud:tos-ferina', 'potable:anexos-sin-red', 'org:asociaciones-productores', 'eco:forestal', 'eco:cacao', 'peligro:inundacion?', 'conflicto:activo?'],
    no: NO_DATEM,
    ev: {
      'ambiente:contaminacion-agua': { donde: ['Nuevo Porvenir', 'Nuevo Andoas', 'Los Jardines', 'Alianza Topal', 'Andoas Viejo', 'Capahuari Urko', 'Pañayacu', 'Nueva Vista', 'Huagramona', 'Naranjal Pastaza', 'Nueva Vida'], año: 2024, fuente: 'OEFA y PUINAMUDT; estado actual sin confirmar' },
      'lengua:amazonica': { año: 2025, fuente: 'Censo 2025, cuadro 1083' },
      'ambito:frontera': { año: 2025, fuente: 'Nombre del proyecto DGER, vía Energiminas; contrastar con la norma vigente' },
      'salud:malaria-alta': { año: 2026, fuente: 'GERESA Loreto, sala situacional SE 37: 3 880 casos' },
      'potable:anexos-sin-red': { año: 2025, fuente: 'Censo 2025, cuadro 1144: 2 566 de 3 448 viviendas sin red ni pilón' },
      'org:asociaciones-productores': { año: 2023, fuente: 'Cooperativa Agraria Achuar Shakaim, vía Inforegión, 25/9/2023' },
      'eco:forestal': { año: 2023, fuente: 'Shakaim: sangre de grado y ungurahui con permisos, Inforegión, 25/9/2023' },
      'eco:cacao': { año: 2023, fuente: 'Shakaim: 40 ha de cacao nativo, Inforegión, 25/9/2023' },
      'peligro:inundacion': { año: 2024, fuente: 'Indicio: creciente que llevó crudo a cochas y chacras, según dirigente achuar, Salud con lupa, 8/5/2025; falta reporte de INDECI' },
      'conflicto:activo': { año: 2026, fuente: 'Indicio: asamblea achuar acordó cerrar el Pastaza, La Región, 4/2/2026; falta el reporte de la Defensoría' },
      'salud:malaria-tratamiento-incompleto': { año: 2026, fuente: 'RISDM, vía Radio La Voz de la Selva, 2/6/2026' },
      'salud:desabastecimiento': { año: 2026, fuente: 'RISDM, vía Radio La Voz de la Selva, 2/6/2026' },
      'salud:tos-ferina': { año: 2025, fuente: 'GERESA Loreto, sala situacional SE 37: 20 confirmados en 2025' },
    },
  },

  tahuania: {
    nombre: 'Tahuanía (Atalaya, Ucayali)',
    ubigeo: '250203',
    alt_min: 169, alt_max: 272,
    num: { ...numerosDe('250203'), centros_poblados: 55, pob2017: 8264 },
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'energia:cortes', 'lengua:amazonica', 'potable:anexos-sin-red', 'acceso:fluvial', 'acceso:aislado-lluvias', 'peligro:inundacion', 'eco:agricultura', 'org:asociaciones-productores', 'org:rondas', 'seguridad:serenazgo', 'seguridad:robo-equipos?', 'ambiente:deforestacion?'],
    no: ['agua:mar', 'region:costa', 'region:sierra', 'acceso:capital-provincia'],
    ev: {
      'potable:anexos-sin-red': { año: 2025, fuente: 'Censo 2025, cuadro 1144: 2 127 de 2 388 viviendas sin red ni pilón' },
      'energia:cortes': { año: 2026, donde: ['Bolognesi'], fuente: 'Acuerdo de concejo 023-2026, emergencia por el motor de luz' },
      'acceso:aislado-lluvias': { año: 2025, fuente: 'Gaceta Ucayalina, diciembre de 2025 (vía Atalaya–Tahuanía) y julio de 2026 (quebrada Parocancha)' },
      'peligro:inundacion': { año: 2025, donde: ['9 de Octubre'], fuente: 'Acuerdo de concejo 030-2025; Gaceta Ucayalina, marzo de 2024 (25 ha de plátano); Cenepred 031-2013' },
      'org:asociaciones-productores': { año: 2024, donde: ['9 de Octubre'], fuente: 'Asociación de plataneros, Gaceta Ucayalina, enero de 2024' },
      'org:rondas': { año: 2026, donde: ['Bolognesi'], fuente: 'Gaceta Ucayalina, marzo de 2026' },
      'seguridad:serenazgo': { año: 2026, donde: ['Bolognesi'], fuente: 'Gaceta Ucayalina, marzo de 2026' },
      'seguridad:robo-equipos': { año: 2024, donde: ['9 de Octubre'], fuente: 'Indicio: un asalto documentado, Gaceta Ucayalina, enero de 2024; faltan denuncias por año' },
      'ambiente:deforestacion': { año: 2024, fuente: 'Indicio: 1 269 ha de coca, Devida 2024; falta la pérdida de bosque por distrito' },
    },
  },

  balsapuerto: {
    nombre: 'Balsapuerto (Alto Amazonas, Loreto)',
    ubigeo: '160202',
    alt_min: 146, alt_max: 670,
    num: { ...numerosDe('160202'), centros_poblados: 101 }, // sin pob2017: el directorio suma 13 707 y el plan municipal cita 16 083; no sirve para medir crecimiento
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'lengua:amazonica', 'potable:anexos-sin-red', 'acceso:fluvial', 'acceso:solo-trocha', 'acceso:aislado-lluvias', 'peligro:inundacion', 'peligro:sequia', 'conflicto:activo', 'salud:tos-ferina', 'eco:cacao', 'org:asociaciones-productores', 'seguridad:serenazgo', 'seguridad:sin-comisaria', 'residuos:botadero', 'residuos:sin-recojo-anexos', 'educacion:eib', 'educacion:alumnos-caminan-lejos'],
    no: ['agua:mar', 'region:costa', 'region:sierra', 'acceso:capital-provincia'],
    ev: {
      'potable:anexos-sin-red': { año: 2025, fuente: 'Censo 2025, cuadro 1144: 4 228 de 4 751 viviendas sin red ni pilón' },
      'acceso:solo-trocha': { año: 2025, fuente: 'Diario Voces, 1/4/2025: unos 46 km sin asfaltar' },
      'acceso:aislado-lluvias': { año: 2025, fuente: 'Radio Oriente, 9/6/2025: vía Trancayacu–Balsapuerto en pésimo estado' },
      'peligro:inundacion': { año: 2023, donde: ['Tres Unidos', 'San Pedro', 'Nueva Alianza', 'Centro América', 'Oculiza', 'Pachiza', 'Fray Martín', 'Moyobambillo', 'Loma Linda', 'Varadero'], fuente: 'Andina, 19/3/2023' },
      'peligro:sequia': { año: 2024, fuente: 'Municipalidad de Balsapuerto, 6/11/2024: ayuda para 902 familias de 32 comunidades' },
      'conflicto:activo': { año: 2026, fuente: 'Defensoría del Pueblo, reporte 264: caso nuevo y resuelto en febrero; las protestas siguieron en marzo' },
      'salud:tos-ferina': { año: 2026, fuente: 'GERESA Loreto, sala situacional SE 37: 49 casos' },
      'eco:cacao': { año: 2024, donde: ['San Gabriel de Varadero'], fuente: 'COEECI, cooperativa COOPAKP; Municipalidad de Balsapuerto, 15/10/2024' },
      'org:asociaciones-productores': { año: 2024, fuente: 'Asociación de Productores de Cacao Orgánico, Municipalidad de Balsapuerto, 15/10/2024' },
      'seguridad:sin-comisaria': { año: 2026, fuente: 'Plan distrital de seguridad 2024-2027 y acta CODISEC del 26/6/2026' },
      'seguridad:serenazgo': { año: 2024, donde: ['Balsapuerto'], fuente: 'Plan distrital de seguridad 2024-2027: 10 serenos' },
      'residuos:botadero': { año: 2024, donde: ['Balsapuerto'], fuente: 'Ordenanza 003-2024, plan de rutas' },
      'residuos:sin-recojo-anexos': { año: 2024, fuente: 'Ordenanza 003-2024: las rutas cubren solo la capital' },
      'educacion:eib': { año: 2023, donde: ['Balsapuerto'], fuente: 'El Peruano, 29/5/2023' },
      'educacion:alumnos-caminan-lejos': { año: 2023, fuente: 'El Peruano, 29/5/2023: de 9 a 12 horas para llegar' },
    },
  },

  pastaza: {
    nombre: 'Pastaza (Datem del Marañón, Loreto)',
    ubigeo: '160705',
    alt_min: 115, alt_max: 174,
    num: { ...numerosDe('160705'), centros_poblados: 47 }, // sin pob2017: el censo de 2017 dejó comunidades fuera
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'lengua:amazonica', 'salud:malaria-alta', 'salud:malaria-tratamiento-incompleto', 'salud:desabastecimiento', 'salud:tos-ferina'],
    no: NO_DATEM,
    ev: {
      'salud:malaria-alta': { año: 2026, fuente: 'GERESA Loreto, sala situacional SE 37: 2 421 casos' },
      'salud:malaria-tratamiento-incompleto': { año: 2026, fuente: 'RISDM, vía Radio La Voz de la Selva, 2/6/2026' },
      'salud:desabastecimiento': { año: 2026, fuente: 'RISDM, vía Radio La Voz de la Selva, 2/6/2026' },
      'salud:tos-ferina': { año: 2025, fuente: 'GERESA Loreto, sala situacional SE 37: 9 confirmados en 2025' },
    },
  },

  morona: {
    nombre: 'Morona (Datem del Marañón, Loreto)',
    ubigeo: '160704',
    alt_min: 129, alt_max: 208,
    num: { ...numerosDe('160704'), centros_poblados: 51 }, // sin pob2017: el censo de 2017 dejó comunidades fuera
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'lengua:amazonica', 'ambito:frontera', 'ambiente:contaminacion-agua', 'salud:malaria-alta', 'salud:desabastecimiento', 'acceso:fluvial', 'potable:anexos-sin-red', 'peligro:inundacion', 'educacion:eib', 'conflicto:activo', 'ambiente:deforestacion', 'eco:agricultura', 'eco:forestal', 'residuos:botadero', 'tic:sin-senal-anexos'],
    no: NO_DATEM,
    ev: {
      'ambiente:contaminacion-agua': { donde: ['Puerto Alegría', 'Puerto América', 'Mayuriaga'], año: 2016, fuente: 'OEFA, vía Actualidad Ambiental; estado actual sin confirmar' },
      'ambito:frontera': { donde: ['Yankuntich'], año: 2023, fuente: 'MINSA, vía Actualidad Ambiental' },
      'salud:malaria-alta': { año: 2026, fuente: 'GERESA Loreto, sala situacional SE 37: 328 casos' },
      'salud:desabastecimiento': { donde: ['Shoroya Nuevo'], año: 2023, fuente: 'Nación Chapra, vía Actualidad Ambiental' },
      'acceso:fluvial': { donde: ['Yankuntich'], año: 2023, fuente: 'MINSA: tres días por río desde San Lorenzo' },
      'potable:anexos-sin-red': { donde: ['Antena 4', 'Copacabana', 'Luz del Oriente', 'Dos Hermanos', 'Paragua Poza', 'Puerto Libre', 'Vista Alegre'], año: 2022, fuente: 'RVM 020-2022-VIVIENDA-VMCS: proceso de supervisión desierto; sin estado posterior' },
      'peligro:inundacion': { donde: ['Santa Rosa', 'Copales Unidos', 'Vista Alegre', 'Yamakay', 'Bancal', 'Paragua Poza', 'Puerto Libre', 'Copacabana', 'Antena 4', 'Puerto América'], año: 2025, fuente: 'ANA, vía Andina, 8/5/2025: trece puntos críticos' },
      'educacion:eib': { año: 2023, fuente: 'Plan de Vida de la Nación Chapra: docentes EIB en inicial, primaria y secundaria' },
      'conflicto:activo': { año: 2026, fuente: 'Convoca, 1/9/2026: oposición a reactivar el Lote 64' },
      'ambiente:deforestacion': { año: 2025, fuente: 'Vigilante Amazónico, 13/1/2025: tala ilegal denunciada; sin superficie medida' },
      'eco:agricultura': { año: 2025, fuente: 'INEI, Censo 2025: 2 485 de 3 379 ocupados en agricultura, pesca o minería' },
      'eco:forestal': { año: 2023, fuente: 'Plan de Vida de la Nación Chapra: madera vendida en Yurimaguas' },
      'residuos:botadero': { año: 2023, fuente: 'Plan de Vida de la Nación Chapra: botaderos comunales llenos' },
      'tic:sin-senal-anexos': { donde: ['Puerto América'], año: 2024, fuente: 'UNICEF, 19/2/2024: personal de salud sin señal ni internet' },
    },
  },

  riosantiago: {
    nombre: 'Río Santiago (Condorcanqui, Amazonas)',
    ubigeo: '010403',
    alt_min: 107, alt_max: 375,
    num: { ...numerosDe('010403'), centros_poblados: 68 },
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'ambito:frontera', 'lengua:amazonica', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'potable:anexos-sin-red', 'acceso:fluvial', 'peligro:lluvias', 'peligro:inundacion', 'salud:dci-alta', 'educacion:eib', 'educacion:pocos-siguen-estudios', 'seguridad:sin-comisaria', 'seguridad:datos-dispersos', 'eco:cacao', 'eco:agricultura', 'org:asociaciones-productores', 'residuos:botadero', 'conflicto:activo', 'ambiente:contaminacion-agua?'],
    no: NO_DATEM,
    ev: {
      'potable:anexos-sin-red': { año: 2025, fuente: 'Censo 2025, cuadro 1144: 3 095 de 4 799 viviendas sin red ni pilón' },
      'lengua:amazonica': { año: 2025, fuente: 'Censo 2025, cuadro 1083: 13 450 otra lengua originaria y 5 641 awajún' },
      'ambito:frontera': { año: 2026, fuente: 'Decreto Supremo 018-2026-PCM' },
      'peligro:lluvias': { año: 2025, donde: ['Onanga'], fuente: 'Decreto Supremo 102-2025-PCM; INDECI, 3/7/2025' },
      'peligro:inundacion': { año: 2025, donde: ['Onanga'], fuente: 'INDECI, resumen de emergencias 111 de 2025' },
      'salud:dci-alta': { año: 2026, fuente: 'Gobierno Regional de Amazonas, corte 28/2/2026: 36 %' },
      'educacion:eib': { año: 2026, fuente: 'Defensoría del Pueblo, Informe 287' },
      'educacion:pocos-siguen-estudios': { año: 2025, fuente: 'Alcalde distrital, audiencia del Congreso, 11/3/2025' },
      'seguridad:sin-comisaria': { año: 2026, fuente: 'Exposición de motivos del DS 018-2026-PCM' },
      'seguridad:datos-dispersos': { año: 2026, fuente: 'Exposición de motivos del DS 018-2026-PCM' },
      'eco:cacao': { año: 2026, fuente: 'Climate Alliance, 11/8/2026' },
      'residuos:botadero': { año: 2021, donde: ['Puerto Galilea', 'La Poza'], fuente: 'Plan de cierre del botadero, SINIA' },
      'conflicto:activo': { año: 2025, donde: ['Fortaleza', 'San Rafael'], fuente: 'Actualidad Ambiental, 15/7/2025; Caretas, 9/1/2026' },
      'ambiente:contaminacion-agua': { año: 2026, fuente: 'Denuncias del GTANW y La República, 22/10/2026; falta análisis de laboratorio' },
    },
  },

  cahuapanas: {
    nombre: 'Cahuapanas (Datem del Marañón, Loreto)',
    ubigeo: '160702',
    alt_min: 128, alt_max: 319,
    num: { ...numerosDe('160702'), centros_poblados: 51 }, // sin pob2017: el directorio suma 6 336 y otras fuentes citan cerca de 7 900
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'lengua:amazonica', 'potable:anexos-sin-red', 'acceso:fluvial', 'acceso:aislado-lluvias', 'peligro:inundacion', 'peligro:sismo', 'salud:tos-ferina', 'educacion:eib'],
    no: NO_DATEM,
    ev: {
      'potable:anexos-sin-red': { año: 2025, fuente: 'Censo 2025, cuadro 1144: 2 160 de 2 230 viviendas sin red ni pilón' },
      'acceso:fluvial': { año: 2026, fuente: 'Diario Voces, 3/12/2026; ATV, 23/12/2026' },
      'acceso:aislado-lluvias': { año: 2026, donde: ['río Sillay'], fuente: 'ATV, 23/12/2026: palizada cierra el paso' },
      'peligro:inundacion': { año: 2026, donde: ['río Sillay'], fuente: 'ATV, 23/12/2026' },
      'peligro:sismo': { año: 2019, fuente: 'Decreto Supremo 140-2019-PCM' },
      'salud:tos-ferina': { año: 2025, fuente: 'GERESA Loreto, sala situacional SE 37 de 2026: 227 casos en 2025 y 1 en 2026' },
      'educacion:eib': { año: 2026, fuente: 'Diario Voces, 25/3/2026: UGEL intercultural bilingüe del Datem' },
    },
  },

  manseriche: {
    nombre: 'Manseriche (Datem del Marañón, Loreto)',
    ubigeo: '160703',
    alt_min: 137, alt_max: 290,
    num: { ...numerosDe('160703'), centros_poblados: 42 }, // sin pob2017: el censo de 2017 dejó comunidades fuera
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'lengua:amazonica', 'cubre:agua-proyecto?'],
    no: NO_DATEM,
    ev: {
      'cubre:agua-proyecto': { año: 2023, fuente: 'PNSR anunció 1 023 módulos de lluvia; confirmar entrega' },
    },
  },

  urarinas: {
    nombre: 'Urarinas (Loreto, Loreto)',
    ubigeo: '160305',
    alt_min: 100, alt_max: 158,
    num: { ...numerosDe('160305'), centros_poblados: 95 },
    si: ['region:selva', 'agua:rio', 'org:comunidades-nativas', 'lengua:amazonica', 'sanea:defecacion-aire-libre', 'energia:sin-red-anexos', 'potable:anexos-sin-red', 'ambiente:contaminacion-agua', 'salud:tos-ferina', 'salud:malaria-alta', 'peligro:inundacion', 'educacion:eib', 'eco:artesania', 'cultura:patrimonio-inmaterial', 'comunidad:desconfianza-municipio', 'acceso:fluvial?', 'conflicto:activo?'],
    no: NO_DATEM,
    ev: {
      'lengua:amazonica': { año: 2025, fuente: 'Censo 2025, cuadro 1083: 6 015 personas' },
      'potable:anexos-sin-red': { año: 2025, fuente: 'Censo 2025, cuadro 1144: 9 viviendas con red y 544 con pilón de 3 942' },
      'ambiente:contaminacion-agua': { donde: ['Cuninico', 'San Francisco', 'Nueva Esperanza', 'Santa Rosa', 'Saramurillo'], año: 2026, fuente: 'OEFA y ANA, vía Actualidad Ambiental, 2024; derrame del 7/3/2026, vía El Búho y La Voz de la Selva' },
      'salud:tos-ferina': { donde: ['río Chambira'], año: 2026, fuente: 'GERESA Loreto, sala situacional SE 37: 202 casos' },
      'salud:malaria-alta': { año: 2026, fuente: 'GERESA Loreto, SE 37: 962 casos, 56 por mil habitantes' },
      'peligro:inundacion': { donde: ['Nueva Alianza'], año: 2023, fuente: 'Radio La Voz de la Selva, 20/4/2023' },
      'educacion:eib': { donde: ['Lagartococha'], año: 2025, fuente: 'I. E. 601761 con docente bilingüe, El Búho, 9/8/2025' },
      'cultura:patrimonio-inmaterial': { año: 2024, fuente: 'Tejido ela o cachihuango, vía Andina' },
      'comunidad:desconfianza-municipio': { año: 2025, fuente: 'FEIURCHA, Inforegión, 25/4/2025; diez quejas ante la Defensoría en 2025' },
      'conflicto:activo': { año: 2026, fuente: 'Indicio: control territorial en el Lote 8, El Búho, 7/1/2026; falta el reporte de la Defensoría' },
    },
  },

  puyusca: {
    nombre: 'Puyusca (Parinacochas, Ayacucho)',
    ubigeo: '050706',
    alt_min: 2772, alt_max: 3812,
    num: {
      pob: 2368, pob60: 653, pob0_14: 515, pob3: 2305, quechua: 1647, aimara: 2, pob2017: 2062,
      centros_poblados: 60,
      hogares: 984, hog_quema: 602, hog_internet_movil: 521, hog_internet_fijo: 40, hog_celular: 858,
      viviendas: 945, viv_agua_red: 814, viv_sin_desague_red: 499,
    },
    si: [
      'region:sierra', 'agua:laguna', 'agua:manantiales', 'org:comunidades-campesinas',
      'eco:agricultura', 'eco:ganaderia-leche', 'eco:truchas', 'riego:canales', 'riego:obra-en-curso',
      'turismo:paisaje', 'turismo:fauna', 'turismo:arqueologia', 'ambiente:acr-propuesta',
      'peligro:lluvias', 'peligro:granizo', 'peligro:incendio-pastos', 'peligro:volcan?',
      'residuos:botadero', 'salud:essalud-en-provincia', 'educacion:superior-en-provincia',
    ],
    no: [
      'agua:mar', 'region:costa', 'region:selva', 'acceso:capital-provincia', 'residuos:relleno-sanitario',
      'eco:turismo-activo', 'salud:essalud-fuera', 'ambito:vraem-directo', 'ambito:vraem-influencia', 'ambito:frontera',
    ],
    ev: {
      'agua:laguna': { donde: ['Colloni', 'Yuracchuasi', 'Incahuasi'], año: 2009, fuente: 'Ordenanza Regional 019-2009 (laguna Parinacochas)' },
      'turismo:fauna': { donde: ['Laguna Parinacochas'], año: 2020, fuente: 'Censo de flamencos, Andina' },
      'peligro:lluvias': { donde: ['Incuyo', 'Cayaracc'], año: 2026, fuente: 'INDECI reporte 2968' },
      'peligro:granizo': { donde: ['Incuyo', 'Cayaracc'], año: 2026, fuente: 'INDECI reporte 2968' },
      'peligro:incendio-pastos': { año: 2024, fuente: 'El Búho / Jornada' },
      'peligro:volcan': { fuente: 'Volcán Sara Sara a la vista desde Incahuasi; CONFIRMAR actividad con IGP' },
      'residuos:botadero': { donde: ['Puchcco Yacu'], año: 2026, fuente: 'OEFA inventario, fila 554' },
      'riego:obra-en-curso': { donde: ['Poltotoca', 'Incuyo'], año: 2022, fuente: 'CUI 2340792' },
    },
  },

  lampa: {
    nombre: 'Lampa (Páucar del Sara Sara, Ayacucho)',
    ubigeo: '050804',
    alt_min: 1892, alt_max: 3914,
    num: {
      pob: 2415, pob60: 541, pob0_14: 529, pob3: 2340, quechua: 1685, aimara: 6, pob2017: 1953,
      centros_poblados: 32,
      hogares: 907, hog_quema: 322, hog_internet_movil: 395, hog_internet_fijo: 12, hog_celular: 844,
      viviendas: 883, viv_agua_red: 809, viv_sin_desague_red: 421,
    },
    si: [
      'region:sierra', 'org:comunidades-campesinas',
      'eco:agricultura', 'eco:cuy', 'eco:ganaderia-leche?', 'riego:canales', 'riego:obra-en-curso',
      'cultura:fiesta-patronal', 'cultura:patrimonio-edificado',
      'peligro:heladas', 'peligro:lluvias', 'residuos:botadero',
      'salud:essalud-fuera', 'educacion:superior-en-provincia',
    ],
    no: [
      'agua:mar', 'region:costa', 'region:selva', 'acceso:capital-provincia', 'eco:turismo-activo',
      'salud:essalud-en-provincia', 'ambito:vraem-directo', 'ambito:vraem-influencia', 'ambito:frontera',
    ],
    ev: {
      'riego:canales': { donde: ['Sacraca'], fuente: 'PRIDER 2024, prensa 2025 y 2026' },
      'cultura:fiesta-patronal': { donde: ['Lampa'], fuente: 'Qero Qayle, Señor de Lampa' },
      'peligro:heladas': { año: 2025, fuente: 'Cuna Más, heladas 2025' },
      'peligro:lluvias': { donde: ['Nahuapampa', 'Colcabamba'], año: 2026, fuente: 'INDECI reportes 2079 (2024) y 1411 (2026)' },
      'residuos:botadero': { donde: ['Yuraq Yuraq', 'Pelotanapampa'], año: 2026, fuente: 'OEFA' },
      'eco:ganaderia-leche': { fuente: 'Solo un registro audiovisual de experiencia láctea: indicio' },
      'salud:essalud-fuera': { fuente: 'CAP I más cercano en Coracora (otra provincia)' },
    },
  },

  chumpi: {
    nombre: 'Chumpi (Parinacochas, Ayacucho)',
    ubigeo: '050702',
    alt_min: 1887, alt_max: 3969, // directorio 2017: Sanqui Loma 1 887, Sorani 3 969; capital 3 226
    num: {
      pob: 1998, pob60: 574, pob0_14: 379, pob3: 1944, quechua: 1618, aimara: 4, pob2017: 2186,
      centros_poblados: 75,
      hogares: 861, hog_quema: 362, hog_internet_movil: 301, hog_internet_fijo: 5, hog_celular: 773,
      viviendas: 836, viv_agua_red: 630, viv_sin_desague_red: 410,
    },
    si: [
      'region:sierra', 'agua:rio', 'agua:rio-cauce-ocupado', 'agua:laguna', 'ambiente:acr-propuesta', 'turismo:fauna',
      'acceso:carretera-asfaltada', 'acceso:aislado-lluvias',
      'eco:agricultura', 'eco:ganaderia-leche', 'eco:camelidos', 'riego:canales', 'eco:mineria-artesanal?', 'riego:secano?',
      'peligro:lluvias', 'peligro:inundacion', 'peligro:huaicos', 'peligro:heladas', 'peligro:sismo',
      'riesgo:movimiento-masa', 'clima:viento-fuerte', 'clima:frio-extremo', 'ambito:zona-emergencia',
      'seguridad:abigeato', 'seguridad:sin-comisaria', 'salud:alcohol-problema',
      'salud:essalud-en-provincia', 'educacion:superior-en-provincia',
    ],
    no: [
      'agua:mar', 'region:costa', 'region:selva', 'acceso:capital-provincia', 'acceso:lejos-capital-prov', 'acceso:solo-trocha',
      'eco:turismo-activo', 'salud:essalud-fuera', 'salud:solo-puesto', 'seguridad:serenazgo',
      'ambito:vraem-directo', 'ambito:vraem-influencia', 'ambito:frontera',
    ],
    ev: {
      'agua:rio': { donde: ['Chumpi (quebradas Yanapaqcha y Cruz Pampa)', 'Acos', 'Pinahua', 'Carhuanilla'], año: 2025, fuente: 'Plan de Prevención y Reducción del Riesgo de Desastres de Chumpi 2025-2030 (CENEPRED/SIGRID doc. 19515), 1.7.2' },
      'agua:rio-cauce-ocupado': { donde: ['Chumpi, río Yanapaqcha'], año: 2025, fuente: 'Plan PPRRD, cuadro 38: 1 km sin muro de contención y viviendas rústicas al borde' },
      'agua:laguna': { donde: ['Laguna Parinacochas'], año: 2009, fuente: 'Ordenanza Regional 019-2009 (25 000 ha entre Chumpi, Puyusca y Pullo)' },
      'ambiente:acr-propuesta': { año: 2009, fuente: 'Ordenanza Regional 019-2009' },
      'turismo:fauna': { donde: ['Laguna Parinacochas'], año: 2020, fuente: 'Censo de flamencos (5 468), Andina' },
      'acceso:carretera-asfaltada': { fuente: 'Plan PPRRD, cuadro 5: Coracora-Chumpi 28 km asfaltado' },
      'acceso:aislado-lluvias': { año: 2023, fuente: 'Plan PPRRD, cuadro 39: bloqueo de carretera por derrumbes' },
      'eco:ganaderia-leche': { fuente: 'Plan PPRRD 1.5.2: queso artesanal familiar vendido a Lima, Chala, Coracora' },
      'eco:camelidos': { fuente: 'Plan PPRRD 1.5.2: crianza de vacunos, ovinos, porcinos y alpacas' },
      'eco:mineria-artesanal': { fuente: 'Censo 2007 citado en el plan: 7 % de la PEA en minas y canteras. Confirmar REINFO' },
      'riego:secano': { fuente: 'Plan PPRRD: riego por gravedad con poco acceso al agua; solo 1,89 % de tierras aptas' },
      'peligro:lluvias': { donde: ['Chumpi', 'Acos', 'Pinahua', 'Carhuanilla'], año: 2026, fuente: 'SINPAD (34 % de eventos), emergencia por lluvias 2026' },
      'peligro:inundacion': { donde: ['Chumpi: Jr. Tahuantinsuyo, Jr. Los Incas, Cruz Pampa', 'Acos', 'Pinahua', 'Carhuanilla'], año: 2025, fuente: 'Plan PPRRD, cuadro 38 (inundación pluvial)' },
      'peligro:huaicos': { donde: ['Río Yanapaqcha'], año: 2025, fuente: 'Plan PPRRD, cuadro 38' },
      'peligro:heladas': { año: 2023, fuente: 'SINPAD: 7 instituciones educativas afectadas; noches de -5 a -10 °C en invierno' },
      'peligro:sismo': { año: 2026, fuente: 'Estado de emergencia por sismos del 20/08/2026 (Chumpi, Coracora, Pullo, Upahuacho)' },
      'riesgo:movimiento-masa': { donde: ['Chumpi: Jr. Túpac Amaru'], año: 2025, fuente: 'Plan PPRRD 2.2.3, escenario de lluvias con movimiento en masa' },
      'clima:viento-fuerte': { año: 2025, fuente: 'SINPAD: 17 % de eventos' },
      'clima:frio-extremo': { fuente: 'Plan PPRRD 1.10.2: -5 a -10 °C en noches de invierno' },
      'ambito:zona-emergencia': { año: 2026, fuente: 'Lluvias (ene-mar 2026) y sismos (ago 2026, 60 días); confirmar si siguen vigentes' },
      'seguridad:abigeato': { donde: ['Chumpi', 'Bellavista'], año: 2025, fuente: 'Plan PPRRD 1.6.3: 30 % de denuncias' },
      'salud:alcohol-problema': { donde: ['Chumpi', 'Pinahua', 'Bellavista'], año: 2025, fuente: 'Plan PPRRD 1.6.3: 40 % de denuncias' },
      'seguridad:sin-comisaria': { fuente: 'Plan PPRRD 1.6.3: depende de la comisaría de Coracora' },
      'salud:solo-puesto': { fuente: 'Centro de salud I-3 en Chumpi y puestos I-1 en Acos, Bellavista, Carhuanilla' },
    },
  },
  pisacoma: {
    ...pisacomaCenso,
    nombre: 'Pisacoma (Chucuito, Puno)',
    si: [...pisacomaCenso.si, 'region:sierra', 'acceso:carretera-asfaltada', 'peligro:heladas', 'riego:canales', 'servicio:jass?', 'salud:essalud-en-provincia', 'educacion:superior-en-provincia'],
    no: [...pisacomaCenso.no, 'region:costa', 'region:selva', 'agua:mar'],
    ev: {
      'region:sierra': { año: 2017, fuente: 'INEI, directorio de localidades: 3 885 a 4 592 m s. n. m.' },
      'acceso:carretera-asfaltada': { año: 2024, fuente: 'Gobierno Regional Puno, entrega tramo II Kelluyo–Pisacoma de 27,303 km, 25/09/2024' },
      'peligro:heladas': { año: 2025, donde: ['Bajo Chambalaya', 'Central Rosario', 'Amotiri', 'Centro Chambalaya', 'Alto Chambalaya', 'Quenta', 'Fato', 'Aziruni'], fuente: 'COEN-INDECI reporte 0633, 16/01/2025: 370 ha afectadas al corte' },
      'riego:canales': { año: 2025, donde: ['Calasani', 'Callasa', 'Chambalaya Kaquingorani', 'Vilcallamas Arriba'], fuente: 'ANA RA 0200-2025: mantenimiento de 14 sistemas, 176,2 km' },
      'servicio:jass': { año: 2021, donde: ['Bajo Vilcallamas'], fuente: 'ANA RD 0017-2021, licencia de uso poblacional; verificar operación actual' },
      'salud:essalud-en-provincia': { fuente: 'Directorio de EsSalud, CAP I Desaguadero; verificar establecimiento asignado' },
      'educacion:superior-en-provincia': { año: 2025, fuente: 'RVM 114-2025-MINEDU, licenciamiento del IES público Juli' },
    },
  },
  kelluyo: {
    ...kelluyoCenso,
    nombre: 'Kelluyo (Chucuito, Puno)',
    si: [...kelluyoCenso.si, 'region:sierra', 'acceso:carretera-asfaltada', 'peligro:heladas', 'peligro:inundacion', 'peligro:incendio-pastos', 'riesgo:sequia-alto', 'clima:viento-fuerte', 'salud:essalud-en-provincia', 'educacion:superior-en-provincia'],
    no: [...kelluyoCenso.no, 'region:costa', 'region:selva', 'agua:mar'],
    ev: {
      'region:sierra': { año: 2017, fuente: 'INEI, directorio de localidades: 3 831 a 4 320 m s. n. m.' },
      'acceso:carretera-asfaltada': { año: 2024, fuente: 'Gobierno Regional Puno, entrega tramo II Kelluyo–Pisacoma de 27,303 km, 25/09/2024' },
      'peligro:heladas': { año: 2025, fuente: 'COEN-INDECI reporte 1445, 04/02/2025, daños agrícolas por helada del 14/01/2025' },
      'peligro:inundacion': { año: 2026, donde: ['Jacha Queluyo', 'Chiuanuma', 'Huanune', 'Tulacollo'], fuente: 'PPRRD Kelluyo 2026-2030, pp. 59-81: 3 inundaciones históricas y localidades de riesgo muy alto' },
      'peligro:incendio-pastos': { año: 2026, fuente: 'PPRRD Kelluyo, registro SINPAD 2003-2024: 8 incendios forestales' },
      'riesgo:sequia-alto': { año: 2026, fuente: 'PPRRD Kelluyo 2026-2030, tablas 64-65, escenarios de sequía por centro poblado' },
      'clima:viento-fuerte': { año: 2026, fuente: 'PPRRD Kelluyo, registro SINPAD 2003-2024: 9 eventos de viento fuerte' },
      'salud:essalud-en-provincia': { fuente: 'Directorio de EsSalud, CAP I Desaguadero; verificar establecimiento asignado' },
      'educacion:superior-en-provincia': { año: 2025, fuente: 'RVM 114-2025-MINEDU, licenciamiento del IES público Juli' },
    },
  },

  limbani: {
    ...limbaniCenso,
    nombre: 'Limbani (Sandia, Puno)',
    si: [...limbaniCenso.si, 'region:sierra', 'peligro:lluvias', 'peligro:huaicos', 'peligro:inundacion', 'acceso:aislado-lluvias', 'conflicto:activo', 'salud:essalud-en-provincia', 'educacion:superior-en-provincia'],
    no: [...limbaniCenso.no, 'region:costa', 'agua:mar'],
    ev: {
      'region:sierra': { año: 2017, fuente: 'INEI, directorio: capital a 3333 m, localidades de 870 a 4630 m; también ceja de selva' },
      'peligro:lluvias': { año: 2024, donde: ['Punchini', 'Chamacani'], fuente: 'COEN-INDECI reporte 2311, 6/3/2024: desborde y deslizamiento del 31/1/2024' },
      'peligro:huaicos': { año: 2024, donde: ['Chamacani (Huancasayani)'], fuente: 'COEN-INDECI reporte 2311: deslizamiento con daño a infraestructura vial y educativa' },
      'peligro:inundacion': { año: 2024, donde: ['Punchini', 'río Chinchalamani'], fuente: 'COEN-INDECI reporte 2311: viviendas dañadas por desborde' },
      'acceso:aislado-lluvias': { año: 2024, donde: ['Chamacani'], fuente: 'COEN-INDECI reporte 2311: daño a carretera y puente; comprobar duración y recorrido alternativo' },
      'conflicto:activo': { año: 2026, fuente: 'Defensoría del Pueblo, RCS 272 octubre: Coasa–Limbani, fase de acuerdos' },
      'salud:essalud-en-provincia': { fuente: 'EsSalud directorio de redes, Posta Médica Sandia' },
      'educacion:superior-en-provincia': { año: 2025, fuente: 'Gobierno Regional Puno: gestión de mejora del IESTP San Juan del Oro; verificar oferta y licenciamiento' },
    },
  },

  pacaipampa: {
    ...pacaipampaCenso,
    nombre: 'Pacaipampa (Ayabaca, Piura)',
    si: [...pacaipampaCenso.si, 'region:sierra', 'acceso:aislado-lluvias', 'peligro:lluvias', 'peligro:huaicos', 'riesgo:movimiento-masa', 'clima:viento-fuerte', 'seguridad:serenazgo?', 'org:rondas?', 'servicio:jass?', 'riego:canales', 'salud:essalud-en-provincia', 'educacion:superior-en-provincia'],
    no: [...pacaipampaCenso.no, 'region:costa', 'region:selva', 'agua:mar'],
    ev: {
      'region:sierra': { año: 2017, fuente: 'INEI, directorio de 135 localidades de 1105 a 3303 m; páramos en partes altas' },
      'peligro:lluvias': { año: 2026, donde: ['Tailín', 'Tauma', 'Méjico', 'San José de Matalacas'], fuente: 'COEN-INDECI reportes 3014 (marzo) y 15631 (noviembre)' },
      'peligro:huaicos': { año: 2026, donde: ['Tailín'], fuente: 'COEN-INDECI 3014, 4/3/2026: deslizamiento del 2/3; verificar cuadro que rotula Frías' },
      'riesgo:movimiento-masa': { año: 2022, fuente: 'PPRRD 2022–2024, cuadros 38 y 40; actualizar escenario' },
      'acceso:aislado-lluvias': { año: 2026, fuente: 'COEN-INDECI 15631, 7/11/2026: daños a viviendas y vías; verificar interrupción por tramo' },
      'clima:viento-fuerte': { año: 2022, donde: ['Totora', 'Carmen de Curilcas', 'La Cría de San Pablo'], fuente: 'PPRRD 2022–2024, cuadro 38; verificar puntos actuales' },
      'seguridad:serenazgo': { año: 2024, fuente: 'Plan de patrullaje municipal; confirmar turnos y disponibilidad de personal' },
      'org:rondas': { año: 2024, fuente: 'Plan de patrullaje municipal menciona rondas; confirmar representación activa' },
      'servicio:jass': { año: 2026, donde: ['Méjico'], fuente: 'Municipalidad, reconocimiento de consejo directivo 2026–2028; inspeccionar operación' },
      'riego:canales': { año: 2026, donde: ['Tucaque', 'Curilcas'], fuente: 'MEF, anexo de inversiones 2026, CUI 2343871 y 2506614; contrastar expediente y uso' },
      'salud:essalud-en-provincia': { fuente: 'Directorio EsSalud, Posta Médica Ayabaca; verificar adscripción' },
      'educacion:superior-en-provincia': { año: 2026, fuente: 'IESPP Manuel Vegas Castillo de Ayabaca; verificar continuidad, oferta y estado de licenciamiento' },
    },
  },

}

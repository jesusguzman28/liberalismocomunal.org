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

export const distritos = {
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
      pob: 2415, pob60: 541, pob0_14: 529, pob3: 2340, quechua: 1685, aimara: 0, // el cuadro 1083 solo reporta quechua y castellano pob2017: 1953,
      centros_poblados: 32,
      hogares: 907, hog_quema: 322, hog_internet_movil: 395, hog_internet_fijo: 12, hog_celular: 844,
      viviendas: 883, viv_agua_red: 809, viv_sin_desague_red: 421,
    },
    si: [
      'region:sierra', 'org:comunidades-campesinas',
      'eco:agricultura', 'eco:cuy', 'eco:ganaderia-leche?', 'riego:canales', 'riego:obra-en-curso',
      'cultura:fiesta-patronal', 'cultura:patrimonio-edificado',
      'peligro:heladas', 'residuos:botadero',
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
}

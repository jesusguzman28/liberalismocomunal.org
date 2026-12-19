# Lampa, Páucar del Sara Sara, Ayacucho — investigación territorial

UBIGEO 050804. Revisión documental del 19 de diciembre de 2026. Aplicación de [la metodología territorial](../../METODOLOGIA-TERRITORIAL.md). Los resultados de campo, cotizaciones e intervención efectiva requieren actualización con las comunidades y las entidades responsables.

## Fuentes y datos de 2025

El [Sistema de Cuadros Interactivos de los Censos Nacionales 2025](https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos) ofrece el filtro distrito Lampa, Ayacucho, Páucar del Sara Sara. Se obtuvieron directamente de la consulta del portal los datos del distrito (identificador geográfico 9050804, UBIGEO 050804). Los valores siguientes corresponden a la fila distrital, no a la nacional incluida en la respuesta.

| Tema (identificador del cuadro) | Resultado distrital |
|---|---|
| 974 — Sexo | 2 415 habitantes censados, 1 200 hombres, 1 215 mujeres |
| 977 — Grandes grupos de edad | 529 de 0 a 14 años, 1 345 de 15 a 59, 541 de 60 años o más |
| 1025 — Seguro de salud | 2 138 SIS, 248 EsSalud, 1 fuerzas armadas, 8 privado, 2 otro, 24 ninguno. Respuestas posibles múltiples |
| 1032 — Asistencia escolar 3–24 años | 761 personas, 640 asisten y 121 no asisten |
| 1052 — Uso de TIC, 3 años o más | 1 489 sí, 851 no, de 2 340 personas |
| 1083 — Idiomas con los que aprendió a hablar, 3 años o más | 1 685 quechua, 1 818 castellano. Denominador 2 340 y categorías no excluyentes |
| 1144 — Procedencia del agua | 883 viviendas particulares con ocupantes presentes que viven permanentemente, 809 red pública, 11 cisterna, 10 manantial, 19 río/acequia/lago/laguna, 34 otro |
| 1152 — Eliminación de excretas | 883 viviendas; 277 red dentro de casa, 185 red dentro de lote, 18 letrina tratada, 13 séptico o biodigestor, 303 pozo ciego o negro, 1 río/acequia/canal, 68 sin conexión al aire libre, 18 otra forma |
| 1187 — Eliminación de residuos | 907 hogares; 688 recolector municipal, 322 quema, 105 entierro, 97 calle/parque/terreno/chacra, 9 río/acequia/lago/laguna/mar, 249 alimento animal. Respuestas múltiples |
| 1196 — TIC en el hogar | 907 hogares; 844 celular, 12 internet fijo, 395 internet móvil, 96 laptop, 12 computadora, 12 tableta. Respuestas múltiples |
| 2460 — Rama de actividad de la PEA ocupada | 1 309 personas, 752 agricultura/pesca/minería (categoría agregada), 62 manufactura, 91 construcción, 111 comercio, 55 restaurantes/hoteles, 42 transporte/comunicaciones, 196 otros servicios |

Reproducción técnica de la consulta pública que utiliza la interfaz del INEI: `POST https://censos2025.inei.gob.pe/api/v1/resultados/cuadro-interactivo`, cuerpo JSON con `idTema` de la tabla anterior, `tipoFiltro: "SELECCION_MULTIPLE"`, `multiplesGeografias: [9050804]`, `labelAmbito: "Distrital"` y `nombreIndicador` según el cuadro. Extraer la fila `ubigeo: "050804"`; las etiquetas se encuentran en `columnasRenderizado`, los valores en `data`. No usar los totales nacionales como distritales.

## Inventario territorial

El [Directorio Nacional de Centros Poblados, Censo 2017, tomo II, p. 500](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/tomo2.pdf#page=116) enumera 32 localidades, que suman 1 953 habitantes censados. Sus poblaciones y altitudes se incorporaron en `src/data/lampa.js`. Sacraca tenía 967 habitantes y Lampa 403, juntos el 70,1 % del total de 2017; las otras localidades reunían 583. El padrón municipal y los catálogos secundarios incluyen denominaciones adicionales o variantes. El conteo de cada localidad es histórico; actualización distrital 2025 no debe repartirse arbitrariamente entre localidades. El rango de altitudes es 1 892–3 914 m s. n. m. El censo de comunidades campesinas identifica San Juan Bautista de Lampa.

## Hallazgos y diseño de propuestas propias

| Ámbito | Evidencia consignada en la ficha | Decisión |
|---|---|---|
| Economía | MIDAGRI: cinco sectores y superficie agrícola, censo económico 2022, Censo 2025; festival del cuy, negocio local, registro audiovisual de experiencia láctea | Red abierta de venta, información y logística, con precios netos y libre asociación |
| Saneamiento | Censo 2025, 68 sin conexión al aire libre y 303 pozos ciegos; antecedente de interrupción de agua 2024 | Diagnóstico y solución individual/agrupada/reposición según contexto |
| Emergencias | INDECI 2079 (2024) y 1411 (2026); Cuna Más, heladas 2025 | Red comunal de avisos con respaldo, mapas, simulacros y protocolo de validación |
| Riego | PRIDER 2024, reportes periodísticos de febrero 2025 y noviembre 2026 | Servicio de entrega, turnos, continuidad y mantenimiento complementario a la obra |
| Alimentación | SIEN diciembre 2022 difundido por Correo, Censo 2025, actividades de producción local | Acompañar controles y orientar acceso a alimentos con personal de salud, coordinado con acciones vigentes |
| Salud y EsSalud | Censo 2025 (248 afiliados declarados), establecimientos locales, CAP I Coracora | Demanda agregada, puntos de atención acordados y sustento provincial a EsSalud |
| Educación | MINEDU 2025–26, Censo 2025, oferta de estudios superiores en Pausa, Fiscalía de Familia 2026 | Espacios de estudio, orientación y conexión con opciones de estudio y trabajo, orientación confidencial |
| Residuos | Censo 2025, OEFA 2026 y valorización registrada | Rutas medibles, separación voluntaria, recuperación ambiental |
| Cultura y turismo | Qero Qayle, festival del cuy, convenio de recuperación de iglesia matriz, actividad de restaurantes y hoteles Censo 2025 | Ruta cultural y gastronómica piloto, operadores voluntarios, demanda medida |

El inventario de referencias directas, con las fechas de la evidencia, se conserva en `src/data/lampa.js`. La interpretación y los proyectos desarrollados están en `src/data/lampa-project-arguments.js`. La fotografía de la plaza es de Sebastian Velazco Motta, 11/06/2017, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Qero_Qayles._Llegada_de_cargadores_a_la_Plaza_del_distrito_de_Lampa.jpg), CC BY-SA 4.0, descargada sin modificación del archivo original.

## Indicadores pendientes de una línea de base local completa

- Alcohol, salud mental, violencia intrafamiliar y maternidad adolescente: buscar indicadores agregados por edades y territorio en salud, CEM, DEMUNA y Fiscalía, además de evidencia local. No se emplean tasas regionales como si correspondieran a Lampa. El antecedente de orientación escolar se recoge en educación. En caso de que se confirme demanda específica, diseñar intervenciones independientes con el personal competente y con privacidad.
- Seguridad y cámaras: levantar incidentes por lugar y horario, respuesta, conectividad y capacidades. La red de alertas tiene un sustento local. Para seguridad ciudadana, evaluar sistemas inteligentes de información, cámaras, detección de eventos y lectura de placas únicamente donde hechos acreditados y la evaluación técnica y jurídica lo justifiquen. La intervención no presupone criminalidad ni instala reconocimiento indiscriminado.
- Minas: confirmar actividad efectiva, derechos y expedientes en mapas oficiales de INGEMMET, MINEM y DREM. La categoría laboral 2025 agrupa agricultura, pesca y minería e impide desagregarla como minería.
- Terminal, mercado, rutas: aforos de pasajeros y carga, horarios, tarifas, oferta privada y pública, viajes de usuarios. Priorizar la logística compartida y accesibilidad según demanda, antes de elegir intervenciones físicas.
- Riesgos: completar mapa de exposición, medidas vigentes, comunicación existente, rutas y condiciones actuales con COEL y comunidades. Los informes de emergencia describen la fecha indicada.

## Supuestos de proyectos y presupuesto

El usuario solicitó precios asumidos para que cada proyecto tenga un escenario presupuestal desde que se abre. Los precios y cantidades se forman como insumos editables de planificación local; cada ficha calcula partidas, implementación, operación y brecha de financiamiento. No se atribuyen los montos a una orden de servicio, cotización comercial o inversión existente. Se debe comparar con costos observados, metrados, espacio y personal disponible antes de formular o contratar. Los escenarios de beneficios son ejercicios explícitos con fórmulas transparentes y datos de referencia; los resultados reales deben medirse con usuarios.

Los proyectos traducen capítulos concretos de *Libertad en los Andes* a mecanismos de gestión: libertad de elección, competencia y asociación de productores, acceso a servicios cercanos, autonomía comunal, control de costos y calidad, educación para decidir y continuidad de las prácticas culturales elegidas por la propia comunidad.

## Referencias geográficas para los relatos ilustrativos

Se incorporaron escenas hipotéticas con nombres de pila ficticios y se conservaron hechos y cifras con fuente. Los lugares públicos se verificaron mediante el [Programa Municipal EDUCCA 2023 de Lampa](https://sinia.minam.gob.pe/sites/default/files/archivos/public/docs/PME%202023%20-%20MD%20LAMPA%20%28Ayacucho%29.pdf#page=3) (jirón Comercio en la plaza de armas), el [directorio MINSA del establecimiento en barrio Pampahuayco, Sacraca](https://www.gob.pe/es/23992-conocer-establecimientos-de-salud-que-realizan-examenes-de-antigeno-prostatico-especifico-psa-en-el-peru), el [documento MINEDU sobre avenida San Cristóbal y la proximidad al colegio José María Arguedas](https://evaluaciondocente.perueduca.pe/media/11686353050AYACUCHO.pdf#page=159) y la [ONPE sobre la ubicación de la institución Señor de Lampa en la plaza](https://www.onpe.gob.pe/elecciones/2022/elecciones-regionales-municipales/docs/locales-capacitacion.pdf#page=40). Las circunstancias personales de los personajes no son testimonios recabados ni permiten atribuir brechas distritales a domicilios específicos.

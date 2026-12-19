# Puyusca, Parinacochas, Ayacucho — investigación territorial

UBIGEO 050706. Capital: Incuyo. Revisión documental del 19 de diciembre de 2026. Aplicación de [la metodología territorial](../../METODOLOGIA-TERRITORIAL.md). Es una investigación documental: no se han realizado consultas de campo. Las necesidades, costos y acuerdos deben confirmarse con la municipalidad, las comunidades y las entidades responsables.

## Fase I. Identificación e inventario

### Datos de 2025

Consulta pública del [Sistema de Cuadros Interactivos de los Censos Nacionales 2025](https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos), identificador geográfico 9050706. Se tomó la fila `ubigeo: "050706"`, no la nacional.

| Tema (identificador) | Resultado distrital |
|---|---|
| 974 — Sexo | 2 368 habitantes censados, 1 160 hombres, 1 208 mujeres |
| 977 — Grandes grupos de edad | 515 de 0 a 14 años, 1 200 de 15 a 59, 653 de 60 o más (27,6 %) |
| 1025 — Seguro de salud | 2 176 SIS, 149 EsSalud, 15 privado, 1 otro, 38 ninguno. Respuestas múltiples posibles |
| 1032 — Asistencia de 3 a 24 años | 724 personas, 601 asisten, 123 no asisten |
| 1052 — Uso de TIC, 3 años o más | 1 430 sí, 875 no, de 2 305 |
| 1083 — Lengua materna, 3 años o más | 1 647 quechua, 1 621 castellano, 2 aimara, 26 no sabe. Denominador 2 305, categorías no excluyentes |
| 1144 — Procedencia del agua | 945 viviendas; 814 red pública, 4 pilón, 2 cisterna, 72 manantial, 22 río/acequia/laguna, 31 otro |
| 1152 — Eliminación de excretas | 945 viviendas; 409 red en vivienda, 37 red en lote, 74 letrina, 82 séptico o biodigestor, 195 pozo ciego, 1 río, 125 sin conexión al aire libre, 22 otro |
| 1187 — Eliminación de residuos | 984 hogares; 411 recolector municipal, 48 informal, 602 quema, 286 entierro, 162 calle/terreno/chacra, 18 río/laguna, 256 alimento animal. Respuestas múltiples |
| 1196 — TIC en el hogar | 984 hogares; 858 celular, 521 internet móvil, 40 internet fijo, 41 laptop, 21 computadora, 8 tableta, 35 teléfono fijo, 62 TV por cable |
| 2460 — Rama de la PEA ocupada | 1 457; 1 044 agricultura/pesca/minería (agregado), 26 manufactura, 82 construcción, 116 comercio, 56 restaurantes y hoteles, 21 transporte, 112 otros servicios |

Reproducción: `POST https://censos2025.inei.gob.pe/api/v1/resultados/cuadro-interactivo` con `idTema`, `tipoFiltro: "SELECCION_MULTIPLE"`, `multiplesGeografias: [9050706]`, `labelAmbito: "Distrital"`.

### Inventario de localidades

El [Directorio Nacional de Centros Poblados, Censo 2017, tomo II, pp. 493–494](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/tomo2.pdf#page=110) enumera 60 centros poblados con 2 062 habitantes censados. Incuyo tenía 822 y Lacaya 275 (53,2 % juntos); Yuracchuasi 164, Ccolloni 132, Sallasalla 129, Calera 86, Collahuacho 82, Untuco 70, Quishuarani 51 y Cayaracc 46. 23 localidades no tenían población censada en esa fecha. Altitudes entre 2 772 (Puyusca, el pueblo) y 3 812 m s. n. m. (Huaylla Huasi). La lista completa está en `src/data/puyusca.js`.

Variantes y nombres adicionales: Colloni (Ccolloni), Cayarac (Cayaracc), Osccollo (Oscollo) en el registro EIB; Incahuasi, Intihuatana, Tarco y Tantanilla en la Ordenanza Regional 019-2009; canal Pusccu Yacu (INDECI) y botadero Puchcco Yacu (OEFA). Deben reconciliarse con el padrón municipal.

Servicios provinciales de referencia: CAP I de EsSalud en Coracora (nueva infraestructura, marzo de 2024), IESTP César Augusto Guardia Mayorga e IESP Filiberto García Cuéllar (licenciado en 2025), ambos en Coracora.

## Fase II. Registro de evidencia

| Localidad | Hallazgo | Fecha del hecho | Fuente | Respaldo |
|---|---|---|---|---|
| Incuyo y Cayaracc | Lluvias, vientos y granizo: 303 personas y 145 viviendas afectadas, 50 m de canal, 5 piscigranjas, 3 ha de cebada, alfalfa y papa; agua potable interrumpida y restablecida el 3/2/2026; colapso del canal Pusccu Yacu. Emergencia por DS 019-2026-PCM | 31/1/2026 | [INDECI, reporte 2968](https://portal.indeci.gob.pe/wp-content/uploads/2026/02/REPORTE-COMPLEMENTARIO-N.%C2%BA-2968-4MAR2026-LLUVIAS-INTENSAS-EN-EL-DISTRITO-DE-PUYUSCA-AYACUCHO-2.pdf) | Hecho documentado |
| Distrito | Incendio atribuido a quema de pastizales; decenas de hectáreas de avena, alfalfa y tolas; más de dos días para controlarlo | Octubre de 2024 | [El Búho, réplica de Jornada](https://elbuho.pe/2024/10/ayacucho-reportan-danos-cuantiosos-tras-dantesco-incendio-forestal/) | Reporte de prensa |
| Botadero Puchcco Yacu | Área degradada de 2,28 ha (perímetro 623,76 m), administrada por la municipalidad, condición «recuperación», inscrita en 2018 | Inventario abril 2026 | [OEFA, fila 554](https://cdn.www.gob.pe/uploads/document/file/9901386/8080932-anexo-i.pdf?v=1777903709#page=3) | Hecho documentado |
| Distrito | 146 establecimientos y locales; 97 privados: 58 comercio, 34 servicios, 4 manufactura, 1 no especificado | 2022 | [INEI, CENEC, cuadros 6.01 y 6.07](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1924/Libro05.pdf#page=134) | Hecho documentado. Corrige la versión anterior de la página, que atribuía 34 a manufactura |
| Poltotoca–Incuyo | Riego, CUI 2340792: instrumento ambiental aprobado (RDG 446-2019), titular Proyecto Especial Sierra Centro Sur; S/ 443 383 transferidos en 2022 | 2019, 2022 | [MIDAGRI](https://www.gob.pe/institucion/midagri/normas-legales/393023-rdg-n-446-2019-minagri-dvdiar-dgaaa) · [MEF](https://www.mef.gob.pe/contenidos/archivos-descarga/Anexo_2_DS032_2022EF.pdf) | Hecho documentado. Avance actual sin confirmar |
| Distrito | PIM 2026 de S/ 4,1 millones, 67,6 % de avance al 18/12/2026; mejoramiento del agua potable (S/ 467 034, 67,5 %), agua potable rural sector Poltotoca (S/ 160 590, 89,2 %), trochas sector Puyusca (S/ 221 739) | 2026 | [Gasto Público en Claro, datos SIAF](https://herramientasdeconsulta.com/gasto-publico/entidad/municipalidad-distrital-de-puyusca-ayacucho) | Fuente secundaria de datos oficiales; contrastar en Consulta Amigable |
| Incuyo, Yuracchuasi | Centro de Salud Incuyo I-3 (medicina) y Puesto de Salud Yuracchuasi I-1 (enfermería), grado de dificultad GD-4 | 2026-II | [MINSA, oferta SERUMS](https://geresaloreto.gob.pe/PanelAdministrativo/uploads/serums/serums_uid4_20260819173210_148dba97aa.pdf) | Hecho documentado |
| 13 localidades | 27 servicios educativos en el registro EIB de quechua; secundarias Héroes de Ayacucho (Incuyo), Alexander von Humboldt (Lacaya) y Antonio Raimondi (Yuracchuasi) | 2025 | [MINEDU, RVM 154-2025](https://escale.minedu.gob.pe/documents/10156/5648449/RVM_154-2025-minedu.pdf?version=1.0#page=104) | Hecho documentado |
| Laguna Parinacochas | Interés regional de conservación sobre 25 000 ha entre Chumpi, Puyusca y Pullo; comunidades de Colloni, Yuracchuasi, Incahuasi y otras pidieron un área de conservación regional | 2009 | [Ordenanza Regional 019-2009](https://cdn.www.gob.pe/uploads/document/file/1443529/ord_19_2009.pdf.pdf) | Hecho documentado; estado actual del trámite sin confirmar |
| Laguna Parinacochas | 5 468 flamencos en el censo de febrero de 2020; único sitio tan al norte con las tres especies | 2020 | [Andina](https://andina.pe/agencia/noticia-bicentenario-conoce-al-ave-cuyos-colores-inspiraron-creacion-de-bandera-peruana-812971.aspx) | Hecho documentado |
| Distrito | Hatos de bovinos criollos muestreados en Puyusca | Década de 2000 | [Revista de Investigaciones Veterinarias](https://alicia.concytec.gob.pe/vufind/Record/REVUNMSM_298796950b6922036a57a2c25315b7b6) | Antecedente histórico |

Fuente descartada: la nota de la Dirección Regional Agraria sobre inseminación de 40 vacunos en Yuracchuasi (2022), citada en la versión anterior, no pudo abrirse por un error de certificado del sitio. Se retiró hasta poder verificarla.

Imágenes: `public/plaza-puyusca.webp` mostraba en realidad la plaza de Armas del Cusco con marca de agua de una agencia, e `incuyo-puyusca.jpg` era un fotograma de YouTube sin licencia. Se retiraron. Se usa la foto de Pierre-Olivier Combelles del volcán Sara Sara y la laguna desde Incahuasi (mayo de 2002, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Le_volcan_Sarasara_et_le_lac_Parinacochas._Vue_des_hauteurs_d%27Incawasi.jpg), CC BY 3.0), sin modificaciones.

## Diagnóstico y decisión de pertinencia

| Tema | Situación | Conclusión |
|---|---|---|
| Basura | 602 de 984 hogares queman; botadero degradado | Necesidad documentada → proyecto `residuos` |
| Lluvias, granizo e incendios | Emergencia de 2026 y un incendio en 2024 | Necesidad documentada → proyecto `riesgos` |
| Riego | Canal colapsado e inversión con avance desconocido | Necesidad documentada → proyecto `riego` |
| Economía | 71,7 % de los ocupados en el agregado agropecuario, casi sin transformación local | Oportunidad sustentada → proyecto `economia` |
| Saneamiento y agua | 125 viviendas al aire libre, 72 con agua de manantial | Necesidad documentada → proyecto `agua` |
| Adultos mayores y salud | 27,6 % de la población tiene 60 años o más; dispersión y EsSalud en Coracora | Necesidad documentada → proyecto `mayores` |
| Educación | 123 de 724 no asisten; tres secundarias EIB; institutos en Coracora | Oportunidad provincial → proyecto `educacion` |
| Laguna y turismo | Interés regional, flamencos y sitio inca; sin datos de demanda | Oportunidad local, condicionada a la decisión comunal → proyecto `laguna` (piloto sin infraestructura) |
| Alimentación y anemia | Sin indicador distrital publicado | Información insuficiente. Pedir SIEN/HIS agregados al C. S. Incuyo |
| Alcohol, salud mental y maternidad adolescente | Sin indicador distrital | Información insuficiente. Pedir datos agregados a salud, DEMUNA y UGEL |
| Seguridad ciudadana | Sin registros públicos | Información insuficiente. Consultar PNP, comité distrital y rondas. No se propone tecnología |
| Minería | Agregada con agricultura en el censo | Información insuficiente. Revisar INGEMMET y DREM |

Las cifras de presupuesto de cada ficha son supuestos editables para planificación, no cotizaciones. Los personajes son ilustrativos y se presentan como tales en cada ficha.

## Pendientes para la consulta local

- Estado físico y financiero del CUI 2340792 y número de regantes de Poltotoca e Incuyo.
- Producción de leche y trucha por localidad, precios recibidos y compradores habituales.
- Número de estudiantes de 4.° y 5.° de secundaria por colegio (UGEL Parinacochas).
- Tiempo y costo del viaje Incuyo–Coracora en cada estación.
- Decisión de las comunidades de la orilla sobre visitas a la laguna.

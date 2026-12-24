# Clasificación interna de distritos

Herramienta del equipo, no se publica en la web. Etiqueta cada distrito y dice qué soluciones del banco se activan, cómo hay que adaptarlas a ese lugar y qué falta averiguar.

## La idea en una línea

**La necesidad activa, el contexto adapta.** Una red de alertas se activa porque hubo lluvias o huaicos; que sea con megáfono por anexo (pueblo silencioso entre quebradas) o con sirenas de alta potencia y mensaje al celular (ciudad con tráfico) lo decide el contexto.

## Archivos

- `etiquetas.mjs`: vocabulario de unas 170 etiquetas en 23 familias, cada familia con la fuente donde se verifica. Incluye `derivadas()`, que calcula solas las etiquetas que salen de números (población, servicios, TIC, altitud, relieve), y `deducidas()`, que saca el contexto (ruido, clima) de otras etiquetas.
- `distritos.mjs`: perfil de cada distrito. `num` con números del Censo 2025 y del directorio de centros poblados; `si` y `no` para lo comprobado que no sale de números (`'etiqueta?'` = solo indicio); `ev` con dónde, año y fuente de cada etiqueta.
- `banco.mjs`: soluciones. Cada una tiene `necesidad` (lo único que activa), `excluye`, `viable` (suma a favor), `cubierto` (ya hay programa: revisar antes), `rasgos` y `ajustes`. Los ajustes comunes viven en `ajustesPorRasgo` (equipo-exterior, sonido, comunicacion, obra, traslado, digital, venta) y se aplican a todas las soluciones con ese rasgo.
- `banco-seguridad.mjs`: banco del tema 1 (seguridad y convivencia, subejes 1.1 a 1.10), unas 77 ideas probadas en el mundo. Además de los campos de arriba, cada una lleva `mundo` (de dónde viene), `evidencia` (fuerte, moderada, mixta, debil o contraproducente, con una nota) y `costo`. Las de evidencia contraproducente no se proponen nunca: si el distrito las pediría, salen en "NO HACER" para tener el argumento listo. Las activadas se ordenan por fuerza de evidencia.
- `banco-limpieza.mjs`: banco del tema 2 (limpieza pública y medio ambiente, subejes 2.1 a 2.10), 52 ideas con el mismo formato. Reemplaza a la antigua solución única de basura, partida en cobertura, compost familiar, acopio en anexos, cierre de botadero y relleno mancomunado.
- `banco-agua.mjs`: banco del tema 3 (agua y saneamiento, subejes 3.1 a 3.10), 45 ideas. Reemplaza a las antiguas soluciones de baño para viviendas dispersas y cloración con JASS.
- `banco-salud.mjs`: banco del tema 7, primera parte: malaria y vacunación, 7 ideas.
- `activar.mjs`: el cruce.

## Programa nacional

- `PROGRAMA.md` y `datos/programa.csv`: orden de trabajo de los distritos por necesidad. Se regeneran con `node interno/programa.mjs`; con un ubigeo explica su puntaje.
- `censo-descargar.mjs`: baja los cuadros del Censo 2025 a `datos/censo2025/`. `censo.mjs` los lee y arma el `num` de cualquier distrito.
- `publicar-censo.mjs`: escribe `public/datos/censo/`, los datos que muestran todos los distritos en la web. `publicar-perfiles.mjs` hace lo mismo con los perfiles investigados.
- `verificar-cifras.mjs`: compara cada cifra censal de los perfiles con el cuadro del que sale. Se corre antes de publicar. El 23/12/2026 se corrigieron unas 45 fichas que daban la cifra de pozos ciegos como si fuera agua de pozo.
- `etiquetar-soluciones.mjs 250203`: guía de trabajo de un distrito: sus etiquetas, qué se activa por eje y cómo adaptarlo. No se publica. Quien escribe mete eso en `content/soluciones/<ubigeo>.md` y lo anota en el bloque «### Motor», que la página no muestra. `verificar-soluciones.mjs` falla si algo activado no está usado ni descartado con su razón.
- Todos los distritos tienen etiquetas automáticas desde `censo.mjs` (censo 2025 y directorio 2017). `distritos.mjs` es para lo investigado a mano.
- `ACUERDO-IAS.md`: reparto entre las dos IA que escriben en el repo.
- `localidades-extraer.py`: lee el directorio de centros poblados 2017. Guarda 1 870 de 1 874 distritos; Chimbote, Ica, San Juan de Lurigancho e Iquitos quedan fuera porque su suma no cuadra.
- Al empezar un distrito: agregar su perfil en `distritos.mjs` con `num: numerosDe('ubigeo')` y su ficha en `content/territorial/`. Pasa solo a «en investigación».

## Uso

```
node interno/activar.mjs puyusca              # informe del distrito
node interno/activar.mjs --todos              # matriz distritos x soluciones
node interno/activar.mjs --sol alerta-comunal-clima
node interno/activar.mjs --etiquetas          # vocabulario con fuentes
node interno/activar.mjs --revisar            # solo valida
node interno/activar.mjs chumpi --tema 1      # solo el eje 1 (sirve con cualquier orden)
```

El informe trae: SE ACTIVAN (con dónde, ajustes de diseño y qué revisar antes, ordenadas por evidencia), NO HACER, YA ATENDIDAS, CASI, SIN DATOS, QUÉ AVERIGUAR PRIMERO (ordenado por cuántas soluciones activa o define) y NO APLICAN.

## Para llegar a todo el Perú

1. Llenar `num` de los 1 890 distritos con un script sobre la API de cuadros interactivos del Censo 2025 (la misma consulta que se usó para Puyusca y Lampa) y el directorio de centros poblados. Eso solo ya decide unas 15 etiquetas por distrito.
2. Cargar listas oficiales por ubigeo: escenario de heladas y friaje de CENEPRED, zona sísmica E.030, VRAEM, frontera, ANP y amortiguamiento, pasivos mineros, conflictos de la Defensoría, tipo MEF, RENAMU (nivel TI), OSIPTEL (señal).
3. Lo que no tiene fuente nacional (ruido, faenas, desconfianza, robo de equipos) se llena a mano al investigar cada distrito.

## Reglas de la casa

- Un dato desconocido nunca activa ni descarta.
- Activar significa "estudiarla aquí", no "proponerla". La ficha se adapta con la metodología (apartado 5.16).
- Una solución se activa por un problema. El recurso (tener leche, tener una laguna) va en `viable`; en las de tipo `oportunidad` el recurso debe venir con una señal de demanda o de cuidado.
- `peligro:*` es lo que ya pasó; `riesgo:*` es lo que dicen los escenarios oficiales aunque no haya pasado.
- No escribir a mano lo que se calcula: `--revisar` avisa.
- Etiqueta nueva: primero en `etiquetas.mjs` con su criterio y fuente.

## Cómo se escribe una solución a fondo

Aplica `METODOLOGIA-TERRITORIAL.md` (pasos 5 a 11). Modelo: eje 7 de `content/soluciones/160706.md`. Después de la escena van secciones `###` libres, en este orden: cuánto pesa (cifra y total), dónde está (por localidad si hay dato), por qué ocurre, lo que ya se probó, opciones comparadas, cómo se haría, paso a paso con responsable, costo, de dónde saldría, qué cambiaría, metas, qué falta saber y qué se gana. Admite tablas, listas y `barras:`. Los precios sin cotización se declaran supuestos. `verificar-soluciones.mjs` comprueba las cuentas del presupuesto.
Buscar primero: boletines de la red de salud (casos por comunidad), página gob.pe de la municipalidad (POI, PEI, cuadro de necesidades), reportes del Congreso sobre presupuesto municipal y estudios publicados sobre la zona.

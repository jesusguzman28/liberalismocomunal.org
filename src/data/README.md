# Catálogo de distritos

`ubigeos.json` contiene 25 departamentos, 196 provincias y 1 890 distritos con código UBIGEO. El 23 de diciembre de 2026 se retiraron `160109` y `160114`, códigos antiguos de Putumayo y Teniente Manuel Clavero, que ya figuran como `160801` y `160803`.

Se generó el 18 de diciembre de 2026 a partir de los archivos JSON del proyecto público [RitchieRD/ubigeos-peru-data](https://github.com/RitchieRD/ubigeos-peru-data), publicado bajo licencia CC0 1.0. Se conservaron los nombres y códigos, y se unieron los tres niveles en un único archivo para el selector de la web.

El catálogo identifica lugares. **No contiene indicadores, diagnósticos ni datos presupuestarios distritales.** Antes de incorporar esas variables a las recomendaciones, se deben contrastar los códigos con la [fuente oficial del INEI](https://www.datosabiertos.gob.pe/dataset/ubigeos-c%C3%B3digos-de-ubicaci%C3%B3n-geogr%C3%A1fica-instituto-nacional-de-estad%C3%ADstica-e-inform%C3%A1tica-inei) y registrar la fecha de cada conjunto de datos.

## Mapa de departamentos

`peru-departments.json` contiene 25 trazados SVG, proyectados desde [`peru_departamental_simple.geojson`](https://github.com/juaneladio/peru-geojson) el 18 de diciembre de 2026. El archivo de origen está publicado bajo MPL 2.0, cuya copia se incluye en `public/peru-geojson-license.txt`. Se conservaron los códigos departamentales, se convirtió longitud y latitud a coordenadas de pantalla y se redondearon los puntos a un decimal para reducir el peso de la portada. Los límites son orientativos para navegación; cualquier análisis territorial debe usar la cartografía oficial vigente.

Los archivos `public/maps/provinces/` y `public/maps/districts/` proceden de los GeoJSON simplificados de [Rodasluis/Peru-maps](https://github.com/Rodasluis/Peru-maps). Se cargan por departamento al navegar el mapa. Se filtraron por los códigos del selector actual: 196 provincias y 1 889 de los 1 890 distritos. El distrito `150144` permanece accesible desde la lista porque no se encontró un límite verificable en los archivos consultados. La licencia MIT de Rodasluis se incluye en `public/peru-maps-license.txt`. El conjunto incluye algunas geometrías aproximadas; estos mapas sirven para navegar la web y no para análisis legal de límites.

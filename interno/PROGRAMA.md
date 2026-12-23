# Programa nacional de análisis distritales

Generado por `node interno/programa.mjs`; no editar a mano. 1889 distritos ordenados por necesidad. La lista completa está en `datos/programa.csv`.

## Cómo se ordena

Datos del Censo 2025 (INEI). Es un orden de trabajo del equipo, no un índice oficial de pobreza. El 80 % del puntaje es la intensidad de las carencias y el 20 %, la cantidad de personas.

| Criterio | Peso | Qué mide |
|---|---:|---|
| agua | 22 | viviendas sin red pública ni pilón |
| desague | 22 | viviendas al aire libre o río, más la mitad de las de pozo ciego |
| luz | 10 | viviendas sin energía eléctrica |
| cocina | 10 | hogares que cocinan con leña |
| seguro | 10 | personas sin seguro de salud |
| estudio | 10 | personas de 3 a 24 años que no asisten |
| basura | 8 | hogares sin recolector municipal |
| internet | 8 | hogares sin internet (mínimo estimado) |

**Firmeza**: en cuántos de seis escenarios de pesos el distrito sigue entre los 100 primeros. No mide anemia, violencia, peligros naturales ni economía: no hay cuadros distritales de eso en esta descarga y pueden adelantar un distrito. Tener red de agua no garantiza agua segura ni continua.

Sin datos en el Censo 2025: Santa Maria De Huachipa (150144).

## Los 100 primeros por departamento

Puno 33 · Loreto 25 · Ucayali 6 · Piura 6 · Huanuco 6 · Lambayeque 4 · La Libertad 4 · Amazonas 2 · Madre De Dios 2 · Junin 2 · Ica 2 · Tacna 2 · Cajamarca 2 · Lima 2 · Pasco 1 · Arequipa 1

## Primera ola: puestos 1 a 100

| N.º | Ubigeo | Distrito | Puntaje | Hab. | Sin agua | Desagüe | Sin luz | No estudia | Firmeza | Estado |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 160706 | Andoas, Datem Del Marañon, Loreto | 97.6 | 17,756 | 74 % | 78 % | 74 % | 26 % | 6/6 | perfil publicado |
| 2 | 160305 | Urarinas, Loreto, Loreto | 97.0 | 17,195 | 86 % | 54 % | 20 % | 32 % | 6/6 | perfil publicado |
| 3 | 250203 | Tahuania, Atalaya, Ucayali | 96.5 | 10,222 | 89 % | 49 % | 55 % | 30 % | 6/6 | perfil publicado |
| 4 | 160202 | Balsapuerto, Alto Amazonas, Loreto | 91.2 | 24,734 | 89 % | 76 % | 52 % | 24 % | 6/6 | perfil publicado |
| 5 | 160702 | Cahuapanas, Datem Del Marañon, Loreto | 91.0 | 11,411 | 97 % | 93 % | 52 % | 27 % | 6/6 | perfil publicado |
| 6 | 010403 | Rio Santiago, Condorcanqui, Amazonas | 90.9 | 22,216 | 64 % | 55 % | 56 % | 26 % | 6/6 | perfil publicado |
| 7 | 160704 | Morona, Datem Del Marañon, Loreto | 89.5 | 10,374 | 86 % | 76 % | 60 % | 25 % | 6/6 | perfil publicado |
| 8 | 200206 | Pacaipampa, Ayabaca, Piura | 89.2 | 24,110 | 64 % | 61 % | 18 % | 25 % | 6/6 | perfil publicado |
| 9 | 250103 | Iparia, Coronel Portillo, Ucayali | 89.1 | 14,060 | 62 % | 41 % | 27 % | 24 % | 6/6 | perfil publicado |
| 10 | 210405 | Pisacoma, Chucuito, Puno | 89.0 | 7,836 | 53 % | 47 % | 43 % | 35 % | 6/6 | perfil publicado |
| 11 | 160304 | Trompeteros, Loreto, Loreto | 88.9 | 10,619 | 81 % | 55 % | 38 % | 26 % | 6/6 | perfil publicado |
| 12 | 160705 | Pastaza, Datem Del Marañon, Loreto | 88.9 | 10,865 | 76 % | 67 % | 36 % | 26 % | 6/6 | perfil publicado |
| 13 | 160703 | Manseriche, Datem Del Marañon, Loreto | 87.2 | 14,105 | 96 % | 41 % | 35 % | 29 % | 6/6 | perfil publicado |
| 14 | 210404 | Kelluyo, Chucuito, Puno | 87.2 | 9,948 | 60 % | 53 % | 31 % | 27 % | 6/6 | perfil publicado |
| 15 | 211203 | Limbani, Sandia, Puno | 86.3 | 3,665 | 69 % | 48 % | 23 % | 33 % | 6/6 | perfil publicado |
| 16 | 160105 | Las Amazonas, Maynas, Loreto | 85.2 | 7,130 | 89 % | 52 % | 19 % | 21 % | 6/6 | perfil publicado |
| 17 | 160110 | Torres Causana, Maynas, Loreto | 85.1 | 5,660 | 86 % | 84 % | 33 % | 23 % | 6/6 | perfil publicado |
| 18 | 250204 | Yurua, Atalaya, Ucayali | 84.8 | 1,792 | 85 % | 67 % | 51 % | 33 % | 6/6 | perfil publicado |
| 19 | 160403 | Yavari, Mariscal Ramon Castilla, Loreto | 84.7 | 6,729 | 74 % | 28 % | 27 % | 28 % | 6/6 | perfil publicado |
| 20 | 140202 | Cañaris, Ferreñafe, Lambayeque | 84.5 | 12,593 | 69 % | 52 % | 14 % | 23 % | 6/6 | perfil publicado |
| 21 | 211104 | Caracoto, San Roman, Puno | 84.1 | 10,089 | 94 % | 52 % | 10 % | 27 % | 6/6 | perfil publicado |
| 22 | 210407 | Zepita, Chucuito, Puno | 83.9 | 21,577 | 39 % | 57 % | 16 % | 26 % | 6/6 | perfil publicado |
| 23 | 160107 | Napo, Maynas, Loreto | 83.2 | 12,417 | 79 % | 59 % | 13 % | 20 % | 6/6 | perfil publicado |
| 24 | 160210 | Santa Cruz, Alto Amazonas, Loreto | 83.2 | 4,661 | 93 % | 47 % | 48 % | 26 % | 6/6 | perfil publicado |
| 25 | 160605 | Sarayacu, Ucayali, Loreto | 83.2 | 15,898 | 86 % | 14 % | 18 % | 31 % | 6/6 | perfil publicado |
| 26 | 170202 | Fitzcarrald, Manu, Madre De Dios | 82.8 | 1,218 | 80 % | 63 % | 41 % | 26 % | 5/6 | perfil publicado |
| 27 | 160106 | Mazan, Maynas, Loreto | 82.6 | 11,733 | 68 % | 52 % | 20 % | 22 % | 6/6 | perfil publicado |
| 28 | 160404 | San Pablo, Mariscal Ramon Castilla, Loreto | 82.1 | 13,497 | 78 % | 35 % | 12 % | 26 % | 6/6 | perfil publicado |
| 29 | 120608 | Rio Tambo, Satipo, Junin | 81.9 | 38,569 | 65 % | 25 % | 30 % | 28 % | 6/6 | perfil publicado |
| 30 | 210103 | Amantani, Puno, Puno | 81.4 | 3,387 | 84 % | 47 % | 5 % | 35 % | 6/6 | perfil publicado |
| 31 | 160205 | Jeberos, Alto Amazonas, Loreto | 81.2 | 5,290 | 97 % | 42 % | 31 % | 26 % | 6/6 | perfil publicado |
| 32 | 210107 | Coata, Puno, Puno | 81.2 | 8,468 | 78 % | 50 % | 16 % | 24 % | 6/6 | perfil publicado |
| 33 | 130504 | Huaso, Julcan, La Libertad | 81.1 | 5,661 | 50 % | 58 % | 21 % | 30 % | 6/6 | perfil publicado |
| 34 | 250201 | Raymondi, Atalaya, Ucayali | 81.1 | 37,583 | 57 % | 24 % | 31 % | 30 % | 6/6 | perfil publicado |
| 35 | 160211 | Teniente Cesar Lopez Rojas, Alto Amazonas, Loreto | 80.8 | 6,601 | 70 % | 40 % | 19 % | 27 % | 6/6 | perfil publicado |
| 36 | 210607 | Taraco, Huancane, Puno | 80.4 | 12,672 | 92 % | 55 % | 7 % | 20 % | 6/6 | perfil publicado |
| 37 | 160803 | Teniente Manuel Clavero, Putumayo, Loreto | 80.3 | 2,578 | 88 % | 38 % | 49 % | 25 % | 6/6 | perfil publicado |
| 38 | 190306 | Puerto Bermudez, Oxapampa, Pasco | 80.2 | 22,157 | 62 % | 24 % | 32 % | 28 % | 6/6 | perfil publicado |
| 39 | 100801 | Panao, Pachitea, Huanuco | 80.0 | 20,069 | 55 % | 47 % | 9 % | 30 % | 6/6 | perfil publicado |
| 40 | 250104 | Masisea, Coronel Portillo, Ucayali | 80.0 | 13,694 | 61 % | 28 % | 23 % | 23 % | 6/6 | perfil publicado |
| 41 | 140310 | Salas, Lambayeque, Lambayeque | 79.4 | 15,481 | 74 % | 42 % | 14 % | 23 % | 6/6 | perfil publicado |
| 42 | 140203 | Incahuasi, Ferreñafe, Lambayeque | 79.3 | 13,965 | 61 % | 52 % | 16 % | 15 % | 5/6 | perfil publicado |
| 43 | 110203 | Chavin, Chincha, Ica | 79.2 | 859 | 56 % | 46 % | 21 % | 30 % | 5/6 | perfil publicado |
| 44 | 010401 | Nieva, Condorcanqui, Amazonas | 79.2 | 41,451 | 55 % | 14 % | 27 % | 31 % | 5/6 | perfil publicado |
| 45 | 211210 | San Pedro De Putina Punco, Sandia, Puno | 79.0 | 8,809 | 71 % | 17 % | 26 % | 25 % | 6/6 | perfil publicado |
| 46 | 040517 | Tisco, Caylloma, Arequipa | 79.0 | 2,838 | 63 % | 44 % | 34 % | 22 % | 6/6 | perfil publicado |
| 47 | 211205 | Phara, Sandia, Puno | 78.8 | 4,104 | 52 % | 41 % | 17 % | 28 % | 6/6 | perfil publicado |
| 48 | 100804 | Umari, Pachitea, Huanuco | 78.7 | 10,966 | 51 % | 51 % | 12 % | 28 % | 6/6 | perfil publicado |
| 49 | 160701 | Barranca, Datem Del Marañon, Loreto | 78.6 | 21,751 | 92 % | 39 % | 20 % | 24 % | 6/6 | perfil publicado |
| 50 | 120203 | Andamarca, Concepcion, Junin | 78.5 | 4,155 | 72 % | 42 % | 14 % | 22 % | 6/6 | perfil publicado |
| 51 | 130906 | Sanagoran, Sanchez Carrion, La Libertad | 78.5 | 14,952 | 37 % | 44 % | 23 % | 33 % | 6/6 | perfil publicado |
| 52 | 210307 | Ituata, Carabaya, Puno | 78.4 | 6,307 | 58 % | 45 % | 14 % | 32 % | 6/6 | perfil publicado |
| 53 | 210210 | Saman, Azangaro, Puno | 78.4 | 11,362 | 93 % | 57 % | 6 % | 28 % | 6/6 | perfil publicado |
| 54 | 230107 | Palca, Tacna, Tacna | 77.6 | 1,161 | 75 % | 54 % | 33 % | 22 % | 5/6 | perfil publicado |
| 55 | 160303 | Tigre, Loreto, Loreto | 77.5 | 7,737 | 67 % | 41 % | 40 % | 19 % | 5/6 | perfil publicado |
| 56 | 110208 | San Juan De Yanac, Chincha, Ica | 77.5 | 1,110 | 75 % | 56 % | 34 % | 22 % | 5/6 | perfil publicado |
| 57 | 210503 | Pilcuyo, El Collao, Puno | 77.5 | 10,864 | 99 % | 55 % | 8 % | 22 % | 6/6 | perfil publicado |
| 58 | 210214 | Santiago De Pupuja, Azangaro, Puno | 77.0 | 4,576 | 86 % | 60 % | 21 % | 21 % | 6/6 | perfil publicado |
| 59 | 210402 | Desaguadero, Chucuito, Puno | 77.0 | 13,783 | 54 % | 41 % | 34 % | 23 % | 6/6 | perfil publicado |
| 60 | 210505 | Conduriri, El Collao, Puno | 76.8 | 3,818 | 52 % | 49 % | 28 % | 30 % | 6/6 | perfil publicado |
| 61 | 200303 | El Carmen De La Frontera, Huancabamba, Piura | 76.7 | 12,837 | 37 % | 54 % | 21 % | 25 % | 6/6 | perfil publicado |
| 62 | 211206 | Quiaca, Sandia, Puno | 76.4 | 2,032 | 58 % | 46 % | 11 % | 28 % | 5/6 | perfil publicado |
| 63 | 210605 | Pusi, Huancane, Puno | 76.1 | 6,435 | 38 % | 50 % | 9 % | 24 % | 6/6 | perfil publicado |
| 64 | 210202 | Achaya, Azangaro, Puno | 75.7 | 3,739 | 92 % | 48 % | 12 % | 28 % | 5/6 | perfil publicado |
| 65 | 170203 | Madre De Dios, Manu, Madre De Dios | 75.6 | 10,499 | 68 % | 39 % | 11 % | 26 % | 5/6 | perfil publicado |
| 66 | 160402 | Pebas, Mariscal Ramon Castilla, Loreto | 75.6 | 11,307 | 70 % | 37 % | 14 % | 20 % | 4/6 | perfil publicado |
| 67 | 140308 | Olmos, Lambayeque, Lambayeque | 75.4 | 64,864 | 45 % | 41 % | 8 % | 31 % | 5/6 | perfil publicado |
| 68 | 060202 | Cachachi, Cajabamba, Cajamarca | 75.4 | 26,580 | 23 % | 34 % | 19 % | 29 % | 4/6 | perfil publicado |
| 69 | 210608 | Vilque Chico, Huancane, Puno | 75.1 | 8,152 | 35 % | 49 % | 11 % | 24 % | 6/6 | perfil publicado |
| 70 | 160206 | Lagunas, Alto Amazonas, Loreto | 75.0 | 14,042 | 85 % | 36 % | 16 % | 21 % | 3/6 | perfil publicado |
| 71 | 210213 | San Juan De Salinas, Azangaro, Puno | 74.7 | 2,686 | 85 % | 52 % | 15 % | 24 % | 4/6 | perfil publicado |
| 72 | 100108 | San Pedro De Chaulan, Huanuco, Huanuco | 74.6 | 3,310 | 52 % | 40 % | 19 % | 28 % | 4/6 | perfil publicado |
| 73 | 200202 | Frias, Ayabaca, Piura | 74.6 | 19,701 | 42 % | 38 % | 12 % | 23 % | 4/6 | perfil publicado |
| 74 | 200604 | Lancones, Sullana, Piura | 74.5 | 14,293 | 39 % | 50 % | 10 % | 29 % | 5/6 | perfil publicado |
| 75 | 160103 | Fernando Lores, Maynas, Loreto | 74.4 | 14,146 | 58 % | 41 % | 17 % | 20 % | 4/6 | perfil publicado |
| 76 | 210901 | Moho, Moho, Puno | 74.2 | 11,575 | 18 % | 45 % | 15 % | 25 % | 4/6 | perfil publicado |
| 77 | 100702 | Cholon, Marañon, Huanuco | 74.2 | 6,901 | 72 % | 45 % | 6 % | 24 % | 4/6 | perfil publicado |
| 78 | 210704 | Nicasio, Lampa, Puno | 74.2 | 2,510 | 82 % | 58 % | 15 % | 21 % | 4/6 | perfil publicado |
| 79 | 160804 | Yaguas, Putumayo, Loreto | 74.1 | 1,369 | 95 % | 35 % | 37 % | 23 % | 4/6 | perfil publicado |
| 80 | 230111 | La Yarada Los Palos, Tacna, Tacna | 74.0 | 13,996 | 97 % | 35 % | 8 % | 23 % | 4/6 | perfil publicado |
| 81 | 061007 | Jose Sabogal, San Marcos, Cajamarca | 73.9 | 14,500 | 32 % | 35 % | 20 % | 29 % | 4/6 | perfil publicado |
| 82 | 150716 | San Antonio, Huarochiri, Lima | 73.8 | 954 | 51 % | 54 % | 18 % | 29 % | 4/6 | perfil publicado |
| 83 | 210502 | Capazo, El Collao, Puno | 73.8 | 1,940 | 29 % | 49 % | 20 % | 25 % | 4/6 | perfil publicado |
| 84 | 100902 | Codo Del Pozuzo, Puerto Inca, Huanuco | 73.7 | 8,917 | 68 % | 25 % | 14 % | 32 % | 4/6 | perfil publicado |
| 85 | 210707 | Paratia, Lampa, Puno | 73.7 | 2,617 | 66 % | 43 % | 35 % | 24 % | 3/6 | perfil publicado |
| 86 | 150606 | Ihuari, Huaral, Lima | 73.6 | 2,676 | 85 % | 62 % | 9 % | 23 % | 3/6 | perfil publicado |
| 87 | 210501 | Ilave, El Collao, Puno | 73.6 | 48,622 | 60 % | 42 % | 10 % | 20 % | 4/6 | perfil publicado |
| 88 | 210205 | Caminaca, Azangaro, Puno | 73.5 | 3,574 | 87 % | 52 % | 11 % | 24 % | 4/6 | perfil publicado |
| 89 | 200114 | Tambo Grande, Piura, Piura | 73.4 | 136,350 | 52 % | 40 % | 5 % | 29 % | 5/6 | perfil publicado |
| 90 | 100901 | Puerto Inca, Puerto Inca, Huanuco | 73.3 | 12,774 | 70 % | 24 % | 17 % | 27 % | 4/6 | perfil publicado |
| 91 | 131104 | Sayapullo, Gran Chimu, La Libertad | 73.3 | 8,040 | 27 % | 44 % | 11 % | 32 % | 4/6 | perfil publicado |
| 92 | 211005 | Sina, San Antonio De Putina, Puno | 73.3 | 2,117 | 63 % | 31 % | 17 % | 27 % | 4/6 | perfil publicado |
| 93 | 200210 | Suyo, Ayabaca, Piura | 73.2 | 13,570 | 52 % | 54 % | 7 % | 25 % | 4/6 | perfil publicado |
| 94 | 130908 | Sartimbamba, Sanchez Carrion, La Libertad | 73.0 | 14,135 | 22 % | 45 % | 17 % | 34 % | 4/6 | perfil publicado |
| 95 | 210703 | Calapuja, Lampa, Puno | 73.0 | 2,318 | 69 % | 42 % | 13 % | 20 % | 4/6 | perfil publicado |
| 96 | 210104 | Atuncolla, Puno, Puno | 72.8 | 5,094 | 80 % | 60 % | 10 % | 24 % | 3/6 | perfil publicado |
| 97 | 211102 | Cabana, San Roman, Puno | 72.8 | 4,905 | 85 % | 45 % | 6 % | 22 % | 4/6 | perfil publicado |
| 98 | 250401 | Purus, Purus, Ucayali | 72.8 | 2,768 | 96 % | 41 % | 17 % | 21 % | 3/6 | pendiente |
| 99 | 210102 | Acora, Puno, Puno | 72.7 | 23,470 | 44 % | 42 % | 12 % | 22 % | 4/6 | pendiente |
| 100 | 210204 | Asillo, Azangaro, Puno | 72.7 | 15,050 | 68 % | 43 % | 8 % | 22 % | 3/6 | pendiente |

## Ya empezados

| N.º | Ubigeo | Distrito | Puntaje | Hab. | Sin agua | Desagüe | Sin luz | No estudia | Firmeza | Estado |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 160706 | Andoas, Datem Del Marañon, Loreto | 97.6 | 17,756 | 74 % | 78 % | 74 % | 26 % | 6/6 | perfil publicado |
| 2 | 160305 | Urarinas, Loreto, Loreto | 97.0 | 17,195 | 86 % | 54 % | 20 % | 32 % | 6/6 | perfil publicado |
| 3 | 250203 | Tahuania, Atalaya, Ucayali | 96.5 | 10,222 | 89 % | 49 % | 55 % | 30 % | 6/6 | perfil publicado |
| 4 | 160202 | Balsapuerto, Alto Amazonas, Loreto | 91.2 | 24,734 | 89 % | 76 % | 52 % | 24 % | 6/6 | perfil publicado |
| 5 | 160702 | Cahuapanas, Datem Del Marañon, Loreto | 91.0 | 11,411 | 97 % | 93 % | 52 % | 27 % | 6/6 | perfil publicado |
| 6 | 010403 | Rio Santiago, Condorcanqui, Amazonas | 90.9 | 22,216 | 64 % | 55 % | 56 % | 26 % | 6/6 | perfil publicado |
| 7 | 160704 | Morona, Datem Del Marañon, Loreto | 89.5 | 10,374 | 86 % | 76 % | 60 % | 25 % | 6/6 | perfil publicado |
| 8 | 200206 | Pacaipampa, Ayabaca, Piura | 89.2 | 24,110 | 64 % | 61 % | 18 % | 25 % | 6/6 | perfil publicado |
| 9 | 250103 | Iparia, Coronel Portillo, Ucayali | 89.1 | 14,060 | 62 % | 41 % | 27 % | 24 % | 6/6 | perfil publicado |
| 10 | 210405 | Pisacoma, Chucuito, Puno | 89.0 | 7,836 | 53 % | 47 % | 43 % | 35 % | 6/6 | perfil publicado |
| 11 | 160304 | Trompeteros, Loreto, Loreto | 88.9 | 10,619 | 81 % | 55 % | 38 % | 26 % | 6/6 | perfil publicado |
| 12 | 160705 | Pastaza, Datem Del Marañon, Loreto | 88.9 | 10,865 | 76 % | 67 % | 36 % | 26 % | 6/6 | perfil publicado |
| 13 | 160703 | Manseriche, Datem Del Marañon, Loreto | 87.2 | 14,105 | 96 % | 41 % | 35 % | 29 % | 6/6 | perfil publicado |
| 14 | 210404 | Kelluyo, Chucuito, Puno | 87.2 | 9,948 | 60 % | 53 % | 31 % | 27 % | 6/6 | perfil publicado |
| 15 | 211203 | Limbani, Sandia, Puno | 86.3 | 3,665 | 69 % | 48 % | 23 % | 33 % | 6/6 | perfil publicado |
| 16 | 160105 | Las Amazonas, Maynas, Loreto | 85.2 | 7,130 | 89 % | 52 % | 19 % | 21 % | 6/6 | perfil publicado |
| 17 | 160110 | Torres Causana, Maynas, Loreto | 85.1 | 5,660 | 86 % | 84 % | 33 % | 23 % | 6/6 | perfil publicado |
| 18 | 250204 | Yurua, Atalaya, Ucayali | 84.8 | 1,792 | 85 % | 67 % | 51 % | 33 % | 6/6 | perfil publicado |
| 19 | 160403 | Yavari, Mariscal Ramon Castilla, Loreto | 84.7 | 6,729 | 74 % | 28 % | 27 % | 28 % | 6/6 | perfil publicado |
| 20 | 140202 | Cañaris, Ferreñafe, Lambayeque | 84.5 | 12,593 | 69 % | 52 % | 14 % | 23 % | 6/6 | perfil publicado |
| 21 | 211104 | Caracoto, San Roman, Puno | 84.1 | 10,089 | 94 % | 52 % | 10 % | 27 % | 6/6 | perfil publicado |
| 22 | 210407 | Zepita, Chucuito, Puno | 83.9 | 21,577 | 39 % | 57 % | 16 % | 26 % | 6/6 | perfil publicado |
| 23 | 160107 | Napo, Maynas, Loreto | 83.2 | 12,417 | 79 % | 59 % | 13 % | 20 % | 6/6 | perfil publicado |
| 24 | 160210 | Santa Cruz, Alto Amazonas, Loreto | 83.2 | 4,661 | 93 % | 47 % | 48 % | 26 % | 6/6 | perfil publicado |
| 25 | 160605 | Sarayacu, Ucayali, Loreto | 83.2 | 15,898 | 86 % | 14 % | 18 % | 31 % | 6/6 | perfil publicado |
| 26 | 170202 | Fitzcarrald, Manu, Madre De Dios | 82.8 | 1,218 | 80 % | 63 % | 41 % | 26 % | 5/6 | perfil publicado |
| 27 | 160106 | Mazan, Maynas, Loreto | 82.6 | 11,733 | 68 % | 52 % | 20 % | 22 % | 6/6 | perfil publicado |
| 28 | 160404 | San Pablo, Mariscal Ramon Castilla, Loreto | 82.1 | 13,497 | 78 % | 35 % | 12 % | 26 % | 6/6 | perfil publicado |
| 29 | 120608 | Rio Tambo, Satipo, Junin | 81.9 | 38,569 | 65 % | 25 % | 30 % | 28 % | 6/6 | perfil publicado |
| 30 | 210103 | Amantani, Puno, Puno | 81.4 | 3,387 | 84 % | 47 % | 5 % | 35 % | 6/6 | perfil publicado |
| 31 | 160205 | Jeberos, Alto Amazonas, Loreto | 81.2 | 5,290 | 97 % | 42 % | 31 % | 26 % | 6/6 | perfil publicado |
| 32 | 210107 | Coata, Puno, Puno | 81.2 | 8,468 | 78 % | 50 % | 16 % | 24 % | 6/6 | perfil publicado |
| 33 | 130504 | Huaso, Julcan, La Libertad | 81.1 | 5,661 | 50 % | 58 % | 21 % | 30 % | 6/6 | perfil publicado |
| 34 | 250201 | Raymondi, Atalaya, Ucayali | 81.1 | 37,583 | 57 % | 24 % | 31 % | 30 % | 6/6 | perfil publicado |
| 35 | 160211 | Teniente Cesar Lopez Rojas, Alto Amazonas, Loreto | 80.8 | 6,601 | 70 % | 40 % | 19 % | 27 % | 6/6 | perfil publicado |
| 36 | 210607 | Taraco, Huancane, Puno | 80.4 | 12,672 | 92 % | 55 % | 7 % | 20 % | 6/6 | perfil publicado |
| 37 | 160803 | Teniente Manuel Clavero, Putumayo, Loreto | 80.3 | 2,578 | 88 % | 38 % | 49 % | 25 % | 6/6 | perfil publicado |
| 38 | 190306 | Puerto Bermudez, Oxapampa, Pasco | 80.2 | 22,157 | 62 % | 24 % | 32 % | 28 % | 6/6 | perfil publicado |
| 39 | 100801 | Panao, Pachitea, Huanuco | 80.0 | 20,069 | 55 % | 47 % | 9 % | 30 % | 6/6 | perfil publicado |
| 40 | 250104 | Masisea, Coronel Portillo, Ucayali | 80.0 | 13,694 | 61 % | 28 % | 23 % | 23 % | 6/6 | perfil publicado |
| 41 | 140310 | Salas, Lambayeque, Lambayeque | 79.4 | 15,481 | 74 % | 42 % | 14 % | 23 % | 6/6 | perfil publicado |
| 42 | 140203 | Incahuasi, Ferreñafe, Lambayeque | 79.3 | 13,965 | 61 % | 52 % | 16 % | 15 % | 5/6 | perfil publicado |
| 43 | 110203 | Chavin, Chincha, Ica | 79.2 | 859 | 56 % | 46 % | 21 % | 30 % | 5/6 | perfil publicado |
| 44 | 010401 | Nieva, Condorcanqui, Amazonas | 79.2 | 41,451 | 55 % | 14 % | 27 % | 31 % | 5/6 | perfil publicado |
| 45 | 211210 | San Pedro De Putina Punco, Sandia, Puno | 79.0 | 8,809 | 71 % | 17 % | 26 % | 25 % | 6/6 | perfil publicado |
| 46 | 040517 | Tisco, Caylloma, Arequipa | 79.0 | 2,838 | 63 % | 44 % | 34 % | 22 % | 6/6 | perfil publicado |
| 47 | 211205 | Phara, Sandia, Puno | 78.8 | 4,104 | 52 % | 41 % | 17 % | 28 % | 6/6 | perfil publicado |
| 48 | 100804 | Umari, Pachitea, Huanuco | 78.7 | 10,966 | 51 % | 51 % | 12 % | 28 % | 6/6 | perfil publicado |
| 49 | 160701 | Barranca, Datem Del Marañon, Loreto | 78.6 | 21,751 | 92 % | 39 % | 20 % | 24 % | 6/6 | perfil publicado |
| 50 | 120203 | Andamarca, Concepcion, Junin | 78.5 | 4,155 | 72 % | 42 % | 14 % | 22 % | 6/6 | perfil publicado |
| 51 | 130906 | Sanagoran, Sanchez Carrion, La Libertad | 78.5 | 14,952 | 37 % | 44 % | 23 % | 33 % | 6/6 | perfil publicado |
| 52 | 210307 | Ituata, Carabaya, Puno | 78.4 | 6,307 | 58 % | 45 % | 14 % | 32 % | 6/6 | perfil publicado |
| 53 | 210210 | Saman, Azangaro, Puno | 78.4 | 11,362 | 93 % | 57 % | 6 % | 28 % | 6/6 | perfil publicado |
| 54 | 230107 | Palca, Tacna, Tacna | 77.6 | 1,161 | 75 % | 54 % | 33 % | 22 % | 5/6 | perfil publicado |
| 55 | 160303 | Tigre, Loreto, Loreto | 77.5 | 7,737 | 67 % | 41 % | 40 % | 19 % | 5/6 | perfil publicado |
| 56 | 110208 | San Juan De Yanac, Chincha, Ica | 77.5 | 1,110 | 75 % | 56 % | 34 % | 22 % | 5/6 | perfil publicado |
| 57 | 210503 | Pilcuyo, El Collao, Puno | 77.5 | 10,864 | 99 % | 55 % | 8 % | 22 % | 6/6 | perfil publicado |
| 58 | 210214 | Santiago De Pupuja, Azangaro, Puno | 77.0 | 4,576 | 86 % | 60 % | 21 % | 21 % | 6/6 | perfil publicado |
| 59 | 210402 | Desaguadero, Chucuito, Puno | 77.0 | 13,783 | 54 % | 41 % | 34 % | 23 % | 6/6 | perfil publicado |
| 60 | 210505 | Conduriri, El Collao, Puno | 76.8 | 3,818 | 52 % | 49 % | 28 % | 30 % | 6/6 | perfil publicado |
| 61 | 200303 | El Carmen De La Frontera, Huancabamba, Piura | 76.7 | 12,837 | 37 % | 54 % | 21 % | 25 % | 6/6 | perfil publicado |
| 62 | 211206 | Quiaca, Sandia, Puno | 76.4 | 2,032 | 58 % | 46 % | 11 % | 28 % | 5/6 | perfil publicado |
| 63 | 210605 | Pusi, Huancane, Puno | 76.1 | 6,435 | 38 % | 50 % | 9 % | 24 % | 6/6 | perfil publicado |
| 64 | 210202 | Achaya, Azangaro, Puno | 75.7 | 3,739 | 92 % | 48 % | 12 % | 28 % | 5/6 | perfil publicado |
| 65 | 170203 | Madre De Dios, Manu, Madre De Dios | 75.6 | 10,499 | 68 % | 39 % | 11 % | 26 % | 5/6 | perfil publicado |
| 66 | 160402 | Pebas, Mariscal Ramon Castilla, Loreto | 75.6 | 11,307 | 70 % | 37 % | 14 % | 20 % | 4/6 | perfil publicado |
| 67 | 140308 | Olmos, Lambayeque, Lambayeque | 75.4 | 64,864 | 45 % | 41 % | 8 % | 31 % | 5/6 | perfil publicado |
| 68 | 060202 | Cachachi, Cajabamba, Cajamarca | 75.4 | 26,580 | 23 % | 34 % | 19 % | 29 % | 4/6 | perfil publicado |
| 69 | 210608 | Vilque Chico, Huancane, Puno | 75.1 | 8,152 | 35 % | 49 % | 11 % | 24 % | 6/6 | perfil publicado |
| 70 | 160206 | Lagunas, Alto Amazonas, Loreto | 75.0 | 14,042 | 85 % | 36 % | 16 % | 21 % | 3/6 | perfil publicado |
| 71 | 210213 | San Juan De Salinas, Azangaro, Puno | 74.7 | 2,686 | 85 % | 52 % | 15 % | 24 % | 4/6 | perfil publicado |
| 72 | 100108 | San Pedro De Chaulan, Huanuco, Huanuco | 74.6 | 3,310 | 52 % | 40 % | 19 % | 28 % | 4/6 | perfil publicado |
| 73 | 200202 | Frias, Ayabaca, Piura | 74.6 | 19,701 | 42 % | 38 % | 12 % | 23 % | 4/6 | perfil publicado |
| 74 | 200604 | Lancones, Sullana, Piura | 74.5 | 14,293 | 39 % | 50 % | 10 % | 29 % | 5/6 | perfil publicado |
| 75 | 160103 | Fernando Lores, Maynas, Loreto | 74.4 | 14,146 | 58 % | 41 % | 17 % | 20 % | 4/6 | perfil publicado |
| 76 | 210901 | Moho, Moho, Puno | 74.2 | 11,575 | 18 % | 45 % | 15 % | 25 % | 4/6 | perfil publicado |
| 77 | 100702 | Cholon, Marañon, Huanuco | 74.2 | 6,901 | 72 % | 45 % | 6 % | 24 % | 4/6 | perfil publicado |
| 78 | 210704 | Nicasio, Lampa, Puno | 74.2 | 2,510 | 82 % | 58 % | 15 % | 21 % | 4/6 | perfil publicado |
| 79 | 160804 | Yaguas, Putumayo, Loreto | 74.1 | 1,369 | 95 % | 35 % | 37 % | 23 % | 4/6 | perfil publicado |
| 80 | 230111 | La Yarada Los Palos, Tacna, Tacna | 74.0 | 13,996 | 97 % | 35 % | 8 % | 23 % | 4/6 | perfil publicado |
| 81 | 061007 | Jose Sabogal, San Marcos, Cajamarca | 73.9 | 14,500 | 32 % | 35 % | 20 % | 29 % | 4/6 | perfil publicado |
| 82 | 150716 | San Antonio, Huarochiri, Lima | 73.8 | 954 | 51 % | 54 % | 18 % | 29 % | 4/6 | perfil publicado |
| 83 | 210502 | Capazo, El Collao, Puno | 73.8 | 1,940 | 29 % | 49 % | 20 % | 25 % | 4/6 | perfil publicado |
| 84 | 100902 | Codo Del Pozuzo, Puerto Inca, Huanuco | 73.7 | 8,917 | 68 % | 25 % | 14 % | 32 % | 4/6 | perfil publicado |
| 85 | 210707 | Paratia, Lampa, Puno | 73.7 | 2,617 | 66 % | 43 % | 35 % | 24 % | 3/6 | perfil publicado |
| 86 | 150606 | Ihuari, Huaral, Lima | 73.6 | 2,676 | 85 % | 62 % | 9 % | 23 % | 3/6 | perfil publicado |
| 87 | 210501 | Ilave, El Collao, Puno | 73.6 | 48,622 | 60 % | 42 % | 10 % | 20 % | 4/6 | perfil publicado |
| 88 | 210205 | Caminaca, Azangaro, Puno | 73.5 | 3,574 | 87 % | 52 % | 11 % | 24 % | 4/6 | perfil publicado |
| 89 | 200114 | Tambo Grande, Piura, Piura | 73.4 | 136,350 | 52 % | 40 % | 5 % | 29 % | 5/6 | perfil publicado |
| 90 | 100901 | Puerto Inca, Puerto Inca, Huanuco | 73.3 | 12,774 | 70 % | 24 % | 17 % | 27 % | 4/6 | perfil publicado |
| 91 | 131104 | Sayapullo, Gran Chimu, La Libertad | 73.3 | 8,040 | 27 % | 44 % | 11 % | 32 % | 4/6 | perfil publicado |
| 92 | 211005 | Sina, San Antonio De Putina, Puno | 73.3 | 2,117 | 63 % | 31 % | 17 % | 27 % | 4/6 | perfil publicado |
| 93 | 200210 | Suyo, Ayabaca, Piura | 73.2 | 13,570 | 52 % | 54 % | 7 % | 25 % | 4/6 | perfil publicado |
| 94 | 130908 | Sartimbamba, Sanchez Carrion, La Libertad | 73.0 | 14,135 | 22 % | 45 % | 17 % | 34 % | 4/6 | perfil publicado |
| 95 | 210703 | Calapuja, Lampa, Puno | 73.0 | 2,318 | 69 % | 42 % | 13 % | 20 % | 4/6 | perfil publicado |
| 96 | 210104 | Atuncolla, Puno, Puno | 72.8 | 5,094 | 80 % | 60 % | 10 % | 24 % | 3/6 | perfil publicado |
| 97 | 211102 | Cabana, San Roman, Puno | 72.8 | 4,905 | 85 % | 45 % | 6 % | 22 % | 4/6 | perfil publicado |
| 267 | 210309 | San Gaban, Carabaya, Puno | 61.8 | 4,012 | 39 % | 29 % | 24 % | 22 % | 0/6 | perfil publicado |
| 1031 | 050702 | Chumpi, Parinacochas, Ayacucho | 39.7 | 1,998 | 15 % | 25 % | 5 % | 19 % | 0/6 | en investigación |
| 1098 | 050706 | Puyusca, Parinacochas, Ayacucho | 38.3 | 2,368 | 13 % | 24 % | 7 % | 17 % | 0/6 | publicado |
| 1359 | 050804 | Lampa, Paucar Del Sara Sara, Ayacucho | 32.6 | 2,415 | 8 % | 25 % | 3 % | 16 % | 0/6 | publicado |
| 1823 | 050801 | Pausa, Paucar Del Sara Sara, Ayacucho | 18.6 | 3,900 | 2 % | 9 % | 2 % | 14 % | 0/6 | publicado |

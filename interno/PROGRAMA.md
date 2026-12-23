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
| 98 | 250401 | Purus, Purus, Ucayali | 72.8 | 2,768 | 96 % | 41 % | 17 % | 21 % | 3/6 | perfil publicado |
| 99 | 210102 | Acora, Puno, Puno | 72.7 | 23,470 | 44 % | 42 % | 12 % | 22 % | 4/6 | perfil publicado |
| 100 | 210204 | Asillo, Azangaro, Puno | 72.7 | 15,050 | 68 % | 43 % | 8 % | 22 % | 3/6 | perfil publicado |

## Segunda ola: puestos 101 a 200

| N.º | Ubigeo | Distrito | Puntaje | Hab. | Sin agua | Desagüe | Sin luz | No estudia | Firmeza | Estado |
|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| 101 | 100905 | Yuyapichis, Puerto Inca, Huanuco | 72.7 | 7,303 | 77 % | 22 % | 27 % | 26 % | 2/6 | perfil publicado |
| 102 | 010205 | Imaza, Bagua, Amazonas | 72.4 | 44,459 | 49 % | 14 % | 24 % | 27 % | 3/6 | perfil publicado |
| 103 | 211209 | Alto Inambari, Sandia, Puno | 72.4 | 7,879 | 56 % | 19 % | 19 % | 26 % | 3/6 | perfil publicado |
| 104 | 160604 | Pampa Hermosa, Ucayali, Loreto | 72.2 | 7,588 | 63 % | 26 % | 13 % | 25 % | 2/6 | perfil publicado |
| 105 | 200111 | Las Lomas, Piura, Piura | 72.1 | 30,313 | 56 % | 52 % | 5 % | 24 % | 3/6 | perfil publicado |
| 106 | 190308 | Constitucion, Oxapampa, Pasco | 72.1 | 12,953 | 94 % | 32 % | 14 % | 24 % | 3/6 | perfil publicado |
| 107 | 160401 | Ramon Castilla, Mariscal Ramon Castilla, Loreto | 72.0 | 27,093 | 86 % | 26 % | 12 % | 24 % | 2/6 | perfil publicado |
| 108 | 210504 | Santa Rosa, El Collao, Puno | 72.0 | 4,948 | 45 % | 41 % | 23 % | 25 % | 1/6 | perfil publicado |
| 109 | 210212 | San Jose, Azangaro, Puno | 72.0 | 4,810 | 60 % | 39 % | 21 % | 25 % | 1/6 | perfil publicado |
| 110 | 131102 | Lucma, Gran Chimu, La Libertad | 71.9 | 4,544 | 38 % | 46 % | 13 % | 29 % | 2/6 | perfil publicado |
| 111 | 150802 | Ambar, Huaura, Lima | 71.7 | 2,468 | 58 % | 61 % | 8 % | 25 % | 2/6 | perfil publicado |
| 112 | 210108 | Huata, Puno, Puno | 71.6 | 3,480 | 63 % | 38 % | 16 % | 24 % | 2/6 | perfil publicado |
| 113 | 210706 | Palca, Lampa, Puno | 71.6 | 2,171 | 69 % | 39 % | 31 % | 22 % | 2/6 | perfil publicado |
| 114 | 210113 | San Antonio, Puno, Puno | 71.4 | 1,240 | 63 % | 47 % | 22 % | 30 % | 2/6 | perfil publicado |
| 115 | 150611 | Sumbilca, Huaral, Lima | 71.1 | 959 | 67 % | 63 % | 4 % | 21 % | 2/6 | perfil publicado |
| 116 | 120135 | Santo Domingo De Acobamba, Huancayo, Junin | 70.8 | 5,339 | 40 % | 43 % | 12 % | 23 % | 1/6 | perfil publicado |
| 117 | 210701 | Lampa, Lampa, Puno | 70.7 | 12,613 | 57 % | 42 % | 16 % | 20 % | 2/6 | perfil publicado |
| 118 | 040203 | Mariano Nicolas Valcarcel, Camana, Arequipa | 70.4 | 13,806 | 92 % | 39 % | 3 % | 32 % | 3/6 | perfil publicado |
| 119 | 160504 | Emilio San Martin, Requena, Loreto | 70.3 | 5,697 | 83 % | 34 % | 6 % | 18 % | 0/6 | perfil publicado |
| 120 | 020102 | Cochabamba, Huaraz, Ancash | 70.2 | 1,627 | 71 % | 45 % | 9 % | 23 % | 2/6 | perfil publicado |
| 121 | 210702 | Cabanilla, Lampa, Puno | 70.1 | 6,609 | 73 % | 43 % | 9 % | 21 % | 1/6 | perfil publicado |
| 122 | 210310 | Usicayos, Carabaya, Puno | 70.0 | 7,253 | 44 % | 42 % | 37 % | 29 % | 0/6 | perfil publicado |
| 123 | 100106 | Quisqui, Huanuco, Huanuco | 69.9 | 3,917 | 55 % | 35 % | 17 % | 22 % | 0/6 | perfil publicado |
| 124 | 100904 | Tournavista, Puerto Inca, Huanuco | 69.9 | 6,302 | 63 % | 22 % | 21 % | 26 % | 0/6 | perfil publicado |
| 125 | 021804 | Macate, Santa, Ancash | 69.7 | 2,987 | 64 % | 44 % | 5 % | 25 % | 0/6 | perfil publicado |
| 126 | 120113 | Cullhuas, Huancayo, Junin | 69.7 | 1,448 | 47 % | 56 % | 11 % | 25 % | 1/6 | perfil publicado |
| 127 | 010402 | El Cenepa, Condorcanqui, Amazonas | 69.7 | 16,759 | 39 % | 12 % | 41 % | 29 % | 2/6 | perfil publicado |
| 128 | 200208 | Sapillica, Ayabaca, Piura | 69.7 | 12,362 | 37 % | 58 % | 8 % | 26 % | 1/6 | perfil publicado |
| 129 | 210203 | Arapa, Azangaro, Puno | 69.7 | 8,005 | 51 % | 47 % | 6 % | 21 % | 0/6 | perfil publicado |
| 130 | 080914 | Megantoni, La Convencion, Cusco | 69.6 | 16,333 | 57 % | 17 % | 17 % | 29 % | 2/6 | perfil publicado |
| 131 | 050607 | Huac-Huas, Lucanas, Ayacucho | 69.5 | 1,750 | 36 % | 54 % | 20 % | 23 % | 1/6 | perfil publicado |
| 132 | 130905 | Marcabal, Sanchez Carrion, La Libertad | 69.5 | 11,573 | 33 % | 41 % | 13 % | 31 % | 0/6 | perfil publicado |
| 133 | 022005 | Quillo, Yungay, Ancash | 69.3 | 11,980 | 38 % | 50 % | 5 % | 29 % | 0/6 | perfil publicado |
| 134 | 160601 | Contamana, Ucayali, Loreto | 69.3 | 28,480 | 70 % | 30 % | 13 % | 19 % | 1/6 | perfil publicado |
| 135 | 160505 | Maquia, Requena, Loreto | 69.2 | 7,686 | 67 % | 16 % | 19 % | 20 % | 1/6 | perfil publicado |
| 136 | 130614 | Usquil, Otuzco, La Libertad | 69.2 | 27,856 | 20 % | 35 % | 9 % | 32 % | 3/6 | perfil publicado |
| 137 | 050411 | Pucacolpa, Huanta, Ayacucho | 69.1 | 3,235 | 31 % | 46 % | 18 % | 30 % | 0/6 | perfil publicado |
| 138 | 101104 | Aparicio Pomares, Yarowilca, Huanuco | 69.0 | 4,729 | 42 % | 39 % | 19 % | 26 % | 0/6 | perfil publicado |
| 139 | 250303 | Curimana, Padre Abad, Ucayali | 69.0 | 12,765 | 62 % | 18 % | 12 % | 30 % | 1/6 | perfil publicado |
| 140 | 080807 | Suyckutambo, Espinar, Cusco | 68.7 | 2,049 | 77 % | 28 % | 22 % | 21 % | 1/6 | perfil publicado |
| 141 | 130907 | Sarin, Sanchez Carrion, La Libertad | 68.6 | 9,815 | 19 % | 42 % | 18 % | 33 % | 1/6 | perfil publicado |
| 142 | 060504 | Guzmango, Contumaza, Cajamarca | 68.6 | 2,609 | 24 % | 44 % | 29 % | 30 % | 1/6 | perfil publicado |
| 143 | 210602 | Cojata, Huancane, Puno | 68.6 | 3,709 | 58 % | 42 % | 13 % | 22 % | 0/6 | perfil publicado |
| 144 | 210403 | Huacullani, Chucuito, Puno | 68.5 | 6,123 | 30 % | 48 % | 18 % | 22 % | 0/6 | perfil publicado |
| 145 | 211004 | Quilcapuncu, San Antonio De Putina, Puno | 68.5 | 5,915 | 42 % | 40 % | 24 % | 26 % | 0/6 | perfil publicado |
| 146 | 200201 | Ayabaca, Ayabaca, Piura | 68.4 | 31,822 | 23 % | 43 % | 11 % | 22 % | 1/6 | perfil publicado |
| 147 | 060308 | Oxamarca, Celendin, Cajamarca | 68.4 | 5,793 | 44 % | 43 % | 10 % | 23 % | 0/6 | perfil publicado |
| 148 | 050619 | Sancos, Lucanas, Ayacucho | 68.4 | 5,882 | 70 % | 48 % | 6 % | 22 % | 1/6 | perfil publicado |
| 149 | 050613 | Otoca, Lucanas, Ayacucho | 68.3 | 2,012 | 63 % | 49 % | 9 % | 21 % | 1/6 | perfil publicado |
| 150 | 200304 | Huarmaca, Huancabamba, Piura | 68.2 | 38,417 | 11 % | 40 % | 18 % | 23 % | 2/6 | perfil publicado |
| 151 | 120504 | Ulcumayo, Junin, Junin | 68.2 | 5,353 | 36 % | 54 % | 6 % | 24 % | 0/6 | perfil publicado |
| 152 | 100103 | Chinchao, Huanuco, Huanuco | 68.1 | 14,990 | 50 % | 33 % | 8 % | 27 % | 0/6 | perfil publicado |
| 153 | 140205 | Pitipo, Ferreñafe, Lambayeque | 68.1 | 24,508 | 52 % | 32 % | 7 % | 24 % | 1/6 | perfil publicado |
| 154 | 210710 | Vilavila, Lampa, Puno | 68.0 | 1,327 | 64 % | 34 % | 50 % | 24 % | 1/6 | perfil publicado |
| 155 | 040504 | Callalli, Caylloma, Arequipa | 68.0 | 2,896 | 61 % | 31 % | 9 % | 23 % | 1/6 | perfil publicado |
| 156 | 061103 | Calquis, San Miguel, Cajamarca | 68.0 | 3,937 | 50 % | 45 % | 8 % | 21 % | 0/6 | perfil publicado |
| 157 | 130501 | Julcan, Julcan, La Libertad | 68.0 | 11,475 | 28 % | 45 % | 11 % | 25 % | 0/6 | perfil publicado |
| 158 | 250202 | Sepahua, Atalaya, Ucayali | 67.9 | 9,253 | 50 % | 18 % | 32 % | 26 % | 1/6 | perfil publicado |
| 159 | 021102 | Cochapeti, Huarmey, Ancash | 67.9 | 742 | 55 % | 50 % | 15 % | 25 % | 1/6 | perfil publicado |
| 160 | 160603 | Padre Marquez, Ucayali, Loreto | 67.8 | 5,065 | 49 % | 22 % | 27 % | 23 % | 1/6 | perfil publicado |
| 161 | 160802 | Rosa Panduro, Putumayo, Loreto | 67.8 | 478 | 100 % | 38 % | 41 % | 28 % | 1/6 | perfil publicado |
| 162 | 080803 | Coporaque, Espinar, Cusco | 67.8 | 9,639 | 42 % | 32 % | 28 % | 22 % | 0/6 | perfil publicado |
| 163 | 170102 | Inambari, Tambopata, Madre De Dios | 67.8 | 25,223 | 74 % | 15 % | 5 % | 28 % | 2/6 | perfil publicado |
| 164 | 130503 | Carabamba, Julcan, La Libertad | 67.8 | 7,040 | 17 % | 49 % | 11 % | 30 % | 0/6 | perfil publicado |
| 165 | 130602 | Agallpampa, Otuzco, La Libertad | 67.7 | 10,097 | 36 % | 37 % | 9 % | 28 % | 0/6 | perfil publicado |
| 166 | 060304 | Huasmin, Celendin, Cajamarca | 67.7 | 10,837 | 23 % | 41 % | 10 % | 26 % | 0/6 | perfil publicado |
| 167 | 210110 | Paucarcolla, Puno, Puno | 67.6 | 5,028 | 48 % | 55 % | 8 % | 25 % | 0/6 | perfil publicado |
| 168 | 130807 | Ongon, Pataz, La Libertad | 67.4 | 1,130 | 79 % | 35 % | 8 % | 24 % | 1/6 | perfil publicado |
| 169 | 100104 | Churubamba, Huanuco, Huanuco | 67.2 | 19,150 | 57 % | 17 % | 8 % | 30 % | 1/6 | perfil publicado |
| 170 | 210215 | Tirapata, Azangaro, Puno | 67.1 | 2,847 | 57 % | 47 % | 15 % | 24 % | 0/6 | perfil publicado |
| 171 | 151009 | Chocos, Yauyos, Lima | 67.1 | 730 | 63 % | 46 % | 12 % | 22 % | 1/6 | perfil publicado |
| 172 | 040514 | San Antonio De Chuca, Caylloma, Arequipa | 66.7 | 1,700 | 59 % | 36 % | 10 % | 25 % | 0/6 | perfil publicado |
| 173 | 160511 | Yaquerana, Requena, Loreto | 66.6 | 2,614 | 85 % | 12 % | 73 % | 24 % | 0/6 | perfil publicado |
| 174 | 090613 | Santiago De Chocorvos, Huaytara, Huancavelica | 66.6 | 2,139 | 44 % | 56 % | 13 % | 18 % | 0/6 | perfil publicado |
| 175 | 210112 | Plateria, Puno, Puno | 66.6 | 7,647 | 60 % | 28 % | 7 % | 20 % | 0/6 | perfil publicado |
| 176 | 101005 | Rondos, Lauricocha, Huanuco | 66.4 | 3,540 | 39 % | 41 % | 18 % | 19 % | 0/6 | perfil publicado |
| 177 | 100203 | Colpas, Ambo, Huanuco | 66.4 | 1,570 | 51 % | 62 % | 14 % | 19 % | 0/6 | perfil publicado |
| 178 | 040111 | Mollebaya, Arequipa, Arequipa | 66.3 | 8,219 | 86 % | 41 % | 6 % | 18 % | 0/6 | perfil publicado |
| 179 | 200204 | Lagunas, Ayabaca, Piura | 66.3 | 5,101 | 33 % | 71 % | 12 % | 23 % | 0/6 | perfil publicado |
| 180 | 100113 | San Pablo De Pillao, Huanuco, Huanuco | 66.2 | 9,563 | 30 % | 41 % | 8 % | 30 % | 0/6 | perfil publicado |
| 181 | 210111 | Pichacani, Puno, Puno | 66.2 | 5,604 | 42 % | 43 % | 18 % | 19 % | 0/6 | perfil publicado |
| 182 | 040125 | Vitor, Arequipa, Arequipa | 66.1 | 6,262 | 49 % | 40 % | 16 % | 19 % | 0/6 | perfil publicado |
| 183 | 040406 | Choco, Castilla, Arequipa | 66.0 | 1,439 | 52 % | 36 % | 7 % | 27 % | 0/6 | perfil publicado |
| 184 | 060104 | Cospan, Cajamarca, Cajamarca | 65.9 | 6,543 | 16 % | 44 % | 15 % | 26 % | 0/6 | perfil publicado |
| 185 | 080507 | Quehue, Canas, Cusco | 65.7 | 2,549 | 44 % | 48 % | 22 % | 24 % | 0/6 | perfil publicado |
| 186 | 040511 | Lluta, Caylloma, Arequipa | 65.7 | 1,103 | 68 % | 50 % | 11 % | 15 % | 0/6 | perfil publicado |
| 187 | 210807 | Orurillo, Melgar, Puno | 65.6 | 8,760 | 52 % | 45 % | 11 % | 21 % | 0/6 | perfil publicado |
| 188 | 200110 | La Union, Piura, Piura | 65.6 | 48,307 | 31 % | 45 % | 8 % | 23 % | 1/6 | perfil publicado |
| 189 | 230407 | Tarucachi, Tarata, Tacna | 65.4 | 366 | 70 % | 50 % | 24 % | 15 % | 1/6 | perfil publicado |
| 190 | 140302 | Chochope, Lambayeque, Lambayeque | 65.4 | 1,920 | 91 % | 32 % | 9 % | 25 % | 0/6 | perfil publicado |
| 191 | 160301 | Nauta, Loreto, Loreto | 65.4 | 36,619 | 78 % | 24 % | 11 % | 20 % | 1/6 | perfil publicado |
| 192 | 040516 | Tapay, Caylloma, Arequipa | 65.3 | 1,128 | 49 % | 43 % | 14 % | 19 % | 0/6 | perfil publicado |
| 193 | 211207 | San Juan Del Oro, Sandia, Puno | 65.2 | 3,962 | 56 % | 21 % | 19 % | 22 % | 0/6 | perfil publicado |
| 194 | 040508 | Huanca, Caylloma, Arequipa | 65.2 | 1,302 | 64 % | 35 % | 15 % | 19 % | 0/6 | perfil publicado |
| 195 | 140306 | Morrope, Lambayeque, Lambayeque | 65.2 | 61,271 | 29 % | 44 % | 4 % | 28 % | 1/6 | perfil publicado |
| 196 | 200308 | Sondorillo, Huancabamba, Piura | 65.1 | 11,691 | 41 % | 23 % | 31 % | 22 % | 0/6 | perfil publicado |
| 197 | 220202 | Alto Biavo, Bellavista, San Martin | 65.1 | 11,464 | 65 % | 18 % | 8 % | 25 % | 0/6 | perfil publicado |
| 198 | 140304 | Jayanca, Lambayeque, Lambayeque | 65.1 | 26,036 | 52 % | 30 % | 6 % | 25 % | 0/6 | perfil publicado |
| 199 | 100207 | San Rafael, Ambo, Huanuco | 65.0 | 9,569 | 29 % | 40 % | 6 % | 29 % | 0/6 | perfil publicado |
| 200 | 210805 | Macari, Melgar, Puno | 64.9 | 8,024 | 47 % | 42 % | 18 % | 20 % | 0/6 | perfil publicado |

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
| 98 | 250401 | Purus, Purus, Ucayali | 72.8 | 2,768 | 96 % | 41 % | 17 % | 21 % | 3/6 | perfil publicado |
| 99 | 210102 | Acora, Puno, Puno | 72.7 | 23,470 | 44 % | 42 % | 12 % | 22 % | 4/6 | perfil publicado |
| 100 | 210204 | Asillo, Azangaro, Puno | 72.7 | 15,050 | 68 % | 43 % | 8 % | 22 % | 3/6 | perfil publicado |
| 101 | 100905 | Yuyapichis, Puerto Inca, Huanuco | 72.7 | 7,303 | 77 % | 22 % | 27 % | 26 % | 2/6 | perfil publicado |
| 102 | 010205 | Imaza, Bagua, Amazonas | 72.4 | 44,459 | 49 % | 14 % | 24 % | 27 % | 3/6 | perfil publicado |
| 103 | 211209 | Alto Inambari, Sandia, Puno | 72.4 | 7,879 | 56 % | 19 % | 19 % | 26 % | 3/6 | perfil publicado |
| 104 | 160604 | Pampa Hermosa, Ucayali, Loreto | 72.2 | 7,588 | 63 % | 26 % | 13 % | 25 % | 2/6 | perfil publicado |
| 105 | 200111 | Las Lomas, Piura, Piura | 72.1 | 30,313 | 56 % | 52 % | 5 % | 24 % | 3/6 | perfil publicado |
| 106 | 190308 | Constitucion, Oxapampa, Pasco | 72.1 | 12,953 | 94 % | 32 % | 14 % | 24 % | 3/6 | perfil publicado |
| 107 | 160401 | Ramon Castilla, Mariscal Ramon Castilla, Loreto | 72.0 | 27,093 | 86 % | 26 % | 12 % | 24 % | 2/6 | perfil publicado |
| 108 | 210504 | Santa Rosa, El Collao, Puno | 72.0 | 4,948 | 45 % | 41 % | 23 % | 25 % | 1/6 | perfil publicado |
| 109 | 210212 | San Jose, Azangaro, Puno | 72.0 | 4,810 | 60 % | 39 % | 21 % | 25 % | 1/6 | perfil publicado |
| 110 | 131102 | Lucma, Gran Chimu, La Libertad | 71.9 | 4,544 | 38 % | 46 % | 13 % | 29 % | 2/6 | perfil publicado |
| 111 | 150802 | Ambar, Huaura, Lima | 71.7 | 2,468 | 58 % | 61 % | 8 % | 25 % | 2/6 | perfil publicado |
| 112 | 210108 | Huata, Puno, Puno | 71.6 | 3,480 | 63 % | 38 % | 16 % | 24 % | 2/6 | perfil publicado |
| 113 | 210706 | Palca, Lampa, Puno | 71.6 | 2,171 | 69 % | 39 % | 31 % | 22 % | 2/6 | perfil publicado |
| 114 | 210113 | San Antonio, Puno, Puno | 71.4 | 1,240 | 63 % | 47 % | 22 % | 30 % | 2/6 | perfil publicado |
| 115 | 150611 | Sumbilca, Huaral, Lima | 71.1 | 959 | 67 % | 63 % | 4 % | 21 % | 2/6 | perfil publicado |
| 116 | 120135 | Santo Domingo De Acobamba, Huancayo, Junin | 70.8 | 5,339 | 40 % | 43 % | 12 % | 23 % | 1/6 | perfil publicado |
| 117 | 210701 | Lampa, Lampa, Puno | 70.7 | 12,613 | 57 % | 42 % | 16 % | 20 % | 2/6 | perfil publicado |
| 118 | 040203 | Mariano Nicolas Valcarcel, Camana, Arequipa | 70.4 | 13,806 | 92 % | 39 % | 3 % | 32 % | 3/6 | perfil publicado |
| 119 | 160504 | Emilio San Martin, Requena, Loreto | 70.3 | 5,697 | 83 % | 34 % | 6 % | 18 % | 0/6 | perfil publicado |
| 120 | 020102 | Cochabamba, Huaraz, Ancash | 70.2 | 1,627 | 71 % | 45 % | 9 % | 23 % | 2/6 | perfil publicado |
| 121 | 210702 | Cabanilla, Lampa, Puno | 70.1 | 6,609 | 73 % | 43 % | 9 % | 21 % | 1/6 | perfil publicado |
| 122 | 210310 | Usicayos, Carabaya, Puno | 70.0 | 7,253 | 44 % | 42 % | 37 % | 29 % | 0/6 | perfil publicado |
| 123 | 100106 | Quisqui, Huanuco, Huanuco | 69.9 | 3,917 | 55 % | 35 % | 17 % | 22 % | 0/6 | perfil publicado |
| 124 | 100904 | Tournavista, Puerto Inca, Huanuco | 69.9 | 6,302 | 63 % | 22 % | 21 % | 26 % | 0/6 | perfil publicado |
| 125 | 021804 | Macate, Santa, Ancash | 69.7 | 2,987 | 64 % | 44 % | 5 % | 25 % | 0/6 | perfil publicado |
| 126 | 120113 | Cullhuas, Huancayo, Junin | 69.7 | 1,448 | 47 % | 56 % | 11 % | 25 % | 1/6 | perfil publicado |
| 127 | 010402 | El Cenepa, Condorcanqui, Amazonas | 69.7 | 16,759 | 39 % | 12 % | 41 % | 29 % | 2/6 | perfil publicado |
| 128 | 200208 | Sapillica, Ayabaca, Piura | 69.7 | 12,362 | 37 % | 58 % | 8 % | 26 % | 1/6 | perfil publicado |
| 129 | 210203 | Arapa, Azangaro, Puno | 69.7 | 8,005 | 51 % | 47 % | 6 % | 21 % | 0/6 | perfil publicado |
| 130 | 080914 | Megantoni, La Convencion, Cusco | 69.6 | 16,333 | 57 % | 17 % | 17 % | 29 % | 2/6 | perfil publicado |
| 131 | 050607 | Huac-Huas, Lucanas, Ayacucho | 69.5 | 1,750 | 36 % | 54 % | 20 % | 23 % | 1/6 | perfil publicado |
| 132 | 130905 | Marcabal, Sanchez Carrion, La Libertad | 69.5 | 11,573 | 33 % | 41 % | 13 % | 31 % | 0/6 | perfil publicado |
| 133 | 022005 | Quillo, Yungay, Ancash | 69.3 | 11,980 | 38 % | 50 % | 5 % | 29 % | 0/6 | perfil publicado |
| 134 | 160601 | Contamana, Ucayali, Loreto | 69.3 | 28,480 | 70 % | 30 % | 13 % | 19 % | 1/6 | perfil publicado |
| 135 | 160505 | Maquia, Requena, Loreto | 69.2 | 7,686 | 67 % | 16 % | 19 % | 20 % | 1/6 | perfil publicado |
| 136 | 130614 | Usquil, Otuzco, La Libertad | 69.2 | 27,856 | 20 % | 35 % | 9 % | 32 % | 3/6 | perfil publicado |
| 137 | 050411 | Pucacolpa, Huanta, Ayacucho | 69.1 | 3,235 | 31 % | 46 % | 18 % | 30 % | 0/6 | perfil publicado |
| 138 | 101104 | Aparicio Pomares, Yarowilca, Huanuco | 69.0 | 4,729 | 42 % | 39 % | 19 % | 26 % | 0/6 | perfil publicado |
| 139 | 250303 | Curimana, Padre Abad, Ucayali | 69.0 | 12,765 | 62 % | 18 % | 12 % | 30 % | 1/6 | perfil publicado |
| 140 | 080807 | Suyckutambo, Espinar, Cusco | 68.7 | 2,049 | 77 % | 28 % | 22 % | 21 % | 1/6 | perfil publicado |
| 141 | 130907 | Sarin, Sanchez Carrion, La Libertad | 68.6 | 9,815 | 19 % | 42 % | 18 % | 33 % | 1/6 | perfil publicado |
| 142 | 060504 | Guzmango, Contumaza, Cajamarca | 68.6 | 2,609 | 24 % | 44 % | 29 % | 30 % | 1/6 | perfil publicado |
| 143 | 210602 | Cojata, Huancane, Puno | 68.6 | 3,709 | 58 % | 42 % | 13 % | 22 % | 0/6 | perfil publicado |
| 144 | 210403 | Huacullani, Chucuito, Puno | 68.5 | 6,123 | 30 % | 48 % | 18 % | 22 % | 0/6 | perfil publicado |
| 145 | 211004 | Quilcapuncu, San Antonio De Putina, Puno | 68.5 | 5,915 | 42 % | 40 % | 24 % | 26 % | 0/6 | perfil publicado |
| 146 | 200201 | Ayabaca, Ayabaca, Piura | 68.4 | 31,822 | 23 % | 43 % | 11 % | 22 % | 1/6 | perfil publicado |
| 147 | 060308 | Oxamarca, Celendin, Cajamarca | 68.4 | 5,793 | 44 % | 43 % | 10 % | 23 % | 0/6 | perfil publicado |
| 148 | 050619 | Sancos, Lucanas, Ayacucho | 68.4 | 5,882 | 70 % | 48 % | 6 % | 22 % | 1/6 | perfil publicado |
| 149 | 050613 | Otoca, Lucanas, Ayacucho | 68.3 | 2,012 | 63 % | 49 % | 9 % | 21 % | 1/6 | perfil publicado |
| 150 | 200304 | Huarmaca, Huancabamba, Piura | 68.2 | 38,417 | 11 % | 40 % | 18 % | 23 % | 2/6 | perfil publicado |
| 151 | 120504 | Ulcumayo, Junin, Junin | 68.2 | 5,353 | 36 % | 54 % | 6 % | 24 % | 0/6 | perfil publicado |
| 152 | 100103 | Chinchao, Huanuco, Huanuco | 68.1 | 14,990 | 50 % | 33 % | 8 % | 27 % | 0/6 | perfil publicado |
| 153 | 140205 | Pitipo, Ferreñafe, Lambayeque | 68.1 | 24,508 | 52 % | 32 % | 7 % | 24 % | 1/6 | perfil publicado |
| 154 | 210710 | Vilavila, Lampa, Puno | 68.0 | 1,327 | 64 % | 34 % | 50 % | 24 % | 1/6 | perfil publicado |
| 155 | 040504 | Callalli, Caylloma, Arequipa | 68.0 | 2,896 | 61 % | 31 % | 9 % | 23 % | 1/6 | perfil publicado |
| 156 | 061103 | Calquis, San Miguel, Cajamarca | 68.0 | 3,937 | 50 % | 45 % | 8 % | 21 % | 0/6 | perfil publicado |
| 157 | 130501 | Julcan, Julcan, La Libertad | 68.0 | 11,475 | 28 % | 45 % | 11 % | 25 % | 0/6 | perfil publicado |
| 158 | 250202 | Sepahua, Atalaya, Ucayali | 67.9 | 9,253 | 50 % | 18 % | 32 % | 26 % | 1/6 | perfil publicado |
| 159 | 021102 | Cochapeti, Huarmey, Ancash | 67.9 | 742 | 55 % | 50 % | 15 % | 25 % | 1/6 | perfil publicado |
| 160 | 160603 | Padre Marquez, Ucayali, Loreto | 67.8 | 5,065 | 49 % | 22 % | 27 % | 23 % | 1/6 | perfil publicado |
| 161 | 160802 | Rosa Panduro, Putumayo, Loreto | 67.8 | 478 | 100 % | 38 % | 41 % | 28 % | 1/6 | perfil publicado |
| 162 | 080803 | Coporaque, Espinar, Cusco | 67.8 | 9,639 | 42 % | 32 % | 28 % | 22 % | 0/6 | perfil publicado |
| 163 | 170102 | Inambari, Tambopata, Madre De Dios | 67.8 | 25,223 | 74 % | 15 % | 5 % | 28 % | 2/6 | perfil publicado |
| 164 | 130503 | Carabamba, Julcan, La Libertad | 67.8 | 7,040 | 17 % | 49 % | 11 % | 30 % | 0/6 | perfil publicado |
| 165 | 130602 | Agallpampa, Otuzco, La Libertad | 67.7 | 10,097 | 36 % | 37 % | 9 % | 28 % | 0/6 | perfil publicado |
| 166 | 060304 | Huasmin, Celendin, Cajamarca | 67.7 | 10,837 | 23 % | 41 % | 10 % | 26 % | 0/6 | perfil publicado |
| 167 | 210110 | Paucarcolla, Puno, Puno | 67.6 | 5,028 | 48 % | 55 % | 8 % | 25 % | 0/6 | perfil publicado |
| 168 | 130807 | Ongon, Pataz, La Libertad | 67.4 | 1,130 | 79 % | 35 % | 8 % | 24 % | 1/6 | perfil publicado |
| 169 | 100104 | Churubamba, Huanuco, Huanuco | 67.2 | 19,150 | 57 % | 17 % | 8 % | 30 % | 1/6 | perfil publicado |
| 170 | 210215 | Tirapata, Azangaro, Puno | 67.1 | 2,847 | 57 % | 47 % | 15 % | 24 % | 0/6 | perfil publicado |
| 171 | 151009 | Chocos, Yauyos, Lima | 67.1 | 730 | 63 % | 46 % | 12 % | 22 % | 1/6 | perfil publicado |
| 172 | 040514 | San Antonio De Chuca, Caylloma, Arequipa | 66.7 | 1,700 | 59 % | 36 % | 10 % | 25 % | 0/6 | perfil publicado |
| 173 | 160511 | Yaquerana, Requena, Loreto | 66.6 | 2,614 | 85 % | 12 % | 73 % | 24 % | 0/6 | perfil publicado |
| 174 | 090613 | Santiago De Chocorvos, Huaytara, Huancavelica | 66.6 | 2,139 | 44 % | 56 % | 13 % | 18 % | 0/6 | perfil publicado |
| 175 | 210112 | Plateria, Puno, Puno | 66.6 | 7,647 | 60 % | 28 % | 7 % | 20 % | 0/6 | perfil publicado |
| 176 | 101005 | Rondos, Lauricocha, Huanuco | 66.4 | 3,540 | 39 % | 41 % | 18 % | 19 % | 0/6 | perfil publicado |
| 177 | 100203 | Colpas, Ambo, Huanuco | 66.4 | 1,570 | 51 % | 62 % | 14 % | 19 % | 0/6 | perfil publicado |
| 178 | 040111 | Mollebaya, Arequipa, Arequipa | 66.3 | 8,219 | 86 % | 41 % | 6 % | 18 % | 0/6 | perfil publicado |
| 179 | 200204 | Lagunas, Ayabaca, Piura | 66.3 | 5,101 | 33 % | 71 % | 12 % | 23 % | 0/6 | perfil publicado |
| 180 | 100113 | San Pablo De Pillao, Huanuco, Huanuco | 66.2 | 9,563 | 30 % | 41 % | 8 % | 30 % | 0/6 | perfil publicado |
| 181 | 210111 | Pichacani, Puno, Puno | 66.2 | 5,604 | 42 % | 43 % | 18 % | 19 % | 0/6 | perfil publicado |
| 182 | 040125 | Vitor, Arequipa, Arequipa | 66.1 | 6,262 | 49 % | 40 % | 16 % | 19 % | 0/6 | perfil publicado |
| 183 | 040406 | Choco, Castilla, Arequipa | 66.0 | 1,439 | 52 % | 36 % | 7 % | 27 % | 0/6 | perfil publicado |
| 184 | 060104 | Cospan, Cajamarca, Cajamarca | 65.9 | 6,543 | 16 % | 44 % | 15 % | 26 % | 0/6 | perfil publicado |
| 185 | 080507 | Quehue, Canas, Cusco | 65.7 | 2,549 | 44 % | 48 % | 22 % | 24 % | 0/6 | perfil publicado |
| 186 | 040511 | Lluta, Caylloma, Arequipa | 65.7 | 1,103 | 68 % | 50 % | 11 % | 15 % | 0/6 | perfil publicado |
| 187 | 210807 | Orurillo, Melgar, Puno | 65.6 | 8,760 | 52 % | 45 % | 11 % | 21 % | 0/6 | perfil publicado |
| 188 | 200110 | La Union, Piura, Piura | 65.6 | 48,307 | 31 % | 45 % | 8 % | 23 % | 1/6 | perfil publicado |
| 189 | 230407 | Tarucachi, Tarata, Tacna | 65.4 | 366 | 70 % | 50 % | 24 % | 15 % | 1/6 | perfil publicado |
| 190 | 140302 | Chochope, Lambayeque, Lambayeque | 65.4 | 1,920 | 91 % | 32 % | 9 % | 25 % | 0/6 | perfil publicado |
| 191 | 160301 | Nauta, Loreto, Loreto | 65.4 | 36,619 | 78 % | 24 % | 11 % | 20 % | 1/6 | perfil publicado |
| 192 | 040516 | Tapay, Caylloma, Arequipa | 65.3 | 1,128 | 49 % | 43 % | 14 % | 19 % | 0/6 | perfil publicado |
| 193 | 211207 | San Juan Del Oro, Sandia, Puno | 65.2 | 3,962 | 56 % | 21 % | 19 % | 22 % | 0/6 | perfil publicado |
| 194 | 040508 | Huanca, Caylloma, Arequipa | 65.2 | 1,302 | 64 % | 35 % | 15 % | 19 % | 0/6 | perfil publicado |
| 195 | 140306 | Morrope, Lambayeque, Lambayeque | 65.2 | 61,271 | 29 % | 44 % | 4 % | 28 % | 1/6 | perfil publicado |
| 196 | 200308 | Sondorillo, Huancabamba, Piura | 65.1 | 11,691 | 41 % | 23 % | 31 % | 22 % | 0/6 | perfil publicado |
| 197 | 220202 | Alto Biavo, Bellavista, San Martin | 65.1 | 11,464 | 65 % | 18 % | 8 % | 25 % | 0/6 | perfil publicado |
| 198 | 140304 | Jayanca, Lambayeque, Lambayeque | 65.1 | 26,036 | 52 % | 30 % | 6 % | 25 % | 0/6 | perfil publicado |
| 199 | 100207 | San Rafael, Ambo, Huanuco | 65.0 | 9,569 | 29 % | 40 % | 6 % | 29 % | 0/6 | perfil publicado |
| 200 | 210805 | Macari, Melgar, Puno | 64.9 | 8,024 | 47 % | 42 % | 18 % | 20 % | 0/6 | perfil publicado |
| 267 | 210309 | San Gaban, Carabaya, Puno | 61.8 | 4,012 | 39 % | 29 % | 24 % | 22 % | 0/6 | perfil publicado |
| 1031 | 050702 | Chumpi, Parinacochas, Ayacucho | 39.7 | 1,998 | 15 % | 25 % | 5 % | 19 % | 0/6 | en investigación |
| 1098 | 050706 | Puyusca, Parinacochas, Ayacucho | 38.3 | 2,368 | 13 % | 24 % | 7 % | 17 % | 0/6 | publicado |
| 1359 | 050804 | Lampa, Paucar Del Sara Sara, Ayacucho | 32.6 | 2,415 | 8 % | 25 % | 3 % | 16 % | 0/6 | publicado |
| 1823 | 050801 | Pausa, Paucar Del Sara Sara, Ayacucho | 18.6 | 3,900 | 2 % | 9 % | 2 % | 14 % | 0/6 | publicado |

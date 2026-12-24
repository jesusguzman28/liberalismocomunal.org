import catalogue from './municipal-axes.json' with { type: 'json' }
import { formato } from '../censo-indicadores.js'

export const solutionSources = {
  census: 'https://censos2025.inei.gob.pe/resultados/descarga-de-datos/cuadros-estadisticos/cuadros-interactivos',
  places: 'https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1541/index.htm',
  municipality: 'https://sinia.minam.gob.pe/normas/ley-organica-municipalidades',
  jass: 'https://www.gob.pe/12295-rol-de-las-municipalidades-en-relaci-n-con-las-juntas-administradoras-de-servicios-de-saneamiento-jass',
}

const name = value => value.toLocaleLowerCase('es-PE').replace(/(^|[\s(-])\p{L}/gu, letter => letter.toLocaleUpperCase('es-PE'))
const women = ['Elena', 'Rosa', 'Julia', 'María', 'Dominga', 'Carmen', 'Lucía', 'Isabel', 'Juana', 'Felícitas', 'Teresa', 'Antonia', 'Marta', 'Gloria', 'Estela', 'Ana', 'Pilar']
const elders = ['Eusebio', 'Manuel', 'Gregorio', 'Felipe', 'Santiago', 'Víctor', 'Andrés', 'Tomás', 'Jacinto', 'Alberto', 'Emilio', 'Esteban', 'Marcelino', 'Luis', 'Pedro', 'Julián', 'Nicolás', 'Valentín', 'Miguel']
const young = ['Claudia', 'Milagros', 'Rocío', 'Diana', 'Ruth', 'Gabriela', 'Luz', 'Daniela', 'Flor', 'Yuliana', 'Soledad', 'Natalia', 'Patricia']
const workers = ['Martín', 'Edgar', 'Raúl', 'David', 'Hugo', 'Jorge', 'Oscar', 'Nelson', 'César', 'Wilmer', 'Javier', 'Marco', 'Hernán']

function context(place, data, displayName, axisIndex = 0) {
  const district = displayName || name(place.distrito)
  const n = data?.n
  const locations = (data?.l?.[1] || []).filter(([, population]) => population > 0)
    .sort((a, b) => b[1] - a[1])
  const main = locations[0]
  const high = locations.filter(([, , altitude]) => altitude >= 2000)
  // Elegir localidades reales diferentes para cada relato. Si el directorio
  // registra menos de diez, las historias restantes se sitúan en el distrito.
  const distinct = [...new Map([...high, ...locations].map(row => [row[0], row])).values()]
  const pilot = distinct[axisIndex]
  const comparison = pilot ? (pilot === main ? distinct.find(row => row !== pilot) : main) : undefined
  const population = locations.reduce((sum, [, residents]) => sum + residents, 0)
  const concentration = population ? main[1] / population : null
  const dispersed = concentration !== null && concentration < .65 && locations.length > 2
  const urban = Boolean(n && n.pob >= 18000 && !dispersed)
  const altitude = pilot?.[2]
  const highland = altitude >= 3000
  const route = comparison ? `el recorrido entre ${name(pilot[0])} y ${name(comparison[0])}` : `los recorridos cotidianos de ${district}`
  const local = pilot ? name(pilot[0]) : `una zona de ${district}`
  const other = comparison ? name(comparison[0]) : 'otro sector del distrito'
  const inOther = comparison ? `en ${other}` : 'en otro sector del distrito'
  const seed = Number(place.ubigeo) + axisIndex * 7
  const p = women[seed % women.length]
  const e = elders[seed % elders.length]
  const j = young[seed % young.length]
  const t = workers[seed % workers.length]
  const water = n ? n.viviendas - n.viv_agua_red - n.viv_pilon : null
  const pct = (value, total) => total > 0 ? 100 * value / total : 0
  const waterGap = n && pct(water, n.viviendas) >= 15
  const trashGap = n && pct(n.hog_quema, n.hogares) >= 15
  const digitalGap = n && pct(n.hog_internet_movil, n.hogares) < 50
  const eldersShare = n && pct(n.pob60, n.pob) >= 20
  const waterFact = n ? `El Censo 2025 contó ${formato(water)} de ${formato(n.viviendas)} viviendas sin red pública de agua ni pilón y ${formato(n.viv_aire_libre)} que usan el aire libre o el río para sus necesidades sanitarias.` : 'Hace falta establecer cuántas viviendas tienen abastecimiento y saneamiento adecuados.'
  const wasteFact = n ? `En 2025, ${formato(n.hog_quema)} de ${formato(n.hogares)} hogares declararon quemar su basura y ${formato(n.hog_recolector)} declararon entregarla al recolector. Son prácticas declaradas que pueden coexistir.` : 'Se necesita un registro de las prácticas de eliminación de residuos por localidad.'
  const healthFact = n ? `En el Censo 2025, ${formato(n.sin_seguro)} de ${formato(n.pob)} habitantes declararon carecer de seguro de salud y ${formato(n.pob60)} tenían 60 años o más. La afiliación por sí sola dice poco sobre la oportunidad de una consulta.` : 'Se debe verificar afiliación, población mayor y tiempos de traslado al servicio de salud.'
  const educationFact = n ? `En 2025, ${formato(n.no_asiste)} de ${formato(n.pob3_24)} personas de 3 a 24 años no asistían a estudiar (incluye a quienes ya terminaron) y ${formato(n.hog_internet_movil)} de ${formato(n.hogares)} hogares declararon internet móvil.` : 'Faltan datos separados sobre la asistencia a estudiar y la conectividad de los hogares.'
  const territoryFact = pilot ? `El directorio de 2017 registró ${formato(pilot[1])} habitantes en ${local}${altitude > 0 ? `, a ${formato(altitude)} m s. n. m.` : ''}${comparison ? `, y ${formato(comparison[1])} en ${other}` : ''}. Es una referencia para elegir lugares de consulta y actualizar el mapa.` : `El listado de localidades del directorio de 2017 requiere completarse para ${district}. La primera visita debe acordar el ámbito con los vecinos.`
  const economyFact = n ? `De los ${formato(n.hogares)} hogares censados en 2025, ${formato(n.hog_internet_fijo)} declararon internet fijo y ${formato(n.hog_internet_movil)} internet móvil. Conviene investigar cuánto cuesta vender y trabajar desde cada localidad.` : 'Los costos comerciales, la actividad productiva y la conectividad requieren una consulta de partida.'
  const riskFact = pilot && altitude > 0 ? `La referencia de altitud de ${local} es ${formato(altitude)} m s. n. m. (2017). Los riesgos deben determinarse por relieve, exposición y evaluaciones técnicas vigentes.` : 'Corresponde actualizar el mapa de exposición y consultar los registros técnicos de riesgo.'
  return { district, local, other, inOther, route, p, e, j, t, dispersed, urban, highland, waterGap, trashGap, digitalGap, eldersShare, waterFact, wasteFact, healthFact, educationFact, territoryFact, economyFact, riskFact }
}

// Cada eje ofrece diez alternativas. Las escenas son invenciones literarias; los datos
// de referencia se calculan a partir del censo y del directorio, con sus años respectivos.
function security(c) {
  const { local, inOther, route, p, e, j, t, dispersed, urban } = c
  return {
    story: `Al anochecer, ${p} termina de contar las monedas de sus ventas en ${local}. Guarda una parte para el desayuno de mañana y camina hacia su casa. Su hija ${j} la espera despierta. «Avísame cuando salgas, mamá». Esa frase le basta para advertir cuánto pesa la tranquilidad de su familia. Imaginemos que llegara a necesitar ayuda en alguno de sus recorridos. ¿A quién llamaría? ¿Cuánto tardarían en encontrarla? Una madre debería poder ganarse el día y regresar con los suyos en paz.`,
    evidence: `${c.territoryFact} Hace falta comprobar denuncias, horarios y tiempos de respuesta con la Policía y la población. La seguridad merece una respuesta distinta en cada zona.`,
    principle: 'La seguridad protege la vida, la propiedad y la posibilidad de cooperar sin miedo. Los vecinos aportan conocimiento de su territorio, y los profesionales asumen la respuesta con garantías para todos.',
    funding: `Empezar en 90 días con el personal disponible, revisiones de iluminación y un canal acordado con la comisaría. ${dispersed ? 'Compartir comunicaciones entre localidades mediante un convenio si la cobertura lo exige.' : 'Reorientar los turnos al flujo real de personas y evaluar los puntos que necesitan refuerzo.'} El municipio costea su servicio y las reparaciones de su competencia.`,
    ideas: [
      ['Un mapa de los lugares que se dejaron de usar', `${p} sabe qué trayecto evitaría de noche, aunque jamás hubiera presentado una denuncia.`, `En ${local}, contrastar caminatas de evaluación voluntarias, denuncias agregadas y llamadas de emergencia. Visitar los puntos donde coincidan reportes y asignar una reparación o derivación con fecha.`, 'Poder reclamar atención sobre hechos poco visibles y distribuir mejor los recursos.'],
      ['Rondas por horario y necesidad', `${t} termina su jornada cuando otras familias apenas comienzan a salir.`, `${urban ? 'Acordar visitas preventivas breves en corredores concurridos y medir su efecto en calles aledañas.' : `Organizar recorridos coordinados de serenazgo o apoyo policial en los horarios críticos de ${local} y ${inOther.replace('en ', '')}, según la disponibilidad.`} Establecer contactos de emergencia sin imponer turnos vecinales.`, 'Presencia útil donde se necesita y menos tiempo perdido en recorridos repetitivos.'],
      ['Una dirección para pedir auxilio', `${e} imagina tener que explicar por teléfono la ubicación de una caída cuando cada vecino conoce el cruce por un nombre diferente.`, `Probar códigos visibles de ubicación en cruces y accesos de ${local}; documentarlos en un directorio en papel y digital que la central y los servicios de emergencia puedan consultar. Ensayar una alerta realista en horarios diurnos y nocturnos.`, 'Que la ayuda encuentre el lugar correcto y que el vecino conozca quién atendió su aviso.'],
      ['Cámaras que sirven cuando se necesitan', `${p} se pregunta cuánto vale una cámara si después de un hurto nadie puede recuperar la grabación.`, `Inventariar equipos existentes en ${local}, verificar hora y calidad de grabación y financiar el mantenimiento antes de considerar ampliaciones. Acceso a imágenes con autorización, registro y reserva; comercios participantes por voluntad propia.`, 'Evidencia utilizable y menor gasto en equipos inoperativos.'],
      ['El camino iluminado de regreso', `${j} quisiera elegir por dónde caminar sin depender de que un familiar salga a encontrarla.`, `Recorrer ${route}, comprobar luminarias, obstáculos y cruces, y coordinar las correcciones con obras y la empresa eléctrica. Volver en el mismo horario para verificar el cambio.`, 'Recuperar el uso de las calles y ahorrar desplazamientos a las familias.'],
      ['Comercios y vecinos que saben ayudar', `${t} puede prestar un teléfono o indicar una dirección durante su jornada de trabajo.`, `Invitar bodegas, transportistas y organizaciones de ${local} a una red voluntaria de puntos de ayuda. Capacitar en contacto oportuno con el servicio competente y ofrecer un directorio actualizado; prever atención institucional cuando no haya voluntarios.`, 'Reciprocidad y compañía en una emergencia sin exponer al participante.'],
      ['Un camino que los escolares puedan recorrer', `${j} imagina salir de estudiar cuando ya cayó la tarde y su madre sigue trabajando.`, `Con docentes y familias, mapear cruces y entradas escolares ${inOther}; acordar horarios de acompañamiento elegido por las familias y solicitar señalización o reducción de riesgo al titular vial.`, 'Más autonomía y tranquilidad para los hogares, con cruces comprobados.'],
      ['Acuerdos que duran más que la discusión', `${e} recuerda que un desacuerdo por un paso común puede romper una amistad de muchos años.`, `Ofrecer orientación local sobre uso de espacios y conciliación legal cuando corresponda. Probar acuerdos escritos voluntarios sobre horarios y convivencia y revisar su cumplimiento, dejando las situaciones de violencia a la autoridad competente.`, 'Recuperar acuerdos y reducir tiempo, viajes y conflictos recurrentes.'],
      ['Una noche de fiesta con regreso seguro', `${p} quiere que la fiesta termine con todos en casa y con los comercios trabajando tranquilos.`, `Coordinar con responsables de locales, transporte y fiscalización de ${local} horarios autorizados, salida ordenada y corrección de faltas comprobadas. Asegurar reglas iguales y derecho a presentar descargos.`, 'Convivencia, continuidad del negocio y menos incidentes al cierre.'],
      ['Una puerta discreta para pedir protección', `Imaginemos a una vecina que necesita hablar a solas, lejos de quien le causa daño.`, `Verificar la ruta hacia Policía, salud y servicios especializados; capacitar al personal municipal de atención en derivación reservada y hacer disponible información discreta ${inOther}. Mantener seguimiento por personal autorizado.`, 'Acceso oportuno a protección y continuidad de la atención en condiciones de privacidad.'],
    ],
  }
}

function environment(c) {
  const { local, other, inOther, route, p, e, j, t, dispersed, trashGap, urban } = c
  return {
    story: trashGap ? `En la casa de ${p}, en ${local}, imaginemos una bolsa que lleva días esperando un lugar donde dejarla. Quemarla parece resolver algo hasta que el humo alcanza la ventana de su padre, don ${e}. Ella hace cuentas: el viaje, el trabajo del día, la leña, el tiempo de lavar otra vez la ropa. ¿Cuántas veces una familia tiene que pagar por una solución que debería poder organizarse entre todos?` : `${e} lleva a su nieta a caminar por ${local}. Le enseña a recoger lo que encuentra a su paso. Quisiera que la limpieza del sitio que comparten dependa de un servicio que cada familia pueda entender y comprobar. La voluntad de cuidar el pueblo merece una respuesta que dure todo el año.`,
    evidence: c.wasteFact,
    principle: 'Quien habita y trabaja cerca de un recurso tiene razones para conservarlo. Un servicio previsible y acuerdos voluntarios de separación permiten que las familias, trabajadores y recicladores reciban un beneficio concreto.',
    funding: `${dispersed ? 'Costear rutas por localidad y comparar un calendario interlocal con los vehículos disponibles.' : 'Medir combustible, personal y capacidad de los turnos existentes.'} Financiar limpieza con el presupuesto municipal y los ingresos aplicables. Los trabajadores municipales tienen sus derechos laborales y cualquier servicio especial debe ajustarse a la normativa.`,
    ideas: [
      ['Un calendario de recojo que llegue a cada hogar', `${p} necesita saber qué día puede sacar su bolsa antes de salir a trabajar.`, `${trashGap ? 'Localizar hogares que declaran quemar residuos mediante visitas voluntarias y revisar barreras de recojo.' : 'Verificar los sectores que ya reciben recojo y localizar omisiones.'} Probar ${dispersed ? `días de acopio accesible en ${local} y ${other}` : `ventanas de recojo por calles de ${local}`} y comunicar cambios por canales locales.`, 'Menos acumulación y tiempo de espera para las familias.'],
      ['Una ruta de respaldo para los días difíciles', `${t} podría pasar la jornada esperando un vehículo que sufrió una avería.`, `Registrar tiempo, carga y estado del equipo en ${route}. Acordar contingencias con recursos propios o cooperación municipal y publicar la próxima fecha de recojo cuando falle una ruta.`, 'Continuidad del servicio y menos recorridos vacíos.'],
      ['El reclamo que termina con la bolsa retirada', `${p} llama porque su calle quedó pendiente y necesita una respuesta antes del día siguiente.`, `Recibir avisos por teléfono, papel o canal digital en ${local}, entregar un código de seguimiento y comprobar el retiro antes de cerrar el reclamo.`, 'Recuperar la confianza y reconocer los sectores que se quedan atrás.'],
      ['Una plaza limpia después de la feria', `${e} espera encontrar un asiento limpio cuando termina el movimiento de la mañana.`, `Acordar con organizadores de reuniones y comerciantes un horario de limpieza del espacio usado; disponer papeleras donde se pueda garantizar el vaciado. Inspeccionar antes y después de la jornada.`, 'Un entorno agradable que sostiene la actividad comercial.'],
      ['Recuperar el punto donde vuelve la basura', `${j} se pregunta por qué el mismo lugar puede llenarse otra vez después de cada jornada de limpieza.`, `Investigar cada acumulación ${inOther}; ajustar acceso, frecuencia o entrega acordada según la causa. Fotografiar el área pública tras 30 días y coordinar la fiscalización correspondiente.`, 'Evitar pagar repetidamente por retirar residuos del mismo punto.'],
      ['Una salida segura para colchones y aparatos', `${e} quisiera desprenderse de un objeto deteriorado sin tener que cargarlo hasta un lugar lejano.`, `Comunicar fechas de recojo de voluminosos, vincular aparatos, escombros y residuos especiales a operadores habilitados y documentar su entrega. Consultar demanda real antes de contratar.`, 'Hogares con vías claras para eliminar materiales y menos abandono.'],
      ['Seguir la carga hasta su destino', `${t} ve partir el camión y quiere poder comprobar dónde terminó lo que recogió.`, `Registrar cada viaje desde ${local}, carga, destino autorizado y comprobante de recepción. Contrastar salidas y entradas con el operador o municipio receptor, incluido el manejo de contingencias.`, 'Transparencia y certeza sobre el uso de combustible y la disposición.'],
      ['Aprovechar los residuos que sí tienen valor', `${p} separa los restos de su cocina si sabe que tendrán un uso y un destino seguros.`, `${urban ? 'Ensayar separación de orgánicos en puestos de mercado y acuerdos con operadores autorizados.' : 'Probar compostaje técnicamente supervisado con hogares o productores que soliciten participar.'} Pesar insumos y rechazos, verificar aptitud del producto y documentar el destino final de cada carga.`, 'Reducir volumen de desechos y aprovechar materiales con demanda comprobada.'],
      ['Un aire y un agua que todos podamos cuidar', `${e} quisiera abrir su ventana sin sentir que alguien decidió por él la calidad del aire.`, `Registrar avisos de ruido, humo o vertimientos en ${local} y realizar inspecciones dentro de la competencia municipal; derivar y verificar con autoridades ambientales cuando corresponda. Ofrecer alternativas de disposición accesibles.`, 'Menos molestias y decisiones ambientales basadas en evidencia local.'],
      ['Un lugar donde sentarse y encontrarse', `${j} quiere llevar a su abuelo a un espacio donde pueda descansar sin pagar por ello.`, `Revisar accesos, sombra, mobiliario y riego de espacios públicos ${inOther}. Elegir mejoras pequeñas con los usuarios, financiar cuidado y verificar su uso; los acuerdos de cuidado vecinal serán voluntarios.`, 'Más vida al aire libre y espacios donde las generaciones se encuentren.'],
    ],
  }
}

function water(c) {
  const { local, inOther, other, p, e, j, t, waterGap, dispersed, highland } = c
  return {
    story: waterGap ? `Antes de que ${j} abra su cuaderno, su madre ${p} revisa el recipiente de agua. Queda tan poca que tendrá que escoger entre preparar el desayuno y guardar algo para el regreso. La niña quiere lavarse antes de salir. «Espera, hijita», le dice. Don ${e} acerca un balde y ella se lo quita despacio de las manos. Le duele verlo cargar a su edad. En esa casa de ${local}, los minutos pasan mientras nadie ha resuelto cómo conseguir el agua de mañana. La libertad también se mide en las horas que esa madre recupera para cuidar, trabajar y descansar.` : `En ${local}, ${p} abre el caño. Imaginemos un día en que el servicio se interrumpe. Espera, vuelve a abrirlo y nada. Don ${e} le alcanza la última botella que guardó para su nieta. ¿Cuándo volverá el agua? ¿Quién puede contestarle? La vida familiar vuelve a organizarse alrededor de una espera. Mantener la cobertura y comprobar la calidad y continuidad del servicio significa devolverle certeza a esa casa.`,
    evidence: c.waterFact,
    principle: 'El agua requiere reglas claras, derechos reconocidos y una administración cercana al usuario. Una cuota comprensible, mantenimiento planificado y decisiones informadas de las organizaciones comunales hacen posible exigir continuidad y calidad.',
    funding: `En el primer trimestre, el área técnica municipal y el prestador actualizan los registros y calculan operación, insumos y reposición. ${dispersed ? 'Evaluar sistemas por localidad y asistencia técnica compartida entre juntas donde corresponda.' : 'Comparar sectores del servicio y recuperar equipos existentes antes de ampliar.'} Las obras se plantean con evaluación técnica y financiamiento confirmado.`,
    ideas: [
      ['Llegar a la vivienda que todavía espera', `${p} quiere que cada miembro de su familia pueda usar agua de una fuente segura cerca de casa.`, `Con el prestador, levantar un mapa de viviendas con acceso y sin él en ${local} y ${other}. ${waterGap ? 'Priorizar las viviendas que hoy dependen de fuentes sin red o pilón, tras verificar su calidad y las soluciones existentes.' : 'Comprobar primero los hogares que quedaron fuera de la cobertura y la continuidad del resto.'} Comparar conexiones, sistemas comunales u opciones técnicamente apropiadas para cada grupo.`, 'Menos recorridos para abastecerse y acceso efectivo que pueda demostrarse.'],
      ['Horas de agua que una familia puede conocer', `${j} quisiera dejar de adaptar todas sus tareas al momento incierto de abrir un caño.`, `Registrar horas y presión reales junto a usuarios de ${local} y ${other}. Acordar con el prestador ajustes de operación, publicar horarios y comunicar reparaciones antes de intervenir.`, 'Tiempo recuperado y mejor previsión para cocinar, trabajar y asearse.'],
      ['El agua segura se comprueba', `${e} quiere llenar un vaso con confianza incluso cuando nadie lo visita.`, `El prestador y la autoridad sanitaria harán pruebas conforme a sus protocolos, mantendrán un registro accesible de resultados por sistema y fijarán responsables para corregir fallas detectadas. Comunicar la orientación sanitaria de inmediato cuando corresponda.`, 'Información fiable sobre la calidad y correcciones rastreables.'],
      ['Cuidar la fuente antes de que llegue el estiaje', `${p} piensa en qué ocurriría si disminuyera el agua justo cuando su familia más la necesita.`, `Inventariar fuentes, captaciones y almacenamiento que atienden a ${local}. Acordar con titulares, comunidades y autoridad del agua acciones de protección y reserva ${highland ? 'considerando condiciones de altura y estacionalidad' : 'según disponibilidad y demanda estacional'}, con evaluación técnica.`, 'Mayor previsibilidad y menor exposición a interrupciones.'],
      ['Una fuga con responsable y fecha', `${t} advierte que una pérdida puede seguir días mientras los vecinos esperan.`, `Crear un registro de fugas por referencia local y hora, clasificar urgencia con el operador, reparar y comprobar que se restableció el servicio y la vía.`, 'Recuperar agua y reducir daños y demoras.'],
      ['Una junta que puede sostener su servicio', `${e} quiere entender cuánto de su aporte se convierte en agua y cuánto queda para la siguiente reparación.`, `Donde existan JASS, dar asistencia del área técnica en inventario, operación, muestras, costos y reserva, y facilitar acuerdos transparentes de usuarios; coordinar con el prestador en el resto de ${c.district}.`, 'El usuario puede vigilar el servicio y la organización cuenta con apoyo técnico para mantenerlo.'],
      ['Cuando el desagüe se detiene', `${p} imagina regresar a casa y encontrar que un rebose averió aquello que tanto le costó comprar.`, `Registrar reboses, atoros y daños ${inOther}. Acordar inspección y respuesta con el titular de la red si existe, y gestionar extensiones o rehabilitación con diagnóstico de capacidad y financiamiento.`, 'Menos interrupciones, daño a las viviendas y exposición a aguas residuales.'],
      ['Un baño digno para cada familia', `${j} debería tener privacidad y seguridad al asearse, incluso en una vivienda alejada.`, `Actualizar el padrón de viviendas sin baño adecuado; estudiar suelo, agua subterránea y operación antes de elegir soluciones sin red, especialmente ${dispersed ? 'en viviendas dispersas' : 'en sectores que carecen de conexión'}. El hogar elige entre opciones factibles y recibe información de uso y mantenimiento.`, 'Privacidad, dignidad y saneamiento que puede mantenerse.'],
      ['Que el agua usada tenga un destino seguro', `${t} quiere saber qué sucede después de que el agua desaparece por la tubería.`, `Revisar con el operador las instalaciones de tratamiento que existan, caudales, descarga autorizada y manejo de lodos. Empezar por recuperar la operación y comparar alternativas si hay una brecha demostrada.`, 'Proteger fuentes y terrenos y saber qué proporción recibe tratamiento efectivo.'],
      ['Una reserva para el día que se rompa la bomba', `${e} sabe que reunir dinero en plena emergencia cuesta mucho más a una familia.`, `El prestador o junta calcula el costo de insumos, mantenimiento y reposición; presenta cuentas y alternativas a los usuarios. Priorizar una reserva transparente y definir cómo atender hogares con dificultades conforme a las reglas aplicables.`, 'Menos gastos imprevistos y capacidad financiera para recuperar el servicio.'],
    ],
  }
}

function mobility(c) {
  const { local, other, inOther, route, p, e, j, t, dispersed, urban, highland } = c
  return {
    story: `Imaginemos que don ${e} debe salir hacia una cita. En ${local}, ${t} calcula el viaje, la hora de volver y cuánto podría cobrar por llevarlo. ${j} se ofrece a acompañarlo, aunque tiene una tarea pendiente. Si el viaje se prolonga, los tres pierden parte del día. Llegar al médico, vender una carga o acudir a clases debería formar parte de la vida que cada uno elige.`,
    evidence: `${c.territoryFact} ${highland ? 'La altura obliga a comprobar las condiciones de transporte en las distintas temporadas.' : 'Hay que comprobar rutas, accesibilidad y tiempos de viaje en las localidades.'}`,
    principle: 'La movilidad permite usar la propiedad, comerciar y acceder a derechos. Los usuarios conocen qué recorridos importan. La autoridad responsable de la vía debe sostener su funcionamiento y rendir cuentas del costo.',
    funding: `Inventario y obras menores en los primeros 90 días, priorizando pasos esenciales. Coordinar con los titulares viales inversiones de mayor escala y convenios de conservación. ${dispersed ? 'Acordar calendarios de mantenimiento para varios anexos con equipos compartidos si resulta viable.' : 'Probar medidas de seguridad vial y mantenimiento por tramos de uso frecuente.'}`,
    ideas: [
      ['Reparar por el uso de la calle', `${p} imagina una carretilla que pierde parte de su carga al pasar un bache.`, `Clasificar daños en calles locales de ${local} y registrar flujo y accesos esenciales. Programar correcciones por riesgo y uso, con recepción y nueva visita.`, 'Menos deterioro y desplazamientos más previsibles.'],
      ['Un acceso que funcione en cada temporada', `${t} cuenta las jornadas que podría perder si se interrumpe el acceso.`, `Verificar ${route} con sus titulares; comparar mantenimiento preventivo, afirmado y rehabilitación frente a interrupciones documentadas. Presupuestar maquinaria y conservación.`, 'Continuidad del traslado de personas y bienes.'],
      ['Una vereda por la que quepan todos', `${e} quiere poder caminar con apoyo sin pedir a un desconocido que lo cargue.`, `Recorrer con personas de movilidad reducida los accesos a servicios ${inOther}. Priorizar rutas continuas, rampas y obstáculos removibles con evaluación técnica.`, 'Más independencia para mayores, familias y personas con discapacidad.'],
      ['Cruzar con confianza', `${j} mira un paso y se pregunta si seguirá siendo seguro cuando cambie el tiempo.`, `Inventariar puentes y pasos utilizados en ${route}; solicitar inspecciones estructurales al titular y comunicar restricciones y alternativas cuando exista riesgo.`, 'Un trayecto con condiciones verificadas y acceso a información sobre el paso.'],
      ['Que la lluvia encuentre por dónde salir', `${p} teme que el agua que baja por la vía termine entrando por la puerta de casa.`, `Revisar drenajes, cunetas y sumideros antes de las lluvias. Corregir obstrucciones y estudiar descargas para evitar trasladar el problema a otra vivienda o terreno.`, 'Menos daños recurrentes y mejor aprovechamiento del mantenimiento.'],
      ['El cruce que los niños pueden reconocer', `${j} quisiera que su hermano pequeño supiera cuándo es seguro cruzar.`, `Observar velocidades, visibilidad y siniestros en los accesos escolares y comerciales de ${local}; acordar señalización y medidas de tránsito con la autoridad competente.`, 'Cruces más previsibles y reducción de exposición a siniestros.'],
      ['Un horario que permita planificar el viaje', `${e} quiere saber si podrá regresar de una visita el mismo día.`, `${urban ? 'Medir espera y demanda de paraderos existentes y coordinar ajustes de recorridos con la provincia.' : `Consultar demanda y horarios de transporte entre ${local} y ${other}; proponer frecuencias viables y paraderos autorizados.`} Publicar los compromisos de servicio.`, 'Ahorro de espera y opciones de traslado comprensibles.'],
      ['La mercadería puede llegar sin cerrar la calle', `${p} recibe productos para trabajar y quiere que los niños puedan seguir pasando.`, `Consultar comerciantes, transportistas y residentes acerca de carga y estacionamiento; probar horarios y puntos compatibles con el tránsito y fiscalizar de forma regular.`, 'Menos bloqueos y reparto más eficiente.'],
      ['Un local comunitario que se usa todo el año', `${j} quiere reunir a sus compañeros en un espacio que esté abierto cuando lo necesitan.`, `Actualizar el inventario de instalaciones públicas o comunales que puedan utilizarse con autorización, estado y demanda. Establecer turnos claros y mantenimiento con quienes administran los espacios.`, 'Más disponibilidad de infraestructura existente y acceso equitativo.'],
      ['Una obra que sigue sirviendo después de la foto', `${t} imagina pagar de nuevo por una reparación que debía estar cubierta por garantía.`, `Publicar avance, pruebas de recepción, defectos, garantías y calendario de conservación por proyecto de ${c.district}. Inspeccionar el uso y estado un año después de la entrega.`, 'Infraestructura útil durante más tiempo y gasto público verificable.'],
    ],
  }
}

function property(c) {
  const { local, inOther, p, e, j, t, dispersed } = c
  return {
    story: `Don ${e} abre una carpeta. Dentro imagina encontrar recibos, un plano doblado y los documentos que fue juntando durante años. Quiere que ${j} pueda decidir qué hacer con la casa de la familia en ${local}. ${p} le pregunta qué falta para conocer con certeza los límites y las reglas de uso. Las horas de trabajo de toda una vida merecen seguridad y acuerdos que puedan hacerse valer.`,
    evidence: `${c.territoryFact} Hay que contrastar catastro, derechos inscritos, derechos comunales, patrimonio y zonas de riesgo con las entidades responsables.`,
    principle: 'La propiedad familiar, individual y comunal permite decidir, invertir y transmitir lo que se ha construido. Una comunidad libre protege sus acuerdos y los derechos de cada integrante mediante reglas claras y procedimientos respetuosos.',
    funding: `Organizar atención itinerante y una revisión documentaria en el primer trimestre. El municipio aporta personal y herramientas de catastro; coordinar los trámites de titulación, registro o patrimonio con las instituciones titulares. ${dispersed ? 'Empezar por localidades de atención más difícil con visitas agrupadas.' : 'Usar turnos de atención y seguimiento de expedientes por sectores.'}`,
    ideas: [
      ['Un mapa que las familias puedan entender', `${p} quiere saber dónde puede levantar una ampliación antes de comprar materiales.`, `Revisar con provincia y organizaciones las áreas de suelo urbano, rural, agrícola y de protección de ${c.district}. Abrir una consulta accesible sobre los mapas y documentar correcciones.`, 'Menos incertidumbre y decisiones informadas de uso del suelo.'],
      ['Un catastro que se pueda corregir', `${e} teme que un dato equivocado de su predio le cueste meses de trámites.`, `Revisar fichas y linderos de referencia con los titulares que soliciten participar, ${inOther}; permitir corregir errores y enlazar con las entidades de titulación e inscripción cuando corresponda.`, 'Información confiable para servicios y transacciones, con menos gestiones repetidas.'],
      ['Una dirección para la visita y la entrega', `${t} quisiera encontrar una vivienda por una referencia compartida con quien lo espera.`, `Actualizar nomenclatura, numeración y referencias de ${local} mediante consultas públicas; integrar las referencias con emergencias, entregas y atención municipal.`, 'Menos tiempo buscando direcciones y acceso más sencillo a servicios.'],
      ['Saber las reglas antes de invertir', `${p} guarda sus ahorros y quiere saber si el lugar previsto admite su negocio.`, `Publicar usos compatibles y procedimientos de consulta en formato claro. Tramitar discrepancias y propuestas de modificación a la autoridad competente, con respuesta motivada.`, 'Mayor seguridad para pequeños negocios y familias.'],
      ['Crecimiento con servicios y acceso', `${j} sueña con un barrio donde pueda vivir y llegar caminando a los servicios.`, `Revisar accesos, aportes, agua, saneamiento y condiciones de suelo en solicitudes de habilitación. Acordar reuniones técnicas y documentar qué falta subsanar.`, 'Nuevas viviendas con reglas conocidas y menor riesgo de inversiones fallidas.'],
      ['Construir con información a tiempo', `${t} quiere saber qué requisitos debe cumplir antes de gastar en una obra que hará con sus ahorros.`, `Orientar licencias y evaluaciones de seguridad por tipo de obra, dar un listado público de requisitos y verificar correcciones de observaciones antes de la conformidad.`, 'Menos trámites innecesarios y construcciones más seguras.'],
      ['El documento de la tierra merece una respuesta', `${e} quisiera entregar a quien herede la casa un expediente claro y completo.`, `Ofrecer revisión voluntaria de antecedentes en ${local}, distinguir catastro y título, y derivar los trámites de formalización o inscripción a COFOPRI, autoridad agraria o registro según el tipo de predio.`, 'Menos viajes sin resultado y una ruta jurídica que la familia puede seguir.'],
      ['El paso que todos necesitan usar', `${j} quiere que la vereda por la que camina siga accesible para cualquier vecino.`, `Inventariar espacios públicos y sus títulos, atender ocupaciones con el procedimiento aplicable y acordar alternativas compatibles con actividades legítimas y acceso universal.`, 'Convivencia, acceso y usos previsibles del espacio común.'],
      ['Decidir dónde vivir con información del riesgo', `${p} desea saber si un terreno que puede pagar será seguro para criar a sus hijos.`, `Cruzar mapas de exposición, pendientes y cauces con planeamiento y evaluaciones técnicas antes de aprobar actuaciones territoriales. Ofrecer información y orientación sobre alternativas a los hogares.`, 'Evitar inversiones familiares en lugares peligrosos y contar con rutas de protección.'],
      ['Tierra comunal con derechos y memoria', `${e} desea que los acuerdos sobre terrenos se conozcan también por sus nietos.`, `Donde existan comunidades reconocidas o patrimonio, revisar acuerdos y antecedentes con sus titulares y autoridades agrarias y culturales. Garantizar información, participación y autorizaciones pertinentes.`, 'Mayor certeza sobre derechos individuales y comunales y conservación de la memoria territorial.'],
    ],
  }
}

function economy(c) {
  const { local, other, inOther, p, e, j, t, dispersed, urban, digitalGap } = c
  return {
    story: `${p} extiende un cuaderno sobre la mesa de su casa en ${local}. En una página escribe lo que ingresó por sus ventas. En la siguiente anota transporte, materiales y horas de trabajo. ${j} le pregunta si podrá ahorrar para estudiar. Su madre vuelve a hacer la cuenta. Una economía digna comienza cuando una persona conoce cuánto gana, puede negociar con otros y tiene opciones para hacer crecer el fruto de su esfuerzo.`,
    evidence: c.economyFact,
    principle: 'Los mercados reúnen conocimiento disperso entre compradores y vendedores. La autoridad local puede liberar tiempo, facilitar información y abrir espacios de intercambio. Las asociaciones elegidas por sus integrantes permiten compartir costos y negociar con autonomía.',
    funding: `Durante 90 días, levantar la demanda de productores y comercios, probar servicios pequeños con espacios y personal disponibles y publicar sus costos. ${dispersed ? 'Acordar puntos de encuentro y movilidad por localidad.' : 'Priorizar requisitos, carga, cobro y horarios en lugares que ya tienen demanda.'} Los participantes deciden si les conviene aportar; la infraestructura necesita un estudio aparte.`,
    ideas: [
      ['La primera licencia sin una semana de idas y vueltas', `${p} quiere abrir una actividad y necesita conocer cuánto deberá pagar y cuándo podrá trabajar.`, `Crear orientación según nivel de riesgo en ${local}; entregar requisitos, tasas y plazo en un documento y permitir presentar observaciones y seguir el trámite sin pasos duplicados.`, 'Tiempo recuperado y menor barrera para emprender formalmente.'],
      ['Un sitio de venta que permita ganarse el día', `${t} quisiera ofrecer sus productos y mantener el paso libre a quienes caminan.`, `Medir clientes, horarios y zonas de venta. Probar ubicaciones convenidas con vendedores y residentes, en coordinación con fiscalización y autoridad vial. Revisar ventas y accesibilidad.`, 'Ingresos legítimos y convivencia con peatones.'],
      ['Un mercado que ayuda a conservar la mercadería', `${p} imagina tener que descontar de su ganancia lo que se echó a perder durante la venta.`, `Si existe demanda de feria o mercado, auditar espacios, agua, conservación, carga y seguridad. Acordar mejoras con comerciantes y operadores y publicar costos de cada prestación.`, 'Menos pérdida de mercadería y mejores condiciones para negociar.'],
      ['Un productor que puede elegir cómo mejorar', `${e} quisiera que quien continúe su trabajo aprenda a vender y reduzca los costos antes de endeudarse.`, `${urban ? 'Consultar a los productores que abastecen al distrito y detectar su demanda de asistencia.' : `Levantar con productores de ${local} y ${other} los rubros reales, pérdidas y barreras de insumos o servicios.`} Vincular los problemas detectados con agencias agrarias y proveedores elegidos por cada productor.`, 'Mejor acceso a conocimiento y opciones productivas ajustadas a la decisión de cada familia.'],
      ['Cada turno de riego tiene valor', `${p} imagina perder un día de trabajo porque cambió el horario que esperaba.`, `Donde haya organizaciones de riego, verificar canales, turnos y pérdidas con sus usuarios. Acordar mantenimiento, publicación de turnos y evaluación técnica y autorizaciones para cualquier ampliación.`, 'Tiempo y agua productiva aprovechados de manera más previsible.'],
      ['Compartir el viaje sin entregar el negocio', `${t} y ${p} podrían ahorrar flete si coinciden sus envíos y ambos conservan la decisión sobre su venta.`, `Consultar volumen, calidad y mercado de destino. ${dispersed ? `Probar un día de acopio acordado en ${local} y ${other}.` : 'Concentrar carga en ventanas horarias y comparar cotizaciones abiertas.'} Medir costos, pérdidas y precios recibidos; adhesión voluntaria.`, 'Mayor margen y libertad de vender con el comprador que cada familia elija.'],
      ['Una formación que abre un trabajo real', `${j} quisiera aprender un oficio cuya demanda pueda comprobar antes de invertir meses de su tiempo.`, `Solicitar a empresas e instituciones vacantes y competencias concretas; acordar cursos, prácticas y horarios con centros de formación. Evaluar aprendizaje y colocación, registrando consentimiento.`, 'Capacidades útiles, ingresos y opciones para permanecer en el distrito o desplazarse por elección.'],
      ['Asociaciones que se mantienen porque convienen', `${p} quiere comparar costos y pedidos con otros comerciantes sin perder el control de su negocio.`, `Ofrecer asesoría de costos, contratos, ventas y asociatividad; probar pedidos grupales voluntarios y reglas de salida claras. Comprobar continuidad y ahorro antes de ampliar.`, 'Mayor capacidad de negociación con independencia de cada integrante.'],
      ['Contar el pueblo con quienes lo conocen', `${e} quisiera que sus saberes puedan llegar al visitante y que el valor de su trabajo quede en sus manos.`, `Consultar a artesanos, portadores y prestadores sobre oferta y demanda real. Si existe interés, probar un circuito autorizado, señalización, precios y ventas directas, respetando patrimonio y decisiones de sus custodios.`, 'Ingreso por servicios elegidos localmente y preservación de conocimientos.'],
      ['Conectarse para vender y cobrar', `${j} busca un cliente fuera de ${local} y quisiera que una mala conexión deje de decidir por ella.`, `${digitalGap ? 'Mapear cobertura efectiva y ofrecer acceso compartido con horario y soporte; coordinar con operadores soluciones según demanda verificada.' : 'Medir velocidad, estabilidad y costo en puntos productivos; coordinar mejoras con proveedores.'} Enseñar a usar canales elegidos de venta, pago y atención presencial cuando se necesite.`, 'Acceso a más compradores y menos viajes de coordinación.'],
    ],
  }
}

function health(c) {
  const { local, other, inOther, p, e, j, t, eldersShare, dispersed } = c
  return {
    story: `Don ${e} se pone su mejor abrigo y espera en la puerta de su casa de ${local}. Ha guardado en una bolsa los documentos de su próxima consulta. ${p} quiere acompañarlo, pero ese día también tiene que trabajar. «Yo puedo solo, hija», le dice. Ella sabe cuánto le cuesta caminar a su padre. Imaginemos que todavía quedan dificultades de traslado o de horarios por resolver. En esa familia, el dinero para comer y el tiempo para cuidar a un padre salen muchas veces del mismo bolsillo. Acercar la atención a sus hogares les devolvería una elección.`,
    evidence: c.healthFact,
    principle: 'El cuidado se fortalece cuando la persona puede decidir y ser atendida con dignidad. La comunidad conoce barreras cotidianas y puede acordar apoyo voluntario. El sistema sanitario asume la atención clínica con personal capacitado.',
    funding: `Coordinar con la red de salud un calendario piloto de visitas y derivaciones con presupuesto para movilidad y comunicación. ${eldersShare ? 'Dar especial atención a las necesidades de mayores y sus cuidadores, con registro voluntario.' : 'Priorizar barreras detectadas de hogares y usuarios.'} Preservar la privacidad y verificar la recepción de las derivaciones.`,
    ideas: [
      ['Una cita que sí se realiza', `${e} quisiera salir de casa con la certeza de que lo atenderán y podrá volver.`, `Consultar tiempos, idioma y barreras de traslado en ${local} y ${other}. Con la red de salud, acordar citas, orientación, jornadas ${dispersed ? 'itinerantes' : 'en horarios accesibles'} y traslado compartido voluntario donde haga falta.`, 'Menos viajes perdidos y consultas efectivamente atendidas.'],
      ['Una infancia con tiempo para crecer', `${p} quisiera que el control de su hijo pueda hacerse sin renunciar al sustento del día.`, `Coordinar el calendario de controles de infancia y visitas con salud; orientar a las familias sobre los servicios disponibles y apoyar el acceso voluntario. El equipo sanitario determina la atención individual.`, 'Controles oportunos y mejor continuidad de atención.'],
      ['Comida que inspira confianza', `${t} compra alimento para su familia y quiere conocer cómo se conserva y prepara.`, `Con comerciantes de ${local}, revisar higiene, manejo de alimentos y almacenamiento en establecimientos que correspondan a la competencia municipal. Dar orientación y exigir correcciones verificables.`, 'Mayor confianza del comprador y condiciones claras para los negocios.'],
      ['Animales y personas con atención cercana', `${e} quiere saber a quién acudir si un animal necesita atención y puede afectar a vecinos.`, `Coordinar diagnósticos y campañas con autoridades sanitarias y veterinarias. Consultar a propietarios y registrar avisos ${inOther}, orientando tenencia responsable y derivación profesional.`, 'Acceso a atención y menor exposición a riesgos sanitarios.'],
      ['La entrega que llega a quien le corresponde', `${p} quiere que una persona con derecho a apoyo pueda contar con él a tiempo.`, `Revisar padrones, calendario, cantidades y calidad de programas alimentarios municipales aplicables; comunicar cómo reclamar y comprobar entregas, protegiendo datos personales.`, 'Ayuda previsible, trazable y con un trato igualitario.'],
      ['Un lugar donde un menor pueda ser escuchado', `${j} imagina a una compañera que necesita orientación y tiene miedo de pedirla en público.`, `Difundir canales de la DEMUNA y servicios de protección en coordinación con escuelas. Organizar atención reservada y seguimiento profesional de cada derivación según urgencia.`, 'Acceso a protección sin exponer la intimidad ni hacer repetir el relato innecesariamente.'],
      ['Un mayor que pueda decidir sobre su día', `${e} agradece conversar con sus vecinos y se pregunta cómo mantener esa libertad si ya no puede salir solo.`, `El servicio municipal de atención a mayores consulta, con consentimiento, aislamiento, accesibilidad y demanda en ${local}. Vincular a salud y actividades elegidas, organizar citas y apoyo de cuidadores cuando proceda.`, 'Más oportunidades de encuentro y autonomía, con apoyo cercano.'],
      ['Un trámite que también pueda hacer quien necesita apoyo', `${j} desea que un vecino con discapacidad pueda llegar y hablar por sí mismo en una oficina.`, `Revisar barreras físicas, de comunicación y traslado; orientar servicios y certificación con autoridades competentes y corregir accesos municipales priorizados con usuarios.`, 'Mayor participación y capacidad de elegir servicios educativos, laborales y sociales.'],
      ['Seguir acompañado después de denunciar', 'Una vecina que buscó protección necesita saber quién la atenderá mañana y cómo puede comunicarse con seguridad.', `Verificar el directorio y los canales reservados de servicios especializados, salud, Policía y protección social. Confirmar seguimiento con personal competente y preservar la privacidad.`, 'Continuidad de atención de las personas que la soliciten.'],
      ['Un padrón revisado cerca de casa', `${e} imagina tener que volver tres veces porque falta un documento para actualizar su información.`, `Organizar orientación de empadronamiento por localidad, compartir requisitos claros y seguimiento con MIDIS y la unidad local. Programar visitas para quien encuentre barreras de acceso.`, 'Menos viajes y acceso a información sobre prestaciones y reclamos.'],
    ],
  }
}

function education(c) {
  const { local, other, inOther, p, e, j, t, digitalGap, dispersed } = c
  return {
    story: `${j} sueña con terminar lo que empezó. Imaginemos que en una mesa de ${local}, junto a un cuaderno de estudios, tiene también una lista de tareas familiares. Su abuelo, don ${e}, le enseña algo que aprendió trabajando. Ella quiere saber si podrá vivir de lo que aprende y si algún día podrá devolverle ese tiempo. Un pueblo gana cuando sus hijos adquieren herramientas para decidir su camino y conservar la memoria que quieren llevar consigo.`,
    evidence: c.educationFact,
    principle: 'La educación amplía la capacidad de elegir, trabajar, crear y participar. Las lenguas y los saberes de quienes viven en el territorio pueden transmitirse con libertad, junto con nuevas competencias y acceso a oportunidades.',
    funding: `Coordinar en el primer trimestre con UGEL, escuelas, familias e instituciones formativas. Usar espacios consentidos y docentes o facilitadores remunerados cuando corresponda. ${digitalGap ? 'Prever materiales utilizables sin conexión y horarios de acceso a equipos.' : 'Aprovechar la conectividad y verificar quién queda sin acceso.'} Medir asistencia y competencia práctica.`,
    ideas: [
      ['Que estudiar sea compatible con vivir', `${j} quisiera seguir asistiendo aunque surjan dificultades familiares o de traslado.`, `Identificar con las escuelas y el grupo de edad las causas comprobadas de inasistencia en ${local}. Coordinar seguimiento y apoyos según la barrera: horario, traslado o información sobre servicios.`, 'Más posibilidades de continuar los estudios cuando la persona quiere hacerlo.'],
      ['Una escuela con servicios que funcionan', `${p} quiere saber si su hija podrá lavarse las manos y usar un baño durante toda la jornada.`, `Con los responsables de locales educativos, inventariar agua, saneamiento, acceso y desperfectos ${inOther}; solicitar intervenciones autorizadas y verificar la corrección con la dirección.`, 'Más horas de aprendizaje en condiciones dignas.'],
      ['Un libro al alcance de varias familias', `${e} ofrece contar una historia y ${j} quisiera encontrar otras para leerla en grupo.`, `Probar un servicio de préstamo ${dispersed ? `rotativo entre ${local} y ${other}` : `en un espacio disponible de ${local}`}, con horario, inventario y materiales pertinentes a las lenguas y edades de los usuarios.`, 'Acceso a la lectura y oportunidades de estudio fuera del aula.'],
      ['Aprender a usar la tecnología por cuenta propia', `${p} quiere enviar un documento o consultar una venta sin pagar cada vez por ayuda.`, `${digitalGap ? 'Habilitar acceso compartido con actividades que funcionen sin conexión cuando sea necesario.' : 'Organizar talleres prácticos con dispositivos y servicios accesibles.'} Practicar un trámite, búsqueda o envío de información de interés para cada participante y evaluar la tarea.`, 'Independencia para acceder a oportunidades y servicios digitales.'],
      ['Un oficio aprendido con las manos', `${t} imagina transmitir lo que aprendió a quien quiera dedicar su tiempo a dominarlo.`, `Consultar demanda de oficios a empleadores, jóvenes y artesanos de ${c.district}. Ofrecer cursos breves con instructores preparados, horas prácticas y una evaluación observable.`, 'Habilidades que los participantes puedan acreditar y usar en su propio trabajo.'],
      ['La primera idea de un joven también cuenta', `${j} tiene una propuesta para el lugar donde estudia y quiere que alguien le diga qué necesita para probarla.`, `Abrir convocatorias voluntarias juveniles y ofrecer asistencia para definir alcance, costos y criterios públicos de selección. Medir proyectos ejecutados y consultar a sus beneficiarios.`, 'Experiencia real de participación y capacidad de ejecutar iniciativas.'],
      ['La voz de quienes enseñaron antes', `${e} desea compartir una historia con su nieta y que ella pueda grabarla si ambos así lo quieren.`, `Consultar a portadores de memorias, música, danza y lenguas de ${local}; acordar talleres y registros consentidos, con reconocimiento y condiciones de uso decididas por los participantes.`, 'Preservar saberes y remunerar o reconocer el trabajo cultural según acuerdo.'],
      ['Los documentos y lugares que guardan la memoria', `${j} quisiera conocer quién construyó los lugares que usa y qué documentos cuentan esa historia.`, `Inventariar archivos y patrimonio identificado con sus custodios, revisar posibles daños y coordinar conservación y consulta autorizada con Cultura y las organizaciones titulares.`, 'Memoria accesible y preservación responsable del patrimonio.'],
      ['Una cancha para quien quiere jugar', `${j} desea practicar un deporte en las horas que tiene libres y que otros puedan hacerlo también.`, `Consultar clubes, escuelas y familias sobre demanda, publicar turnos y reglas de instalaciones y organizar entrenamiento con personal capacitado cuando se pueda sostener.`, 'Actividad física, vínculos comunitarios y acceso compartido.'],
      ['Una tarde que también pertenezca a los mayores', `${e} desea salir a conversar y encontrar una actividad que haya escogido él mismo.`, `Organizar programación accesible para distintas edades y capacidades, probar sedes rotativas ${inOther} y registrar asistencia y preferencias voluntarias.`, 'Más espacios de encuentro y recreación sin barreras innecesarias.'],
    ],
  }
}

function risks(c) {
  const { local, other, inOther, route, p, e, j, t, highland, dispersed } = c
  return {
    story: `Imaginemos que una emergencia alcanza a ${p} cuando su hija está fuera de casa. Don ${e} necesita ayuda para desplazarse y ${t} quiere saber qué camino está abierto. En ese instante, cada minuto cuesta. ${p} quisiera conocer de antemano quién recibe un aviso, dónde reunirse y cómo encontrar a su familia. Organizar esa respuesta antes de necesitarla es una responsabilidad que podemos compartir.`,
    evidence: c.riskFact,
    principle: 'La prevención protege la vida y los bienes que cada hogar ha construido. Las decisiones de preparación se acercan a quienes deben ejecutarlas y la respuesta institucional utiliza información del territorio con responsabilidades profesionales.',
    funding: `Empezar con la actualización de rutas, avisos, inventarios y simulacros; el municipio coordina con su equipo de gestión del riesgo y los niveles de apoyo. ${dispersed ? 'Probar recepción de alertas en cada localidad y respaldo para accesos.' : 'Medir capacidad de evacuación y puntos de concentración.'} Evaluar obras con especialistas y presupuesto antes de comprometerlas.`,
    ideas: [
      ['Conocer el peligro calle por calle y pueblo por pueblo', `${p} quiere saber si la ubicación de su casa requiere medidas especiales de preparación.`, `Cruzar mapas oficiales, visitas y registros de eventos en ${local} y ${other}; documentar exposición por localidad ${highland ? 'a eventos pertinentes en altura, como las heladas si los escenarios lo confirman' : 'según peligros efectivamente identificados'} y actualizarlo con especialistas.`, 'Información para decisiones de seguridad de familias y servicios.'],
      ['Elegir el terreno antes de construir', `${t} imagina ahorrar durante años para una infraestructura que luego resulta inutilizable.`, `Incorporar la revisión técnica de peligros y suelo en la selección de predios de nuevas obras y equipamientos; comunicar alternativas y sustentar decisiones del titular.`, 'Evitar crear nuevos riesgos y proteger el gasto de las familias y del distrito.'],
      ['Cuidar lo que ya está expuesto', `${e} quisiera saber qué puede proteger la vivienda en la que ha vivido tantos años.`, `Priorizar puntos con riesgo confirmado mediante evaluaciones técnicas, comparar drenaje, estabilización, restricciones o reubicación conforme al caso y verificar la reducción de exposición.`, 'Menor exposición y medidas justificadas por evidencia.'],
      ['Una alerta que también escuche el último hogar', `${j} quiere que un aviso llegue a tiempo a su abuelo aunque no esté mirando el teléfono.`, `Identificar señales oficiales, responsables y medios disponibles, probar comunicación por voz, teléfono o radio ${inOther}, incluido respaldo sin electricidad y mensaje en lenguas pertinentes.`, 'Tiempo para actuar y recibir instrucciones de autoridades competentes.'],
      ['Una salida que se pueda recorrer', `${e} necesita saber si podrá llegar a una zona segura con ayuda cuando haga falta.`, `Con especialistas, recorrer y señalizar rutas y zonas seguras aptas según los peligros identificados; evaluar accesibilidad y pasos alternativos, especialmente en ${route}.`, 'Evacuación practicada según la movilidad de cada persona.'],
      ['Un simulacro que enseña algo', `${p} quiere que su hija sepa a quién contactar si ambos están en lugares distintos.`, `Realizar ejercicios con escuelas, servicios, familias y brigadas voluntarias. Registrar tiempos, contactos fallidos y correcciones con responsables; repetir pruebas en condiciones previstas.`, 'Preparación práctica y coordinación probada.'],
      ['Un reporte que moviliza ayuda', `${t} quisiera que un aviso sobre un paso interrumpido llegue a la entidad capaz de intervenir.`, `Acordar roles, formatos y contactos de escalamiento del centro de operaciones local, incluido cómo verificar daños y pedir apoyo provincial o regional.`, 'Menor demora y uso adecuado de la capacidad disponible.'],
      ['Una ayuda que llega según necesidad', `${e} desea poder acceder a un albergue y recibir asistencia si su casa queda afectada.`, `Verificar inventarios, fechas, accesibilidad de albergues y procedimientos de distribución. Simular entrega por necesidades verificadas y comunicar mecanismos de reclamo al público.`, 'Atención oportuna y distribución que puede auditarse.'],
      ['Que los servicios resistan una interrupción', `${p} piensa en cuánto puede guardar de agua y cómo comunicarse durante un corte.`, `Acordar planes de respaldo con titulares de agua, energía, comunicaciones, limpieza y transporte; probar contactos, equipos y recursos que puedan compartirse legalmente.`, 'Menos horas sin servicios esenciales y una recuperación coordinada.'],
      ['Reconstruir aprendiendo de lo que pasó', `${j} quiere volver a sus actividades y saber cuándo se recuperará lo que usa todos los días.`, `Con titulares y niveles de gobierno, identificar servicios prioritarios y calendarizar rehabilitación con medidas que reduzcan la exposición. Publicar avance y verificar funcionamiento posterior.`, 'Retorno más previsible a la vida cotidiana y menor daño repetido.'],
    ],
  }
}

function government(c) {
  const { local, other, inOther, p, e, j, t, digitalGap, dispersed } = c
  return {
    story: `Don ${e} imagina volver de una reunión con una libreta en la que anotó una promesa para ${local}. Pasa el tiempo. ${p} pide saber cuándo se ejecutará porque necesita organizar su trabajo. ${j} le propone que los tres busquen juntos el costo, el responsable y la fecha. La reunión debió terminar con una respuesta que cualquiera de ellos pudiera comprobar. Eso es gobernarse cerca de casa.`,
    evidence: `${c.territoryFact} La ejecución presupuestaria, los servicios y los trámites deben contrastarse con los registros públicos y la atención municipal de cada localidad.`,
    principle: 'La autoridad administra recursos de todos y debe explicar sus decisiones a cada persona que vive sus consecuencias. La participación es voluntaria, plural y abierta. Los acuerdos locales necesitan costos, plazos y un mecanismo para comprobarlos.',
    funding: `Asignar horas a planeamiento, atención y publicación durante el primer trimestre, con un piloto de seguimiento de compromisos. ${digitalGap ? 'Difundir resultados en papel y oralmente en espacios accesibles de cada localidad.' : 'Publicar datos reutilizables y conservar atención presencial.'} Cada área costea su operación y solicita recursos de inversión cuando corresponda.`,
    ideas: [
      ['Un plan que recuerde a cada pueblo', `${p} necesita ver el problema de su sector en las decisiones del año.`, `Levantar necesidades por localidad con indicadores y consultas públicas, incluyendo ${local} y ${other}. Ordenar prioridades por daño, alcance y sostenibilidad y vincularlas al presupuesto.`, 'Decisiones rastreables y una agenda que considera territorios distintos.'],
      ['Presupuesto con decisiones que se pueden explicar', `${e} quiere saber cuánto dinero se puede comprometer antes de escuchar nuevas propuestas.`, `Informar disponibles y criterios de viabilidad a los agentes participantes. Registrar cada propuesta, costo, responsable y decisión motivada, y publicar su avance por localidad.`, 'Participación informada y mayor capacidad de vigilar los compromisos.'],
      ['Saber cuánto cuesta lo que se paga', `${t} desea entender cuánto de su pago sostiene un servicio y cómo corregir un error si aparece.`, `Explicar tributos y costos conforme a la normativa, revisar padrones y ofrecer canales de pago y reclamo accesibles. Medir respuestas y correcciones.`, 'Menos incertidumbre y mayor previsibilidad de las obligaciones.'],
      ['Compras que entregan lo que necesitamos', `${p} quiere que el dinero destinado a un servicio se convierta en algo que pueda usar.`, `Difundir requerimientos, entregables, proveedores, avances y conformidades de las contrataciones en los canales pertinentes. Facilitar el seguimiento ciudadano y registrar correcciones aplicables.`, 'Control del gasto y comprobación de la entrega efectiva.'],
      ['Una obra con fecha y explicación', `${j} quisiera consultar por qué se retrasó algo que se anunció para su localidad.`, `Comparar por proyecto de ${c.district} presupuesto, pagos, avance físico, plazos y causas de cambios con fuentes oficiales como MEF e Infobras. Programar revisiones públicas del estado.`, 'Información para vigilar inversiones y exigir respuestas sustentadas.'],
      ['Rendición de cuentas que cabe en una conversación', `${e} quiere entender las decisiones del municipio aun cuando no pueda consultar una computadora.`, `Publicar actas, ejecución y resultados con lenguaje comprensible y mecanismos de acceso a información. ${digitalGap ? 'Ofrecer lectura en reuniones y fichas impresas.' : 'Mantener una consulta en línea y un punto presencial.'} Registrar solicitudes y plazos.`, 'Que todos puedan conocer cómo se utiliza su dinero.'],
      ['Un vecino puede preguntar sin ponerse en riesgo', `${p} quiere que un aviso sobre una irregularidad llegue a quien pueda investigarla con reserva.`, `Difundir canales de integridad y control, gestionar conflictos de interés y derivar avisos por vías competentes. Registrar medidas correctivas y comprobar su cumplimiento sin exponer identidades protegidas.`, 'Confianza y correcciones verificables en el uso de los recursos.'],
      ['Un trámite con una respuesta cierta', `${e} imagina tener que viajar otra vez solo para preguntar si su expediente avanzó.`, `Revisar pasos, horarios, códigos de seguimiento y requisitos de los trámites más utilizados. ${dispersed ? 'Probar una jornada de atención por localidad.' : 'Ajustar turnos y ofrecer seguimiento remoto accesible.'} Medir tiempo hasta la solución.`, 'Menos viajes y jornadas perdidas por trámites repetidos.'],
      ['La asamblea escucha a quien vive lejos', `${j} tiene una propuesta y quisiera presentarla aunque viva fuera del sector donde se reúne la autoridad.`, `Convocar espacios de participación en ${local} y ${other} con horarios y lenguas pertinentes. Registrar desacuerdos y decisiones, responder motivadamente y verificar cumplimiento de acuerdos.`, 'Poder de decisión y seguimiento para comunidades, barrios y personas.'],
      ['El equipo municipal que puede seguir funcionando', `${t} quiere saber quién mantendrá el servicio cuando falte quien lo conoce.`, `Inventariar puestos, equipos, mantenimiento y reemplazos. Evaluar convenios con municipios vecinos para recursos y servicios donde exista beneficio mutuo, costos claros y titularidad definida.`, 'Continuidad y aprovechamiento de las capacidades locales.'],
    ],
  }
}

const authors = [security, environment, water, mobility, property, economy, health, education, risks, government]

// La sierra tiene departamentos de tradición andina y también provincias de
// departamentos mixtos. Los cinco departamentos a cargo del otro equipo se excluyen.
const Andean = new Set(['02', '03', '05', '06', '08', '09', '10', '12', '19', '21'])
const OtherTeam = new Set(['01', '16', '17', '22', '25'])

export function isAndeanDistrict(place, data) {
  const department = place.ubigeo.slice(0, 2)
  if (OtherTeam.has(department)) return false
  return Andean.has(department) || Boolean(data?.l?.[1]?.some(([, residents, altitude]) => residents > 0 && altitude >= 2000))
}

const evidenceTerms = [
  /delito|seguridad|robo|violencia|trata|ronda|comisar[ií]a/i,
  /residuo|basura|botadero|contamina|mercurio|ambiente|relleno|quema|recicl/i,
  /agua|saneamiento|desagüe|alcantarillado|baño|manantial|pozo|letrina|clor|r[ií]o/i,
  /v[ií]a|camino|carretera|puente|transporte|aislad|acceso/i,
  /territori|predio|tierra|linder|titul|catastro|vivienda|suelo|patrimonio/i,
  /agricult|ganader|riego|product|feria|mercado|empleo|papa|leche|turis|conectividad|internet/i,
  /salud|seguro|posta|hospital|m[eé]dic|anemia|mayor|nutric|enferm|salubr|violencia/i,
  /educa|escuela|colegio|estudi|lengua|quechua|aimara|cultura|universidad|templo/i,
  /riesgo|desastre|helada|huaico|lluvia|sismo|inunda|emergencia|derrumbe|incendio/i,
  /obra|presupuesto|contralor[ií]a|municip|promesa|inversi[oó]n|ejecuci[oó]n|cuentas/i,
]

function localFindings(editorial, index) {
  return (editorial?.hallazgos || []).filter(([title, text]) => evidenceTerms[index].test(title) || evidenceTerms[index].test(text)).slice(0, 2)
}

export function districtSolutions(place, data, displayName, editorial) {
  const district = displayName || name(place.distrito)
  return {
    name: district,
    introduction: `En ${district} cada persona tiene una historia y una manera distinta de imaginar el futuro de su pueblo. Diez relatos nos acercan a sus necesidades cotidianas, a lo que podrían decidir juntos y a las oportunidades que cada solución podría abrir.`,
    axes: catalogue.map((axis, index) => {
      const c = context(place, data, displayName, index)
      const { ideas, ...text } = authors[index](c)
      const characters = [
        [c.p, 'comerciante', `Que ${c.p} pueda regresar a casa`],
        c.trashGap ? [c.p, 'vecina que cuida su hogar', `El humo que llega a la mesa de ${c.p}`] : [c.e, 'vecino mayor', `El pueblo que don ${c.e} quiere dejar a su nieta`],
        [c.p, 'madre de familia', c.waterGap ? `El balde que ${c.p} vuelve a cargar` : `Que el agua llegue a la casa de ${c.p}`],
        [c.e, 'vecino mayor', `Las horas que don ${c.e} pierde en el camino`],
        [c.e, 'vecino que cuida los documentos de su casa', `La casa que don ${c.e} construyó con sus manos`],
        [c.p, 'pequeña emprendedora', `Lo que le queda a ${c.p} después de vender`],
        [c.e, 'persona adulta mayor', `La cita que don ${c.e} espera`],
        [c.j, 'joven que quiere estudiar', `El cuaderno abierto de ${c.j}`],
        [c.p, 'vecina y madre', `Que ${c.p} encuentre a su familia a tiempo`],
        [c.e, 'vecino que participa en su comunidad', `La promesa que don ${c.e} anotó en su libreta`],
      ]
      const [person, occupation, headline] = characters[index]
      const sensitive = index === 0 || index === 6
      const at = sensitive ? `una zona de ${c.district}` : c.local
      const story = sensitive && c.local !== at ? text.story.replaceAll(c.local, at) : text.story
      const benefits = [
        `Que ${c.p} vuelva del trabajo con mayor tranquilidad y sepa a quién recurrir, con respuestas que puedan verificarse.`,
        `Que ${person} encuentre un espacio limpio y un servicio previsible, y que las familias recuperen el tiempo que hoy podrían gastar gestionando su basura.`,
        `Que ${c.p} pueda planificar su día, acceder a agua y saneamiento dignos y conocer quién responde cuando el sistema falla.`,
        `Que don ${c.e} pueda organizar una visita, llegar a sus servicios y regresar a casa con menos horas y gastos evitables.`,
        `Que don ${c.e} comprenda la situación de su casa y pueda transmitir sus derechos y sus documentos con mayor certeza.`,
        `Que ${c.p} conserve más del valor de su trabajo, pueda comparar ofertas y elija con quién y cómo comerciar.`,
        `Que don ${c.e} llegue a una atención oportuna, conserve su autonomía y reciba ayuda compatible con las decisiones de su familia.`,
        `Que ${c.j} tenga oportunidades reales de aprender, aplicar un oficio y decidir dónde quiere construir su vida.`,
        `Que ${c.p} y sus vecinos conozcan los pasos de protección antes de una emergencia, y que los servicios puedan restablecerse con menos demora.`,
        `Que don ${c.e} pueda seguir una propuesta pública desde su presentación hasta la ejecución y recibir una explicación de cada decisión.`,
      ]
      return {
        ...axis,
        ...text,
        story,
        headline,
        who: `${person}, ${occupation} en ${at}.`,
        gain: benefits[index],
        findings: localFindings(editorial, index),
        subaxes: axis.subaxes.map((subaxis, subindex) => {
          const [proposal, scene, implementation, gain] = ideas[subindex]
          return { ...subaxis, proposal, scene, implementation, gain }
        }),
      }
    }),
  }
}

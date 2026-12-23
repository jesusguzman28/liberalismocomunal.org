// Banco del TEMA 7: Salud (primera parte: malaria y vacunación en zonas de difícil acceso). Uso interno.
// El diagnóstico, los medicamentos y la fumigación los decide el sector salud (GERESA/MINSA).
// La municipalidad aporta traslado, radio, combustible, locales, promotores y limpieza de criaderos.

const N = (o) => ({ tipo: 'necesidad', rasgos: [], viable: [], excluye: [], cubierto: [], ajustes: [], origen: [], ...o })
const LENGUA = { cuando: ['lengua:amazonica'], diseño: 'Promotores elegidos por la comunidad y materiales en su lengua; nada de folletos solo en castellano.' }

export const bancoSalud = [
  N({
    id: 'sal-malaria-promotor-prueba', subejes: ['7.1', '7.2'], costo: 'medio',
    nombre: 'Promotor de malaria en cada comunidad: prueba rápida el mismo día y aviso por radio al puesto de salud',
    necesidad: { todas: ['salud:malaria-alta'] },
    viable: ['org:comunidades-nativas', 'pob:dispersa'], cubierto: ['cubre:malaria'], rasgos: ['comunicacion'],
    ajustes: [LENGUA, { cuando: ['tic:internet-hogar-bajo'], diseño: 'Reporte por radio HF o teléfono satelital; no depender de una app.' }],
    mundo: 'Agentes comunitarios en Loreto; trabajadores de malaria en Camboya y Laos',
    evidencia: { nivel: 'moderada', nota: 'Acerca el diagnóstico donde el puesto queda a horas; se cae si faltan pruebas, medicinas o supervisión.' },
  }),
  N({
    id: 'sal-malaria-tratamiento-completo', subejes: ['7.1', '7.2'], costo: 'bajo',
    nombre: 'Acompañar a cada paciente de malaria hasta terminar el tratamiento',
    necesidad: { todas: ['salud:malaria-alta'], alguna: ['salud:malaria-tratamiento-incompleto', 'pob:dispersa'] },
    cubierto: ['cubre:malaria'], rasgos: ['comunicacion'], ajustes: [LENGUA],
    mundo: 'Tratamiento supervisado en la Amazonía peruana y brasileña',
    evidencia: { nivel: 'moderada', nota: 'El vivax recae si no se completa la cura. El esquema lo indica el personal de salud, con prueba de G6PD cuando corresponda.' },
  }),
  N({
    id: 'sal-malaria-stock-fluvial', subejes: ['7.1', '7.2'], costo: 'medio',
    nombre: 'Reserva de pruebas y medicinas por cuenca, con entregas fluviales programadas y stock a la vista',
    necesidad: { todas: ['salud:malaria-alta'], alguna: ['salud:desabastecimiento', 'acceso:fluvial'] },
    rasgos: ['traslado'],
    mundo: 'SMS for Life (Tanzania); microrredes fluviales del Perú',
    evidencia: { nivel: 'moderada', nota: 'Publicar el stock reduce quiebres; la compra sigue siendo competencia de salud.' },
  }),
  N({
    id: 'sal-malaria-mosquiteros', subejes: ['7.1'], costo: 'medio',
    nombre: 'Mosquiteros con insecticida de larga duración para cada cama o hamaca, con reposición',
    necesidad: { todas: ['salud:malaria-alta'] },
    cubierto: ['cubre:malaria'], rasgos: ['traslado', 'comunicacion'], ajustes: [LENGUA],
    mundo: 'Recomendación de la OMS; PAMAFRO en la Amazonía andina',
    evidencia: { nivel: 'moderada', nota: 'Fuerte en África. En la Amazonía protege menos si el mosquito pica fuera de casa o antes de dormir: medir hora y lugar de picadura.' },
  }),
  N({
    id: 'sal-malaria-criaderos', subejes: ['7.1', '2.10'], costo: 'bajo',
    nombre: 'Ubicar y manejar criaderos cerca de las casas (pozas, piscigranjas abandonadas, zanjas)',
    necesidad: { todas: ['salud:malaria-alta'] },
    mundo: 'Manejo de fuentes larvarias, OMS',
    evidencia: { nivel: 'mixta', nota: 'Sirve si los criaderos son pocos, fijos y ubicables; no en zonas inundables extensas. Complementa, no reemplaza.' },
  }),
  N({
    id: 'sal-vacunacion-fluvial', subejes: ['7.1', '7.3'], costo: 'medio',
    nombre: 'Calendario fluvial de vacunación con regreso garantizado y registro por comunidad',
    necesidad: { alguna: ['salud:tos-ferina', 'salud:vacunacion-baja'] },
    viable: ['org:comunidades-nativas'], rasgos: ['traslado', 'comunicacion'], ajustes: [LENGUA],
    mundo: 'Brigadas itinerantes (AISPED) del Perú',
    evidencia: { nivel: 'fuerte', nota: 'La vacuna funciona con el esquema completo: una sola visita no basta. Requiere cadena de frío y fechas acordadas.' },
  }),
  N({
    id: 'sal-malaria-fumigar-rutina', subejes: ['7.1'], costo: 'medio',
    nombre: 'Fumigar calles y casas con máquina de humo como respuesta principal a la malaria',
    necesidad: { todas: ['salud:malaria-alta'] },
    mundo: 'Práctica común en campañas locales',
    evidencia: { nivel: 'contraproducente', nota: 'El rociado espacial no tiene respaldo suficiente contra la malaria y gasta lo que falta para pruebas y tratamiento. No confundir con el rociado residual en paredes que decide salud.' },
  }),
]

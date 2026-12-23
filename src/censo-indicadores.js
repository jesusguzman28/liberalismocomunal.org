// Indicadores que comparten la página del distrito y su HTML estático.
// [clave, título, unidad, cantidad, total, qué revisar primero]
export const indicadores = [
  ['agua', 'Sin red pública de agua ni pilón', 'viviendas', n => n.viviendas - n.viv_agua_red - n.viv_pilon, n => n.viviendas, 'De dónde toma agua cada localidad, su calidad y si hay un proyecto en marcha.'],
  ['bano', 'Sin baño conectado: al aire libre o al río', 'viviendas', n => n.viv_aire_libre, n => n.viviendas, 'Dónde están esas viviendas y qué solución permite el suelo.'],
  ['luz', 'Sin energía eléctrica', 'viviendas', n => n.viv_sin_luz, n => n.viv_luz_total, 'Qué localidades cubre la electrificación rural y cuáles quedan fuera.'],
  ['estudio', 'De 3 a 24 años que no asisten a estudiar', 'personas', n => n.no_asiste, n => n.pob3_24, 'A qué edad dejan de asistir y por qué: distancia, trabajo, costo u oferta. El grupo incluye a quienes ya terminaron.'],
  ['seguro', 'Sin seguro de salud', 'personas', n => n.sin_seguro, n => n.pob, 'Qué impide afiliarse y qué establecimiento atiende a esas personas.'],
  ['basura', 'Queman su basura', 'hogares', n => n.hog_quema, n => n.hogares, 'Qué localidades tienen recojo, con qué frecuencia y adónde va la basura.'],
  ['lena', 'Cocinan con leña', 'hogares', n => n.hog_lena, n => n.hog_cocina_total, 'Si la cocina tiene salida de humo y qué combustible puede pagar la familia.'],
]
// Miles con espacio y decimales con coma.
export const formato = value => { const [entero, decimal] = String(Math.round(value * 10) / 10).split('.'); return entero.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (decimal ? `,${decimal}` : '') }
export const porcentaje = (parte, total) => total ? parte / total * 100 : 0
export function brechas(n, nacional) {
  return indicadores.map(([clave, titulo, unidad, cantidad, total, revisar]) => {
    const aqui = porcentaje(cantidad(n), total(n)), pais = porcentaje(cantidad(nacional), total(nacional))
    return { clave, titulo, unidad, cantidad: cantidad(n), total: total(n), aqui, pais, revisar }
  })
}
// Las brechas peores que el promedio del país, de mayor a menor distancia en puntos porcentuales.
export const peores = lista => lista.filter(b => b.aqui - b.pais >= 1).sort((a, b) => (b.aqui - b.pais) - (a.aqui - a.pais)).slice(0, 3)

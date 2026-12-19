export function slug(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function districtPath(place) {
  return `/mi-distrito/${slug(place.departamento)}/${slug(place.provincia)}/${slug(place.distrito)}/`
}

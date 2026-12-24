// Calculadoras de los escenarios de las fichas territoriales. Los datos iniciales
// permanecen en las tablas para que el texto se pueda consultar también sin JS.
(() => {
  const number = value => Number(value.replace(/[^\d,.-]/g, '').replace(',', '.'))
  const format = value => new Intl.NumberFormat('es-PE', { maximumFractionDigits: 2 }).format(value)
  const soles = value => `S/ ${format(value)}`

  function input(cell, label, min = 0, step = 'any') {
    const field = document.createElement('input')
    field.type = 'number'
    field.min = String(min)
    field.step = step
    field.value = String(number(cell.textContent))
    field.defaultValue = field.value
    field.className = 'calculo-campo'
    field.setAttribute('aria-label', label)
    field.inputMode = step === '1' ? 'numeric' : 'decimal'
    cell.replaceChildren(field)
    return field
  }

  function read(field) {
    return field.validity.valid && field.value !== '' ? Number(field.value) : null
  }

  function enhanceBudget(table) {
    const rows = [...table.querySelectorAll('tbody tr')]
    const totalRow = rows.find(row => /^total$/i.test(row.cells[0]?.textContent.trim()))
    const entries = rows.filter(row => row !== totalRow && row.cells.length === 4)
    if (!totalRow || !entries.length || totalRow.cells.length !== 4) return
    const originalTotal = number(totalRow.cells[3].textContent)
    if (!Number.isFinite(originalTotal)) return
    const parts = entries.map(row => {
      const title = row.cells[0].textContent.trim()
      return {
        quantity: input(row.cells[1], `Cantidad de ${title}`),
        price: input(row.cells[2], `Precio unitario de ${title} en soles`, 0, '0.01'),
        subtotal: row.cells[3],
      }
    })
    table.dataset.calculo = 'presupuesto'
    const panel = document.createElement('div')
    panel.className = 'calculo-panel'
    const instructions = document.createElement('p')
    instructions.textContent = 'Ajusta cantidades y precios para comparar un escenario de trabajo con el presupuesto de referencia.'
    const result = document.createElement('p')
    result.className = 'calculo-resultado'
    result.setAttribute('aria-live', 'polite')
    const financingLabel = document.createElement('label')
    financingLabel.className = 'calculo-aporte'
    financingLabel.textContent = 'Financiamiento confirmado (S/)'
    const financing = document.createElement('input')
    financing.type = 'number'
    financing.min = '0'
    financing.step = '0.01'
    financing.value = '0'
    financing.className = 'calculo-campo'
    financingLabel.append(financing)
    const reset = document.createElement('button')
    reset.type = 'button'
    reset.textContent = 'Restablecer escenario'
    reset.className = 'calculo-reset'
    panel.append(instructions, financingLabel, result, reset)
    table.closest('.tabla').after(panel)

    function update() {
      let sum = 0, complete = true
      for (const part of parts) {
        const quantity = read(part.quantity), price = read(part.price)
        if (quantity === null || price === null) { part.subtotal.textContent = '—'; complete = false; continue }
        const subtotal = Math.round(quantity * price * 100) / 100
        part.subtotal.textContent = format(subtotal)
        sum += subtotal
      }
      totalRow.cells[3].textContent = complete ? format(sum) : '—'
      const confirmed = read(financing)
      result.textContent = complete && confirmed !== null
        ? `Costo ajustado ${soles(sum)} · Referencia ${soles(originalTotal)} · Financiamiento pendiente ${soles(Math.max(0, sum - confirmed))}`
        : 'Completa las cantidades, precios y financiamiento con valores válidos.'
    }
    for (const part of parts) {
      part.quantity.addEventListener('input', update)
      part.price.addEventListener('input', update)
    }
    financing.addEventListener('input', update)
    reset.addEventListener('click', () => {
      for (const part of parts) {
        part.quantity.value = part.quantity.defaultValue
        part.price.value = part.price.defaultValue
      }
      financing.value = '0'
      update()
    })
    update()
  }

  function enhanceReach(table) {
    const row = table.querySelector('tbody tr')
    if (!row || row.cells.length !== 4) return
    const reference = number(row.cells[1].textContent)
    const target = number(row.cells[2].textContent)
    if (!Number.isFinite(reference) || !Number.isFinite(target) || reference <= 0 || target < 0 || target > reference) return
    const denominator = input(row.cells[1], 'Casos de referencia para el escenario', 1, '1')
    const numerator = input(row.cells[2], 'Meta del escenario', 0, '1')
    row.cells[3].setAttribute('aria-live', 'polite')
    table.dataset.calculo = 'alcance'
    function update() {
      const total = read(denominator)
      numerator.max = String(total ?? reference)
      const count = read(numerator)
      const valid = total !== null && count !== null && count <= total && total > 0
      row.cells[3].textContent = valid ? `${format(Math.round(count / total * 1000) / 10)} %` : 'Revisar meta'
    }
    denominator.addEventListener('input', update)
    numerator.addEventListener('input', update)
    update()
  }

  function initialize() {
    for (const table of document.querySelectorAll('main .tabla table:not([data-calculo])')) {
      const labels = [...table.querySelectorAll('thead th')].map(cell => cell.textContent.trim())
      if (labels.length !== 4) continue
      if (labels[1] === 'Cantidad' && labels[2].includes('Precio') && labels[3].includes('Subtotal')) enhanceBudget(table)
      else if (labels[1] === 'Casos de referencia' && labels[2] === 'Meta ajustable') enhanceReach(table)
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true })
  else initialize()
})()

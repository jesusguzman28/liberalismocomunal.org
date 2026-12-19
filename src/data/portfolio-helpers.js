// Reglas comunes a las carteras distritales: cantidades vinculadas al simulador
// y costo por defecto de cada escenario, a partir del mapa de ejecución del distrito.
export function getQuantityRule(execution, project, index) {
  const rule = execution[project.id].quantityRules?.[index]
  if (rule) return rule
  if (project.impact?.budgetRows.includes(index)) {
    return { calculate: (_inputs, count) => count, explanation: 'Cantidad vinculada al alcance elegido del piloto.', scopeOnly: true }
  }
  return null
}

export function getDefaultTotal(execution, project, scenario) {
  const defaultInputs = Object.fromEntries(scenario.fields.map(([key, , value]) => [key, value]))
  return project.budget.reduce((sum, [, , quantity, , price], index) => {
    const rule = getQuantityRule(execution, project, index)
    return sum + (rule ? rule.calculate(defaultInputs, project.impact?.initial) : quantity) * price
  }, 0)
}

/**
 * Formatea un número como pesos colombianos
 * @param amount - El monto a formatear
 * @returns String formateado como $XX.XXX COP
 */
export function formatCOP(amount: number): string {
  return (
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace("COP", "")
      .trim() + " COP"
  )
}

/**
 * Formatea un número compacto (ej: 1.5M)
 */
export function formatCompactCOP(amount: number): string {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M COP`
  }
  if (amount >= 1000) {
    return `$${(amount / 1000).toFixed(0)}K COP`
  }
  return formatCOP(amount)
}

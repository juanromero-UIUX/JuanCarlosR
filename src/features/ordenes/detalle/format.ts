const fmt = new Intl.NumberFormat('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** $4,350.00 / -$350.00 (formato de Figma). */
export const formatMoney = (n: number) => `${n < 0 ? '-' : ''}$${fmt.format(Math.abs(n))}`;

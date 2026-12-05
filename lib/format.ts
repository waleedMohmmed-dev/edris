const numberFormatter = new Intl.NumberFormat('en-US')

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

export function formatEgp(value: number): string {
  return `${formatNumber(value)} جنيه`
}

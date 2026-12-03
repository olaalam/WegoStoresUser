export function formatPrice(amount, currency = 'EGP', locale = 'ar-EG') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(Number(amount) || 0)
}

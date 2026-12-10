import { useLocaleStore } from '@/stores/useLocaleStore'

export function formatPrice(amount, currency = 'EGP', locale) {
  const normalizedCurrency =
    typeof currency === 'string' ? currency.trim().toUpperCase() : 'EGP'
  let resolvedCurrency = /^[A-Z]{3}$/.test(normalizedCurrency) ? normalizedCurrency : 'EGP'

  try {
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: resolvedCurrency,
    })
  } catch {
    resolvedCurrency = 'EGP'
  }

  const currentLang = locale
    ? null
    : useLocaleStore.getState().lang
      || (typeof document !== 'undefined' ? document.documentElement.lang : null)
      || 'ar'
  const resolvedLocale = locale || (currentLang === 'en' ? 'en-US' : 'ar-EG')

  return new Intl.NumberFormat(resolvedLocale, {
    style: 'currency',
    currency: resolvedCurrency,
  }).format(Number(amount) || 0)
}

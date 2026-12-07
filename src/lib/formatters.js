import { useLocaleStore } from '@/stores/useLocaleStore'

export function formatPrice(amount, currency = 'EGP', locale) {
  const currentLang = locale
    ? null
    : useLocaleStore.getState().lang
      || (typeof document !== 'undefined' ? document.documentElement.lang : null)
      || 'ar'
  const resolvedLocale = locale || (currentLang === 'en' ? 'en-US' : 'ar-EG')

  return new Intl.NumberFormat(resolvedLocale, {
    style: 'currency',
    currency,
  }).format(Number(amount) || 0)
}

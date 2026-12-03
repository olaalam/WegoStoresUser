import { useGet } from './useGet'
import { ENDPOINTS } from '@/lib/endpoints'
import { FALLBACK_SECTIONS_RESPONSE, FALLBACK_THEME } from '@/lib/fallbackData'

export function useThemeAndSections({ page = 1, limit = 10 } = {}) {
  const themeQuery = useGet({
    queryKey: ['theme'],
    url: ENDPOINTS.storefront.theme,
    fallbackData: FALLBACK_THEME,
  })

  const sectionsQuery = useGet({
    queryKey: ['sections'],
    url: ENDPOINTS.storefront.sections,
    params: { page, limit },
    fallbackData: FALLBACK_SECTIONS_RESPONSE,
  })

  return {
    theme: themeQuery.data?.theme ?? null,
    sections: sectionsQuery.data?.sections ?? [],
    pagination: sectionsQuery.data?.pagination ?? null,
    isLoading: themeQuery.isLoading || sectionsQuery.isLoading,
    isError: themeQuery.isError || sectionsQuery.isError,
  }
}

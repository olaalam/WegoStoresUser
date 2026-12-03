import { useGet } from './useGet'
import { ENDPOINTS } from '@/lib/endpoints'

export function useThemeAndSections({ page = 1, limit = 10 } = {}) {
  const themeQuery = useGet({
    queryKey: ['theme'],
    url: ENDPOINTS.storefront.theme,
  })

  const sectionsQuery = useGet({
    queryKey: ['sections'],
    url: ENDPOINTS.storefront.sections,
    params: { page, limit },
  })

  return {
    theme: themeQuery.data?.theme ?? null,
    sections: sectionsQuery.data?.sections ?? [],
    pagination: sectionsQuery.data?.pagination ?? null,
    isLoading: themeQuery.isLoading || sectionsQuery.isLoading,
    isError: themeQuery.isError || sectionsQuery.isError,
  }
}

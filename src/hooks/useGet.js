import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api, getErrorMessage } from '@/lib/axios'
import { resolveSubdomain } from '@/lib/tenant'
import { useLocaleStore } from '@/stores/useLocaleStore'

const ALLOW_FALLBACK = import.meta.env.VITE_ENABLE_API_FALLBACK === 'true'

/**
 * Reusable GET hook built on TanStack Query + Axios.
 * Scopes queryKey by active `subdomain` and `lang` for wildcard multi-tenant isolation.
 */
export function useGet({
  queryKey,
  key,
  url,
  params,
  headers,
  enabled = true,
  fallbackData,
  allowStaticFallback = false,
  showErrorToast = false,
  errorMessage,
  onError,
  ...options
}) {
  const lang = useLocaleStore((state) => state.lang)
  const subdomain = resolveSubdomain()
  const baseKey = queryKey ?? key ?? (params ? [url, params] : [url])
  const resolvedKey = Array.isArray(baseKey)
    ? [...baseKey, { subdomain, lang }]
    : [baseKey, { subdomain, lang }]

  const query = useQuery({
    queryKey: resolvedKey,
    enabled: Boolean(url) && enabled,
    queryFn: async ({ signal }) => {
      try {
        const { data } = await api.get(url, {
          params: { lang, ...params },
          headers,
          signal,
        })
        return data
      } catch (error) {
        const status = error?.response?.status
        if (error?.code === 'ERR_CANCELED' || status === 402 || status === 403) {
          throw error
        }
        if ((ALLOW_FALLBACK || allowStaticFallback) && fallbackData !== undefined) {
          return typeof fallbackData === 'function' ? fallbackData(error) : fallbackData
        }
        throw error
      }
    },
    ...options,
  })

  useEffect(() => {
    if (query.isError && query.error) {
      if (showErrorToast) {
        toast.error(errorMessage || getErrorMessage(query.error))
      }
      onError?.(query.error)
    }
  }, [query.isError, query.error, showErrorToast, errorMessage, onError])

  return query
}

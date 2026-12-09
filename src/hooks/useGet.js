import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api, getErrorMessage } from '@/lib/axios'
import { resolveSubdomain } from '@/lib/tenant'
import { useLocaleStore } from '@/stores/useLocaleStore'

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
  includeLangParam = true,
  acceptLanguageHeader = false,
  enabled = true,
  showErrorToast = false,
  errorMessage,
  onError,
  client = api,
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
        const { data } = await client.get(url, {
          params: includeLangParam ? { lang, ...params } : params,
          headers: acceptLanguageHeader
            ? { 'Accept-Language': lang, ...headers }
            : headers,
          signal,
        })
        return data
      } catch (error) {
        const status = error?.response?.status
        if (error?.code === 'ERR_CANCELED' || status === 402 || status === 403) {
          throw error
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

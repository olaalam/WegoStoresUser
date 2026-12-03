import { useMutation as useTanstackMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api, getErrorMessage } from '@/lib/axios'

/**
 * Reusable mutation hook built on TanStack Query + Axios + Sonner.
 * Supports POST, PUT, PATCH, DELETE, dynamic URLs, and automatic cache invalidation.
 *
 * @example
 * const addOrder = useMutation({
 *   url: '/carts',
 *   method: 'post',
 *   invalidateKeys: [['cart'], ['orders']],
 *   successMessage: 'Order placed successfully!',
 * })
 */
export function useMutation({
  url,
  method = 'post',
  headers,
  invalidateKeys = [],
  successMessage,
  errorMessage,
  showSuccessToast = Boolean(successMessage),
  showErrorToast = true,
  transformPayload,
  onSuccess,
  onError,
  ...options
}) {
  const queryClient = useQueryClient()
  const normalizedMethod = method.toLowerCase()

  return useTanstackMutation({
    mutationFn: async (variables) => {
      const resolvedUrl = typeof url === 'function' ? url(variables) : url
      const payload = transformPayload ? transformPayload(variables) : variables

      if (normalizedMethod === 'delete') {
        const { data } = await api.delete(resolvedUrl, {
          headers,
          data: payload,
        })
        return data
      }

      const { data } = await api[normalizedMethod](resolvedUrl, payload, {
        headers,
      })
      return data
    },
    onSuccess: async (data, variables, context) => {
      if (invalidateKeys.length > 0) {
        const keys = Array.isArray(invalidateKeys[0])
          ? invalidateKeys
          : [invalidateKeys]

        await Promise.all(
          keys.map((queryKey) => queryClient.invalidateQueries({ queryKey })),
        )
      }

      if (showSuccessToast && successMessage) {
        const message =
          typeof successMessage === 'function'
            ? successMessage(data, variables)
            : successMessage
        toast.success(message)
      }

      await onSuccess?.(data, variables, context)
    },
    onError: (error, variables, context) => {
      if (showErrorToast) {
        const message =
          typeof errorMessage === 'function'
            ? errorMessage(error, variables)
            : errorMessage || getErrorMessage(error)
        toast.error(message)
      }

      onError?.(error, variables, context)
    },
    ...options,
  })
}

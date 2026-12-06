import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useGet } from '@/hooks/useGet'
import { useMutation } from '@/hooks/useMutation'
import { ENDPOINTS } from '@/lib/endpoints'
import { getGuestUniqueKey } from '@/lib/guestKey'
import { resolveSubdomain } from '@/lib/tenant'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCartStore } from '@/stores/useCartStore'

export function useCart() {
  const queryClient = useQueryClient()
  const customer = useAuthStore((state) => state.customer)
  const token = useAuthStore((state) => state.token)
  const clearLocalCart = useCartStore((state) => state.clearCart)

  const uniqueKey = getGuestUniqueKey()
  const subdomain = resolveSubdomain()

  const cartQuery = useGet({
    queryKey: ['cart', subdomain, token ? customer?.id : uniqueKey],
    url: ENDPOINTS.cart.get,
    params: token ? undefined : { unique_key: uniqueKey },
  })

  const addMutation = useMutation({
    url: ENDPOINTS.cart.addItem,
    method: 'post',
    invalidateKeys: [['cart']],
    showErrorToast: false,
    onSuccess: (data, variables) => {
      if (data?.order_cart) {
        queryClient.setQueryData(cartQuery.queryKey || ['cart'], data)
      }
      toast.success('Added to cart', {
        description: variables?._productMeta?.name || undefined,
      })
    },
    onError: (error) => {
      toast.error(error?.normalizedMessage || 'Unable to add item to cart')
    },
  })

  const updateMutation = useMutation({
    url: ({ id }) => ENDPOINTS.cart.updateItem(id),
    method: 'put',
    invalidateKeys: [['cart']],
    transformPayload: ({ quantity, value_ids }) => ({
      ...(quantity !== undefined ? { quantity } : {}),
      ...(value_ids !== undefined ? { value_ids } : {}),
      ...(!token ? { unique_key: uniqueKey } : {}),
    }),
    showErrorToast: false,
    onError: (error) => {
      toast.error(error?.normalizedMessage || 'Unable to update cart item')
    },
  })

  const removeMutation = useMutation({
    url: ({ id }) => ENDPOINTS.cart.deleteItem(id),
    method: 'delete',
    invalidateKeys: [['cart']],
    transformPayload: () => (!token ? { unique_key: uniqueKey } : undefined),
    showErrorToast: false,
    onSuccess: () => {
      toast('Item removed from cart')
    },
    onError: (error) => {
      toast.error(error?.normalizedMessage || 'Unable to remove cart item')
    },
  })

  const clearMutation = useMutation({
    url: ENDPOINTS.cart.clear,
    method: 'delete',
    invalidateKeys: [['cart']],
    transformPayload: () => (!token ? { unique_key: uniqueKey } : undefined),
    showErrorToast: false,
    onSuccess: () => {
      clearLocalCart()
      toast('Cart cleared')
    },
    onError: (error) => {
      toast.error(error?.normalizedMessage || 'Unable to clear cart')
    },
  })

  const orderCart = cartQuery.data?.order_cart ?? null
  const items = orderCart?.order_products ?? []
  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)

  const addItem = ({ product, bundle, valueIds = [], valuesMeta = [], quantity = 1 }) => {
    if (bundle) {
      addMutation.mutate({
        bundle_id: bundle.id,
        quantity,
        ...(!token ? { unique_key: uniqueKey } : {}),
        _productMeta: bundle,
      })
      return
    }
    if (product) {
      addMutation.mutate({
        product_id: product.id,
        value_ids: valueIds,
        quantity,
        ...(!token ? { unique_key: uniqueKey } : {}),
        _productMeta: product,
        _valuesMeta: valuesMeta,
      })
    }
  }

  return {
    ...cartQuery,
    orderCart,
    items,
    itemCount,
    uniqueKey,
    refreshCart: cartQuery.refetch,
    addItem,
    updateItem: updateMutation.mutate,
    removeItem: removeMutation.mutate,
    clearCart: clearMutation.mutate,
    isMutating:
      addMutation.isPending ||
      updateMutation.isPending ||
      removeMutation.isPending ||
      clearMutation.isPending,
  }
}

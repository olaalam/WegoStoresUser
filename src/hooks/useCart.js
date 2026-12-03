import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useGet } from '@/hooks/useGet'
import { useMutation } from '@/hooks/useMutation'
import { ENDPOINTS } from '@/lib/endpoints'
import { getGuestUniqueKey } from '@/lib/guestKey'
import { resolveSubdomain } from '@/lib/tenant'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCartStore } from '@/stores/useCartStore'

const ALLOW_FALLBACK = import.meta.env.VITE_ENABLE_API_FALLBACK !== 'false'

function buildLocalFallbackCart(items, uniqueKey, customerId) {
  if (!items || items.length === 0) return { order_cart: null }

  const order_products = items.map((item) => {
    const qty = Number(item.quantity || 1)
    const unitPrice = Number(item.price || 0)
    const unitTax = Number(item.tax || 0)
    const unitDiscount = Number(item.discount || 0)
    const unitFinal = Number(
      item.final_price ?? Math.max(0, unitPrice + unitTax - unitDiscount),
    )

    return {
      id: item.cartItemId || `${item.id}-${(item.value_ids || []).join('_')}`,
      product_id: item.id,
      name: item.name || item.title,
      image: item.image,
      quantity: qty,
      price: Number((unitPrice * qty).toFixed(2)),
      tax: Number((unitTax * qty).toFixed(2)),
      discount: Number((unitDiscount * qty).toFixed(2)),
      final_price: Number((unitFinal * qty).toFixed(2)),
      value_ids: item.value_ids || [],
      values: item.values || [],
    }
  })

  const totals = order_products.reduce(
    (acc, row) => ({
      price: acc.price + row.price,
      tax: acc.tax + row.tax,
      discount: acc.discount + row.discount,
      final_price: acc.final_price + row.final_price,
    }),
    { price: 0, tax: 0, discount: 0, final_price: 0 },
  )

  return {
    order_cart: {
      id: 'local-fallback-cart',
      price: Number(totals.price.toFixed(2)),
      tax: Number(totals.tax.toFixed(2)),
      discount: Number(totals.discount.toFixed(2)),
      final_price: Number(totals.final_price.toFixed(2)),
      customer_id: customerId ?? null,
      unique_key: customerId ? null : uniqueKey,
      order_products,
    },
  }
}

export function useCart() {
  const queryClient = useQueryClient()
  const customer = useAuthStore((state) => state.customer)
  const token = useAuthStore((state) => state.token)
  const localItems = useCartStore((state) => state.items)
  const addLocalItem = useCartStore((state) => state.addItem)
  const updateLocalQuantity = useCartStore((state) => state.updateQuantity)
  const removeLocalItem = useCartStore((state) => state.removeItem)
  const clearLocalCart = useCartStore((state) => state.clearCart)

  const uniqueKey = getGuestUniqueKey()
  const subdomain = resolveSubdomain()

  const cartQuery = useGet({
    queryKey: ['cart', subdomain, token ? customer?.id : uniqueKey],
    url: ENDPOINTS.cart.get,
    params: token ? undefined : { unique_key: uniqueKey },
    fallbackData: () => buildLocalFallbackCart(localItems, uniqueKey, customer?.id),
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
    onError: (error, variables) => {
      if (ALLOW_FALLBACK && variables?._productMeta) {
        addLocalItem(
          {
            ...variables._productMeta,
            value_ids: variables.value_ids || [],
            values: variables._valuesMeta || [],
          },
          variables.quantity || 1,
        )
        queryClient.invalidateQueries({ queryKey: ['cart'] })
        toast.success('Added to cart', {
          description: variables._productMeta.name,
        })
        return
      }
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
    onError: (error, variables) => {
      if (ALLOW_FALLBACK) {
        updateLocalQuantity(variables.productId ?? variables.id, variables.quantity)
        queryClient.invalidateQueries({ queryKey: ['cart'] })
        return
      }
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
    onError: (error, variables) => {
      if (ALLOW_FALLBACK) {
        removeLocalItem(variables.productId ?? variables.id)
        queryClient.invalidateQueries({ queryKey: ['cart'] })
        toast('Item removed from cart')
        return
      }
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
      if (ALLOW_FALLBACK) {
        clearLocalCart()
        queryClient.invalidateQueries({ queryKey: ['cart'] })
        toast('Cart cleared')
        return
      }
      toast.error(error?.normalizedMessage || 'Unable to clear cart')
    },
  })

  const orderCart = cartQuery.data?.order_cart ?? null
  const items = orderCart?.order_products ?? []
  const itemCount = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)

  const addItem = ({ product, valueIds = [], valuesMeta = [], quantity = 1 }) => {
    addMutation.mutate({
      product_id: product.id,
      value_ids: valueIds,
      quantity,
      ...(!token ? { unique_key: uniqueKey } : {}),
      _productMeta: product,
      _valuesMeta: valuesMeta,
    })
  }

  return {
    ...cartQuery,
    orderCart,
    items,
    itemCount,
    uniqueKey,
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

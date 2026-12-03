import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { resolveSubdomain } from '@/lib/tenant'

function makeItemKey(id, valueIds = []) {
  return `${id}:${[...valueIds].sort().join(',')}`
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],

      addItem: (product, quantity = 1) => {
        const current = get().items
        const valueIds = product.value_ids || []
        const key = makeItemKey(product.id, valueIds)
        const existing = current.find(
          (item) => makeItemKey(item.id, item.value_ids) === key,
        )

        if (existing) {
          set({
            items: current.map((item) =>
              makeItemKey(item.id, item.value_ids) === key
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            ),
          })
          return
        }

        set({
          items: [
            ...current,
            {
              cartItemId: key,
              id: product.id,
              name: product.name || product.title,
              image: product.image,
              price: Number(product.price ?? 0),
              tax: Number(product.tax ?? 0),
              discount: Number(product.discount ?? 0),
              final_price: Number(product.final_price ?? product.price ?? 0),
              value_ids: valueIds,
              values: product.values || [],
              quantity,
            },
          ],
        })
      },

      removeItem: (idOrKey) =>
        set({
          items: get().items.filter(
            (item) => item.cartItemId !== idOrKey && item.id !== idOrKey,
          ),
        }),

      updateQuantity: (idOrKey, quantity) => {
        if (quantity <= 0) {
          get().removeItem(idOrKey)
          return
        }
        set({
          items: get().items.map((item) =>
            item.cartItemId === idOrKey || item.id === idOrKey
              ? { ...item, quantity }
              : item,
          ),
        })
      },

      clearCart: () => set({ items: [] }),

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId)
        set({
          wishlist: exists
            ? get().wishlist.filter((id) => id !== productId)
            : [...get().wishlist, productId],
        })
        return !exists
      },
    }),
    {
      name: `wegostores-cart-${resolveSubdomain() || 'default'}`,
    },
  ),
)

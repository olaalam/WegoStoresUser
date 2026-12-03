export const ENDPOINTS = {
  auth: {
    signup: '/auth/signup',
    login: '/auth/login',
  },
  storefront: {
    brands: '/brands',
    categories: '/categories',
    // Public storefront APIs. These are resolved below /api/user.
    theme: '/theme',
    sections: '/sections',
    cities: '/cities',
    zones: '/zones',
    paymentMethods: '/payment_methods',
  },
  products: {
    list: '/products',
    discounts: '/products/discounts',
    flashDiscounts: '/products/flash-discounts',
    detail: (id) => `/products/${id}`,
    variant: '/products/variant',
    byBrand: (brandId) => `/products/brand/${encodeURIComponent(brandId)}`,
  },
  cart: {
    get: '/cart',
    clear: '/cart',
    addItem: '/cart/items',
    updateItem: (id) => `/cart/items/${id}`,
    deleteItem: (id) => `/cart/items/${id}`,
  },
  addresses: {
    list: '/addresses',
    detail: (id) => `/addresses/${id}`,
    create: '/addresses',
    update: (id) => `/addresses/${id}`,
    delete: (id) => `/addresses/${id}`,
  },
  checkout: {
    submit: '/checkout',
  },
  // Optional CMS / Order Tracking / Contact endpoints (extend on backend when ready)
  pages: {
    bySlug: (slug) => `/pages/${encodeURIComponent(slug)}`,
  },
  orders: {
    track: (orderId) => `/orders/track/${encodeURIComponent(orderId)}`,
  },
  contact: {
    submit: '/contact',
  },
  site: {
    config: '/site/config',
  },
}

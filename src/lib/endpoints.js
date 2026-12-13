export const ENDPOINTS = {
  auth: {
    signup: '/auth/signup',
    login: '/auth/login',
    forgotPassword: '/auth/forgot-password',
    verifyCode: '/auth/verify-code',
    resetPassword: '/auth/reset-password',
  },
  profile: {
    get: '/profile',
    update: '/profile',
  },
  storefront: {
    brands: '/brands',
    categories: '/categories',
    featuredBrands: '/brands/featured',
    featuredCategories: '/categories/featured',
    // Public storefront APIs. These are resolved below /api/user.
    theme: '/theme',
    sections: '/sections',
    settings: '/settings',
    cities: '/cities',
    zones: '/zones',
    paymentMethods: '/payment_methods',
    trackingPixels: '/lookups/tracking',
  },
  lookups: {
    cities: '/lookups/cities',
    zones: '/lookups/zones',
    paymentMethods: '/lookups/payment-methods',
  },
  products: {
    list: '/products',
    publicList: '/products',
    bundles: '/products/bundles',
    bundle: (id) => `/products/bundles/${encodeURIComponent(id)}`,
    discounts: '/products/discounts',
    discount: (discountId) => `/products/discounts/${encodeURIComponent(discountId)}`,
    flashDiscounts: '/products/flash-discounts',
    bestSeller: '/products/best-seller',
    featured: '/products/product-featured',
    detail: (id) => `/products/${id}`,
    review: '/products/review',
    upsaling: (id) => `/products/upsaling/${encodeURIComponent(id)}`,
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
  popups: '/popups',
  orders: {
    list: '/orders',
    detail: (id) => `/orders/${encodeURIComponent(id)}`,
    update: (id) => `/orders/${encodeURIComponent(id)}`,
    rate: '/orders/rate',
    // Legacy public tracking endpoint. Keep for guest/order-number tracking.
    track: (orderId) => `/orders/track/${encodeURIComponent(orderId)}`,
  },
  refunds: {
    list: '/refunds',
    detail: (id) => `/refunds/${encodeURIComponent(id)}`,
    create: '/refunds',
  },
  // Optional CMS / Contact endpoints (extend on backend when ready)
  pages: {
    bySlug: (slug) => `/pages/${encodeURIComponent(slug)}`,
  },
  contact: {
    submit: '/contacts',
  },
  site: {
    config: '/site/config',
  },
}

export const FALLBACK_THEME = {
  theme: {
    id: 'theme-modern-1',
    name: 'Modern Theme',
  },
}

export const FALLBACK_BRANDS_RESPONSE = {
  brands: [
    { id: 'brand-1', name: 'Apple', logo: null },
    { id: 'brand-2', name: 'Samsung', logo: null },
    { id: 'brand-3', name: 'Nike', logo: null },
    { id: 'brand-4', name: 'Sony', logo: null },
  ],
  pagination: { total: 4, page: 1, limit: 10, totalPages: 1 },
}

export const FALLBACK_CATEGORIES_RESPONSE = {
  categories: [
    {
      id: 'cat-1',
      name: 'Electronics',
      category_id: null,
      order_number: 1,
      banner: null,
      icon: null,
      cover_image: null,
    },
    {
      id: 'cat-2',
      name: 'Smartphones',
      category_id: 'cat-1',
      order_number: 2,
      banner: null,
      icon: null,
      cover_image: null,
    },
    {
      id: 'cat-3',
      name: 'Fashion',
      category_id: null,
      order_number: 3,
      banner: null,
      icon: null,
      cover_image: null,
    },
    {
      id: 'cat-4',
      name: 'Accessories',
      category_id: null,
      order_number: 4,
      banner: null,
      icon: null,
      cover_image: null,
    },
  ],
  pagination: { total: 4, page: 1, limit: 10, totalPages: 1 },
}

export const FALLBACK_PRODUCTS_RESPONSE = {
  products: [
    {
      id: 'prod-1',
      name: 'iPhone 15 Pro Max',
      image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
      price: 1000,
      tax: 140,
      discount: 114,
      final_price: 1026,
    },
    {
      id: 'prod-2',
      name: 'Studio Gaming Storage 4TB',
      image: 'https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png',
      price: 140,
      tax: 19.6,
      discount: 20,
      final_price: 139.6,
    },
    {
      id: 'prod-3',
      name: 'Premium Cotton Jacket',
      image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png',
      price: 80,
      tax: 11.2,
      discount: 0,
      final_price: 91.2,
    },
    {
      id: 'prod-4',
      name: 'Signature Silver Bracelet',
      image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png',
      price: 600,
      tax: 84,
      discount: 68.4,
      final_price: 615.6,
    },
  ],
  pagination: { total: 4, page: 1, limit: 10, totalPages: 1 },
}

export const FALLBACK_PRODUCT_DETAIL = {
  product: {
    id: 'prod-1',
    name: 'iPhone 15 Pro Max',
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
    gallery: [
      'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
      'https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png',
    ],
    price: 1000,
    tax: 140,
    discount: 114,
    final_price: 1026,
    attributes: [
      {
        id: 'attr-color',
        name: 'Color',
        values: [
          { id: 'val-black', name: 'Black' },
          { id: 'val-blue', name: 'Blue' },
        ],
      },
      {
        id: 'attr-storage',
        name: 'Storage',
        values: [
          { id: 'val-256gb', name: '256GB' },
          { id: 'val-512gb', name: '512GB' },
        ],
      },
    ],
  },
}

export const FALLBACK_SECTIONS_RESPONSE = {
  sections: [
    {
      id: 'sec-hero',
      name: 'hero_slider',
      status: true,
      data: [
        {
          title: 'Summer & Tech Deals — Live From Storefront API',
          subtitle: 'Dynamic hero slider driven by /api/user/sections',
          ctaLabel: 'Shop Offers',
          ctaHref: '/offers',
          image: null,
        },
        {
          title: 'Multi-Brand Collections With Real-Time Variants',
          subtitle: 'Pick attributes, apply taxes & flash discounts automatically',
          ctaLabel: 'Browse Brands',
          ctaHref: '/brands',
          image: null,
        },
      ],
    },
    {
      id: 'sec-features',
      name: 'features_bar',
      status: true,
      data: [
        { icon: 'truck', title: 'Fast Delivery', description: 'City & zone based courier dispatch' },
        { icon: 'shield', title: 'Verified Checkout', description: 'Cash & payment receipt support' },
        { icon: 'rotate', title: 'Easy Returns', description: '14-day hassle-free exchange' },
        { icon: 'headphones', title: 'Customer Support', description: 'Always ready to assist you' },
      ],
    },
    {
      id: 'sec-categories',
      name: 'categories_grid',
      status: true,
      data: [{ title: 'Shop by Category' }],
    },
    {
      id: 'sec-flash',
      name: 'flash_discounts',
      status: true,
      data: [{ title: 'Flash Discounts' }],
    },
    {
      id: 'sec-products',
      name: 'products_grid',
      status: true,
      data: [{ title: 'Latest Products' }],
    },
    {
      id: 'sec-brands',
      name: 'brands_strip',
      status: true,
      data: [{ title: 'Featured Brands' }],
    },
  ],
  pagination: { total: 6, page: 1, limit: 10, totalPages: 1 },
}

export const FALLBACK_CITIES = {
  cities: [
    { id: 'city-cairo', name: 'القاهرة' },
    { id: 'city-giza', name: 'الجيزة' },
    { id: 'city-alex', name: 'الإسكندرية' },
  ],
}

export const FALLBACK_ZONES = {
  zones: [
    { id: 'zone-nasr', name: 'مدينة نصر', city_id: 'city-cairo' },
    { id: 'zone-maadi', name: 'المعادي', city_id: 'city-cairo' },
    { id: 'zone-dokki', name: 'الدقي', city_id: 'city-giza' },
  ],
}

export const FALLBACK_PAYMENT_METHODS = {
  payment_methods: [
    {
      id: 'pm-wallet',
      name: 'Smart Wallets',
      description: 'Fast transfer via mobile wallets (receipt required)',
      icon: null,
    },
    {
      id: 'pm-instapay',
      name: 'InstaPay Transfer',
      description: 'Instant bank transfer with receipt upload',
      icon: null,
    },
  ],
}

export const FALLBACK_SITE_CONFIG = {
  storeName: 'WegoStores',
  announcementBar: {
    enabled: true,
    text: 'Connected to /api/user Storefront Architecture — Switch AR/EN anytime!',
    ctaLabel: 'View Offers',
    ctaHref: '/offers',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: 'Brands', href: '/brands' },
    { label: 'Offers', href: '/offers', badge: 'Sale' },
    { label: 'Track Order', href: '/order-tracking' },
    { label: 'About', href: '/about-us' },
    { label: 'Contact', href: '/contact' },
  ],
  footer: {
    description:
      'Dynamic multi-tenant storefront powered by /api/user endpoints, live variants, server cart calculation, and real-time order notifications.',
    columns: [
      {
        title: 'Store',
        links: [
          { label: 'Categories', href: '/categories' },
          { label: 'Brands', href: '/brands' },
          { label: 'Offers & Discounts', href: '/offers' },
          { label: 'Cart', href: '/cart' },
        ],
      },
      {
        title: 'Customer',
        links: [
          { label: 'My Addresses', href: '/addresses' },
          { label: 'Track Order', href: '/order-tracking' },
          { label: 'Checkout', href: '/checkout' },
          { label: 'Contact Us', href: '/contact' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'About Us', href: '/about-us' },
          { label: 'Privacy Policy', href: '/privacy-policy' },
          { label: 'Terms & Conditions', href: '/terms-and-conditions' },
        ],
      },
    ],
    contact: {
      email: 'support@wegostores.com',
      phone: '+20 100 555 0199',
      address: 'Smart Village, Building B12, Giza, Egypt',
      workingHours: 'Sat – Thu, 9:00 AM – 10:00 PM',
    },
  },
}

export const FALLBACK_CMS_PAGES = {
  'about-us': {
    slug: 'about-us',
    title: 'About WegoStores',
    subtitle: 'Multi-tenant dynamic storefront connected to /api/user.',
    updatedAt: '2026-12-01',
    stats: [
      { label: 'Active Brands', value: '45+' },
      { label: 'Products Listed', value: '12,000+' },
      { label: 'Orders Delivered', value: '98.4%' },
      { label: 'Customer Rating', value: '4.9/5' },
    ],
    sections: [
      {
        heading: 'Our Story',
        body: 'WegoStores empowers merchants and shoppers with real-time pricing, taxes, flash discounts, and multi-attribute product variants.',
      },
      {
        heading: 'Transparent Pricing',
        body: 'Every price, tax, and discount is calculated authoritatively on the server during browsing, cart updates, and checkout.',
      },
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle: 'How we protect customer accounts, guest sessions, and order details.',
    updatedAt: '2026-12-01',
    sections: [
      {
        heading: '1. Data Collection',
        body: 'We collect account registration details (name, phone, email), saved delivery addresses, and checkout receipts solely to fulfill orders.',
      },
      {
        heading: '2. Guest Sessions',
        body: 'Guest carts use a random local session key (unique_key) and do not require an account until you choose to register.',
      },
    ],
  },
  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    subtitle: 'Guidelines governing purchases, deliveries, and payment verification.',
    updatedAt: '2026-12-01',
    sections: [
      {
        heading: '1. Orders & Verification',
        body: 'Orders paid via manual payment methods or wallets require a valid payment receipt upload for confirmation.',
      },
      {
        heading: '2. Shipping Zones',
        body: 'Shipping fees and delivery times depend on the selected city and zone at checkout.',
      },
    ],
  },
}

export const FALLBACK_DEMO_ORDER = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  orderNumber: 'ORD-1001',
  status: 'pending',
  price: 1000,
  discount: 114,
  tax: 140,
  shiping_price: 50,
  final_price: 1076,
  payment_method: 'cash',
  carrier: 'WegoExpress Courier',
  estimatedDelivery: '2026-12-06',
  shippingAddress: {
    fullName: 'Ahmed Ali',
    city: 'القاهرة',
    address: '14 Abbas El Akkad St',
  },
  items: [
    { id: '1', title: 'iPhone 15 Pro Max', quantity: 1, price: 1026 },
  ],
  steps: [
    { key: 'pending', label: 'Order Placed (Pending)', completed: true, current: true, date: '2026-12-03 13:30' },
    { key: 'confirmed', label: 'Confirmed by Store Admin', completed: false, date: null },
    { key: 'shipped', label: 'Out for Delivery', completed: false, date: null },
    { key: 'delivered', label: 'Delivered', completed: false, date: null },
  ],
}

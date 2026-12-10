import { useLocaleStore } from '@/stores/useLocaleStore'

/**
 * Resolves localized strings when the backend returns either a plain string,
 * an object `{ ar, en }`, or a JSON-serialized string `"{\"ar\":\"...\",\"en\":\"...\"}"`.
 */
export function parseLocalizedText(value, lang = useLocaleStore.getState().lang || 'ar') {
  if (value === null || value === undefined) return ''

  if (typeof value === 'object') {
    return value[lang] || value.ar || value.en || Object.values(value)[0] || ''
  }

  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed)
        if (parsed && typeof parsed === 'object') {
          return parsed[lang] || parsed.ar || parsed.en || Object.values(parsed)[0] || trimmed
        }
      } catch {
        return value
      }
    }
    return value
  }

  return String(value)
}

/**
 * Normalizes product objects from `/api/user/products`, `/api/user/products/:id`,
 * and `/api/user/products/brand/:brand_id` into a consistent UI shape.
 */
export function normalizeProduct(raw, lang = useLocaleStore.getState().lang || 'ar') {
  if (!raw || typeof raw !== 'object') return null

  const price = Number(raw.price ?? 0)
  const tax = Number(raw.tax ?? 0)
  const discount = Number(raw.discount ?? 0)
  const computedFinal = Math.max(0, Number((price + tax - discount).toFixed(2)))
  const finalPrice = raw.final_price !== undefined ? Number(raw.final_price) : computedFinal
  const beforeDiscount = Number((price + tax).toFixed(2))

  const gallery = Array.isArray(raw.gallery) ? raw.gallery.filter(Boolean) : []
  const images = [raw.image, ...gallery].filter(Boolean)

  const resolvedName = parseLocalizedText(raw.names ?? raw.name ?? raw.title, lang) || 'Product'
  const resolvedDescription = parseLocalizedText(raw.descriptions ?? raw.description, lang)
  const stockVisible = Object.prototype.hasOwnProperty.call(raw, 'stock')
  const priceTiers = Array.isArray(raw.price_tiers)
    ? raw.price_tiers.map((tier) => ({
        ...tier,
        quantity: Number(tier.quantity ?? 0),
        price: Number(tier.price ?? 0),
        tax: Number(tier.tax ?? 0),
        discount: Number(tier.discount ?? 0),
        final_price: Number(tier.final_price ?? tier.price ?? 0),
      }))
    : []
  const warranty = raw.warranty && typeof raw.warranty === 'object'
    ? {
        ...raw.warranty,
        text: parseLocalizedText(raw.warranty.text, lang),
        period: raw.warranty.period ? String(raw.warranty.period) : null,
        logo: raw.warranty.logo || null,
      }
    : null

  return {
    ...raw,
    id: raw.id ?? raw._id,
    custom_label: raw.custom_label == null ? null : String(raw.custom_label),
    name: resolvedName,
    title: resolvedName,
    description: resolvedDescription,
    image: images[0] ?? '',
    images: images.length > 0 ? images : [],
    price,
    tax,
    discount,
    final_price: finalPrice,
    stockVisible,
    stock: stockVisible ? Number(raw.stock ?? 0) : undefined,
    price_tiers: priceTiers,
    warrantly_note: raw.warrantly_note
      ? parseLocalizedText(raw.warrantly_note, lang)
      : null,
    warranty,
    before_discount_price: beforeDiscount > finalPrice ? beforeDiscount : null,
    discountPercentage:
      beforeDiscount > 0 && discount > 0
        ? Math.round((discount / beforeDiscount) * 100)
        : null,
    category:
      typeof raw.category === 'object'
        ? parseLocalizedText(raw.category?.name, lang) || 'General'
        : parseLocalizedText(raw.category, lang) || null,
    brand:
      typeof raw.brand === 'object'
        ? parseLocalizedText(raw.brand?.name, lang) || null
        : parseLocalizedText(raw.brand, lang) || null,
    attributes: Array.isArray(raw.attributes)
      ? raw.attributes.map((attr) => ({
          ...attr,
          name: parseLocalizedText(attr.name, lang),
          values: Array.isArray(attr.values)
            ? attr.values.map((val) => ({
                ...val,
                name: parseLocalizedText(val.name, lang),
              }))
            : [],
        }))
      : [],
    variants: Array.isArray(raw.variants)
      ? raw.variants.map((variant) => ({
          ...variant,
          price: Number(variant.price ?? 0),
          tax: Number(variant.tax ?? 0),
          discount: Number(variant.discount ?? 0),
          final_price: Number(variant.final_price ?? variant.price ?? 0),
          quantity: Number(variant.quantity ?? 0),
          price_tiers: Array.isArray(variant.price_tiers)
            ? variant.price_tiers.map((tier) => ({
                ...tier,
                quantity: Number(tier.quantity ?? 0),
                price: Number(tier.price ?? 0),
                tax: Number(tier.tax ?? 0),
                discount: Number(tier.discount ?? 0),
                final_price: Number(tier.final_price ?? tier.price ?? 0),
              }))
            : [],
        }))
      : [],
  }
}

export function normalizeProductList(data, lang) {
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.products)
      ? data.products
      : Array.isArray(data?.items)
        ? data.items
        : []

  return list.map((item) => normalizeProduct(item, lang)).filter(Boolean)
}

export function normalizeCategoryList(data, lang = useLocaleStore.getState().lang || 'ar') {
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.categories)
      ? data.categories
      : Array.isArray(data?.items)
        ? data.items
        : []

  return [...list]
    .map((cat) => {
      const name = parseLocalizedText(cat.names ?? cat.name, lang)
      const slug = cat.slug
        ? String(cat.slug)
        : name
          ? name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
          : null
      return { ...cat, name, slug }
    })
    .sort((a, b) => (a.order_number ?? 0) - (b.order_number ?? 0))
}

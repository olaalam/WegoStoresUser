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

  return {
    ...raw,
    id: raw.id ?? raw._id,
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
    variants: Array.isArray(raw.variants) ? raw.variants : [],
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
    .map((cat) => ({
      ...cat,
      name: parseLocalizedText(cat.names ?? cat.name, lang),
    }))
    .sort((a, b) => (a.order_number ?? 0) - (b.order_number ?? 0))
}

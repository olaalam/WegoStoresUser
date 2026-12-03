import { resolveSubdomain } from '@/lib/tenant'

export function getGuestUniqueKey() {
  const subdomain = resolveSubdomain() || 'default'
  const storageKey = `wegostores_unique_key_${subdomain}`

  let key = localStorage.getItem(storageKey)
  if (!key) {
    key =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? `guest-${crypto.randomUUID()}`
        : `guest-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(storageKey, key)
  }
  return key
}

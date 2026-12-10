const IPV4_REGEX = /^\d{1,3}(\.\d{1,3}){3}$/

/**
 * Resolves the active store subdomain dynamically from the URL for wildcard hosting:
 * 1. Explicit `?subdomain=` query parameter (e.g. `http://localhost:5173/?subdomain=zara`)
 * 2. Wildcard root domain configured via `VITE_ROOT_DOMAIN` (e.g. `zara.wegostores.com`)
 * 3. Local wildcard host (e.g. `zara.localhost:5173`)
 * 4. Custom domains return no subdomain and use `resolveCustomDomain()`
 * 5. On local environments (`localhost` / `127.0.0.1` / Vite dev), defaults to `VITE_SUBDOMAIN` or `'rerestore'`
 */
export function resolveSubdomain() {
  const envFallback = import.meta.env.VITE_SUBDOMAIN?.trim().toLowerCase()

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const querySubdomain = params.get('subdomain')?.trim().toLowerCase()
    if (querySubdomain && querySubdomain !== 'www') {
      return querySubdomain
    }

    const host = window.location.hostname.toLowerCase()

    if (host && !IPV4_REGEX.test(host)) {
      const rootDomain = import.meta.env.VITE_ROOT_DOMAIN?.trim().toLowerCase()
      if (rootDomain && host.endsWith(`.${rootDomain}`)) {
        const sub = host.slice(0, -(rootDomain.length + 1))
        if (sub && sub !== 'www') {
          return sub.split('.')[0]
        }
      }

      if (host.endsWith('.localhost')) {
        const parts = host.split('.')
        if (parts[0] && parts[0] !== 'www') {
          return parts[0]
        }
      }
    }

    if (resolveCustomDomain()) {
      return ''
    }

    const isLocalHost =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '[::1]' ||
      IPV4_REGEX.test(host)

    if (isLocalHost || import.meta.env.DEV) {
      return envFallback || 'rerestore'
    }
  }

  return envFallback || ''
}

export function resolveCustomDomain() {
  if (typeof window === 'undefined') return ''

  const host = window.location.hostname.toLowerCase().replace(/^www\./, '')
  if (!host || IPV4_REGEX.test(host) || host === 'localhost') return ''

  const rootDomain = import.meta.env.VITE_ROOT_DOMAIN?.trim().toLowerCase()
  if (rootDomain && (host === rootDomain || host.endsWith(`.${rootDomain}`))) {
    return ''
  }
  if (host.endsWith('.localhost')) return ''
  if (IPV4_REGEX.test(host)) return ''

  return host
}

export function getAuthTokenKey() {
  const sub = resolveSubdomain() || 'default'
  return `auth_token_${sub}`
}

export function getAuthToken() {
  return localStorage.getItem(getAuthTokenKey())
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(getAuthTokenKey(), token)
  }
}

export function clearAuthToken() {
  localStorage.removeItem(getAuthTokenKey())
}

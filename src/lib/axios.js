import axios from 'axios'
import {
  clearAuthToken,
  getAuthToken,
  resolveCustomDomain,
  resolveSubdomain,
} from '@/lib/tenant'
import { useLocaleStore } from '@/stores/useLocaleStore'
import { useStoreStatusStore } from '@/stores/useStoreStatusStore'

const DEFAULT_API_TEMPLATE = 'https://api-{subdomain}.wegostores.com/api'

export function resolveApiBaseUrl(subdomain = resolveSubdomain()) {
  const rawTemplate = (
    import.meta.env.VITE_API_URL ??
    import.meta.env.VITE_API_BASE_URL ??
    DEFAULT_API_TEMPLATE
  ).trim()

  const customDomain = resolveCustomDomain()
  const activeSubdomain = subdomain || 'rerestore'

  if (customDomain) {
    const sharedApiUrl = (
      import.meta.env.VITE_API_BASE_URL ||
      (rawTemplate.includes('{subdomain}') ? '' : rawTemplate)
    ).trim()
    if (sharedApiUrl) {
      return resolveApiBaseUrlFromTemplate(sharedApiUrl)
    }
  }

  return resolveApiBaseUrlFromTemplate(rawTemplate, activeSubdomain)
}

function resolveApiBaseUrlFromTemplate(rawTemplate, activeSubdomain = 'rerestore') {
  const interpolated = rawTemplate
    .replace(/\{subdomain\}/gi, activeSubdomain)
    .replace(/\$\{subdomain\}/gi, activeSubdomain)
    .replace(/\/+$/, '')

  if (!interpolated) {
    return '/api/user'
  }
  if (interpolated.endsWith('/api/user')) {
    return interpolated
  }
  if (interpolated.endsWith('/api')) {
    return `${interpolated}/user`
  }
  return `${interpolated}/api/user`
}

export const API_BASE_URL = resolveApiBaseUrl()

export { resolveSubdomain }

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const publicApi = axios.create({
  baseURL: API_BASE_URL.replace(/\/user$/, '/public'),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const subdomain = resolveSubdomain()
  const customDomain = resolveCustomDomain()
    const token = getAuthToken()
    const lang = useLocaleStore.getState().lang || 'ar'

    config.baseURL = resolveApiBaseUrl(subdomain)

    if (subdomain) {
      config.headers['x-subdomain'] = subdomain
    } else if (customDomain) {
      config.headers['x-custom-domain'] = customDomain
    }
    config.headers.lang = lang

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    if (config.data instanceof FormData) {
      delete config.headers['Content-Type']
    }

    return config
  },
  (error) => Promise.reject(error),
)

publicApi.interceptors.request.use(
  (config) => {
    const subdomain = resolveSubdomain()
    const customDomain = resolveCustomDomain()
    const lang = useLocaleStore.getState().lang || 'ar'

    config.baseURL = resolveApiBaseUrl(subdomain).replace(/\/user$/, '/public')

    if (subdomain) {
      config.headers['x-subdomain'] = subdomain
    } else if (customDomain) {
      config.headers['x-custom-domain'] = customDomain
    }
    config.headers.lang = lang

    return config
  },
  (error) => Promise.reject(error),
)

export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback
  if (typeof error === 'string') return error

  const payload = error.response?.data
  if (payload?.error) {
    if (Array.isArray(payload.error.details) && payload.error.details.length > 0) {
      const firstDetail = payload.error.details[0]
      const detailMsg =
        typeof firstDetail === 'string'
          ? firstDetail
          : firstDetail?.message || firstDetail?.msg
      if (detailMsg) return detailMsg
    }
    if (payload.error.message) return payload.error.message
  }

  if (typeof payload === 'string' && payload.trim()) return payload
  if (payload?.message) return payload.message
  if (error.message) return error.message
  return fallback
}

api.interceptors.response.use(
  (response) => {
    if (useStoreStatusStore.getState().blockedState) {
      useStoreStatusStore.getState().clearBlocked()
    }
    const payload = response.data
    if (payload && typeof payload === 'object' && payload.success === true && 'data' in payload) {
      return {
        ...response,
        raw: payload,
        data: payload.data,
      }
    }
    return response
  },
  (error) => {
    const status = error.response?.status
    const payload = error.response?.data

    if (status === 401) {
      clearAuthToken()
    }

    if (status === 402 || payload?.blocked_to_upgrade === true) {
      useStoreStatusStore.getState().setBlocked({
        code: 402,
        message: getErrorMessage(
          error,
          'Store package order limit reached and grace period expired.',
        ),
        blocked_to_upgrade: Boolean(payload?.blocked_to_upgrade ?? true),
        upgrade: Boolean(payload?.upgrade ?? true),
        packages: Array.isArray(payload?.packages) ? payload.packages : [],
      })
    } else if (status === 403) {
      useStoreStatusStore.getState().setBlocked({
        code: 403,
        message: getErrorMessage(error, 'Store subscription has expired.'),
        blocked_to_upgrade: false,
        upgrade: false,
        packages: [],
      })
    }

    error.normalizedMessage = getErrorMessage(error)
    return Promise.reject(error)
  },
)

publicApi.interceptors.response.use(
  (response) => {
    const payload = response.data
    if (payload && typeof payload === 'object' && payload.success === true && 'data' in payload) {
      return {
        ...response,
        raw: payload,
        data: payload.data,
      }
    }
    return response
  },
  (error) => {
    error.normalizedMessage = getErrorMessage(error)
    return Promise.reject(error)
  },
)

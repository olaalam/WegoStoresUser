const scriptIds = {
  facebook: 'wegostores-facebook-pixel',
  google: 'wegostores-google-analytics',
  tiktok: 'wegostores-tiktok-pixel',
}

const initializedIds = new Set()

function loadScript(id, src) {
  if (document.getElementById(id)) return

  const script = document.createElement('script')
  script.id = id
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function initializeFacebook(pixelId) {
  if (initializedIds.has(`facebook:${pixelId}`)) return

  window.fbq =
    window.fbq ||
    function (...args) {
      window.fbq.callQueue.push(args)
    }
  window.fbq.callQueue = window.fbq.callQueue || []
  window.fbq.loaded = true

  loadScript(
    scriptIds.facebook,
    'https://connect.facebook.net/en_US/fbevents.js',
  )
  window.fbq('init', pixelId)
  window.fbq('track', 'PageView')
  initializedIds.add(`facebook:${pixelId}`)
}

function initializeGoogle(trackingId) {
  if (initializedIds.has(`google:${trackingId}`)) return

  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function (...args) {
      window.dataLayer.push(args)
    }

  loadScript(
    scriptIds.google,
    `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(trackingId)}`,
  )
  window.gtag('js', new Date())
  window.gtag('config', trackingId)
  initializedIds.add(`google:${trackingId}`)
}

function initializeTikTok(pixelId) {
  if (initializedIds.has(`tiktok:${pixelId}`)) return

  window.ttq = window.ttq || []
  if (!window.ttq.load) {
    const methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']
    const setAndDefer = (target, method) => {
      target[method] = (...args) => target.push([method, ...args])
    }
    methods.forEach((method) => setAndDefer(window.ttq, method))
    window.ttq.load = (...args) => window.ttq.push(['load', ...args])
  }

  loadScript(scriptIds.tiktok, 'https://analytics.tiktok.com/i18n/pixel/events.js')
  window.ttq.load(pixelId)
  window.ttq.page()
  initializedIds.add(`tiktok:${pixelId}`)
}

export function initializeTrackingPixels(data) {
  if (!data || typeof document === 'undefined') return

  const facebookPixel = data.facebook_pixel
  if (facebookPixel?.status && facebookPixel.pixel_id) {
    initializeFacebook(facebookPixel.pixel_id)
  }

  const googleAnalytics = data.google_analytics
  if (googleAnalytics?.status && googleAnalytics.tracking_id) {
    initializeGoogle(googleAnalytics.tracking_id)
  }

  const tiktokPixel = data.tiktok_pixel
  if (tiktokPixel?.status && tiktokPixel.pixel_id) {
    initializeTikTok(tiktokPixel.pixel_id)
  }
}

// In My Life service worker: makes repeat visits fast by serving static
// assets and fonts from a local cache. Pages (HTML) and API calls always go
// to the network so signed-in data is never served stale.
const VERSION = 'v3'
const ASSET_CACHE = `assets-${VERSION}`
const FONT_CACHE = `fonts-${VERSION}`
const STATIC_CACHE = `static-${VERSION}`
const CACHES = [ASSET_CACHE, FONT_CACHE, STATIC_CACHE]

const PRECACHE = [
  '/favicon.ico?v=2',
  '/logo192.png?v=2',
  '/logo512.png?v=2',
  '/manifest.json',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => !CACHES.includes(k)).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok || response.type === 'opaque') {
    cache.put(request, response.clone())
  }
  return response
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)
  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone())
      return response
    })
    .catch(() => cached)
  return cached || network
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  // Google Fonts: CSS can change, font files are immutable.
  if (url.origin === 'https://fonts.googleapis.com') {
    event.respondWith(staleWhileRevalidate(request, FONT_CACHE))
    return
  }
  if (url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, FONT_CACHE))
    return
  }

  if (url.origin !== self.location.origin) return

  // Hashed build output never changes.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(request, ASSET_CACHE))
    return
  }

  if (PRECACHE.includes(url.pathname + url.search) || url.pathname === '/og-image.svg') {
    event.respondWith(staleWhileRevalidate(request, STATIC_CACHE))
  }
  // Everything else (pages, server functions, auth) goes to the network.
})

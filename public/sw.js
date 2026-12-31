const CACHE = 'laukonline-v4'
const ASSETS = ['/', '/index.html', '/manifest.webmanifest', '/robots.txt', '/sitemap.xml', '/llms.txt', '/fakta/', '/harga-hari-ini/', '/cara-kerja/', '/area-antar/', '/kategori/', '/kategori/ikan-segar/', '/kategori/udang-seafood/', '/kategori/ayam-daging/', '/faq/', '/tentang/', '/img/laukonline-icon.jpg', '/img/laukonline-logo.jpg', '/img/laukonline-wordmark.jpg', '/video/hero-1.webp']
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  const url = new URL(e.request.url)
  // Foto, video, dan berkas build: ambil dari cache HP dulu, perbarui di belakang.
  if (url.origin === location.origin && /^\/(video|img|assets)\//.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then((ada) => {
      const segar = fetch(e.request).then((r) => {
        if (r.ok && !e.request.headers.has('range')) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}) }
        return r
      }).catch(() => ada)
      return ada || segar
    }))
    return
  }
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r }).catch(() => caches.match(e.request)))
})

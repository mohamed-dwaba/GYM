/* IRON ATLAS V3 — Service Worker
 * IMPORTANT: change CACHE_NAME every time you edit any app file,
 * otherwise installed users keep the old cached copy. */
const CACHE_NAME = 'iron-atlas-v3-fast-v37';
const MEDIA_CACHE = 'iron-atlas-media-v1'; // survives app updates
const MEDIA_LIMIT = 400;
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./tailwind.css",
  "./icons.js",
  "./data.js",
  "./app.js",
  "./hero.webp",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png"
];
const OPTIONAL = [
  'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
  'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap'
];
const MEDIA_HOSTS = ['raw.githubusercontent.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(CACHE_NAME);
    // All-or-nothing: a half-cached app must never activate.
    await shell.addAll(APP_SHELL.map((u) => new Request(u, { cache: 'reload' })));
    const media = await caches.open(MEDIA_CACHE);
    await Promise.allSettled(OPTIONAL.map((u) => media.add(u)));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.startsWith('iron-atlas') && k !== CACHE_NAME && k !== MEDIA_CACHE)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

async function fromMediaCache(event) {
  const cache = await caches.open(MEDIA_CACHE);
  const url = event.request.url;
  const cached = await cache.match(url);
  const isIndex = url.endsWith('/exercises.json'); // the one file that changes
  if (cached && !isIndex) return cached;
  try {
    // CORS (not opaque) responses don't eat the storage quota
    const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
    if (res.ok) {
      const copy = res.clone();
      event.waitUntil((async () => {
        await cache.put(url, copy);
        const keys = await cache.keys();
        await Promise.all(keys.slice(0, Math.max(0, keys.length - MEDIA_LIMIT)).map((k) => cache.delete(k)));
      })().catch(() => {}));
    }
    return res;
  } catch (e) {
    if (cached) return cached;
    throw e;
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    // Cache first: the app opens instantly, updates arrive with a new CACHE_NAME.
    event.respondWith(caches.open(CACHE_NAME).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try {
        return await fetch(req);
      } catch (e) {
        if (req.mode === 'navigate') return cache.match('./index.html');
        throw e;
      }
    }));
  } else if (MEDIA_HOSTS.includes(url.hostname)) {
    event.respondWith(fromMediaCache(event));
  }
});

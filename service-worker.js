/**
 * EnglishPal PWA - Service Worker
 * Cache strategy: Cache-first for static assets, Network-first for API calls.
 */

const CACHE_NAME = 'englishpal-v1';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/mobile.css',
    '/js/speech.js',
    '/js/translate.js',
    '/js/pronounce.js',
    '/js/conversation.js',
    '/js/app.js',
    '/data/scenarios.js',
    '/manifest.json',
    '/favicon.svg'
];

// ============================================================
// Install: Pre-cache all static assets
// ============================================================
self.addEventListener('install', (event) => {
    console.log('[SW] Installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[SW] Caching static assets');
                return cache.addAll(STATIC_ASSETS).catch((err) => {
                    // Don't fail if some assets can't be cached
                    console.warn('[SW] Some assets failed to cache:', err);
                });
            })
            .then(() => {
                // Activate immediately
                return self.skipWaiting();
            })
    );
});

// ============================================================
// Activate: Clean up old caches
// ============================================================
self.addEventListener('activate', (event) => {
    console.log('[SW] Activating...');
    event.waitUntil(
        caches.keys()
            .then((keys) => {
                return Promise.all(
                    keys
                        .filter((key) => key !== CACHE_NAME)
                        .map((key) => caches.delete(key))
                );
            })
            .then(() => {
                // Take control of all clients immediately
                return self.clients.claim();
            })
    );
});

// ============================================================
// Fetch: Cache-first for static, Network-first for API
// ============================================================
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Skip non-GET requests
    if (event.request.method !== 'GET') return;

    // API calls: Network-first (translation API, etc.)
    if (url.hostname.includes('api.') || url.pathname.includes('/api/')) {
        event.respondWith(networkFirst(event.request));
        return;
    }

    // Static assets: Cache-first
    event.respondWith(cacheFirst(event.request));
});

// ============================================================
// Cache-First Strategy
// ============================================================
async function cacheFirst(request) {
    const cached = await caches.match(request);
    if (cached) {
        // Update cache in background
        updateCache(request).catch(() => {});
        return cached;
    }

    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        return response;
    } catch (err) {
        // Offline fallback for navigation requests
        if (request.mode === 'navigate') {
            const cachedHome = await caches.match('/index.html');
            if (cachedHome) return cachedHome;
        }
        throw err;
    }
}

// ============================================================
// Network-First Strategy (for API calls)
// ============================================================
async function networkFirst(request) {
    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
        }
        return response;
    } catch (err) {
        const cached = await caches.match(request);
        if (cached) return cached;
        throw err;
    }
}

// ============================================================
// Background cache update (stale-while-revalidate)
// ============================================================
async function updateCache(request) {
    try {
        const response = await fetch(request);
        if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response);
        }
    } catch (err) {
        // Silently fail - we already served from cache
    }
}

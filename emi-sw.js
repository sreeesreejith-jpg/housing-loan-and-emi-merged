const CACHE_NAME = 'emi-calc-v1';
const ASSETS = [
    './emi.html',
    './emi-style.css',
    './emi-script.js',
    './emi-icon.png',
    './emi-manifest.json',
    './amortization.html',
    './amortization.js'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});

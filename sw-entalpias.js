/* La versión sale de version.js: cámbiala allí cada vez que publiques una actualización */
importScripts('version.js');
const V = 'entalpias-' + VERSION;
const A = ['./', 'index.html', 'style.css', 'app.js', 'motor.js', 'efectos.js', 'diagrama.js', 'tuberias.js', 'tablas.js', 'datos.js', 'version.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('entalpias-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))));

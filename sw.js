const CACHE = 'fuhfang-v4';
const FILES = [
  './', './index.html', './manifest.json', './logo.png',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './pic-a-l.png','./pic-a-r.png','./pic-b-l.png','./pic-b-r.png','./pic-c-l.png','./pic-c-r.png','./pic-d-l.png','./pic-d-r.png','./pic-e-l.png','./pic-e-r.png','./pic-f-l.png','./pic-f-r.png',
  './scene-blocks.jpg', './scene-box.jpg', './scene-acrylic.jpg', './scene-tray.jpg'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});

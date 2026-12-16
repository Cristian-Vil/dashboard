// Dashboard personal · service worker mínimo (permite instalarlo como app; no guarda copias para no quedar desactualizado)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

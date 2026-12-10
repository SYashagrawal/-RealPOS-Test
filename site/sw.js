// V7: no stale checkout code or configuration; no offline transactions.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('realpos-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

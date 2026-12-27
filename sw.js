/* Serves the saved copy when there is no connection. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const app = await caches.open('app');
    try {
      const res = await fetch(e.request);
      if (res.ok) e.waitUntil(app.put(e.request, res.clone()).catch(() => {}));
      return res;
    } catch {
      return (await app.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  })());
});

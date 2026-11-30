// Keeps the app working offline. It only ever loads the app's own files - never your data.
const VERSION = '2026.11.30-1833';
const C = 'money-tracker-' + VERSION;
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  // cache: 'reload' = always fetch fresh copies, never an older copy from the browser's HTTP cache
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'version') e.source.postMessage({ swVersion: VERSION }); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    // the app page: newest version when online (gives up after 5 s), saved copy when offline
    e.respondWith((async () => {
      const cache = await caches.open(C);
      try {
        const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 5000);
        const res = await fetch(new Request('./index.html', { cache: 'no-store' }), { signal: ctl.signal });
        clearTimeout(t);
        if (res.ok) { cache.put('./index.html', res.clone()); return res; }
        throw new Error('bad status');
      } catch (err) {
        return (await cache.match('./index.html')) || (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

// sw.js — o trabalhador de serviço da Platônia: guarda a página para abrir sem rede e leva o toque numa notificação de volta à página.
// Não manda nada para fora. Só é registrado quando você liga os avisos, e só em página servida por http(s) (GitHub Pages).
const CAIXA = 'platonia-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(CAIXA).then(c => c.addAll(['./', './index.html'])).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CAIXA).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
    const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // de fora (GitHub, Binance, relay): nunca passa por aqui
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CAIXA).then(x => x.put(e.request, c)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { for (const c of cs) if ('focus' in c) return c.focus(); return self.clients.openWindow('./'); })); });

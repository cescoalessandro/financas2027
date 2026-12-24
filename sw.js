/* Finanças 2027 — guarda o app neste aparelho para abrir sem internet.
 * A página abre na hora do que está guardado e, se houver internet, busca a versão nova para a próxima vez.
 * A conexão com a planilha (Google) nunca passa pelo cache. */
const V = 'fin2027-v2';
const EXT = 'fin2027-ext';
const BASE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V && k !== EXT).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (/(^|\.)google\.com$|googleusercontent\.com$|googleapis\.com$/.test(u.hostname)) return;
  if (u.origin === self.location.origin) {
    const chave = e.request.mode === 'navigate' ? './index.html' : e.request;
    e.respondWith(caches.open(V).then(async c => {
      const guardado = await c.match(chave, { ignoreSearch: true });
      const rede = fetch(e.request).then(n => { if (n && n.ok) c.put(chave, n.clone()); return n; }).catch(() => guardado);
      return guardado || rede;
    }));
    return;
  }
  // imagens de fora (ex.: foto do cartão): guarda depois da primeira vez
  e.respondWith(caches.open(EXT).then(async c => {
    const guardado = await c.match(e.request);
    if (guardado) return guardado;
    const n = await fetch(e.request);
    if (n && (n.ok || n.type === 'opaque')) c.put(e.request, n.clone());
    return n;
  }));
});

// Service Worker: offline nutzbar, holt bei Internet immer die neueste Version (Auto-Update)
// und setzt die Header für Cross-Origin-Isolation, damit Stockfish mehrere Prozessorkerne nutzen kann.
const CACHE = 'schachlehrer-v2';
// Dauerhafter Cache für das volle Stockfish-Netz (99 MB in 5 Teilen): wird bei App-Updates NICHT gelöscht.
// Nur erhöhen, wenn sich die Dateien unter engine/ ändern.
const FULL = 'sf19-full-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'chess.js', 'pieces.svg',
  'js/accounts.js', 'js/app.js', 'js/board.js', 'js/coach.js', 'js/content.js', 'js/engine.js', 'js/persona.js',
  'data/book.json', 'data/lines.json', 'data/puzzles.json',
  'stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm', 'stockfish-19-lite.js', 'stockfish-19-lite.wasm',
  'icons/icon-192.png', 'icons/icon-512.png'];
// Zusatzdateien: werden mit vorgeladen, dürfen aber fehlen, ohne dass die Installation scheitert
const EXTRA = ['js/courses_w.js', 'js/courses_b.js', 'js/icons.js', 'css/engine.css', 'css/openings.css', 'fonts/InstrumentSans-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FULL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

function isolate(res) {
  if (!res || res.status === 0 || res.type === 'opaque') return res;
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  h.set('Cross-Origin-Resource-Policy', 'cross-origin');
  return new Response(res.body, {status: res.status, statusText: res.statusText, headers: h});
}

// engine/: zuerst aus dem dauerhaften Cache, nur beim ersten Mal aus dem Netz
async function engineFirst(req) {
  let cache = null;
  try { cache = await caches.open(FULL); } catch {}
  const key = req.url.split('#')[0]; // der Lader wird mit #blob-Adresse aufgerufen
  const hit = cache && await cache.match(key);
  if (hit) return isolate(hit);
  try {
    const net = await fetch(req);
    if (cache && net.status === 200) cache.put(key, net.clone()).catch(() => {});
    return isolate(net);
  } catch {
    return Response.error();
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Schriften usw. normal laden
  if (url.pathname.includes('/engine/')) return e.respondWith(engineFirst(req));
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // Netzwerk zuerst: so kommt jede neue Version sofort an
      const net = await fetch(req, {cache: 'no-cache'});
      if (net.ok) cache.put(req, net.clone());
      return isolate(net);
    } catch {
      const hit = await cache.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await cache.match('index.html') : null);
      return hit ? isolate(hit) : Response.error();
    }
  })());
});

// Service worker: tiene in memoria i file dell'app, così si apre anche senza connessione.
// A ogni nuova versione cambia VERSIONE (lo fa strumenti/pacchetto-web.mjs) e i file vengono aggiornati.
const VERSIONE = "2.1.0-mxkh5lgl";
const CACHE = "linea-del-tempo-" + VERSIONE;
const FILE = [
  "./", "index.html", "stile.css", "dist/app.js", "manifest.webmanifest", "icona.png",
  "icone/icona-180.png", "icone/icona-192.png", "icone/icona-512.png", "icone/icona-maskable-512.png",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("linea-del-tempo-") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// File dell'app: prima la rete (per avere sempre l'ultima versione), poi la copia salvata se si è offline.
// Le richieste verso altri siti (Wikipedia, Commons, …) non passano di qui.
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch {
      return (await c.match(e.request, { ignoreSearch: true })) ?? (await c.match("index.html")) ?? Response.error();
    }
  })());
});

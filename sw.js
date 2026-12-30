// Service worker: l'app funziona anche offline.
// Strategia "prima la rete": se c'è connessione prende sempre i file aggiornati,
// altrimenti usa la copia salvata. Cambia VERSIONE a ogni aggiornamento.
const VERSIONE = "ricettario-v11";
const FILE = [
  "./", "index.html", "style.css", "app.js", "manifest.webmanifest",
  "data/ricette.js", "data/ingredienti.js", "data/tecniche.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSIONE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copia = res.clone();
        caches.open(VERSIONE).then((c) => c.put(e.request, copia));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});

const V = "roma2027-v1";
const FILES = ["./", "index.html", "styles.css", "app.js", "data.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fonts/manrope-latin-500-normal.woff2","fonts/manrope-latin-600-normal.woff2","fonts/manrope-latin-700-normal.woff2","fonts/manrope-latin-800-normal.woff2","img/cerradura.jpg","img/coliseo.jpg","img/comida.jpg","img/foro.jpg","img/navona.jpg","img/panteon.jpg","img/portada.jpg","img/sanpedro.jpg","img/santangelo.jpg","img/sixtina.jpg","img/spagna.jpg","img/tiberina.jpg","img/trastevere.jpg","img/trevi.jpg","img/vista-coliseo.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(V).then(ca => ca.put(e.request, c)); return res; }).catch(() => caches.match("index.html"))));
});

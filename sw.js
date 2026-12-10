const V = "roma2027-v4";
const FILES = ["./", "index.html", "styles.css", "app.js", "data.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "img/acquapaola.jpg","img/aranci.jpg","img/bocca.jpg","img/campidoglio.jpg","img/cerradura.jpg","img/coliseo.jpg","img/comida.jpg","img/coronari.jpg","img/foro.jpg","img/gianicolo.jpg","img/gueto.jpg","img/ignazio.jpg","img/margutta.jpg","img/monti.jpg","img/navona.jpg","img/palatino.jpg","img/panteon.jpg","img/pincio.jpg","img/popolo.jpg","img/portada.jpg","img/sanluigi.jpg","img/sanpedro.jpg","img/santangelo.jpg","img/sixtina.jpg","img/spagna.jpg","img/tiberina.jpg","img/trastevere.jpg","img/trevi.jpg","img/trilussa.jpg","img/vincoli.jpg","img/vista-coliseo.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Con internet: siempre la versión más nueva. Sin internet: la guardada.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ca => ca.put(e.request, c)); } return res; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});

// © 2026 Carlos Moreno Otto. Todos los derechos reservados.
// Service worker de Collage: permite usarla sin conexión.
// CACHE y PRECACHE los escribe «node herramientas/sellar.js» a partir del contenido de los archivos:
// al cambiar algo cambia el nombre de la caché y se borra la anterior.
const CACHE = "collage-2.1-d3253798";
const PRECACHE = ["./","index.html","app.css?r=ccb0ad13","js/motor.js?r=ccb0ad13","js/datos.js?r=ccb0ad13","js/dibujo.js?r=ccb0ad13","js/letras.js?r=ccb0ad13","js/editor.js?r=ccb0ad13","js/textos.js?r=ccb0ad13","js/compartir.js?r=ccb0ad13","js/pantallas.js?r=ccb0ad13","js/arranque.js?r=ccb0ad13","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","icon-152.png","icon-167.png","icon-maskable-512.png","favicon-32.png","fuentes/bricolage-800.woff2","fuentes/playfair-600.woff2","fuentes/caveat-700.woff2","fuentes/barlow-condensed-800.woff2","fuentes/special-elite-400.woff2","fuentes/montserrat-300.woff2","fuentes/montserrat-500.woff2","fuentes/montserrat-800.woff2","fuentes/alex-brush-400.woff2","fuentes/great-vibes-400.woff2","fuentes/sacramento-400.woff2","fuentes/mrs-saint-delafield-400.woff2","fuentes/caveat-brush-400.woff2","fuentes/mr-dafoe-400.woff2"];
const CRITICOS = n => n === "./" || n === "index.html" || /^(app\.css|js\/[a-z]+\.js)\?r=/.test(n);

self.addEventListener("install", e => {
  // La página y su código deben guardarse enteros o la instalación falla (y sigue la versión anterior);
  // los iconos y las fuentes son tolerantes. «reload» evita copias viejas de la caché del navegador.
  const pide = u => new Request(u, { cache: "reload" });
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    c.addAll(PRECACHE.filter(CRITICOS).map(pide)),
    ...PRECACHE.filter(n => !CRITICOS(n)).map(u => c.add(pide(u)).catch(() => {}))
  ])));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("collage-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // Comprobación de versión nueva: siempre a la red
  if (url.searchParams.has("v")) return;
  // La página: primero la red (lo último); se guarda solo si llega bien. Si la red tarda más de 3 s
  // o falla, se usa la copia guardada (así abre rápido con mala cobertura y sin conexión)
  if (req.mode === "navigate") {
    const red = fetch(req.url, { cache: "no-store", credentials: "same-origin" }).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put("index.html", cp)); }
      return r;
    });
    const tope = new Promise(res => setTimeout(() => res(null), 3000));
    e.respondWith(Promise.race([red.catch(() => null), tope])
      .then(r => r || caches.match("index.html").then(c => c || caches.match("./")).then(c => c || red)));
    e.waitUntil(red.catch(() => {}));
    return;
  }
  // Lo demás (código con «?r=huella», iconos, fuentes): primero la copia guardada y, si no está, la red.
  // Cada versión del código tiene su propia dirección, así que una copia guardada nunca queda vieja.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});

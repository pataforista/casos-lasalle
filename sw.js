/* ============================================================================
   Service Worker – PsyCase (robusto)
   - App shell: cache-first (rápido y estable)
   - Datos (/data/*): stale-while-revalidate (se actualiza sin romper)
   - Limpieza de caches: borra TODO lo que no sea el cache actual
   ============================================================================ */

   const CACHE_VERSION = "psycase-v1.17.1";
   const CACHE_NAME = `psycase-${CACHE_VERSION}`;
   
   const APP_SHELL = [
     "./",
     "./index.html",
     "./manifest.webmanifest",
     "./assets/styles.css",
   
     "./js/boot.js",
     "./js/content.js",
     "./js/economy.js",
     "./js/caseLoader.js",
     "./js/generator.js",
     "./js/game.js",
   
     "./assets/icons/icon-192.png",
     "./assets/icons/icon-512.png",
   
     "./data/manifest_v1.json",
     "./data/packs/cases_real_v1.json",

     // Nombres reales de las hojas normalizadas. Si alguna ruta de esta lista
     // no existe, cache.addAll() rechaza entera y la instalación del SW falla:
     // la app se queda sin caché offline aunque el resto sí exista.
     "./assets/sprites/aguilar_atlas.png",
     "./assets/sprites/castaneda_atlas.png",
     "./assets/sprites/celada_atlas.png",
     "./assets/sprites/ferrer_atlas.png",
     "./assets/sprites/herrera_atlas.png",
     "./assets/sprites/mendoza_atlas.png",
     "./assets/sprites/rios_atlas.png",
     "./assets/sprites/solis_atlas.png",
     "./assets/sprites/valdez_atlas.png",
     "./assets/sprites/pac1_atlas.png",
     "./assets/sprites/pac2_atlas.png",
     "./assets/sprites/pac3_atlas.png",
     "./assets/sprites/pac4_atlas.png",
     "./assets/sprites/pac5_atlas.png",

     "./assets/ui/menu_bg.png",
     "./assets/ui/modal_pase_visita.png",
     "./assets/ui/modal_ronda_relampago.png",
     "./assets/ui/modal_fin_guardia.png",
     "./assets/ui/modal_repaso.png",
     "./assets/ui/icon_guardia.png",
     "./assets/ui/icon_estudio.png",
     "./assets/ui/icon_monedas.png",
     "./assets/ui/icon_vidas.png",
     "./assets/ui/icon_pista.png",
     "./assets/ui/icon_tiempo.png",
     "./assets/ui/icon_logros.png",
     "./assets/ui/icon_repaso.png"
   ];
   
   /* ----------------------------- INSTALL ----------------------------- */
   self.addEventListener("install", (event) => {
     event.waitUntil(
       caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
     );
     self.skipWaiting();
   });

   /* ----------------------------- MESSAGE ----------------------------- */
   self.addEventListener("message", (event) => {
     if (event.data && event.data.type === "SKIP_WAITING") {
       self.skipWaiting();
     }
   });
   
   /* ----------------------------- ACTIVATE ---------------------------- */
   self.addEventListener("activate", (event) => {
     event.waitUntil(
       caches.keys().then((keys) =>
         Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
       )
     );
     self.clients.claim();
   });
   
   /* -------------------------- ESTRATEGIAS ---------------------------- */
   // Las peticiones cross-origin sin CORS (CSS/fuentes de Google Fonts) devuelven
   // respuestas opacas con ok === false; hay que aceptarlas o nunca se cachean.
   function isCacheable(res) {
     return res.ok || res.type === "opaque";
   }

   async function cacheFirst(request) {
     const cache = await caches.open(CACHE_NAME);
     // Las navegaciones ignoran la query (?utm=…, ?source=pwa): si no, una URL
     // con parámetros no encontraba "./" en caché y fallaba offline.
     const isNav = request.mode === "navigate";
     const cached = await cache.match(request, { ignoreSearch: isNav });
     if (cached) return cached;

     if (isNav) {
       try {
         return await fetch(request);
       } catch {
         // Sin red y sin coincidencia exacta: servir la app shell.
         return (await cache.match("./index.html")) || (await cache.match("./"));
       }
     }

     const network = await fetch(request);
     if (isCacheable(network)) cache.put(request, network.clone());
     return network;
   }

   async function staleWhileRevalidate(request) {
     const cache = await caches.open(CACHE_NAME);
     const cached = await cache.match(request);

     const networkPromise = fetch(request)
       .then((res) => {
         if (isCacheable(res)) cache.put(request, res.clone());
         return res;
       })
       .catch(() => cached);

     return cached || networkPromise;
   }
   
   /* ------------------------------ FETCH ------------------------------ */
   self.addEventListener("fetch", (event) => {
     const req = event.request;
   
     if (req.method !== "GET") return;
   
     const url = new URL(req.url);
   
     // 1) Todo lo que esté en /data/ (manifest + packs + jsons)
    if (url.pathname.includes("/data/")) {
      event.respondWith(staleWhileRevalidate(req));
      return;
    }

    // 2) CDN Externos (fuentes) para soporte offline real
    const EXTERNAL_WHITELIST = [
      "fonts.googleapis.com",
      "fonts.gstatic.com"
    ];
    if (EXTERNAL_WHITELIST.includes(url.hostname)) {
      event.respondWith(staleWhileRevalidate(req));
      return;
    }

    // 3) App shell y estáticos locales
    if (url.origin === self.location.origin) {
      event.respondWith(cacheFirst(req));
    }
   });
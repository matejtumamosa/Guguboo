/*
 * Prototyp Master 4.10 – pomocník (service worker) len pre skúšobnú stránku kalendára.
 * Rozsah len tento priečinok (prototyp-kalendar/), appku ani jej service worker neovplyvní.
 * Súbor kalendar.ics vytvorí stránka v telefóne (Cache API) a pomocník ho vráti ako „text/calendar“ – bez servera.
 */
const STORE = "guguboo-m-proto-kalendar";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.endsWith("/prototyp-kalendar/kalendar.ics")) return;
  event.respondWith(caches.open(STORE)
    .then(cache => cache.match(url.origin + url.pathname))
    .then(hit => hit || new Response("Kalendár ešte nie je pripravený – vráť sa a ťukni znova.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } })));
});

/* Serenity service worker — hybrid online/offline
   • Shell files: network-first (5s), cache fallback → you always get fresh code when online,
     and a complete copy when offline.
   • Same-origin assets: stale-while-revalidate.
   • Public extras (zenquotes / open-meteo): cache-first so they still work without signal. */
const SHELL = "serenity-shell-v3";
const LIVE  = "serenity-live-v3";
const SHELL_FILES = [
  "./", "./index.html", "./css/styles.css", "./js/app.js",
  "./manifest.webmanifest", "./icon.svg", "./wisdom.json"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(SHELL).then(c => c.addAll(SHELL_FILES).catch(() => {}))
  );
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(k => k !== SHELL && k !== LIVE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", e => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* public extras → network with cache fallback (they're allowed to be stale offline) */
  if (url.origin !== self.location.origin) {
    if (!/zenquotes\.io|open-meteo\.com/.test(url.hostname)) return;
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const c = await caches.open(LIVE);
        c.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        const hit = await caches.match(req);
        return hit || Response.error();
      }
    })());
    return;
  }

  /* navigations (the app itself) → network-first, offline fallback to cached shell */
  if (req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname)) {
    e.respondWith((async () => {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 5000);
        const net = await fetch(req, {signal: ctrl.signal});
        clearTimeout(t);
        const c = await caches.open(SHELL);
        c.put("./index.html", net.clone());
        return net;
      } catch (err) {
        const c = await caches.open(SHELL);
        return (await c.match("./index.html")) || (await c.match("./")) || Response.error();
      }
    })());
    return;
  }

  /* same-origin assets → stale-while-revalidate */
  e.respondWith((async () => {
    const c = await caches.open(SHELL);
    const hit = await c.match(req);
    const bg = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => {});
    return hit || bg || Response.error();
  })());
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then(list => {
    if (list.length) return list[0].focus();
    return self.clients.openWindow("./");
  })());
});

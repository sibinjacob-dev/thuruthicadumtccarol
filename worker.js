const prefix = "carol-" + self.registration.scope + "-";
const key = prefix + version;
self.oninstall = (e) =>
  e.waitUntil(caches.open(key).then((c) => c.addAll(files)));
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== key) await caches.delete(name);
      await self.clients.claim();
    })(),
  );
self.onfetch = (e) => {
  const url = e.request.url;
  if (!url.startsWith(self.registration.scope) || e.request.method !== "GET")
    return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(key);
      if (e.request.mode === "navigate") {
        try {
          return await fetch(e.request, { cache: "no-cache" }).then((r) => {
            if (!r.ok) throw Error();
            return r;
          });
        } catch {
          return cache.match("index.html");
        }
      }
      return (
        (await cache.match(e.request, { ignoreVary: true })) || fetch(e.request)
      );
    })(),
  );
};

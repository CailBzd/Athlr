const CACHE_NAME = "athlr-v1";
const STATIC_ASSETS = ["/", "/feed", "/events", "/offline.html"];

// Install — pre-cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch — network first, fallback to cache
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Skip non-GET and chrome-extension requests
  if (request.method !== "GET" || request.url.startsWith("chrome-extension")) return;

  // API routes — network only
  if (request.url.includes("/api/")) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached ?? caches.match("/offline.html")))
  );
});

// Push notifications
self.addEventListener("push", (event) => {
  const data = event.data?.json() ?? {};
  event.waitUntil(
    self.registration.showNotification(data.title ?? "Athlr", {
      body: data.body ?? "",
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-72.png",
      data: data.data,
      vibrate: [200, 100, 200],
    })
  );
});

// Notification click
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url ?? "/feed";
  event.waitUntil(
    clients
      .matchAll({ type: "window" })
      .then((clientList) => {
        const existing = clientList.find((c) => c.focus);
        if (existing) {
          existing.focus();
          existing.navigate(targetUrl);
        } else {
          clients.openWindow(targetUrl);
        }
      })
  );
});

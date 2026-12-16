function appUrl(value) {
  const origin = self.location.origin;
  try {
    const url = new URL(typeof value === 'string' ? value : '/', origin);
    if (url.origin === origin && !url.username && !url.password) return url.href;
  } catch {}
  return new URL('/', origin).href;
}

self.addEventListener('push', (event) => {
  let payload = {};
  try { payload = event.data?.json() ?? {}; } catch {}
  if (typeof payload !== 'object') payload = {};

  const title = payload.title || 'Nosso Cantinho';
  const options = {
    body: payload.body || 'Um lembrete carinhoso para cuidar de você.',
    icon: '/icons/brief-192.png',
    badge: '/icons/badge-72.svg',
    tag: payload.tag || 'nosso-cantinho',
    renotify: false,
    data: { url: payload.url || '/' },
    vibrate: [80, 40, 80],
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = appUrl(event.notification.data?.url);
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const existing = windows.find(client => {
      try { return new URL(client.url).origin === self.location.origin; } catch { return false; }
    });
    if (existing) {
      try {
        if (appUrl(existing.url) === target) { await existing.focus(); return; }
        await existing.focus();
        if ('navigate' in existing && await existing.navigate(target)) return;
      } catch {}
    }
    await self.clients.openWindow(target);
  })());
});

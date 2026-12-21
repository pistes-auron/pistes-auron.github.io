// Service des pistes Auron : notifications (aucune mise en cache)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = {body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'Service des pistes Auron', {
    body: d.body || '', icon: 'icone-192.png', badge: 'icone-192.png', tag: d.tag || 'resas', renotify: true, data: {url: './'}}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    for (const c of list) if ('focus' in c) { c.postMessage({go: 'clubs'}); return c.focus(); }
    return self.clients.openWindow('./?page=clubs');
  }));
});

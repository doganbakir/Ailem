self.addEventListener('push', e => {
  const v = e.data.json();
  e.waitUntil(self.registration.showNotification(v.baslik, { body:v.metin, icon:'simge.png', vibrate:[300,100,300] }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type:'window' }).then(l => l[0] ? l[0].focus() : clients.openWindow('./')));
});

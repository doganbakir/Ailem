self.addEventListener('push', e => {
  const v = e.data.json(), arama = v.tip === 'arama';
  e.waitUntil((async () => {
    const pencereler = await clients.matchAll({ type:'window', includeUncontrolled:true });
    if (!arama && pencereler.some(c => c.focused)) return;
    const s = { body:v.metin, icon:'simge.png', badge:'simge.png', tag:arama ? 'arama' : 'sohbet-' + (v.sohbet || v.tip), renotify:true, requireInteraction:arama, data:v };
    if (v.titresim !== false) s.vibrate = arama ? [600, 300, 600, 300, 600, 300, 600] : [300, 100, 300];
    s.silent = v.ses === false && v.titresim === false;
    await self.registration.showNotification(v.baslik, s);
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const v = e.notification.data || {};
  e.waitUntil(clients.matchAll({ type:'window', includeUncontrolled:true }).then(l => {
    if (l[0]) { l[0].postMessage({ tip:v.tip, sohbet:v.sohbet }); return l[0].focus(); }
    return clients.openWindow('./?' + (v.tip === 'arama' ? 'arama=1' : 'a=1'));
  }));
});

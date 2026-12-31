// Only handles notifications; it caches nothing, so updates reach players as before.
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Bondam Run',{body:'⚔️ A friend dared you! Can you beat them?',icon:'img/favicon.png',tag:'dare'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{const w=l.find(c=>c.url.startsWith(registration.scope));return w?w.focus():clients.openWindow('./')}))});

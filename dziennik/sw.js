const C='minerva-7.1.0-1',F=['./','index.html','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// tylko pliki aplikacji; dane z Supabase nigdy nie trafiają do pamięci podręcznej
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{d={body:e.data&&e.data.text()}}
e.waitUntil(self.registration.showNotification(d.title||'Dziennik - Minerva',{body:d.body||'',icon:'icons/icon-192.png',badge:'icons/badge-96.png',data:d.url||'./'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data,self.registration.scope);
e.waitUntil(clients.openWindow(u.origin===location.origin?u.href:self.registration.scope))});

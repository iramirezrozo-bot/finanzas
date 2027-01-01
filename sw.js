// Guarda la app para abrirla sin internet y abre la app al tocar un aviso.
const C='a-mi-ritmo-F';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icono-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const propio=u.origin===location.origin&&!u.pathname.startsWith('/__/'),lib=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');
  if(e.request.method!=='GET'||!(propio||lib))return;
  if(u.pathname.endsWith('/voz.json')){e.respondWith(caches.match(e.request).then(g=>g||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r})));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
self.addEventListener('push',e=>{
  let d={};try{const j=e.data.json();d=j.data||j}catch{}
  e.waitUntil(self.registration.showNotification(d.a||'A mi ritmo',{body:d.b||'',tag:d.i||'aviso',icon:'icono-192.png',data:{u:d.u||'hoy'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();const u=e.notification.data?.u||'hoy';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l[0]){l[0].postMessage({ir:u});return l[0].focus()}return clients.openWindow('./#'+u)}));
});

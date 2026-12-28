const C='glowup-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// network first so updates arrive, saved copy when offline
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,copy));return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});

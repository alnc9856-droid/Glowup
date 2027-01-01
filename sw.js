const C='glowup-v3';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// newest version when the network answers quickly, saved copy when it is slow or offline
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque'){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit?Promise.race([net.catch(()=>hit),new Promise(res=>setTimeout(()=>res(hit),2500))]):net));
});

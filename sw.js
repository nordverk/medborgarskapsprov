const C='medborgare-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('/medborgarskapsprov/')).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r&&r.ok&&new URL(e.request.url).origin===location.origin){
      const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));
    }
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('/medborgarskapsprov/'))));
});

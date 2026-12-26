self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open('cluster').then(async c=>{
    try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}
    catch(err){return await c.match(e.request)||Response.error()}
  }));
});
self.addEventListener('install',e=>e.waitUntil(caches.open('cluster').then(c=>c.addAll(['./','manifest.json','icon-192.png']))));

// Network first, cached copy when offline
self.addEventListener('install',e=>e.waitUntil(caches.open('onz').then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png']))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('onz').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});

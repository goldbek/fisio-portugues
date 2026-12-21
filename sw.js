const key='fisio-v1', paths=['./','./poses.png','./icon.png','./app.webmanifest'].map(x=>new URL(x,self.location).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
if(!paths.includes(e.request.url)||e.request.method!=='GET')return
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))})

const key='fisio-25-v2', urls=['./','./index.html','./app.js','./visual.js','./lessons.js','./poses.png','./icon.png','./app.webmanifest','./c.png','./m.png','./o.png','./s.png'].map(x=>new URL(x,self.location).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return
 e.respondWith(fetch(e.request).then(async r=>{if(r.ok)try{await (await caches.open(key)).put(e.request,r.clone())}catch{}return r}).catch(async()=> (await caches.open(key)).match(e.request)))
})

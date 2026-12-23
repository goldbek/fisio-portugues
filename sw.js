const key='fisio-30-v1', urls=['./','./index.html','./app.js','./visual.js','./lessons.js','./poses.png','./icon.png','./app.webmanifest','./c.png','./m.png','./o.png','./s.png','./v.webp'].map(x=>new URL(x,self.location).href)
const current=url=>url.endsWith('.js')?url+'?v=30-1':url
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await Promise.all(urls.map(async url=>{
  const res=await fetch(current(url),{cache:'reload'})
  if(!res.ok)throw Error('Missing course resource')
  await cache.put(url,res)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=e.request.url
 if(e.request.method!=='GET'||!urls.includes(url))return
 e.respondWith((async()=>{
  const cache=await caches.open(key)
  if(/\.(png|webp)$/.test(url)){const img=await cache.match(url);if(img)return img}
  try{
   const res=await fetch(current(url),{cache:'no-cache'})
   if(res.ok){try{await cache.put(url,res.clone())}catch{}return res}
   return (await cache.match(url))||res
  }catch{return (await cache.match(url))||Response.error()}
 })())
})

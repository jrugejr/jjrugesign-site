const version='sign-wars-shell-7'
const assets=['./','./index.html','./manifest.webmanifest','./art.js','./game.js','./ui.js','./offline.js','./sign-v6-192.png','./sign-v6-512.png','./BarlowCondensed_700Bold.ttf','./DMMono_400Regular.ttf']
const urls=new Set(assets.map(path=>new URL(path,self.registration.scope).href))
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets.map(path=>new Request(path,{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('sign-wars-shell-')&&name!==version)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 if(event.request.method==='GET'&&urls.has(url.href))event.respondWith(caches.open(version).then(async cache=>await cache.match(url.href)||fetch(event.request)))
})

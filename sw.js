// On HTTPS or localhost, remember previously visited pages and photos.
// Videos stream on demand and stay out of the browser cache managed here.
const prefix='creature-protocol-'
const version=prefix+'12'
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(cache=>cache.addAll([
   './','./index.html','./style.css?v=12','./app.js?v=12','./reading.js?v=12','./photos.js','./rescues.js','./icons.js','./week.js','./creatures.js','./world.js','./lessons.js','./effects.js','./quests.js','./habitats.js','./models.js','./assets/three.min.js',
   './assets/fredoka.woff2','./assets/nunito.woff2','./assets/paw.svg','./assets/contours.svg',
   './assets/photos/ranger.webp','./assets/photos/octopus.webp','./assets/axolotl-search.png'
 ].map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
 const req=event.request
 const url=new URL(req.url)
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||url.pathname.endsWith('.mp4')||req.headers.has('range'))return
 // Revalidate the page and its code even during the host's cache lifetime.
 const navigation=req.mode==='navigate'
 const refresh=navigation||req.destination==='script'||req.destination==='style'
 event.respondWith(fetch(req,refresh?{cache:'no-cache'}:{}).then(res=>{
   if(res.ok&&res.status===200){
     const copy=res.clone()
     caches.open(version).then(cache=>cache.put(req,copy)).catch(()=>{})
   }
   return res
 }).catch(()=>caches.match(req,{ignoreSearch:navigation})))
})

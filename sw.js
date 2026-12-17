const ROOT=self.registration.scope,SHELL='school-hub-1b0ad8d3ec083821b2'
const files=["awards.json","offline/code-hashes.json","index.html","game.html","portal.html","hub.js","hub.css","catalog.json","map.webp","five.webp","six.webp","chick.webp","panda.webp","icon.png","manifest.webmanifest","unpack.js","icon-512.png","badge-1.webp","badge-2.webp","badge-3.webp","badge-4.webp","badge-5.webp","badge-6.webp","badge-7.webp","badge-8.webp","badge-9.webp","badge-10.webp","badge-11.webp","badge-12.webp","badge-13.webp","badge-14.webp","badge-15.webp","awards.webp"]
const shell=new Set(files.map(p=>new URL(p,ROOT).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(SHELL)
 await cache.addAll([...shell].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const c of await caches.keys())if(c.startsWith('school-hub-')&&c!==SHELL)await caches.delete(c)
})()))
const db=new Promise((ok,fail)=>{
 const r=indexedDB.open('igra-school-packs-v1',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('packs')
 r.onsuccess=()=>ok(r.result)
 r.onerror=()=>fail(r.error)
})
async function get(k){
 const r=(await db).transaction('packs').objectStore('packs').get(k)
 return new Promise((ok,fail)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)})
}
const mime={webp:'image/webp',png:'image/png',jpg:'image/jpeg',mp3:'audio/mpeg',wav:'audio/wav',css:'text/css',js:'text/javascript',json:'application/json',html:'text/html',woff2:'font/woff2',woff:'font/woff',ttf:'font/ttf',svg:'image/svg+xml'}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin)return
 u.search='';u.hash=''
 if(u.href.startsWith(ROOT+'packs/'))return
 e.respondWith((async()=>{
  if(u.href===ROOT||shell.has(u.href)&&(!u.pathname.endsWith('.webp')||r.referrer.includes('game.html')||r.referrer===ROOT||!r.referrer.match(/play-[56]\.html/)))return (await caches.open(SHELL)).match(u.href===ROOT?ROOT+'index.html':u.href)
  const client=e.clientId?await self.clients.get(e.clientId):null
  const grade=(r.mode==='navigate'?u.href:client?.url||r.referrer).match(/\/play-([56])\.html(?:$|[?#])/i)?.[1]
  if(!grade)return fetch(r)
  const version=await get('ready:'+grade)
  if(!version)return Response.redirect(ROOT+'game.html')
  const key=grade+'/'+version+'/assets/'+decodeURIComponent(u.href.startsWith(ROOT)?u.href.slice(ROOT.length):u.pathname.slice(1))
  let b=await get(key),ext=key.split('.').pop()
  if(!b){
   const prior=await get('parent:'+grade+':'+version)
   if(prior){
    const old=key.replace('/'+version+'/','/'+prior+'/')
    b=await get(old)
    if(!b&&['png','jpg'].includes(ext)){b=await get(old+'.webp');ext='webp'}
   }
  }
  if(!b&&['png','jpg'].includes(ext)){b=await get(key+'.webp');ext='webp'}
  if(!b)return new Response('Нет такого файла',{status:404})
  const range=r.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
  const headers={'Content-Type':mime[ext]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-store'}
  if(range){
   const start=+range[1],end=range[2]?Math.min(+range[2],b.length-1):b.length-1
   if(start>end)return new Response(null,{status:416})
   headers['Content-Range']='bytes '+start+'-'+end+'/'+b.length
   headers['Content-Length']=String(end-start+1)
   return new Response(b.slice(start,end+1),{status:206,headers})
  }
  headers['Content-Length']=String(b.length)
  return new Response(b,{headers})
 })())
})


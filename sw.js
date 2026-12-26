// Offline rejim. Kod uchun avval tarmoq, internet bo'lmasa kesh; shrift va three.js uchun avval kesh.
const NAME='pour-play-1',CORE=['./','style.css','lang.js','scene.js','bags.js','recipe.js','script.js','vendor/three.min.js','manifest.webmanifest','icons/icon.svg','fonts/figtree-latin.woff2','fonts/figtree-latin-ext.woff2','fonts/gloock-latin.woff2','fonts/spicy-rice-latin.woff2','fonts/spicy-rice-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pour-play-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const keep=x=>{if(x.ok&&x.status===200){const c=x.clone();e.waitUntil(caches.open(NAME).then(k=>k.put(r.mode==='navigate'?'./':r,c)))}return x};
 if(/\/(fonts|vendor|icons)\//.test(u.pathname))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(keep)));
 else e.respondWith(fetch(r).then(keep).catch(async()=>(await caches.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}))||Response.error()));
});

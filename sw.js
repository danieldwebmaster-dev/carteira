/* Guarda só os arquivos do app, para abrir sem internet. Busca a versão nova primeiro. */
const C='carteira-dftv-v1',L=['./','app.js','local.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png','icone-mascara.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('carteira-dftv-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const k=e.request.mode==='navigate'?new URL('./',self.registration.scope).href:e.request;
  const velho=()=>caches.match(k,{ignoreSearch:true});
  const novo=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r});
  e.respondWith(Promise.race([novo,new Promise((_,n)=>setTimeout(n,3000,'demora'))]).catch(async()=>await velho()||novo));
});

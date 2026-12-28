// 断网也能打开：先用手机里存的，同时在后台取新的，下次打开就是新版
const V='majiang-read';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','icon.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request.mode==='navigate'?new Request('./?t='+Date.now(),{cache:'no-store'}):e.request).then(async r=>{if(r.ok)await(await caches.open(V)).put(key,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(V).then(c=>c.match(key)).then(hit=>hit||net));
});

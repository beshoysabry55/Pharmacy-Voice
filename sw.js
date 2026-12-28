const C='nq2';
const CORE=['./index.html','./config.js','./manifest.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// افتح من النسخة المحفوظة فورًا، وحدّثها في الخلفية للمرة الجاية
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const ok=u.origin===location.origin||['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname);
  if(e.request.method!=='GET'||!ok)return;
  const key=e.request.mode==='navigate'?'./index.html':e.request;
  const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque'){const c=await caches.open(C);await c.put(key,r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(key).then(hit=>hit||net));
});

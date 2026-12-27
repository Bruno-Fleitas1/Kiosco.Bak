const C='precios-v2';
const ARCHIVOS=['./','index.html','config.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js','https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARCHIVOS)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=e.request.url, propio=u.startsWith(self.registration.scope);
  if(e.request.method!=='GET'||(!propio&&!ARCHIVOS.includes(u)))return;
  const red=()=>fetch(e.request).then(r=>{if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia))}return r});
  e.respondWith(propio?red().catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(r=>r||red()));
});

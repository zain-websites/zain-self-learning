const C='zain-v4';
const F=['.','index.html','styles.css?v=4','app.js?v=4','photo.jpg','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const fresh=/(\.html|\.js|\.css)$/.test(url.pathname)||url.pathname.endsWith('/');
  e.respondWith(
    fetch(e.request,fresh?{cache:'no-store'}:undefined)
      .then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;})
      .catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html')))
  );
});

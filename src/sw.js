// Permite jugar sin internet. Generado por armar.mjs desde src/sw.js.
const V='exploradores-__VERSION__',BASE=['./','manifest.webmanifest','icono-180.png','icono-192.png',...__AUDIOS__];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('exploradores-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const guarda=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x};
 // La página: primero internet, para recibir novedades. Lo demás: primero lo guardado.
 if(r.mode=='navigate')e.respondWith(fetch(r).then(guarda).catch(()=>caches.match(r).then(x=>x||caches.match('./'))));
 else if(r.url.startsWith(self.registration.scope)||/fonts\.(googleapis|gstatic)\.com/.test(r.url))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(guarda)))});

// Permite jugar sin internet. Generado por armar.mjs desde src/sw.js.
const V='exploradores-67d74a51bd',BASE=['./','manifest.webmanifest','icono-180.png','icono-192.png',...["audio/bien1.mp3","audio/bien2.mp3","audio/bien3.mp3","audio/bien4.mp3","audio/casi.mp3","audio/comparte.mp3","audio/dia.mp3","audio/div.mp3","audio/eco.mp3","audio/ejemplo.mp3","audio/estampa.mp3","audio/exa.mp3","audio/fin.mp3","audio/fra.mp3","audio/geo.mp3","audio/hola.mp3","audio/lec.mp3","audio/lec0.mp3","audio/lec1.mp3","audio/lec2.mp3","audio/lec3.mp3","audio/lec4.mp3","audio/lec5.mp3","audio/logro.mp3","audio/may.mp3","audio/mul.mp3","audio/no.mp3","audio/num.mp3","audio/ok.mp3","audio/pal.mp3","audio/tres.mp3"]];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('exploradores-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const guarda=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x};
 // La página: primero internet, para recibir novedades. Lo demás: primero lo guardado.
 if(r.mode=='navigate')e.respondWith(fetch(r).then(guarda).catch(()=>caches.match(r).then(x=>x||caches.match('./'))));
 else if(r.url.startsWith(self.registration.scope)||/fonts\.(googleapis|gstatic)\.com/.test(r.url))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(guarda)))});

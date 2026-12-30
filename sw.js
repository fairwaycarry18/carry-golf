// 整个网页存进手机，没信号也能开。先用存好的，有网时在后台换新版，下次打开生效。
const C='gps-a909020829',F=['./','manifest.webmanifest','icon.png','app.bin'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gps-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;e.respondWith(caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});

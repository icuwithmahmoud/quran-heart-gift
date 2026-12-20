const C="quran-heart-v1";const A=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(cs=>{for(const c of cs){if("focus" in c)return c.focus()}return clients.openWindow("./?reminder=1")}))});
self.addEventListener("periodicsync",e=>{if(e.tag==="wird-reminder")e.waitUntil(self.registration.showNotification("يلا وانجز وردك، أثابك الله 🌿",{body:"وردك اليومي مستنيك، افتح وكمل رحلتك مع القرآن.",icon:"icon-192.png",dir:"rtl",lang:"ar"}))});

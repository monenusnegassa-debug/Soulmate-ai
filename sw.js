const CACHE='soulmate-ai-v1';
const FILES=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).pathname.endsWith('/api/chat'))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});

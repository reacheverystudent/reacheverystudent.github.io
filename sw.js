const V='reach-b06bd7045b',F=["./", "app.js", "armstrong.js", "art.js", "campus.js", "conv.js", "data.js", "fonts/figtree.woff2", "fonts/fonts.css", "fonts/pixelifysans.woff2", "game.js", "halls.js", "icons/180.png", "icons/192.png", "icons/512.png", "icons/mask.png", "index.html", "manifest.webmanifest", "model.js", "sound.js", "style.css", "talk.js", "wbs.js", "year.js", "years.js"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('reach-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Newest first, saved copy when offline. A slow connection gets the saved copy after 4 seconds.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const old=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
  e.respondWith((async()=>{const c=await old();const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r});if(!c)return net;net.catch(()=>{});return Promise.race([net.then(r=>r.ok?r:c).catch(()=>c),new Promise(r=>setTimeout(()=>r(c),4000))])})())});

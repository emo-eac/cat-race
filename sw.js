// Cat Race offline cache. Bump V when the app changes.
const V='catrace-v34',TILES='catrace-tiles';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png',
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
const TILE_HOSTS=['tile.openstreetmap.org','tiles.openseamap.org','server.arcgisonline.com'];
const LIVE_HOSTS=['api.open-meteo.com','marine-api.open-meteo.com','overpass-api.de'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let trimming=false;
async function trimTiles(){if(trimming)return;trimming=true;try{const c=await caches.open(TILES),ks=await c.keys();
  for(let i=0;i<ks.length-3000;i++)await c.delete(ks[i])}finally{trimming=false}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(LIVE_HOSTS.includes(u.hostname))return;
  // map tiles: cache first, so the race area works with weak or no signal once viewed at the dock
  if(TILE_HOSTS.some(h=>u.hostname.endsWith(h))){e.respondWith(caches.open(TILES).then(async c=>{const hit=await c.match(r);if(hit)return hit;
    const res=await fetch(r);if(res.ok){c.put(r,res.clone());if(Math.random()<0.02)trimTiles()}return res}));return}
  // the app itself: newest from the network when there is signal (4 s limit), the saved copy when there is not
  if(u.origin===location.origin){e.respondWith(caches.open(V).then(async c=>{
    // the page itself skips GitHub's 10-minute CDN cache with a one-off query, so a new version arrives at once
    const page=r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname),src=page?u.pathname+'?fresh='+Date.now():r;
    const net=fetch(src,{cache:'no-store'}).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    const late=new Promise(ok=>setTimeout(ok,4000));
    try{const res=await Promise.race([net,late.then(()=>null)]);if(res)return res}catch(err){}
    return (await c.match(r,{ignoreSearch:true}))||net}));return}
  // map library and fonts: saved copy first, they never change
  e.respondWith(caches.open(V).then(async c=>(await c.match(r))||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res})))});

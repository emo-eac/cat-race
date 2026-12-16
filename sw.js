// Cat Race offline cache. Bump V when index.html changes so phones pick up the new version.
const V='catrace-v15',TILES='catrace-tiles';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png',
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js','https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
const TILE_HOSTS=['tile.openstreetmap.org','tiles.openseamap.org','server.arcgisonline.com'];
const LIVE_HOSTS=['api.open-meteo.com','marine-api.open-meteo.com','overpass-api.de'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let trimming=false;
async function trimTiles(){if(trimming)return;trimming=true;try{const c=await caches.open(TILES),ks=await c.keys();
  // keep the most recent 3000 tiles (roughly 50 MB): enough for the race area at several zooms
  for(let i=0;i<ks.length-3000;i++)await c.delete(ks[i])}finally{trimming=false}}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // forecasts and buoys must be fresh: always from the network
  if(LIVE_HOSTS.includes(u.hostname))return;
  // map tiles: cache first, so the race area works with weak or no signal once viewed at the dock
  if(TILE_HOSTS.some(h=>u.hostname.endsWith(h))){e.respondWith(caches.open(TILES).then(async c=>{const hit=await c.match(r);if(hit)return hit;
    const res=await fetch(r);if(res.ok){c.put(r,res.clone());if(Math.random()<0.02)trimTiles()}return res}));return}
  // app files and fonts: serve the cached copy at once, refresh it in the background
  e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
    return hit||net}))});

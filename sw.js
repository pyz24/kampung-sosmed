// Simpanan di HP: file kampung yang sudah pernah diunduh tidak diunduh lagi sampai isinya berubah
const N='kampung-1',boleh=u=>u.origin===location.origin&&(/^\?[va]=[0-9a-f]{8}$/.test(u.search)&&/\.(js|webp|kps|bin)$/.test(u.pathname)||/\/three\.(core|module)\.min\.js$/.test(u.pathname)&&!u.search);
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(!boleh(u))return;
 e.respondWith((async()=>{let c=null;try{c=await caches.open(N);const a=await c.match(u.href);if(a)return a}catch{c=null}
  const r=await fetch(q);if(c&&r.ok&&r.status===200&&r.type==='basic'){const s=r.clone();e.waitUntil((async()=>{try{for(const k of await c.keys()){const v=new URL(k.url);if(v.pathname===u.pathname&&v.search!==u.search)await c.delete(k)}await c.put(u.href,s)}catch{}})())}return r})())});

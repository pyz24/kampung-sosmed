import {DurableObject} from 'cloudflare:workers';
import {Kampung,DETAK} from './dunia.js';
// Alamat dan kunci publik Supabase, sama dengan yang ada di halaman game
const U='https://yqxaodeylssumlqkfhpy.supabase.co',K='sb_publishable_DNvdwVukSzWMjLNwLyPJEQ_72bgbd8z',ASAL=['https://kampung-sosmed.noorpyz.cv'];
// token login dicek ke Supabase, tidak disimpan dan tidak dicatat
const siapa=async t=>{if(typeof t!=='string'||t.length>14000)return '';try{const r=await fetch(U+'/auth/v1/user',{headers:{apikey:K,Authorization:'Bearer '+t}});return r.ok?(await r.json()).id||'':''}catch{return ''}};
export class Dunia extends DurableObject{
 constructor(c,e){super(c,e);this.k=new Kampung;this.jam=null}
 async fetch(){const[a,s]=Object.values(new WebSocketPair);s.accept();let id='',cek=false;const buang=setTimeout(()=>{if(!id)s.close(4003,'lama')},12000);
  s.addEventListener('message',async e=>{if(typeof e.data!=='string'||e.data.length>60000)return s.close(4004,'besar');let d;try{d=JSON.parse(e.data)}catch{return}
   if(id)return this.k.pesan(id,d);if(cek)return;cek=true;const uid=await siapa(d.a);if(!uid)return s.close(4005,'masuk dulu');const g=this.k.masuk(s,d.i,uid);if(g)return s.close(4006,g);id=d.i;clearTimeout(buang);s.send('{"ok":1}');this.jam??=setInterval(()=>{if(!this.k.detak()){clearInterval(this.jam);this.jam=null}},DETAK)});
  const tutup=()=>{clearTimeout(buang);this.k.keluar(s)};s.addEventListener('close',tutup);s.addEventListener('error',tutup);return new Response(null,{status:101,webSocket:a})}
}
export default{async fetch(q,env){const u=new URL(q.url);if(u.pathname!=='/dunia')return new Response('Kampung SOSMED');if(q.headers.get('Upgrade')!=='websocket')return new Response('butuh websocket',{status:426});if(!ASAL.includes(q.headers.get('Origin')||''))return new Response('asal tidak dikenal',{status:403});return env.DUNIA.get(env.DUNIA.idFromName('kampung-se'),{locationHint:'apac-se'}).fetch(q)}};

// Main bareng. Kampung umum: satu dunia untuk semua, posisi dititipkan dan diambil lewat kampung_dunia (tidak memakai jatah pesan Realtime).
// Jalur utamanya server Cloudflare (folder server). Kalau tidak bisa dihubungi, otomatis lewat kampung_dunia di Supabase.
// Ruang teman (pakai kode) tetap lewat Supabase Realtime karena mic-nya bisa butuh jalur server.
// Yang dikirim nama karakter, baju, posisi, sapaan, like, dan chat yang sudah disaring.
import {PILIHAN,AWAL,rambutBaru} from './tokoh.js?v=125ba333';
import {saring} from './obrolan.js?v=125ba333';
import {AKSI} from './aksi.js?v=125ba333';
import {sahBk,sahVp} from './kunci.js?v=125ba333';
const KX={kty:'EC',crv:'P-256',x:'Ayq03ooOCAk8KqXXhk4gbZdpjx8IDjJrcebLyUaY7Jw',y:'I9vRgSSY92xDUBObQilXyqnwxicgUIvnsbqPHBSAXMI'},AL={name:'ECDSA',namedCurve:'P-256'},SG={name:'ECDSA',hash:'SHA-256'},isi=id=>new TextEncoder().encode('kampung|'+id);
// jabatan kepala desa hanya sah kalau ditandatangani kunci milik pemilik kampung
export const tandaKades=async(d,id)=>btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign(SG,await crypto.subtle.importKey('jwk',{...KX,d},AL,false,['sign']),isi(id)))));
export const sahKades=async(k,id)=>{try{return await crypto.subtle.verify(SG,await crypto.subtle.importKey('jwk',KX,AL,false,['verify']),Uint8Array.from(atob(k),c=>c.charCodeAt(0)),isi(id))}catch{return false}};
const ALAMAT='https://yqxaodeylssumlqkfhpy.supabase.co/realtime/v1/websocket?apikey=sb_publishable_DNvdwVukSzWMjLNwLyPJEQ_72bgbd8z&vsn=1.0.0';
export const SAPAAN=['Halo!','Salam kenal','Ayo ke warung','Ayo ke taman','Bajumu bagus','Semangat kerja','Terima kasih','Dadah','Joget yuk!','Lomba ke menara!'];
// jumlah nomor aksi yang diterima dari pemain lain, lihat aksi.js
const NA=AKSI.length;
export const USAHA=['kafe','angkringan','showroom'];
// posisi orang berjalan cukup teliti 10 cm, yang duduk 2 cm. Angkanya jadi pendek dan hemat kuota
const bulat=q=>q.map((v,i)=>{const k=q[5]||i===2?50:10;return Math.round(v*k)/k}),RAMAL=1.6,DUNIA='dunia',AWAN='wss://kampung-dunia.afiszee.workers.dev/dunia',PEC=[5000,10000,20000,50000,100000],acak=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>'abcdefghijkmnpqrstuvwxyz23456789'[b%32]).join('');
// nama: huruf dan spasi saja, supaya nomor telepon dan alamat web tidak bisa dititipkan
const KASAR=/anj(i|e)ng|bangsat|kontol|memek|ngentot|jancok|babi|tolol|goblok|fuck|bitch|kades|kepaladesa|admin|noorpyz/i;
export const rapi=n=>String(n??'').normalize('NFC').replace(/[^\p{L} ]/gu,'').replace(/\s+/g,' ').trim().slice(0,16)||'Warga';
export const bersih=n=>{const s=rapi(n);return KASAR.test(s.replace(/ /g,''))?'Warga':s};
const pilih=(v,L,a)=>L.some(x=>(Array.isArray(x)?x[0]:x)===v)?v:a;
const gaya=(g,jk)=>{const a=AWAL[jk];g=g&&typeof g==='object'?g:{};const o={kulit:pilih(g.kulit,PILIHAN.kulit,a.kulit),rambut:pilih(rambutBaru(g.rambut),PILIHAN.rambut[jk],a.rambut),baju:pilih(g.baju,PILIHAN.baju[jk],a.baju),celana:pilih(g.celana,PILIHAN.celana[jk],a.celana),sepatu:pilih(g.sepatu,PILIHAN.sepatu,a.sepatu)};for(const w of['wRambut','wBaju','wCelana','wSepatu','wHp','wHijab'])o[w]=pilih(g[w],PILIHAN[w],a[w]);return o};
const IDW=v=>typeof v==='string'&&/^[a-z0-9]{9}$/.test(v)?v:'',angka=(v,b)=>Number.isFinite(v)?Math.max(-b,Math.min(b,v)):0;
// lanjutan gerak dari titik, arah laju, dan laju belok (radian per detik) sesudah t detik
const lanjut=(p,h,t)=>{const v=Math.hypot(h[0],h[1]),y=h[2]||0,a=Math.atan2(h[0],h[1]);return Math.abs(y)<.02||v<.05?[p[0]+h[0]*t,p[1]+h[1]*t]:[p[0]+v/y*(Math.cos(a)-Math.cos(a+y*t)),p[1]+v/y*(Math.sin(a+y*t)-Math.sin(a))]},naikK=s=>s>=10&&s<90||s>=100&&s<116,lingkar=a=>Math.atan2(Math.sin(a),Math.cos(a));
// driver warga buatan: {o nomor orang, f tahap, a dari, b ke, w jam berangkat}
const sahD=d=>d&&typeof d==='object'&&Number.isInteger(d.o)&&d.o>=0&&d.o<8&&[0,1,2,3].includes(d.f)&&[d.a,d.b].every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<230))&&Number.isFinite(d.w)?{o:d.o,f:d.f,a:d.a,b:d.b,w:d.w}:null;
// pekerjaan driver: {j jenis, f tahap, o nomor warga buatan, x z titik tunggu, ke pemesan, no}. Pesanan: {j, t tempat, m menu, no, u ongkos, s driver, b bintang, tp tip}
const bl=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,sahOj=o=>o&&typeof o==='object'&&bl(o.j,0,1)&&bl(o.f,0,2)?{j:o.j,f:o.f,o:bl(o.o,0,7)?o.o:-1,x:angka(o.x,230),z:angka(o.z,230),ke:IDW(o.ke),no:bl(o.no,1,99999)?o.no:0}:null,sahPs=o=>o&&typeof o==='object'&&bl(o.j,0,1)&&typeof o.t==='string'&&/^[a-z]{3,10}[1-6]?$/.test(o.t)&&bl(o.m,0,40)&&bl(o.no,1,99999)&&bl(o.u,1000,150000)?{j:o.j,t:o.t,m:o.m,no:o.no,u:o.u,s:IDW(o.s),b:bl(o.b,1,5)?o.b:0,tp:[5000,10000].includes(o.tp)?o.tp:0,d:sahD(o.d)}:null;
export class Jaring{
 // k: {profil(), posisi(), masuk(w), keluar(id), baju(w), sapa(w,teks), like(w), status(teks)}
 constructor(k){this.k=k;this.id=acak();this.warga=new Map;this.sembunyi=new Set;this.ruang=1;this.nyala=false;this.ref=1;this.lastLike=new Map;this.kode=''}
 pindah(kode){if(this.siap&&this.kode){this.kirim({t:'bye'});this.mentah(this.lama,'phx_leave',{})}else if(!this.kode)this.pergi();this.kode=kode;this.siap=false;this.kosong();this.ws1();if(!this.nyala)this.mulai();else if(kode)this.sambung();else this.k.status('menyambung');this.dJ=this.dS=0;this.dh=true;this.kr=this.dp=null;this.da=0;if(this.cf){if(kode)this.cs({q:1});else{this.siap=true;this.k.status('nyala')}}this.tik()}
 ws1(){const w=this.ws;this.ws=null;try{w?.close()}catch{}clearTimeout(this.u)}
 mulai(){if(this.nyala)return;this.nyala=true;this.dh=true;this.dS=this.dJ=0;if(this.kode)this.sambung();else this.k.status('menyambung');this.t=setInterval(()=>this.detak(),1000);this.cawan()?this.dt1=setTimeout(()=>this.tik(),4000):this.tik()}
 berhenti(){this.nyala=false;clearInterval(this.t);clearTimeout(this.u);clearTimeout(this.dt1);if(this.kode)this.kirim({t:'bye'});else this.pergi();const cw=this.cw;this.cw=null;this.cf=false;clearTimeout(this.cu);try{cw?.close()}catch{}this.kosong();try{this.ws?.close()}catch{}this.ws=null;this.siap=this.osiap=false;this.k.status('mati')}
 kosong(){for(const id of[...this.warga.keys()])this.hapus(id)}
 hapus(id){if(this.warga.delete(id))this.k.keluar(id)}
 sambung(){if(!this.nyala)return;this.k.status('menyambung');let ws;try{ws=this.ws=new WebSocket(ALAMAT)}catch{return this.ulang()}
  ws.onopen=()=>this.gabung();ws.onmessage=e=>{if(ws===this.ws)try{this.terima(JSON.parse(e.data))}catch{}};ws.onclose=()=>{if(ws===this.ws){this.siap=this.osiap=false;this.kosong();this.ulang()}};ws.onerror=()=>{}}
 ulang(){if(!this.nyala||!this.kode)return;this.k.status('putus');this.gagal=(this.gagal||0)+1;clearTimeout(this.u);this.u=setTimeout(()=>this.sambung(),Math.min(30000,2000*this.gagal))}
 get topik(){return this.kode?'realtime:kampung-teman-'+this.kode:DUNIA}
 mentah(topic,event,payload){if(this.ws?.readyState===1)this.ws.send(JSON.stringify({topic,event,payload,ref:String(this.ref++),join_ref:this.jr}))}
 obrol(jenis,m){const p={t:'c',i:this.id,n:this.k.profil().nama,m};if(jenis==='teman'){if(!this.siap||!this.kode)return false;this.kirim(p);return true}if(!this.osiap)return false;this.antre(p);return true}
 // keadaan lahan dan daftar pekerja memakai saluran yang sama untuk semua ruang
 ladang(o){if(this.osiap)this.antre({...(o.t==='lk'?{n:this.k.profil().nama}:{}),...o})}
 terimaObrol(jenis,d){if(d&&jenis==='semua'&&(d.t==='ld'||d.t==='la'||d.t==='lk')){if(typeof d.i!=='string'||!/^[a-z0-9]{9}$/.test(d.i)||d.i===this.id||this.sembunyi.has(d.i))return;const n=Date.now(),L=this.ll??=new Map,u=d.i+d.t;if(n-(L.get(u)||0)<(d.t==='ld'?120:700))return;if(L.size>600)L.clear();L.set(u,n);this.k.ladang?.(d.i,d.t==='lk'?bersih(d.n):'',d);return}if(!d||d.t!=='c'||typeof d.i!=='string'||!/^[a-z0-9]{9}$/.test(d.i)||d.i===this.id||this.sembunyi.has(d.i)||typeof d.m!=='string')return;const n=Date.now(),L=this.lc??=new Map,q=L.get(d.i)||{t:0,n:0};if(n-q.t<900)return;if(L.size>300)L.clear();L.set(d.i,{t:n});const m=saring(d.m);if(m)this.k.obrol(jenis,{id:d.i,nama:bersih(d.n),asli:rapi(d.n),teks:m,w:this.warga.get(d.i)})}
 // ---- satu dunia: titip posisi dan ambil yang berubah dalam satu panggilan
 antre(o){if(!this.nyala||this.kode&&!/^(c|ld|la|lk)$/.test(o.t))return;const L=this.dk??=[];if(L.length<40)L.push(o);this.segera(o.t==='vd'?0:150)}
 // jeda dasar menyesuaikan ramainya kampung dan ada tidaknya orang di dekat kita
 // ---- jalur Cloudflare: satu sambungan, server yang mengirim kalau ada yang berubah
 get alamat(){return this.k.awan??AWAN}
 cs(o){try{if(this.cw?.readyState===1)this.cw.send(JSON.stringify(o))}catch{}}
 cawan(){if(!this.nyala||this.cw||!this.alamat||!this.k.masuk2?.())return false;let w;try{w=this.cw=new WebSocket(this.alamat)}catch{return false}const mulai=Date.now();
  w.onopen=async()=>{try{const a=await this.k.token();if(w===this.cw)w.send(JSON.stringify({a,i:this.id,k:this.k.kd?.()?1:undefined}))}catch{w.close()}};
  w.onmessage=e=>{if(w!==this.cw)return;let d;try{d=JSON.parse(e.data)}catch{return}this.dok=Date.now();if(d.b){this.k.balap?.(d.b);return}if(d.tk){this.k.toko?.(d.tk);return}if(d.kr){this.k.karaoke?.(d.kr);return}
   if(d.ok){const lama=this.dS;this.cf=true;this.cg=0;if(lama&&!this.kode)this.k.rpc('dunia',{p_id:this.id,p_pergi:true}).catch(()=>{});this.dS=this.dJ=0;clearTimeout(this.dt1);this.dw=0;this.osiap=true;this.k.status('obrol');if(!this.kode){this.dh=true;this.siap=true;this.k.status('nyala');this.k.tokoBuka?.();this.k.karaokeBuka?.()}this.tik();return}
   if(d.a&&!this.kode){const A=new Set(d.w.map(q=>q[0]));for(const i of[...this.warga.keys()])if(!A.has(i))this.hapus(i)}if(d.x&&!this.kode)for(const i of d.x)this.hapus(i);if(d.n)this.jml=d.n;this.olah(d,this.kode)};
  w.onerror=()=>{};w.onclose=()=>{if(w!==this.cw)return;this.cw=null;const tadi=this.cf;this.cf=false;if(!this.nyala)return;this.cg=tadi&&Date.now()-mulai>60000?0:(this.cg||0)+1;clearTimeout(this.cu);this.cu=setTimeout(()=>this.cawan(),this.cg<2?1500:Math.min(300000,30000*this.cg));
   // sambungan putus sebentar: coba lagi dulu, baru pindah ke jalur cadangan
   this.dS=this.dJ=0;this.dh=true;clearTimeout(this.dt1);this.dw=0;this.dt1=setTimeout(()=>this.tik(),this.cg<2?4000:0)};return true}
 get jeda(){const p=this.k.posisi(),m=this.warga.size;if(this.kode)return 4;let d=1e9;for(const w of this.warga.values())if(w.p)d=Math.min(d,Math.hypot(w.p[0]-p[0],w.p[1]-p[1]));return !m?4:m>80?Math.min(30,m/16):d<50?Math.max(1,m/70):2.4}
 segera(ms){const n=performance.now(),k=Math.max(ms,(this.da||0)+(this.cf?250:Math.max(600,this.warga.size*9))-n);if(this.dw&&this.dw<=n+k)return;this.dw=n+k;clearTimeout(this.dt1);this.dt1=setTimeout(()=>this.tik(),k)}
 pergi(){if(this.cf)return this.cs({q:1});try{this.k.rpc?.('dunia',{p_id:this.id,p_pergi:true},{keepalive:true})?.catch?.(()=>{})}catch{}}
 async tik(){if(!this.nyala)return;clearTimeout(this.dt1);this.dw=0;
  if(this.cf){const kode=this.kode,L=(this.dk||[]).splice(0,8),h=this.dh&&!kode,pp=this.dp,o={};this.da=performance.now();this.dp=null;this.dh=false;/* yang dikirim posisi saat ini, bukan posisi saat pesannya mulai mengantre */if(pp&&this.kr){const q=this.k.posisi().map(v=>Math.round(v*50)/50),e=this.ak?.h||[0,0],g=Math.hypot(e[0],e[1])<.05?[0,0]:e.map((v,i)=>Math.round(v*(i<2?20:50))/(i<2?20:50));pp.p=q;pp.h=g[0]||g[1]?g:undefined;pp.s=naikK(q[5])?Math.round(this.da):undefined;this.kr={p:q,h:g,t:this.da}}if(!kode&&(pp||h))o.p=pp?{...pp,p:bulat(pp.p)}:{p:bulat(this.k.posisi()),n:this.k.tumpang?.()||undefined};if(h)o.h=this.diri(0);if(L.length)o.k=L;this.cs(o);this.dt1=setTimeout(()=>this.tik(),this.dk?.length?250:40000);return}
  if(this.cw&&!this.dS&&(this.cg||0)<2&&!this.cq){this.cq=1;this.dt1=setTimeout(()=>this.tik(),3000);return}if(this.sibuk){this.lagi=1;return}
  if(!this.k.masuk2?.()){this.k.status('gagal');this.segera(5000);return}if(document.hidden){this.dw=0;this.dt1=setTimeout(()=>this.tik(),4000);if(performance.now()-(this.da||0)<30000&&!this.dk?.length)return}
  this.sibuk=true;const n=this.da=performance.now(),kode=this.kode,L=(this.dk||[]).splice(0,8),h=this.dh&&!kode,jauh=!kode&&(!this.dS||n-(this.dF||-1e9)>5000),pp=this.dp;let ok=false;this.dp=null;this.dh=false;
  try{let ps=null;if(!kode){const q=bulat(this.k.posisi());ps=pp?{...pp,p:bulat(pp.p)}:h||!this.dS?{p:q,n:this.k.tumpang?.()||undefined}:null}
   const r=await this.k.rpc('dunia',{p_id:this.id,p_p:ps,p_h:h?this.diri(0):null,p_k:L.length?L.map(o=>({i:this.id,...o})):null,p_s:this.dS||0,p_j:jauh?this.dJ||0:null});ok=true;this.gagal=0;this.dok=Date.now();if(kode!==this.kode||!this.nyala)return;
   if(this.cf)return;const awal=!this.dS;this.dS=r.s;if(jauh){this.dJ=r.s;this.dF=n}this.olah(r,kode);if(awal||!this.osiap){this.osiap=true;this.k.status('obrol')}if(!kode&&!this.siap){this.siap=true;this.k.status('nyala')}
  }catch(e){if(h)this.dh=true;if(pp&&!this.dp)this.dp=pp;if(L.length&&e.status!==400)this.dk=[...L,...(this.dk||[])].slice(0,40);this.gagal=(this.gagal||0)+1;if(this.gagal>2&&!kode&&this.siap){this.siap=false;this.k.status('putus')}}
  finally{this.sibuk=false;if(this.nyala&&!this.cf){this.dw=0;clearTimeout(this.dt1);this.segera(ok?this.lagi||this.dp||this.dh||this.dk?.length?0:Math.max(0,this.jeda*1000-(performance.now()-n)):Math.min(20000,1500*this.gagal));this.lagi=0}}}
 // yang diterima dari jalur mana pun bentuknya sama
 olah(r,kode){if(!kode){for(const[i,p,u,hv]of r.w||[]){if(hv)this.terima({event:'broadcast',topic:DUNIA,payload:{payload:{...hv,p:p.p,tp:p.n,t:'hai',i,b:0}}});this.terima({event:'broadcast',topic:DUNIA,payload:{payload:{...p,t:'g',i,u:+u}}});if(!this.warga.has(i))this.dJ=0}
    if(r.o){const A=new Set(r.o),w=Date.now();for(const[i,q]of this.warga)if(A.has(i))q.lihat=w;else this.hapus(i);if(this.warga.size<A.size)this.dJ=0}}
   const S=this.dn??=new Set;for(const[no,i,d]of r.e||[]){if(S.has(no))continue;S.add(no);const q={...d,i};if(q.t==='c'||q.t==='ld'||q.t==='la'||q.t==='lk')this.terimaObrol('semua',q);else if(!kode)this.terima({event:'broadcast',topic:DUNIA,payload:{payload:q}})}if(S.size>600)this.dn=new Set([...S].slice(-200));}
 gabung(){this.siap=false;this.lama=this.topik;this.jr=String(this.ref);this.mentah(this.topik,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}})}
 kirim(o){if(!this.kode)return this.antre(o);if(this.siap)this.mentah(this.topik,'broadcast',{type:'broadcast',event:'k',payload:{i:this.id,...o}})}
 hai(b){if(!this.kode){this.dh=true;this.segera(300);return}this.kirim(this.diri(b))}
 diri(b){const p=this.k.profil(),q=this.k.posisi();return{t:'hai',b:b?1:0,j:p.jk,n:p.nama,g:p.gaya,p:q,k:p.k,us:p.usaha,rm:p.rumah,bk:p.buka,vp:p.pinVila,nk:p.nikah,tp:this.k.tumpang?.()||undefined,oj:p.oj,ps:p.ps,gl:p.gl,mp:this.k.mp?.()||undefined}}
 detak(){const n=Date.now();if(this.ws?.readyState===1&&n-(this.dt||0)>25000){this.dt=n;this.mentah('phoenix','heartbeat',{})}
  for(const[id,w]of this.warga)if(n-w.lihat>(this.kode?48000:20000)&&!(!this.kode&&(this.cf||n-(this.dok||0)>9000&&n-(this.dok||0)<40000)))this.hapus(id);if(this.kode&&this.siap&&n-(this.tg||0)>(this.warga.size?17000:12000)){this.tg=n;if(this.warga.size)this.gerak(true);else this.hai(1)}}
 // dipanggil tiap frame; hanya mengirim kalau ada orang lain dan memang bergerak, supaya hemat kuota
 // Penerima meneruskan gerak sendiri dari arah dan kecepatan terakhir (h), jadi pesan baru cukup dikirim saat perkiraannya meleset.
 // Makin jauh orang terdekat dan makin ramai ruangnya, makin jarang dikirim
 gerak(paksa){if(!this.siap||!this.warga.size)return;const n=performance.now(),q=this.k.posisi(),kd=naikK(q[5]),A=this.ak??={x:q[0],z:q[1],r:q[2],t:n,h:[0,0]},da=(n-A.t)/1000;
  if(da>=.12){const x=(q[0]-A.x)/da,z=(q[1]-A.z)/da;const y=kd?Math.max(-2.5,Math.min(2.5,lingkar(q[2]-(A.r??q[2]))/da)):0;A.h=Math.hypot(x,z)>30?[0,0]:y?[x,z,y]:[x,z];A.x=q[0];A.z=q[1];A.r=q[2];A.t=n}
  const L=this.kr,h=A.h,v=Math.hypot(h[0],h[1]);if(!paksa&&L){const dt=(n-L.t)/1000,m=this.warga.size,sesak=this.cf&&!this.kode?Math.max(0,Math.min(1,(Math.max(m,this.jml||0)-40)/160)):0,lama=RAMAL+sesak;let bareng=false;if(kd)for(const w of this.warga.values())if(w.n===this.id||w.p&&Math.hypot(w.p[0]-q[0],w.p[1]-q[1])<14){bareng=true;break}if(dt<(bareng?this.cf||this.kode?.2:.3:this.kode?Math.max(.25,m*.045):.3+sesak*.5))return;
   if(q[5]===L.p[5]&&q[6]===L.p[6]&&Math.abs(q[4]-L.p[4])<.25){let d=1e9;if(!bareng&&!this.kode&&!this.cf&&dt<this.jeda*.7)return;for(const w of this.warga.values())if(w.p)d=Math.min(d,Math.hypot(w.p[0]-q[0],w.p[1]-q[1]));
    const u=Math.min(dt,lama),F=lanjut(L.p,L.h,u),e=Math.hypot(F[0]-q[0],F[1]-q[1]),b=bareng?.12+v*.012:kd?.3+v*.03:Math.max(.35+v*.05,Math.min(4,d*.03))*(1+sesak*.8),diam=v<.05&&(L.h[0]||L.h[1]),putar=kd?Math.abs(lingkar(q[2]-L.p[2]-(L.h[2]||0)*u))>(bareng?.07:.2):Math.abs(Math.sin((q[2]-L.p[2])/2))>.3;
    if(!(bareng&&v>.05)&&!diam&&e<b&&!(putar&&(kd||v<.05&&d<40))&&!(v>.05&&dt>=lama)&&!(e>.05&&v<.05))return}}
  const p=q.map(v=>Math.round(v*50)/50),g=v<.05?[0,0]:h.map(v=>Math.round(v*20)/20);if(v>=.05&&h[2])g[2]=Math.round(h[2]*50)/50;this.kr={p,h:g,t:n};this.tg=Date.now();const o={p,h:g[0]||g[1]?g:undefined,n:this.k.tumpang?.()||undefined,s:kd?Math.round(n):undefined};if(this.kode)this.kirim({t:'g',...o});else{this.dp=o;this.segera(0)}}
 // jam yang majunya serata gambar, pelan-pelan disamakan dengan jam sebenarnya
 jamRata(dt){const n=performance.now(),j=(this.jm??n)+dt*1000,e=n-j;this.jm=Math.abs(e)>450?n:j+e*Math.min(1,dt*1.5)}
 // kendaraan orang lain ditampilkan sekitar setengah detik di belakang, di garis lengkung halus antara titik-titik yang sudah diterima.
 // Hasil: [x, z, arah, laju x, laju z, laju belok]
 jalur(w){const B=w.jl;if(!B?.length)return null;const t=(this.jm??performance.now())-480;let i=B.length-1;while(i>0&&B[i].t>t)i--;const a=B[i],b=B[i+1],l=q=>q.h[2]||0;if(!b||t<=a.t){const u=t<=a.t?0:Math.min((t-a.t)/1000,RAMAL+1.4),q=lanjut(a.p,a.h,u),y=l(a)*u,c=Math.cos(y),s=Math.sin(y),lp=u<RAMAL+1.4?1:0;return[q[0],q[1],a.p[2]+y,(a.h[0]*c+a.h[1]*s)*lp,(a.h[1]*c-a.h[0]*s)*lp,l(a)*lp]}
  const T=(b.t-a.t)/1000,u=(t-a.t)/1000/T,u2=u*u,u3=u2*u,R=[0,0,0,0,0,0];for(let k=0;k<3;k++){const p=a.p[k],q=k===2?p+lingkar(b.p[2]-p):b.p[k],m=(k===2?l(a):a.h[k])*T,n=(k===2?l(b):b.h[k])*T;R[k]=(2*u3-3*u2+1)*p+(u3-2*u2+u)*m+(3*u2-2*u3)*q+(u3-u2)*n;R[k+3]=((6*u2-6*u)*(p-q)+(3*u2-4*u+1)*m+(3*u2-2*u)*n)/T}return R}
 // dipanggil tiap gambar untuk pemain lain
 ramal(w,dt){if(!w.h||!w.p)return;w.ht+=dt;if(w.ht>RAMAL+(this.kode?.5:1.4)){w.h=null;return}const[x,z]=lanjut(w.p,w.h,dt),y=w.h[2];w.p[0]=x;w.p[1]=z;if(y){const c=Math.cos(y*dt),s=Math.sin(y*dt),a=w.h[0],b=w.h[1];w.h[0]=a*c+b*s;w.h[1]=b*c-a*s;w.p[2]+=y*dt}}
 sapa(i){this.kirim({t:'s',s:i})}
 aksi(a,ke){this.kirim({t:'a',a,ke:ke||undefined})}
 like(id){this.kirim({t:'l',ke:id})}
 uang(id,n){this.kirim({t:'u',ke:id,n})}
 suara(ke,o){this.kirim({t:'v',ke,...o})}
 terima(m){if(m.event==='phx_reply'&&m.topic===this.topik&&m.ref===this.jr){if(m.payload?.status==='ok'){this.siap=true;this.gagal=0;this.k.status('nyala');this.hai(1);}else{this.k.status('gagal');this.nyala&&this.ws.close()}return}
  if(m.event!=='broadcast'||m.topic!==this.topik)return;const d=m.payload?.payload;if(!d||typeof d.i!=='string'||d.i.length>12||d.i===this.id||this.sembunyi.has(d.i))return;
  let w=this.warga.get(d.i);const pos=Array.isArray(d.p)?[angka(d.p[0],400),angka(d.p[1],400),angka(d.p[2],100),Math.abs(angka(d.p[3],1)),Math.max(-2,angka(d.p[4],25)),Math.max(0,Math.min(199,Math.round(angka(d.p[5],199)))),Math.max(0,Math.round(angka(d.p[6],99)))]:null;
  if(d.t==='hai'){const jk=d.j==='cewe'?'cewe':'cowo',baru=!w;if(baru&&this.warga.size>=(this.kode?7:170))return;const g=gaya(d.g,jk),us=USAHA.filter(u=>Array.isArray(d.us)&&d.us.includes(u)),rm=[...new Set(Array.isArray(d.rm)?d.rm:[])].filter(r=>typeof r==='string'&&/^rumah[1-6]$/.test(r)),tanda=JSON.stringify([jk,g,us,d.nk?.s]);if(baru){w={id:d.i,x:pos?.[0]??0,z:pos?.[1]??18,p:pos};this.warga.set(d.i,w)}w.asli=rapi(d.n);w.nama=this.k.resmi?.(d.i)?w.asli:bersih(d.n);w.lihat=Date.now();if(pos)w.p=pos;const ganti=w.tanda!==tanda;w.jk=jk;w.gaya=g;w.usaha=us;w.rumah=rm;w.bk=sahBk(d.bk);w.nk=typeof d.nk?.s==='string'&&/^[0-9a-f]{12}$/.test(d.nk.s)?d.nk.s:'';w.nn=w.nk?bersih(d.nk.n):'';if(pos){w.n=IDW(d.tp);w.h=null}{const mp=d.mp===1||d.mp===2?d.mp:0;if(mp!==(w.mp||0)){w.mp=mp;if(!baru)this.k.mic?.(w)}}w.vp=sahVp(d.vp);w.oj=sahOj(d.oj);{const gl=Number.isInteger(d.gl)&&d.gl>0&&d.gl<55?d.gl:0;if(gl!==(w.gl||0)){w.gl=gl;if(!baru)this.k.gelar?.(w)}}w.ps=sahPs(d.ps);w.tanda=tanda;if(typeof d.k==='string'&&d.k.length<120&&!w.cek){w.cek=1;sahKades(d.k,d.i).then(y=>{if(y&&this.warga.get(d.i)===w){w.kades=true;this.k.kades(w)}})}if(baru)this.k.masuk(w);else if(ganti)this.k.baju(w);if(this.kode&&(d.b||baru)){const n=Date.now();if(n-(w.balas||0)>3000){w.balas=n;setTimeout(()=>this.hai(0),Math.random()*500)}}return}
  if(!w){if(this.kode&&d.t==='g'&&Date.now()-(this.tanya||0)>2500){this.tanya=Date.now();this.hai(1)}return}w.lihat=Date.now();
  if(d.t==='g'&&pos){w.p=pos;w.n=IDW(d.n);w.h=Array.isArray(d.h)?[angka(d.h[0],30),angka(d.h[1],30),angka(d.h[2],3)]:null;w.ht=0;if(naikK(pos[5])){const k=performance.now(),S=Number.isSafeInteger(d.s)?d.s:0;let t=k-(d.u>0?d.u*1000:0);if(S){const o=t-S;w.jd=w.jd===undefined||Math.abs(o-w.jd)>3000||o<w.jd?o:w.jd+(o-w.jd)*.03;t=S+w.jd}const B=w.jl??=[];if(B.length&&t<=B[B.length-1].t+20){if(t<B[B.length-1].t-3000)B.length=0;else B.pop()}B.push({t,p:[pos[0],pos[1],pos[2]],h:w.h?[...w.h]:[0,0,0]});if(B.length>12)B.shift()}else w.jl=null;if(d.u>0)this.ramal(w,Math.min(d.u,RAMAL))}
  if(d.t==='mp'&&[0,1,2].includes(d.m)&&Date.now()-(w.tmp||0)>300){w.tmp=Date.now();w.mp=d.m;this.k.mic?.(w)}
  if(d.t==='vd'&&!this.kode&&d.ke===this.id&&(d.a==='tawar'||d.a==='jawab')&&typeof d.d==='string'&&d.d.length<9000&&Date.now()-(w.tvd||0)>800){w.tvd=Date.now();this.k.suaraP?.(w,d)}if(d.t==='bye')this.hapus(d.i);if(d.t==='s'&&SAPAAN[d.s]&&Date.now()-(w.ts||0)>700){w.ts=Date.now();this.k.sapa(w,SAPAAN[d.s])}
  if(d.t==='c'&&this.kode)this.terimaObrol('teman',d);
  if(d.t==='a'&&Number.isInteger(d.a)&&d.a>=0&&d.a<NA&&Date.now()-(w.ta||0)>300){w.ta=Date.now();this.k.aksi(w,d.a,d.ke===this.id||this.warga.has(d.ke)?d.ke:'')}
  if((d.t==='sh'||d.t==='shx'||d.t==='sha'||d.t==='shn'||d.t==='shm')&&Date.now()-(w['t'+d.t]||0)>800){w['t'+d.t]=Date.now();const im=typeof d.im==='string'&&/^([a-z0-9]{9}|U|N[0-2])$/.test(d.im)?d.im:'',bl=(v,b)=>Number.isInteger(v)&&v>=0&&v<=b;if(d.t==='shx'||d.t==='shn'||bl(d.n,6)&&(d.t!=='sh'||bl(d.m,4)&&Number.isFinite(d.e)&&d.e>-400&&d.e<1500)&&(d.t!=='shm'||im&&d.d>0&&d.d<=20))this.k.sholat?.(w,{t:d.t,n:d.n,m:d.m,e:d.e,d:d.d,im,b:bl(d.b,999)?d.b:0,ke:typeof d.ke==='string'?d.ke.slice(0,12):''})}
  if((d.t==='wd'&&Number.isInteger(d.l)&&d.l>=-1&&d.l<20||d.t==='shd'&&Number.isInteger(d.f)&&d.f>=0&&d.f<3)&&Date.now()-(w['t'+d.t]||0)>500){w['t'+d.t]=Date.now();this.k.sholat?.(w,{t:d.t,l:d.l,f:d.f})}
  // ajakan pasangan, lamaran, dan masakan
  if((d.t==='aj'||d.t==='ajy'||d.t==='nkd'||d.t==='sj'||d.t==='sjm'||d.t==='kg'||d.t==='sl'||d.t==='sly')&&(d.t==='sj'||d.t==='kg'||d.ke===this.id)&&Date.now()-(w['t'+d.t]||0)>700){w['t'+d.t]=Date.now();const bl=(v,b)=>Number.isInteger(v)&&v>=0&&v<=b;if(d.t==='sj'?bl(d.n,30)&&bl(d.m,99)&&bl(d.p,4)&&bl(d.q,9999):d.t==='sjm'?bl(d.q,9999):d.t==='kg'?['tanam','pupuk','siram','panen','kol','padi','muat'].includes(d.g)&&Array.isArray(d.p)&&d.p.length===2&&d.p.every(v=>Number.isFinite(v)&&Math.abs(v)<260):d.t==='sl'||d.t==='sly'?bl(d.j,1):d.t==='aj'?bl(d.j,1)&&Array.isArray(d.p)&&d.p.length===3&&d.p.every(v=>Number.isFinite(v)&&Math.abs(v)<260):true)this.k.lain?.(w,{t:d.t,g:d.g,n:d.n,m:d.m,p:d.p,q:d.q,j:d.j,y:!!d.y})}
  if(d.t==='v'&&this.kode&&(!d.ke||d.ke===this.id)&&JSON.stringify(d).length<12000)this.k.suara(w,d);
  if((d.t==='z'||d.t==='y'||d.t==='b')&&d.ke===this.id&&USAHA.includes(d.u)&&Date.now()-(w['t'+d.t]||0)>1500){w['t'+d.t]=Date.now();if(d.t==='z'&&/^[a-z0-9]{9}$/.test(d.w))this.k.minta(w,d.u,d.w);if(d.t==='y'&&typeof d.s==='string'&&d.s.length<120)this.k.balas(w,d.u,d.s);if(d.t==='b')this.k.setor(w,d.u)}
  if(d.t==='u'&&d.ke===this.id&&PEC.includes(d.n)&&Date.now()-(w.tu||0)>4000){w.tu=Date.now();this.k.uang(w,d.n)}
  if(d.t==='l'&&d.ke===this.id&&Date.now()-(this.lastLike.get(d.i)||0)>55000){this.lastLike.set(d.i,Date.now());this.k.like(w)}}
}

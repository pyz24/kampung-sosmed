// Isi kampung di memori: siapa di mana, dan kabar apa yang harus diteruskan ke siapa. Tidak ada yang disimpan.
// Pesan keluar gratis, jadi yang dihemat adalah pesan masuk. Yang dekat dikirimi 5 kali sedetik, yang jauh tiap 2 detik.
export const DETAK=200,JAUH=2000,DEKAT=60,BANYAK=600,AKRAB=50,KENAL=120;
const ID=/^[a-z0-9]{9}$/,LANGSUNG=new Set(['vd','l','u','sly','ajy','nkd','sl','z','y','b','aj','sjm']),SEMUA=new Set(['c','ld','la','lk','mp']);
const angka=v=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=400;
export class Kampung{
 constructor(){this.O=new Map;this.no=Date.now()}
 // sesi yang sama dari akun yang sama menggantikan sambungan lamanya
 masuk(s,id,uid,n=Date.now()){if(!ID.test(id))return 'sesi';const l=this.O.get(id);if(l&&l.uid!==uid)return 'sesi';if(!l){if(this.O.size>=BANYAK)return 'penuh';let m=0;for(const o of this.O.values())if(o.uid===uid)m++;if(m>=4)return 'perangkat'}
  if(l){this.O.delete(id);try{l.s.close(4001,'ganti')}catch{}}this.O.set(id,{id,uid,s,p:null,pt:'',x:0,z:0,h:'',t:0,hv:0,lihat:n,baru:true,tj:n-JAUH*Math.random(),e:[],K:new Map,D:new Map,kb:20,kt:n});return ''}
 keluar(s){for(const[id,o]of this.O)if(o.s===s){this.O.delete(id);this.hilang(id);return}}
 hilang(id){for(const o of this.O.values())(o.y??=[]).push(id)}
 // d: {p:{p,h,n}, h:data diri, k:[kabar], q:1 = jadi penonton (sedang di ruang teman)}
 pesan(id,d,n=Date.now()){const o=this.O.get(id);if(!o||!d||typeof d!=='object')return;o.lihat=n;
  // ember pesan: rata-rata 6 per detik, boleh menumpuk 20
  o.kb=Math.min(20,o.kb+(n-o.kt)/1000*6);o.kt=n;if(o.kb<1)return;o.kb--;
  if(d.q){o.baru=true;o.K.clear();o.D.clear();if(o.p){o.p=null;o.h='';this.hilang(id)}}
  if(d.h&&typeof d.h==='object'){const h=JSON.stringify(d.h);if(h.length<2500){o.h=h;o.hv=n}}
  if(d.p&&Array.isArray(d.p.p)&&angka(d.p.p[0])&&angka(d.p.p[1])){const t=JSON.stringify({p:d.p.p.slice(0,7),h:Array.isArray(d.p.h)?d.p.h.slice(0,3):undefined,n:typeof d.p.n==='string'?d.p.n.slice(0,9):undefined,s:Number.isSafeInteger(d.p.s)?d.p.s:undefined});if(t.length<300){if(!o.p)o.hv=n;o.p=true;o.pt=t;o.x=d.p.p[0];o.z=d.p.p[1];o.t=n}}
  if(Array.isArray(d.k))for(const k of d.k.slice(0,8)){if(!k||typeof k.t!=='string'||k.t.length>4)continue;const t=JSON.stringify({...k,i:undefined}),ke=ID.test(k.ke||'')&&LANGSUNG.has(k.t)?k.ke:'';if(t.length>(ke?9500:2500))continue;const b=`[${this.no++},"${id}",${t}]`;
   if(ke){this.O.get(ke)?.e.push(b);continue}const luas=SEMUA.has(k.t);for(const q of this.O.values())if(q!==o&&(luas||o.p&&q.p&&(q.x-o.x)**2+(q.z-o.z)**2<4900)&&q.e.length<150)q.e.push(b)}}
 // jarak kuadrat yang memuat sekitar n orang terdekat, paling jauh j meter.
 // Kalau ramai: 50 terdekat dikirim cepat, sampai 120 terdekat tiap 2 detik, sisanya tidak ditampilkan di HP itu
 batas(o,A,n,j){if(A.length<=n)return j*j;const B=this.B??=new Uint16Array(129),l=j/128;B.fill(0);for(const q of A){const a=q.x-o.x,b=q.z-o.z,d=a*a+b*b;if(d<j*j)B[Math.sqrt(d)/l|0]++}let m=0,i=0;while(i<128&&(m+=B[i])<=n)i++;return Math.max(4,i*l)**2}
 detak(n=Date.now()){const A=[...this.O.values()].filter(o=>o.p&&o.h);
  for(const o of this.O.values()){const L=[],jauh=n-o.tj>=JAUH,semua=o.baru&&!!o.p,R=!o.p?0:semua||jauh?this.batas(o,A,KENAL,800):this.batas(o,A,AKRAB,DEKAT);if(o.p)for(const q of A){if(q===o)continue;const d=(q.x-o.x)**2+(q.z-o.z)**2;if(d>=R){if(jauh&&d>R*1.3&&o.K.has(q.id))(o.y??=[]).push(q.id);continue}const h=o.K.get(q.id)!==q.hv;if(!h&&q.t<(o.D.get(q.id)||0))continue;o.K.set(q.id,q.hv);o.D.set(q.id,n);L.push(`["${q.id}",${q.pt},${((n-q.t)/1000).toFixed(2)}${h?','+q.h:''}]`)}
   if(jauh)o.tj=n;const y=o.y;o.y=null;if(y)for(const i of y){o.K.delete(i);o.D.delete(i)}
   if(!L.length&&!o.e.length&&!y&&!semua)continue;if(semua)o.baru=false;const e=o.e;o.e=[];try{o.s.send(`{${semua?'"a":1,':''}"w":[${L.join()}],"e":[${e.join()}]${y?`,"x":${JSON.stringify(y)}`:''}${semua||jauh?`,"n":${A.length}`:''}}`)}catch{}}
  for(const o of[...this.O.values()])if(n-o.lihat>60000){this.O.delete(o.id);this.hilang(o.id);try{o.s.close(4002,'diam')}catch{}}
  return this.O.size}
}

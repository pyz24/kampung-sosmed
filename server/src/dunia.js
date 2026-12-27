// Isi kampung di memori: siapa di mana, dan kabar apa yang harus diteruskan ke siapa. Tidak ada yang disimpan.
// Pesan keluar gratis, jadi yang dihemat adalah pesan masuk. Yang dekat dikirimi 5 kali sedetik, yang jauh tiap 2 detik.
export const DETAK=200,JAUH=2000,DEKAT=60,BANYAK=600,TUNGGUB=30000,ISIB=8,CEPATB=9e4,AKRAB=50,KENAL=120;
const ID=/^[a-z0-9]{9}$/,LANGSUNG=new Set(['vd','l','u','sly','ajy','nkd','sl','z','y','b','aj','sjm']),SEMUA=new Set(['c','ld','la','lk','mp']);
const angka=v=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=400;
export class Kampung{
 constructor(){this.O=new Map;this.no=Date.now();this.AB=[null,null,null];this.BL=new Map;this.nb=Date.now()%1e6}
 // sesi yang sama dari akun yang sama menggantikan sambungan lamanya
 masuk(s,id,uid,n=Date.now()){if(!ID.test(id))return 'sesi';const l=this.O.get(id);if(l&&l.uid!==uid)return 'sesi';if(!l){if(this.O.size>=BANYAK)return 'penuh';let m=0;for(const o of this.O.values())if(o.uid===uid)m++;if(m>=4)return 'perangkat'}
  if(l){this.O.delete(id);try{l.s.close(4001,'ganti')}catch{}}this.O.set(id,{id,uid,s,p:null,pt:'',x:0,z:0,h:'',t:0,hv:0,lihat:n,baru:true,tj:n-JAUH*Math.random(),e:[],K:new Map,D:new Map,kb:20,kt:n});return ''}
 keluar(s){for(const[id,o]of this.O)if(o.s===s){this.O.delete(id);this.hilang(id);return}}
 hilang(id){this.keluarB(id);for(const o of this.O.values())(o.y??=[]).push(id)}
 // d: {p:{p,h,n}, h:data diri, k:[kabar], q:1 = jadi penonton (sedang di ruang teman)}
 pesan(id,d,n=Date.now()){const o=this.O.get(id);if(!o||!d||typeof d!=='object')return;o.lihat=n;
  // ember pesan: rata-rata 6 per detik, boleh menumpuk 20
  o.kb=Math.min(20,o.kb+(n-o.kt)/1000*(o.bl?12:6));o.kt=n;if(o.kb<1)return;o.kb--;
  if(d.b&&typeof d.b==='object')this.balap(o,d.b,n);
  if(d.q){o.baru=true;o.K.clear();o.D.clear();if(o.p){o.p=null;o.h='';this.hilang(id)}}
  if(d.h&&typeof d.h==='object'){const h=JSON.stringify(d.h);if(h.length<2500){o.h=h;o.hv=n}}
  if(d.p&&Array.isArray(d.p.p)&&angka(d.p.p[0])&&angka(d.p.p[1])){const t=JSON.stringify({p:d.p.p.slice(0,7),h:Array.isArray(d.p.h)?d.p.h.slice(0,3):undefined,n:typeof d.p.n==='string'?d.p.n.slice(0,9):undefined,s:Number.isSafeInteger(d.p.s)?d.p.s:undefined});if(t.length<300){if(!o.p)o.hv=n;o.p=true;o.pt=t;o.x=d.p.p[0];o.z=d.p.p[1];o.t=n}}
  if(Array.isArray(d.k))for(const k of d.k.slice(0,8)){if(!k||typeof k.t!=='string'||k.t.length>4)continue;const t=JSON.stringify({...k,i:undefined}),ke=ID.test(k.ke||'')&&LANGSUNG.has(k.t)?k.ke:'';if(t.length>(ke?9500:2500))continue;const b=`[${this.no++},"${id}",${t}]`;
   if(ke){this.O.get(ke)?.e.push(b);continue}const luas=SEMUA.has(k.t);for(const q of this.O.values())if(q!==o&&(luas||o.p&&q.p&&(q.x-o.x)**2+(q.z-o.z)**2<4900)&&q.e.length<150)q.e.push(b)}}
 // ---- balapan. Server hanya memegang antrean tiap mode, jam mulai, dan waktu finis. o.bl = nomor balapan yang sedang diikuti
 kabarB(ids,b){const t=JSON.stringify({b});for(const i of ids)try{this.O.get(i)?.s.send(t)}catch{}}
 antreB(m,n){const a=this.AB[m];if(a)this.kabarB(a.P,{a:'a',m,n:a.P.length,s:Math.max(0,a.t-n)})}
 keluarB(id){this.AB.forEach((a,m)=>{const i=a?a.P.indexOf(id):-1;if(i<0)return;a.P.splice(i,1);if(!a.P.length)this.AB[m]=null;else this.antreB(m,Date.now())});for(const r of this.BL.values())if(r.P.includes(id)&&!r.g.includes(id)){r.g.push(id);if(!r.F.some(f=>f[0]===id))r.x.push(id);this.hasilB(r)}const o=this.O.get(id);if(o)o.bl=0}
 // tuan rumah: pemain pertama yang masih di lintasan. HP-nya yang mengirim keadaan NPC ke pembalap lain
 tuanB(r){return r.H.find(i=>!r.g.includes(i))||''}
 hasilB(r){this.kabarB(r.P.filter(i=>!r.g.includes(i)),{a:'f',no:r.no,F:r.F,x:r.x,h:this.tuanB(r)})}
 balap(o,b,n){if(b.a==='b')return this.keluarB(o.id);
  if(b.a==='d'){if(![0,1,2].includes(b.m))return;this.keluarB(o.id);const a=this.AB[b.m]??={P:[],t:n+TUNGGUB};a.P.push(o.id);if(a.P.length>=ISIB)a.t=Math.min(a.t,n+3000);this.antreB(b.m,n);return}
  if(b.a==='f'){const r=this.BL.get(o.bl);if(!r||!r.P.includes(o.id)||r.F.some(f=>f[0]===o.id))return;const w=n-r.s;if(w<CEPATB)return;const t=Number.isFinite(b.t)&&Math.abs(b.t-w)<4000?Math.round(b.t):w;r.F.push([o.id,t]);r.F.sort((a,c)=>a[1]-c[1]);this.hasilB(r);return}
  if(b.a==='n'){const r=this.BL.get(o.bl);if(!r||this.tuanB(r)!==o.id||!Array.isArray(b.B)||b.B.length>ISIB||!b.B.every(q=>Array.isArray(q)&&q.length===7&&q.every(v=>Number.isInteger(v)&&Math.abs(v)<1e7)))return;r.nt=n;this.kabarB(r.P.filter(i=>i!==o.id&&!r.g.includes(i)),{a:'n',no:r.no,B:b.B})}}
 wasit(n){this.AB.forEach((a,m)=>{if(!a||n<a.t)return;const P=a.P.slice(0,ISIB),sisa=a.P.slice(ISIB);this.AB[m]=sisa.length?{P:sisa,t:n+TUNGGUB}:null;if(sisa.length)this.antreB(m,n);for(let i=P.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}const no=++this.nb,r={no,m,P,s:n+9000,F:[],x:[],g:[],H:[...P],nt:n+12e3};this.BL.set(no,r);for(const i of P){const o=this.O.get(i);if(o)o.bl=no}this.kabarB(P,{a:'m',no,m,b:no%99991+1,P,s:9000})});
  // tuan rumah diam lebih dari 3 detik (HP-nya terkunci atau pindah aplikasi): tugasnya pindah ke pembalap berikutnya
  for(const r of this.BL.values())if(r.P.length-r.g.length>1&&n-r.nt>3000){const h=this.tuanB(r);r.H=[...r.H.filter(i=>i!==h),h];r.nt=n;this.hasilB(r)}
  for(const r of this.BL.values())if(n>r.s+48e4||r.g.length>=r.P.length){this.BL.delete(r.no);for(const i of r.P){const o=this.O.get(i);if(o&&o.bl===r.no)o.bl=0}}}
 // jarak kuadrat yang memuat sekitar n orang terdekat, paling jauh j meter.
 // Kalau ramai: 50 terdekat dikirim cepat, sampai 120 terdekat tiap 2 detik, sisanya tidak ditampilkan di HP itu
 batas(o,A,n,j){if(A.length<=n)return j*j;const B=this.B??=new Uint16Array(129),l=j/128;B.fill(0);for(const q of A){const a=q.x-o.x,b=q.z-o.z,d=a*a+b*b;if(d<j*j)B[Math.sqrt(d)/l|0]++}let m=0,i=0;while(i<128&&(m+=B[i])<=n)i++;return Math.max(4,i*l)**2}
 detak(n=Date.now()){this.wasit(n);const A=[...this.O.values()].filter(o=>o.p&&o.h);
  for(const o of this.O.values()){const L=[],jauh=n-o.tj>=JAUH,semua=o.baru&&!!o.p,R=!o.p?0:semua||jauh?this.batas(o,A,KENAL,800):this.batas(o,A,AKRAB,DEKAT);if(o.p)for(const q of A){if(q===o)continue;const d=(q.x-o.x)**2+(q.z-o.z)**2;if(d>=R&&!(o.bl&&o.bl===q.bl)){if(jauh&&d>R*1.3&&o.K.has(q.id))(o.y??=[]).push(q.id);continue}const h=o.K.get(q.id)!==q.hv;if(!h&&q.t<(o.D.get(q.id)||0))continue;o.K.set(q.id,q.hv);o.D.set(q.id,n);L.push(`["${q.id}",${q.pt},${((n-q.t)/1000).toFixed(2)}${h?','+q.h:''}]`)}
   if(jauh)o.tj=n;const y=o.y;o.y=null;if(y)for(const i of y){o.K.delete(i);o.D.delete(i)}
   if(!L.length&&!o.e.length&&!y&&!semua)continue;if(semua)o.baru=false;const e=o.e;o.e=[];try{o.s.send(`{${semua?'"a":1,':''}"w":[${L.join()}],"e":[${e.join()}]${y?`,"x":${JSON.stringify(y)}`:''}${semua||jauh?`,"n":${A.length}`:''}}`)}catch{}}
  for(const o of[...this.O.values()])if(n-o.lihat>60000){this.O.delete(o.id);this.hilang(o.id);try{o.s.close(4002,'diam')}catch{}}
  return this.O.size}
}

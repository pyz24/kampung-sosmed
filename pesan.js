// Memesan GoSOSMED dan FoodSOSMED ke driver yang benar-benar pemain lain.
// Statusnya dititipkan di data diri: ps = pesananku, oj = pekerjaan driver. Jadi tidak perlu pesan tambahan ke server.
import {rute} from './peta.js?v=08526cd5';
import {Tokoh} from './tokoh.js?v=08526cd5';
import {JALUR,titikJalan} from './denah.js?v=08526cd5';
import {bukitT} from './desa.js?v=08526cd5';
import {tarifJarak,ORANG,PANGKAL} from './ojek.js?v=08526cd5';
const jr=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const TUJU=['gapura','mushola','kantor','kafe','resto','warung','angkringan','showroom','motor','vila','pos','rumah1','rumah2','rumah3','rumah5','rumah6'],WARUNG=['warung','angkringan','alun','kafe','resto'];
// pinggir jalan terdekat dari sebuah titik
const pinggir=p=>{let b=null;for(const j of JALUR)for(const[x,z]of titikJalan(j.p,1.5)){const d=jr([x,z],p);if(!b||d<b.d)b={d,x,z,w:j.w/2-.75}}const u=Math.min(1,b.w/(b.d||1)),v=q=>Math.round(q*10)/10;return[v(b.x+(p[0]-b.x)*u),v(b.z+(p[1]-b.z)*u)]};
export const TUNGGU=300;
// warga kampung yang jadi driver. Jalannya dihitung dari titik berangkat, tujuan, dan jamnya, jadi semua HP melihat gerak yang sama
class Sopir{
 constructor(D,k,no,food){this.D=D;this.k=k;this.no=no;this.id='npc';this.nama=ORANG[no][0];this.p=[0,0,0,0];this.t=0;this.L=null;const[jk,g]=ORANG[no][2];this.o=new Tokoh(jk,{...g,baju:'jaket',wBaju:food?'#d7261e':'#1450d2'});this.mb=k.motor(food?'#c3201b':'#1647b8');D.add(this.mb,this.o.root);if(food){this.tas=k.tas();D.add(this.tas)}}
 jalan(a,b,t=0){this.t=t;const m=this.mb;if(jr(a,b)<3){this.L=null;m.position.set(a[0],bukitT(a[0],a[1]),a[1]);this.p[3]=0;return}
  // rute digeser ke lajur kiri, dihaluskan, lalu diberi laju: pelan di tikungan dan di kedua ujungnya
  const R=rute(a,b),P=[];for(let i=1;i<R.length;i++){const d=jr(R[i-1],R[i]);for(let s=0;s<d;s++)P.push([R[i-1][0]+(R[i][0]-R[i-1][0])*s/d,R[i-1][1]+(R[i][1]-R[i-1][1])*s/d])}P.push(b);const n=P.length,G=P.map((q,i)=>{const A=P[Math.max(0,i-2)],B=P[Math.min(n-1,i+2)],d=jr(A,B)||1,k=1.1*Math.min(1,i/8,(n-1-i)/8);return[q[0]+(B[1]-A[1])/d*k,q[1]-(B[0]-A[0])/d*k]}),H=G.map((q,i)=>{const w=Math.min(4,i,n-1-i);let x=0,z=0;for(let j=-w;j<=w;j++){x+=G[i+j][0];z+=G[i+j][1]}return[x/(2*w+1),z/(2*w+1)]});
  const V=H.map((q,i)=>{const A=H[Math.max(0,i-3)],B=H[Math.min(n-1,i+3)],h=Math.atan2(q[0]-A[0],q[1]-A[1]),g=Math.atan2(B[0]-q[0],B[1]-q[1]),c=Math.abs(Math.atan2(Math.sin(g-h),Math.cos(g-h)))/3;return Math.min(9,Math.sqrt(2.6/(c+.02)))});V[0]=V[n-1]=.6;for(let i=1;i<n;i++)V[i]=Math.min(V[i],Math.sqrt(V[i-1]**2+5*jr(H[i],H[i-1])));for(let i=n-2;i>=0;i--)V[i]=Math.min(V[i],Math.sqrt(V[i+1]**2+6*jr(H[i],H[i+1])));const W=[0];for(let i=1;i<n;i++)W.push(W[i-1]+2*jr(H[i],H[i-1])/(V[i]+V[i-1]));this.L={H,V,W};this.i=0}
 get sampai(){return !this.L||this.t>=this.L.W[this.L.W.length-1]}
 // ikut: tokoh yang membonceng, atau null
 gerak(dt,wkt,kam,ikut){this.t+=dt;const m=this.mb,L=this.L;let v=0;if(L){const{H,V,W}=L,n=H.length;let i=Math.min(this.i,n-2);while(i<n-2&&W[i+1]<this.t)i++;while(i>0&&W[i]>this.t)i--;this.i=i;const u=Math.max(0,Math.min(1,(this.t-W[i])/(W[i+1]-W[i]||1))),x=H[i][0]+(H[i+1][0]-H[i][0])*u,z=H[i][1]+(H[i+1][1]-H[i][1])*u,A=H[Math.max(0,i-1)],B=H[Math.min(n-1,i+2)];v=this.sampai?0:V[i]+(V[i+1]-V[i])*u;const h=Math.atan2(B[0]-A[0],B[1]-A[1]),e=Math.atan2(Math.sin(h-m.rotation.y),Math.cos(h-m.rotation.y));if(this.t<.4||Math.abs(e)>2)m.rotation.y=h;else m.rotation.y+=e*Math.min(1,dt*7);m.position.set(x,bukitT(x,z),z);m.userData.badan.rotation.z+=(Math.max(-.4,Math.min(.4,-e*v*.09))-m.userData.badan.rotation.z)*Math.min(1,dt*6)}
  m.userData.roda.forEach(r=>r.rotation.x+=v*dt/m.userData.r);this.p[3]=Math.min(1,v/6);const o=this.o,d=Math.hypot(m.position.x-kam.x,m.position.z-kam.z);m.visible=o.root.visible=d<75;if(this.tas)this.tas.visible=m.visible;if(!m.visible)return;this.k.setir(o,m);o.jarak(d);o.gerak(dt,0,wkt);if(this.tas)this.k.pasangTas(this.tas,m);if(ikut)this.k.bonceng(ikut,m)}
 buang(){this.D.remove(this.mb,this.o.root);this.k.buang(this.mb);this.o.buang();if(this.tas)this.D.remove(this.tas)}
}
export class Pesan{
 // k: {S, id, LW, siap(), pos(), TITIK, nama(t), menu(t), rp, kabar, bunyi, hud, hai, tumpang(), numpang(w), lepas(), bebas(), panel, tutup, kerja()}
 constructor(D,k){this.D=D;this.k=k;this.p=null;this.sopir=null;this.lain=new Map;this.t=0;this.hitung=0;this.sudah=new Set}
 harga(t,i){return Math.round((5000+this.k.menu(t)[i][2]*600)/1000)*1000}
 ongkir(j,t){const p=this.k.pos(),q=this.k.TITIK[t];return tarifJarak(jr([p.x,p.z],q)*1.25)}
 buat(j,t,m=0){const k=this.k;if(this.p)return;if(k.kerja()){k.kabar('Selesaikan pekerjaanmu dulu.',2400);return}const u=this.ongkir(j,t),h=j?this.harga(t,m):0;if(k.S().uang<u+h){k.kabar(`Uangmu kurang. Perlu ${k.rp(u+h)}.`,2800);return}
  this.p={j,t,m,u,h,no:1+(Math.random()*99998|0),s:'',mulai:performance.now()};k.bunyi('ting');k.hai();k.hud();k.kabar(k.siap()?'Pesanan dikirim ke pemain lain. Kalau 5 menit tidak ada yang ambil, warga kampung yang datang.':'Pesanan dikirim. Kamu sedang main sendiri, jadi warga kampung yang datang.',4200)}
 // sisa detik sebelum pesanan dialihkan ke warga kampung
 get sisa(){const p=this.p;return Math.max(0,(window.ujiTunggu??(this.k.siap()?TUNGGU:6))-(performance.now()-p.mulai)/1000)}
 driver(){return[...this.k.LW().values()].filter(w=>w.oj).length}
 batal(){const p=this.p;if(!p)return;if(p.s&&this.k.tumpang()===(p.npc?'npc':p.s)){this.k.kabar('Kamu sedang diantar. Turun dulu kalau mau batal.',2600);return}this.p=null;if(p.npc)this.pulang();this.k.hai();this.k.hud();this.k.kabar('Pesanan dibatalkan.',2000)}
 wujud(){const p=this.p;return p?{j:p.j,t:p.t,m:p.m,no:p.no,u:p.u,s:p.s||undefined,b:p.b||undefined,tp:p.tip||undefined,d:p.npc}:undefined}
 get w(){return this.p?.npc?this.sopir:this.p?.s?this.k.LW().get(this.p.s):null}
 teks(){const p=this.p,w=this.w;if(!p||p.ok)return'';if(!w){const m=Math.ceil(this.sisa/60);return(p.j?`Mencari driver untuk ${this.k.menu(p.t)[p.m][0]}`:'Mencari driver GoSOSMED')+(this.k.siap()&&m>0?`. Warga kampung datang ${m} menit lagi`:'…')}if(this.k.tumpang()===w.id)return`Diantar ${w.nama} ke ${this.k.nama(p.t)}`;const q=w.o?.root.position,a=this.k.pos(),d=q?Math.max(5,Math.round(Math.hypot(q.x-a.x,q.z-a.z)/5)*5):0;return p.npc&&p.j&&p.npc.f===1?`${w.nama} menunggu di pinggir jalan. Ambil pesananmu, ${d} m`:p.j?w.oj?.f?`${w.nama} mengantar makananmu, ${d} m lagi`:`${w.nama} sedang mengambil makananmu`:d<9?`${w.nama} sudah sampai. Naik, yuk!`:`${w.nama} menjemputmu, ${d} m lagi`}
 tujuan(){const w=this.w;if(!w?.o||this.p.ok)return null;if(this.k.tumpang()===w.id)return this.k.TITIK[this.p.t];const q=w.o.root.position;return[q.x,q.z]}
 aksi(L){const w=this.w,p=this.p;if(p?.npc&&p.j&&p.npc.f===1&&!p.ok&&w){const a=this.k.pos(),m=w.mb.position;if(Math.hypot(a.x-m.x,a.z-m.z)<4)L.push([-2,'Ambil pesanan',()=>{w.o.lambai=1.4;this.k.ucap(`Ini pesanannya, selamat makan ${this.k.sap()}!`,ORANG[w.no][1]);w.oj.f=2}])}if(!w?.mb||p.ok||p.j||this.k.tumpang())return;const a=this.k.pos(),m=w.mb.position;if(Math.hypot(a.x-m.x,a.z-m.z)<5&&Math.abs(w.p?.[3]||0)<.4)L.push([-2,`Naik ke ${w.nama}`,()=>this.k.numpang(w)])}
 // ---- warga kampung sebagai driver
 berangkat(a,b,f){const n=this.p.npc;n.a=a;n.b=b;n.f=f;n.w=Date.now();this.sopir.jalan(a,b);this.k.hai();this.k.hud()}
 panggil(){const k=this.k,p=this.p,T=k.TITIK,a=k.pos(),stop=pinggir([a.x,a.z]),dari=[p.j?T[p.t]:PANGKAL,PANGKAL,T.gapura,T.mushola,T.kafe].map(pinggir).find(q=>jr(q,stop)>32)||pinggir(T.gapura),no=Math.random()*ORANG.length|0;if(this.sopir)this.sopir.buang();this.sopir=new Sopir(this.D,k,no,p.j);p.npc={o:no,f:0};p.s=k.id();p.stop=stop;this.sopir.oj={ke:k.id(),no:p.no,f:p.j?1:0};this.berangkat(dari,stop,0);k.bunyi('sukses');k.kabar(`${this.sopir.nama}, warga kampung, ${p.j?'mengantar pesananmu':'menjemputmu'}. Tunggu di pinggir jalan, ya.`,3800)}
 pulang(){const s=this.sopir;if(!s)return;const a=[s.mb.position.x,s.mb.position.z],b=pinggir(PANGKAL);s.pulang=1;s.usai=performance.now()+14000;s.jalan(a,jr(a,b)>20?b:pinggir(this.k.TITIK.gapura));if(this.p?.npc)Object.assign(this.p.npc,{f:3,a:a.map(v=>Math.round(v*10)/10),b:pinggir(PANGKAL),w:Date.now()})}
 langkah(dt,wkt,kam){const k=this.k,s=this.sopir,p=this.p,n=p?.npc;if(s){const ikut=k.tumpang()==='npc';s.gerak(dt,wkt,kam,null);if(s.pulang){if(performance.now()>s.usai&&!ikut){s.buang();this.sopir=null}}else if(n&&!p.ok){const x=()=>[s.mb.position.x,s.mb.position.z].map(v=>Math.round(v*10)/10);if(n.f===0&&s.sampai){n.f=1;p.tb=performance.now();k.bunyi('klakson');k.kabar(p.j?`${s.nama} sudah sampai. Ambil makananmu di pinggir jalan.`:`${s.nama} sudah sampai. Dekati motornya, lalu naik.`,3600);k.hai();k.hud()}
   if(n.f===1&&!p.j&&ikut){k.ucap(`Ke ${k.nama(p.t)} ya ${k.sap()}, sesuai aplikasi.`,ORANG[s.no][1]);this.berangkat(x(),pinggir(k.TITIK[p.t]),2)}else if(n.f===2&&!ikut){this.berangkat(x(),x(),1);p.tb=performance.now()}else if(n.f===2&&s.sampai)s.oj.f=2;
   if(n.f===1&&performance.now()-p.tb>240000){this.p=null;this.pulang();k.hai();k.hud();k.kabar(`${s.nama} kelamaan menunggu, jadi pergi. Pesanan batal.`,3600)}}}
  this.wargaLain(dt,wkt,kam)}
 // driver warga milik pemesan lain: paling banyak dua yang terdekat
 wargaLain(dt,wkt,kam){const k=this.k,LW=k.LW(),X=this.lain;if((this.tw=(this.tw||0)-dt)<0){this.tw=.5;const A=[];for(const w of LW.values()){const d=w.ps?.d;if(!d||!w.o)continue;const s=X.get(w.id),v=s?s.mb.position:{x:d.a[0],z:d.a[1]};A.push([Math.min(Math.hypot(v.x-kam.x,v.z-kam.z),Math.hypot(d.b[0]-kam.x,d.b[1]-kam.z)),w])}A.sort((a,b)=>a[0]-b[0]);const ada=new Set(A.slice(0,2).filter(q=>q[0]<90).map(q=>q[1].id));for(const[id,s]of X)if(!ada.has(id)){s.buang();X.delete(id)}for(const id of ada){const w=LW.get(id),d=w.ps.d,kn=[d.o,w.ps.j,d.w].join();let s=X.get(id);if(s?.kn===kn)continue;if(s&&s.no!==d.o){s.buang();s=null}if(!s)X.set(id,s=new Sopir(this.D,k,d.o,w.ps.j));s.kn=kn;s.jalan(d.a,d.b,Math.max(0,Math.min(400,(Date.now()-d.w)/1000)))}}
  for(const[id,s]of X){const w=LW.get(id);s.gerak(dt,wkt,kam,w?.ps?.d?.f===2&&w.p?.[5]>90&&w.p[5]<94?w.o:null)}}
 gerak(dt){this.t-=dt;if(this.t>0)return;this.t=.3;const k=this.k,p=this.p,n=performance.now();
  // kabar kalau ada warga lain yang memesan
  for(const w of k.LW().values()){const s=w.ps;if(!s||s.s||s.b||s.d)continue;const i=w.id+s.no;if(this.sudah.has(i))continue;if(this.sudah.size>300)this.sudah.clear();this.sudah.add(i);if(!p&&n-(this.tk||-1e9)>9000&&k.bebas()&&!k.tumpang()){this.tk=n;k.bunyi('ting');k.kabar(k.kerja()===2?`${w.nama} pesan ${s.j?'FoodSOSMED':'GoSOSMED'}.`:`${w.nama} pesan ${s.j?'FoodSOSMED':'GoSOSMED'}. Mau narik? Buka HP, GoSOSMED.`,4200)}}
  if(!p)return;
  if(p.ok){if(p.tanya&&k.bebas()&&!k.tumpang()){p.tanya=0;this.tanyaNilai()}else if(n-p.ok>(p.b?9000:40000)){this.p=null;k.hai()}return}
  const cocok=w=>w.oj?.ke===k.id()&&w.oj.no===p.no;
  if(!p.s){const w=[...k.LW().values()].find(cocok);if(w){p.s=w.id;p.hilang=0;k.hai();k.bunyi('sukses');k.kabar(p.j?`${w.nama} ambil pesananmu.`:`${w.nama} menjemputmu. Tunggu di pinggir jalan, ya.`,3400);k.hud()}else{const m=Math.ceil(this.sisa/60);if(m!==p.menit){p.menit=m;k.hud()}if(this.sisa<=0&&!k.tumpang())this.panggil()}return}
  const w=this.w;if(!w||!cocok(w)){p.hilang=p.hilang||n;if(n-p.hilang>7000){p.s='';p.hilang=0;k.hai();k.hud();k.kabar('Driver batal. Dicarikan driver lain.',3000)}return}p.hilang=0;
  if(w.oj.f===2)this.selesai(w);else if(n-(this.th||0)>1000){this.th=n;k.hud()}}
 selesai(w){const k=this.k,p=this.p,S=k.S();if(p.ok)return;p.ok=performance.now();p.tanya=1;p.nd=w.nama;S.uang=Math.max(0,S.uang-p.u-p.h);if(p.j){const m=k.menu(p.t)[p.m];S.bekal.push([m[0],m[2]]);k.kabar(`${m[0]} sampai dan masuk bekalmu. Bayar ${k.rp(p.u+p.h)}.`,3600)}else{if(k.tumpang()===w.id)k.lepas();k.kabar(`Sampai di ${k.nama(p.t)}. Bayar ${k.rp(p.u)}.`,3400)}if(p.npc)this.pulang();k.hai();k.bunyi('uang');k.hud()}
 tanyaNilai(){const p=this.p;this.k.panel(`<h2>Gimana drivernya?</h2><p>Beri bintang untuk <b>${this.k.esc(p.nd)}</b>. Tip boleh diisi, boleh tidak.</p><div class="bw btg">${[1,2,3,4,5].map(b=>`<button class="b w" data-nl="${b}" aria-label="${b} bintang">${b} ★</button>`).join('')}</div><div class="bw"><button class="b" data-nl="5:5000">Bintang 5, tip Rp5.000</button><button class="b" data-nl="5:10000">Bintang 5, tip Rp10.000</button></div>`)}
 nilai(v){const p=this.p,[b,t]=v.split(':').map(Number),k=this.k;k.tutup();if(!p?.ok||p.b)return;p.b=b;p.tip=t&&k.S().uang>=t?t:0;k.S().uang-=p.tip;p.ok=performance.now();k.hai();k.hud();k.kabar('Makasih! Penilaianmu terkirim.',2000)}
}

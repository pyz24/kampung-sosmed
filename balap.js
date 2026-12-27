// Balapan di Sirkuit SOSMED: 3 lap, 3 mode, sampai 8 pembalap. Server mengatur antrean, jam mulai, dan waktu finis.
// Pembalap warga (NPC) menyetir sendiri: menyalip, menghindar, memblok, dan bisa ditabrak. Kalau ada beberapa pemain, satu HP jadi
// tuan rumah yang mengirim keadaan NPC 4 kali sedetik, HP lain menjalankan hitungan yang sama lalu menyesuaikan diri pelan-pelan.
import {T,RINGAN} from './alat.js?v=b829a26c';
import {Tokoh} from './tokoh.js?v=b829a26c';
import {ORANG} from './ojek.js?v=b829a26c';
import {diSirkuit} from './denah.js?v=b829a26c';
import {Sirkuit,G,N,PL,LAP,LB,TEPI,ST,TIKUNG,diS,dekatS,kotakStart,garisBalap,pasangBatas,LOKET,PULANGS,PODIUM,DATANG} from './sirkuit.js?v=b829a26c';
import {badan,dorong,redam,bentur,pagar,HB} from './fisika.js?v=b829a26c';
export {diSirkuit};
const PI=Math.PI,mod=(a,n)=>((a%n)+n)%n,sd=v=>Math.atan2(Math.sin(v),Math.cos(v));
export const MODE=[['Campuran','Mobil dan motor'],['Mobil saja','Khusus mobil'],['Motor saja','Khusus motor']],HADIAHB=[150000,100000,60000,25000],PENUHB=5,ISI=8;
export const jamB=t=>{const m=Math.floor(t/6e4),d=(t%6e4)/1e3;return`${m}.${d.toFixed(2).padStart(5,'0').replace('.',',')}`};
// kendaraan disetarakan: yang paling pelan di kampung tetap bisa bersaing, yang mahal unggul sedikit
export const lajuB=v=>19+(Math.max(11,Math.min(21,v))-11)*.22;
const LOLOS=[()=>true,c=>!c.m,c=>!!c.m];
// lawan NPC: laju aman tiap titik dihitung dari tikungan. b = nomor acak balapan, jadi watak dan kendaraannya sama di semua HP
const acakB=b=>{let s=(b>>>0)%2147483646+1;return()=>(s=(s*48271)%2147483647)/2147483647};
export const WATAK=[['Tenang',.15,.5],['Rapi',.4,.25],['Nekat',.95,1],['Gesit',.65,.6]];
export const buatNpc=(b,m,slot,no)=>{const r=acakB(b*31+no*977+5);for(let i=0;i<4;i++)r();const mtr=m===2||m===0&&no%2===1,o=garisBalap(),jago=r(),top=19.0+jago*1.5+r()*.6,lat=11.5+jago*5+r()*1.5,wt=WATAK[Math.floor(r()*4)],V=new Float64Array(N),H=[];for(let i=0;i<N;i++){const q=G[i];H.push([q.x+Math.cos(q.h)*o[i],q.z-Math.sin(q.h)*o[i]])}
 for(let i=0;i<N;i++){const a=H[mod(i-3,N)],c=H[i],e=H[mod(i+3,N)],h=Math.atan2(c[0]-a[0],c[1]-a[1]),g=Math.atan2(e[0]-c[0],e[1]-c[1]),k=Math.abs(sd(g-h))/(3*ST);V[i]=Math.min(top*1.25,Math.sqrt(lat/(k+.004)))}
 for(let p=0;p<2;p++)for(let i=N*2;i>0;i--)V[mod(i-1,N)]=Math.min(V[mod(i-1,N)],Math.sqrt(V[mod(i,N)]**2+2*8*ST));
 return badan({npc:true,no,slot,j:mtr?[4,3,2,0,1][Math.floor(r()*5)]:[2,4,3,1,0][Math.floor(r()*5)],wr:Math.floor(r()*8),V,top,jago,berani:wt[1],ceroboh:wt[2],geser:(r()-.5)*1.4,mulai:.05+r()*.35,ac:r,v:0,tj:0,sisi:0,nos:.6,nsT:0,mct:0,salah:0},mtr)};
export class Balap{
 // k: {S, D, id, kabar, bunyi, panel, tutup, hud, pinjam(m,j,w,x,z,ry), kembalikan, pasang(), motor(), naikkan(), turun, naik(), laju(v), pindah(x,z,arah), gelap(t,f), masuk(y), pos, label, taruh, buatKen, buang, setir(o,m), ayun, LW, KEN, warna, rp, esc, nama, kirim(b)->bool, level(), jalurMobil, el, hai}
 constructor(k){this.k=k;this.f=0;this.sk=new Sirkuit(k.D);this.R=[];this.jd=0;this.gc=0;pasangBatas(()=>this.f>=3?this.i:null)}
 get di(){return this.f>0}
 get balapan(){return this.f>=3}
 get tahan(){return this.f===3||this.f===5}
 get rekor(){return(this.k.S().blp??={r:[0,0,0],n:0,m:0,h:0,c:0})}
 // ---- gerbang
 gerbang(L){const k=this.k;L.push([-3,'Masuk sirkuit',()=>{if(k.level()<1){const n=k.S().oj?.[0]||0;k.panel(`<h2>Sirkuit SOSMED</h2><p>Gerbang ini terbuka untuk <b>Ojol Rajin</b> ke atas. Kamu sudah menyelesaikan <b>${n} dari 10</b> orderan.</p><div class="bw"><button class="b" data-bl="tutup">Oke</button></div>`);return}this.datang()}])}
 datang(){const k=this.k;if(k.sibuk()){k.kabar('Selesaikan dulu yang sedang kamu kerjakan.',2600);return}const p=k.pos();this.asal=[p.x,p.z];k.gelap('Menuju Sirkuit SOSMED…',()=>{this.f=1;this.sk.tampil(true);this.sk.nyala(0);this.orang();k.masuk(true);k.pindah(DATANG[0],DATANG[1],PI*.6);k.hud();k.kabar('Selamat datang di sirkuit. Daftar balap di loket.',3400)})}
 pulang(){const k=this.k;k.gelap('Pulang ke kampung…',()=>{this.tinggalkan();const[x,z]=this.asal||[0,27];k.pindah(x,z,0);k.hud()})}
 tinggalkan(){if(!this.f)return;this.bersih();this.f=0;this.sk.tampil(false);this.k.masuk(false)}
 orang(){if(this.A)return this.A.o.root.visible=true;const o=new Tokoh('cowo',{kulit:'#c98d62',rambut:'crop',baju:'kemeja',wBaju:'#d7261e',celana:'panjang',wCelana:'#22252e',sepatu:'sneaker',wSepatu:'#ffffff'});o.root.position.set(LOKET[0],0,LOKET[1]-.8);this.k.D.add(o.root);this.A={o,l:this.k.label('balapA','Mas Bagas')}}
 teks(){return this.f===1?'Daftar balap di loket Mas Bagas':this.f===2?`Menunggu pembalap, mulai ${Math.max(0,Math.ceil((this.mulaiAntre-performance.now())/1000))} detik lagi`:''}
 aksi(L){const k=this.k,p=k.pos(),j=q=>Math.hypot(p.x-q[0],p.z-q[1]);if(this.f>=3){L.length=0;if(this.f===4){if(this.k.lajuKini()<3&&this.t>3)L.push([1,'Kembali ke lintasan',()=>this.balik()]);L.push([2,'Berhenti balap',()=>this.menyerah()])}return}if(this.f===2){L.push([-4,'Batal daftar',()=>this.batal()]);return}if(j(LOKET)<4)L.push([-4,'Daftar balap',()=>this.pilih()]);if(j(PULANGS)<4)L.push([-3,'Pulang ke kampung',()=>this.pulang()])}
 // ---- memilih mode dan kendaraan
 pilih(m){const k=this.k,S=k.S(),r=this.rekor;if(m===undefined){k.panel(`<h2>Pilih balapan</h2><p>3 lap, sampai ${ISI} pembalap. Kursi kosong diisi warga kampung.</p><div class="mn">${MODE.map((q,i)=>`<button data-bl="m${i}"><span>${q[0]}</span><small>${q[1]}${r.r[i]?`. Lap terbaikmu ${jamB(r.r[i])}`:''}</small></button>`).join('')}</div><p>${r.h===S.hari&&r.c>=PENUHB?'Hadiah penuh hari ini sudah habis. Kamu masih boleh balapan untuk rekor.':`Hadiah penuh tersisa ${PENUHB-(r.h===S.hari?r.c:0)} balapan hari ini.`}</p><div class="bw"><button class="b w" data-bl="tutup">Nanti dulu</button></div>`);return}
  this.m=m;const L=S.mobil.map((c,i)=>[c,i]).filter(([c])=>!c.pj&&LOLOS[m](c)&&k.KEN(c));k.panel(`<h2>${MODE[m][0]}</h2><p>Mau pakai yang mana? Lajunya disetarakan, yang mahal unggul sedikit.</p><div class="mn">${L.map(([c,i])=>`<button data-bl="k${i}"><span>${k.esc(k.KEN(c).n)}</span><small>Punyamu</small></button>`).join('')}${m!==2?'<button data-bl="pm"><span>Lincah City</span><small>Pinjaman sirkuit</small></button>':''}${m!==1?'<button data-bl="pt"><span>Kliwir Matic 125</span><small>Pinjaman sirkuit</small></button>':''}</div><div class="bw"><button class="b w" data-bl="kembali">Kembali</button></div>`)}
 klik(v){const k=this.k;if(v==='tutup'){k.tutup();return}if(v==='kembali'){this.pilih();return}if(v[0]==='m'){this.pilih(+v[1]);return}if(v==='lagi'){k.tutup();this.usai(()=>this.pilih());return}if(v==='padok'){k.tutup();this.usai();return}
  if(v[0]==='k'||v[0]==='p'){k.tutup();if(this.f!==1)return;const c=v[0]==='k'?k.S().mobil[+v.slice(1)]:{m:v==='pt'?1:0,j:0};if(!c||!LOLOS[this.m](c))return;this.kd=v[0]==='k'?+v.slice(1):v;this.antre()}}
 antre(){const k=this.k;this.f=2;this.mulaiAntre=performance.now()+30000;this.ol=k.kirim({a:'d',m:this.m});if(!this.ol)this.mulaiAntre=performance.now()+6000;k.bunyi('ting');k.kabar(this.ol?'Terdaftar. Menunggu pemain lain 30 detik.':'Terdaftar. Kamu sedang tidak online, lawanmu warga kampung.',3200);k.hud()}
 batal(){if(this.f!==2)return;this.k.kirim({a:'b'});this.f=1;this.k.kabar('Pendaftaran dibatalkan',1800);this.k.hud()}
 // pesan dari server
 terima(d){if(!d||typeof d!=='object')return;const n=performance.now();if(d.a==='a'&&this.f===2){this.mulaiAntre=n+(+d.s||0);const j=d.n|0;if(j>1&&j!==this.jA)this.k.kabar(`${j} pemain sudah siap`,2000);this.jA=j}
  else if(d.a==='m'&&this.f===2&&d.m===this.m&&Array.isArray(d.P))this.mulai(d.no,d.b,d.P.slice(0,ISI),+d.s||9000);
  else if(d.a==='f'&&this.no===d.no&&Array.isArray(d.F)){this.F=d.F;this.x=d.x||[];if(d.h)this.tuan=d.h;this.papanHasil()}else if(d.a==='n'&&this.no===d.no&&Array.isArray(d.B)&&this.f>=3&&this.tuan!==this.k.id())for(const e of d.B){const q=this.R.find(q=>q.npc&&q.no===e[0]);if(!q||!e.every(Number.isFinite))continue;q.sy={x:e[1]/10,z:e[2]/10,h:e[3]/100,v:e[4]/10,s:e[5]/10,t:n};if(e[6])q.tf=e[6]}}
 mulai(no,b,P,ms){const k=this.k;this.f=3;this.no=no;this.F=[];this.x=[];this.tuan=P[0];this.kn=0;this.gc=0;this.seret=0;this.t0=performance.now()+Math.min(12000,Math.max(3500,ms));const aku=Math.max(0,P.indexOf(k.id()));k.gelap('Menuju garis start…',()=>{if(this.f!==3)return;
   this.R=P.map((id,i)=>i===aku?{aku:true,id,slot:i,nama:k.nama()}:{id,slot:i,nama:'Pemain'});for(let i=P.length;i<ISI;i++){const q=buatNpc(b,this.m,i,i);q.nama=ORANG[(b+i*5)%ORANG.length][0];q.id='n'+i;this.R.push(q)}
   for(const q of this.R){const[s,o]=kotakStart(q.slot);q.s=s;q.o=o;q.ix=mod(Math.round(s/ST),N);if(q.npc){q.mb=k.buatKen({m:q.mt,j:q.j,w:k.warna(q.wr)});const[jk,g]=ORANG[(b+q.no*5)%ORANG.length][2];q.t=new Tokoh(jk,{...g});k.D.add(q.mb,q.t.root);q.l=k.label('bl'+q.no,q.nama);const[x,z,h]=diS(s,o);Object.assign(q,{x,z,h,tj:o});q.mb.position.set(x,0,z);q.mb.rotation.y=h}else if(!q.aku)badan(q,0)}
   const q=this.R[aku],[s,o]=kotakStart(aku),[x,z,h]=diS(s,o);this.aku=q;this.i=q.ix;this.sA=s;this.lap=0;this.tl=0;this.bl=0;this.sl=0;this.dm=0;this.maksS=s;this.berhentiT=0;
   k.tutup();if(typeof this.kd==='number')k.pakai(this.kd,x,z,h);else k.pinjam(this.kd==='pt'?1:0,0,this.kd==='pt'?'#d7261e':'#1647b8',x,z,h);badan(q,!!k.S().mobil[k.S().parkir.i].m);k.naikkan();k.el(true);this.peta();this.gambar(true);k.hud()})}
 // ---- dipakai setir()
 laju(c,nos){const V=lajuB(this.k.KEN(c).v)*(nos?1.24:1)*(this.seret?1.05:1),q=this.aku;return q&&Math.abs(q.o)>LB+.9?V*.45:V}
 // dipanggil setir() sesudah kendaraanku maju: dorongan sisa tabrakan dan pantulan pagar. Hasilnya laju yang baru
 gaya(c,v,dt){const q=this.aku;if(!q)return v;q.x=c.x;q.z=c.z;q.h=c.ry;q.v=v;redam(q,dt);const e=dekatS(q.x,q.z,q.ix,8),b=pagar(q,e.o,G[e.i].h,TEPI+.45);if(b>1.6)this.kena(b*.8,1);c.x=q.x;c.z=q.z;c.ry=q.h;return q.v}
 // getaran, bunyi, dan percikan. aku: 1 kalau kendaraanku yang kena
 kena(n,aku){const k=this.k,t=performance.now(),d=Math.hypot(HB.x-this.kx,HB.z-this.kz);if(n<1.2||d>45||t-(this.kt||0)<(aku?190:240))return;this.kt=t;const s=Math.min(1,n/11);k.percik(HB.x,HB.z,s);k.bunyi('bentur',aku?.45+s*.55:s*Math.max(.1,1-d/45)*.7);if(aku){this.gc=Math.min(1,this.gc+s*.9);if(s>.25)try{navigator.vibrate?.(Math.round(20+s*60))}catch{}}}
 balik(){const q0=this.aku;q0.kx=q0.kz=q0.w=0;const c=this.k.S().parkir,[x,z,h]=diS(mod(this.sA,PL),0);c.x=x;c.z=z;c.ry=h;this.k.laju(0);this.k.taruh2()}
 menyerah(){this.k.kirim({a:'b'});this.k.kabar('Kamu berhenti balap.',2200);this.usai()}
 // posisi setiap pembalap diukur dalam meter sejak garis start, lewat jalan yang benar-benar dilalui
 maju(q,x,z){const e=dekatS(x,z,q.ix,8);let d=e.s-mod(q.s,PL);if(d>PL/2)d-=PL;if(d<-PL/2)d+=PL;q.s+=d;q.o=e.o;q.ix=e.i}
 urut(){const L=PL*LAP,w=q=>q.aku||q.npc?q.tf:(this.F.find(f=>f[0]===q.id)||[])[1]||0;return this.R.filter(q=>!q.keluar).sort((a,b)=>{const x=w(a),y=w(b);if(x&&y)return x-y;if(x)return-1;if(y)return 1;return Math.min(L,b.s)-Math.min(L,a.s)})}
 gerak(dt,wkt,kam){if(!this.f)return;const k=this.k,p=k.pos(),n=performance.now();if(!diSirkuit(p.x,p.z)&&this.f){this.tinggalkan();k.hud();return}
  if(this.A){const v=this.A.o.root.position,d=Math.hypot(kam.x-v.x,kam.z-v.z);this.A.o.jarak(d);this.A.o.gerak(dt,0,wkt+2);if(d<34&&this.f<3)k.taruh(this.A.l,v,2.02);else this.A.l.style.display='none'}
  if(this.f===2){if(!this.ol&&n>this.mulaiAntre||this.ol&&n>this.mulaiAntre+7000){const b=Math.random()*1e6|0;if(this.ol)k.kirim({a:'b'});this.ol=false;this.mulai('l'+b,b,[k.id()],7000)}else if(((this.jd-=dt))<0){this.jd=1;k.hud()}return}
  if(this.f<3||!this.aku)return;const t=(n-this.t0)/1000;this.t=t;
  // lampu start: lima merah menyala satu per satu, lalu hijau
  if(this.f===3){const l=t<-5?0:Math.min(5,Math.floor(t+6));this.sk.nyala(t<0?l:-1);if(l!==this.lh&&t<0){this.lh=l;if(l)k.bunyi('klik');this.hitung(t>-3.2?String(Math.max(1,Math.ceil(-t))):'')}if(t>=0){this.f=4;this.lh=0;this.sl=0;this.hitung('GAS!');setTimeout(()=>this.f===4&&this.hitung(''),900);k.bunyi('sukses');k.hud()}}
  this.kx=kam.x;this.kz=kam.z;for(const q of this.R){if(!q.npc&&!q.aku){const w=k.LW().get(q.id);if(w){q.nama=w.nama||q.nama;q.hilangT=0;const v=(w.mb||w.o.root).position;q.ada=!!w.mb&&diSirkuit(v.x,v.z);if(diSirkuit(v.x,v.z))this.maju(q,v.x,v.z);if(q.ada){if(!!w.mb.userData.motor!==!!q.mt)badan(q,!!w.mb.userData.motor);q.x=v.x;q.z=v.z;q.h=w.mb.rotation.y;q.v=w.mb.userData.dn?.v||0;q.w=0}}else if(q.ada=false,(q.hilangT=(q.hilangT||0)+dt)>8&&!this.F.some(f=>f[0]===q.id))q.keluar=true;if(this.x.includes(q.id))q.keluar=true}}
  this.dunia(t,dt);for(const q of this.R)if(q.npc)this.gambarNpc(q,dt,wkt,kam);
  const c=k.S().parkir,q=this.aku;if(c&&k.naik()){this.maju(q,c.x,c.z);this.i=q.ix;this.sA=q.s;if(this.f===4)this.balapku(q,t,dt,c)}else if(this.f===4){this.menyerah();return}
  if((this.jd-=dt)<0){this.jd=.12;this.gambar()}}
 balapku(q,t,dt,c){const k=this.k;const lap=Math.floor(q.s/PL);if(q.s>=0&&lap>this.lap){const w=(t-this.sl)*1000;this.lap=lap;this.sl=t;if(!this.bl||w<this.bl)this.bl=w;k.bunyi('ting');if(lap<LAP)k.kabar(`Lap ${lap}: ${jamB(w)}${lap===LAP-1?'. Lap terakhir!':''}`,2400);else return this.finis(q,t)}
  // salah arah, dan macet terlalu lama
  const e=Math.cos(sd(c.ry-G[q.ix].h)),v=this.k.lajuKini();this.sar=e<-.25&&v>2?(this.sar||0)+dt:0;const y=this.sar>.7;if(y!==this.ys){this.ys=y;this.hitung(y?'Putar balik!':'')}
  if(q.s>this.maksS+2){this.maksS=q.s;this.dm=0}else if((this.dm+=dt)>7&&v<1.5&&q.s>2){this.dm=0;this.balik();k.kabar('Dikembalikan ke lintasan',1600)}}
 finis(q,t){const k=this.k;q.tf=Math.round(t*1000);this.f=5;this.tF=performance.now();k.bunyi('sukses');k.kirim({a:'f',t:q.tf,l:Math.round(this.bl)});if(typeof this.no==='string'||!this.ol)this.F=[[q.id,q.tf]];const r=this.rekor,S=k.S();if(r.h!==S.hari){r.h=S.hari;r.c=0}this.rk=!r.r[this.m]||this.bl<r.r[this.m];if(this.rk)r.r[this.m]=Math.round(this.bl);r.n++;
  const lawan=this.R.filter(q=>!q.npc&&!q.keluar).length>1;let ur=this.urut().indexOf(q);this.ur=ur;let h=HADIAHB[Math.min(3,ur)];if(!lawan)h/=2;if(r.c>=PENUHB)h*=.2;h=Math.round(h/1000)*1000;r.c++;if(!ur)r.m++;this.hd=h;S.uang+=h;S.like+=ur<3?5-ur:1;k.catat(lawan);k.simpan();this.hitung(ur?`Finis ke-${ur+1}`:'JUARA 1!');setTimeout(()=>{if(this.f===5){this.hitung('');this.siapH=true;this.papanHasil()}},2200);k.hud()}
 papanHasil(){if(this.f!==5||!this.siapH)return;const k=this.k,L=this.urut(),q=this.aku;k.panel(`<h2>${this.ur?`Finis ke-${this.ur+1}`:'Juara 1!'}</h2><p>Hadiah <b>${k.rp(this.hd)}</b>. Waktu ${jamB(q.tf)}, lap terbaik ${jamB(this.bl)}${this.rk?'. <b>Rekor barumu!</b>':''}</p><ol class="hsl">${L.map(a=>{const f=a.aku||a.npc?a.tf:(this.F.find(f=>f[0]===a.id)||[])[1];return`<li${a.aku?' class="ku"':''}><span>${k.esc(a.aku?k.nama():a.nama)}</span><i>${f?jamB(f):'Masih balapan'}</i></li>`}).join('')}</ol><div class="bw"><button class="b" data-bl="lagi">Balapan lagi</button><button class="b w" data-bl="padok">Ke padok</button></div>`);clearTimeout(this.pt);if(L.some(a=>a.npc&&!a.tf||!a.npc&&!a.aku&&!this.F.some(f=>f[0]===a.id)))this.pt=setTimeout(()=>{if(this.f===5&&k.mode()==='panel')this.papanHasil()},1500)}
 usai(f){const k=this.k,j=this.ur!==undefined&&this.f===5&&this.ur<3?this.ur:-1;k.gelap('Kembali ke padok…',()=>{this.bersih();this.f=1;if(j>=0&&!f){const d=[0,-1.5,1.5][j],h=[.75,.5,.32][j];k.pindah(PODIUM[0]+d,PODIUM[1]+.1,0,h);k.joget()}else k.pindah(LOKET[0],LOKET[1]+1.9,PI);k.hud();f?.()})}
 bersih(){const k=this.k;clearTimeout(this.pt);if(this.f>=2)k.kirim({a:'b'});k.turun();k.kembalikan();for(const q of this.R)if(q.npc&&q.mb){k.D.remove(q.mb,q.t.root);k.buang(q.mb);q.t.buang();q.l.style.display='none'}this.R=[];this.aku=null;this.i=null;this.ur=undefined;this.siapH=false;this.ys=false;this.no=null;this.gc=0;this.hitung('');k.el(false);this.sk.nyala(0)}
 // ---- semua kendaraan: NPC menyetir, lalu tabrakan diselesaikan berpasangan
 dunia(t,dt){const R=this.R,k=this.k,c=k.S().parkir,me=this.aku,n=Math.min(4,Math.ceil(dt*40))||1,h=Math.min(dt,.12)/n;if(!c)return;me.x=c.x;me.z=c.z;me.h=c.ry;me.v=k.lajuA();
  // orang terdepan jadi patokan supaya balapan tetap rapat sampai akhir
  let dp=-1e9;for(const q of R)if(!q.npc&&!q.keluar)dp=Math.max(dp,q.s);const B=R.filter(q=>q.npc?!q.pergi:q.aku||q.ada);
  for(let i=0;i<n;i++){for(const q of B)if(q.npc)this.setirNpc(q,t,h,B,dp);
   for(let a=0;a<B.length;a++)for(let b=a+1;b<B.length;b++){const p=B[a],q=B[b],kp=p.npc||p.aku?1:0,kq=q.npc||q.aku?1:0;if(!kp&&!kq)continue;const f=bentur(p,q,kp,kq);if(!f)continue;if(p.npc)p.sT=t;if(q.npc)q.sT=t;if(f>1.2){this.kena(f,p.aku||q.aku);for(const u of[p,q]){const d=(u.aku?k.motor():u.mb)?.userData.dn;if(d)d.q+=(Math.random()-.5)*Math.min(1,f/8)*1.1}}}}
  if(this.f>=4){c.x=me.x;c.z=me.z;k.laju(me.v);k.taruh2()}this.gc*=Math.exp(-dt*4.5);
  // angin di belakang kendaraan lain: sedikit lebih kencang
  this.seret=B.some(q=>{const d=mod(q.s-me.s,PL);return q!==me&&d>3&&d<14&&Math.abs(q.o-me.o)<1.3})?1:0;
  if(this.ol&&this.tuan===k.id()&&(this.kn-=dt)<0&&R.some(q=>!q.npc&&!q.aku&&!q.keluar)){this.kn=.25;k.kirim({a:'n',no:this.no,B:R.filter(q=>q.npc).map(q=>[q.no,Math.round(q.x*10),Math.round(q.z*10),Math.round(sd(q.h)*100),Math.round(q.v*10),Math.round(q.s*10),q.tf||0])})}}
 setirNpc(q,t,dt,B,dp){if(t<q.mulai)return;this.maju(q,q.x,q.z);const s=q.s,i=q.ix,gb=garisBalap(),pj=q.mt?1.1:2.2,la=4+q.v*.42,iL=mod(i+Math.round(la/ST),N);
  if(!q.tf&&s>=PL*LAP)q.tf=Math.max(1,Math.round((t-(s-PL*LAP)/Math.max(3,q.v))*1000));if(s>=PL*LAP+70){q.pergi=true;return}
  let tj=gb[iL]+q.geser,V=q.V[mod(i+2,N)],top=q.top,rem=1e9;const lurus=Math.abs(G[iL].k)<.012;
  // jarak dengan pemain terdepan: yang ketinggalan mengejar, yang kabur sedikit menahan diri
  if(s<PL*LAP){const d=dp-s;top*=1+Math.max(-.075,Math.min(.05,d/900))}else top*=.6;
  // sesekali terlambat mengerem di tikungan tajam, tergantung watak
  if(q.V[iL]<13&&q.tk!==iL>>4){q.tk=iL>>4;q.salah=q.ac()<q.ceroboh*.13?1.1:0}if(q.salah>0){q.salah-=dt;V*=1.16;tj*=.4}
  let ap=null,dA=1e9;for(const b of B){if(b===q)continue;let d=mod(b.s-s,PL);if(d>PL/2)d-=PL;const lb=q.r+b.r+.25,pp=pj+(b.mt?1.1:2.2),be=q.o-b.o;
   if(d>0&&d<6+q.v*.95&&Math.abs(b.o-(tj*.5+q.o*.5))<lb&&d<dA&&q.v>b.v-1.2){ap=b;dA=d}
   // berdampingan: jaga jarak samping, yang nekat menjaga lebih sedikit
   if(Math.abs(d)<pp+.6&&Math.abs(be)<lb+.7){const g=(1-q.berani*.65)*(lb+.6-Math.abs(be));tj+=(be>=0?1:-1)*g*1.2}
   // yang di belakang mau menyalip di lurusan: tutup jalurnya sedikit
   if(lurus&&d<-pp&&d>-13&&b.v>q.v-.6)tj+=(b.o-q.o)*.45*q.berani}
  if(ap){const lb=q.r+ap.r+.45,ki=LB+.4-ap.o-lb,ka=LB+.4+ap.o-lb;if(q.lw!==ap||!q.sisi){q.lw=ap;const dl=G[mod(iL+8,N)].k;q.sisi=ki+dl*22>ka?1:-1}if((q.sisi>0?ki:ka)<-.1)q.sisi=-q.sisi;const ruang=q.sisi>0?ki:ka;if(ruang>-.1)tj=ap.o+q.sisi*lb;const tumpuk=Math.abs(ap.o-q.o)<q.r+ap.r-.05,c=pj+(ap.mt?1.1:2.2);if(tumpuk&&dA<c+2+Math.max(0,q.v-ap.v)*1.1)rem=Math.max(2,ap.v+(dA-c-.4)*1.6+q.berani*1.4)}else q.sisi=0;
  const bt=LB+.35-q.r*.6;tj=Math.max(-bt,Math.min(bt,tj));q.tj+=(tj-q.tj)*(1-Math.exp(-dt*(ap?4.2:2.6)));
  // NOS dipakai di lurusan, lebih sering kalau sedang mengejar
  q.nos=Math.min(1,q.nos+dt/15);if(q.nsT>0){q.nsT-=dt;top*=1.2;q.nos=Math.max(0,q.nos-dt/3.2)}else if(q.nos>.75&&lurus&&Math.abs(G[mod(iL+12,N)].k)<.015&&t>4&&q.ac()<dt*(.35+q.berani*.8))q.nsT=1.3+q.ac();
  let T=Math.min(top,V*(1-Math.min(.25,Math.abs(q.tj-gb[iL])*.018)),rem);if(Math.abs(q.o)>LB+.9)T=Math.min(T,top*.6);const goyah=Math.min(1,Math.hypot(q.kx,q.kz)/5+Math.abs(q.w)/2);T*=1-goyah*.35;
  q.v+=Math.max(-10*dt,Math.min((8.2-Math.max(0,q.v)*.29)*(q.nsT>0?1.8:1)*dt,T-q.v));
  const[x,z]=diS(s+la,q.tj),e=sd(Math.atan2(x-q.x,z-q.z)-q.h);q.h+=Math.max(-2.3*dt,Math.min(2.3*dt,e*dt*3.4))*Math.min(1,Math.abs(q.v)/3+.15)*(1-goyah*.5);
  q.x+=Math.sin(q.h)*q.v*dt;q.z+=Math.cos(q.h)*q.v*dt;redam(q,dt);const u=dekatS(q.x,q.z,q.ix,8),b=pagar(q,u.o,G[u.i].h,TEPI+.45);if(b>2)this.kena(b*.7,0);
  // macet: mundur ke tengah lintasan kalau tempatnya kosong
  if(q.v<1.6&&s<PL*LAP&&t>4){if((q.mct+=dt)>2.4){const[a,c,h]=diS(s,0);if(!B.some(b=>b!==q&&Math.hypot(b.x-a,b.z-c)<5)){Object.assign(q,{x:a,z:c,h,v:4,kx:0,kz:0,w:0,mct:0})}}}else q.mct=0;
  // menyesuaikan dengan tuan rumah. Sesaat setelah tertabrak di sini, penyesuaiannya dilonggarkan
  const y=q.sy;if(y){if(performance.now()-y.t>2500){q.sy=null;return}y.x+=Math.sin(y.h)*y.v*dt;y.z+=Math.cos(y.h)*y.v*dt;y.s+=y.v*dt;const ex=y.x-q.x,ez=y.z-q.z;if(Math.abs(y.s-q.s)>18){q.x=y.x;q.z=y.z;q.h=y.h;q.v=y.v;q.s=y.s;q.ix=mod(Math.round(y.s/ST),N)}else{const f=1-Math.exp(-dt*(t-(q.sT??-9)<.45?.8:3));q.x+=ex*f;q.z+=ez*f;q.h+=sd(y.h-q.h)*f;q.v+=(y.v-q.v)*f}}}
 gambarNpc(q,dt,wkt,kam){const m=q.mb;if(q.pergi){m.visible=q.t.root.visible=false;q.l.style.display='none';return}m.position.set(q.x,0,q.z);m.rotation.y=q.h;m.userData.roda.forEach(r=>r.rotation.x+=q.v*dt/m.userData.r);m.userData.nos=q.nsT>0;this.k.ayun(m,dt);const d=Math.hypot(q.x-kam.x,q.z-kam.z);m.visible=d<(RINGAN?170:240);const y=d<(q.mt?RINGAN?34:60:15);q.t.root.visible=y;if(y){this.k.setir(q.t,m);q.t.jarak(d);q.t.gerak(dt,0,wkt+q.no)}if(d<17)this.k.taruh(q.l,m.position,1.95);else q.l.style.display='none'}
 // ---- layar
 hitung(t){const e=this.eh??=document.getElementById('hit');if(e.textContent!==t){e.textContent=t;e.hidden=!t;e.classList.remove('ada');if(t){void e.offsetWidth;e.classList.add('ada')}}}
 peta(){const c=this.cv??=document.getElementById('bpt'),n=this.UK=220;c.width=c.height=n;const z=[1e9,1e9,-1e9,-1e9];for(const q of G){z[0]=Math.min(z[0],q.x);z[1]=Math.min(z[1],q.z);z[2]=Math.max(z[2],q.x);z[3]=Math.max(z[3],q.z)}const sk=(n-26)/Math.max(z[2]-z[0],z[3]-z[1]);this.pk=(x,y)=>[13+(x-z[0])*sk+(n-26-(z[2]-z[0])*sk)/2,13+(y-z[1])*sk+(n-26-(z[3]-z[1])*sk)/2];const d=this.pt0=document.createElement('canvas');d.width=d.height=n;const x=d.getContext('2d');x.lineJoin='round';for(const[w,s]of[[13,'#0f1a33'],[8,'#ffffff']]){x.lineWidth=w;x.strokeStyle=s;x.beginPath();G.forEach((q,i)=>{const[a,b]=this.pk(q.x,q.z);i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();x.stroke()}const[a,b]=this.pk(G[0].x,G[0].z);x.fillStyle='#d7261e';x.fillRect(a-2,b-9,4,18)}
 gambar(){const q=this.aku;if(!q||!this.pk)return;const x=this.cv.getContext('2d');x.clearRect(0,0,this.UK,this.UK);x.drawImage(this.pt0,0,0);const ti=(a,r,w)=>{const[u,v]=a.aku||a.npc?diS(a.s,0):[G[a.ix].x,G[a.ix].z],[c,d]=this.pk(u,v);x.beginPath();x.arc(c,d,r,0,7);x.fillStyle=w;x.fill();x.lineWidth=2.5;x.strokeStyle='#0f1a33';x.stroke()};for(const a of this.R)if(!a.aku&&!a.keluar)ti(a,7,a.npc?'#9fb0cc':'#ff8a1e');ti(q,9.5,'#ffd028');
  const L=this.urut(),e=this.ei??={p:document.getElementById('bps'),l:document.getElementById('blp'),t:document.getElementById('bwk')},ps=q.tf&&this.ur!==undefined?this.ur:L.indexOf(q),isi=[`${ps+1}/${L.length}`,`Lap ${Math.max(1,Math.min(LAP,this.lap+1))}/${LAP}`,jamB(Math.max(0,q.tf||this.t*1000||0))];['p','l','t'].forEach((a,i)=>{if(e[a].textContent!==isi[i])e[a].textContent=isi[i]})}
}

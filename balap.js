// Balapan di Sirkuit SOSMED: 3 lap, 3 mode, sampai 8 pembalap. Server mengatur antrean, jam mulai, dan waktu finis.
// Pembalap warga (NPC) dihitung dari nomor balapan yang sama, jadi semua HP melihat mereka di tempat yang sama tanpa pesan tambahan.
import {T,RINGAN} from './alat.js?v=0e497493';
import {Tokoh} from './tokoh.js?v=0e497493';
import {ORANG} from './ojek.js?v=0e497493';
import {diSirkuit} from './denah.js?v=0e497493';
import {Sirkuit,G,N,PL,LAP,LB,TEPI,ST,TIKUNG,diS,dekatS,kotakStart,garisBalap,pasangBatas,LOKET,PULANGS,PODIUM,DATANG} from './sirkuit.js?v=0e497493';
export {diSirkuit};
const PI=Math.PI,mod=(a,n)=>((a%n)+n)%n,sd=v=>Math.atan2(Math.sin(v),Math.cos(v));
export const MODE=[['Campuran','Mobil dan motor'],['Mobil saja','Khusus mobil'],['Motor saja','Khusus motor']],HADIAHB=[150000,100000,60000,25000],PENUHB=5,ISI=8;
export const jamB=t=>{const m=Math.floor(t/6e4),d=(t%6e4)/1e3;return`${m}.${d.toFixed(2).padStart(5,'0').replace('.',',')}`};
// kendaraan disetarakan: yang paling pelan di kampung tetap bisa bersaing, yang mahal unggul sedikit
export const lajuB=v=>19+(Math.max(11,Math.min(21,v))-11)*.22;
const LOLOS=[()=>true,c=>!c.m,c=>!!c.m];
// lawan NPC: laju tiap titik dihitung dari tikungan, lalu dijadikan tabel waktu. b = nomor acak balapan
const acakB=b=>{let s=(b>>>0)%2147483646+1;return()=>(s=(s*48271)%2147483647)/2147483647};
export const buatNpc=(b,m,slot,no)=>{const r=acakB(b*31+no*977+5),mtr=m===2||m===0&&no%2===1,o=garisBalap(),top=18.2+r()*2.6,lat=9+r()*3.6,geser=(r()-.5)*2.2,V=new Float64Array(N),H=[];for(let i=0;i<N;i++){const q=G[i];H.push([q.x+Math.cos(q.h)*o[i],q.z-Math.sin(q.h)*o[i]])}
 for(let i=0;i<N;i++){const a=H[mod(i-3,N)],c=H[i],e=H[mod(i+3,N)],h=Math.atan2(c[0]-a[0],c[1]-a[1]),g=Math.atan2(e[0]-c[0],e[1]-c[1]),k=Math.abs(sd(g-h))/(3*ST);V[i]=Math.min(top,Math.sqrt(lat/(k+.004)))}
 for(let p=0;p<2;p++)for(let i=N*2;i>0;i--)V[mod(i-1,N)]=Math.min(V[mod(i-1,N)],Math.sqrt(V[mod(i,N)]**2+2*7*ST));
 const s0=kotakStart(slot)[0],W=[],S=[];let s=s0,v=0,t=.12+r()*.35;const dt=.1;W.push(0,t);S.push(s,s);while(s<PL*LAP+60&&W.length<6000){const i=Math.floor(mod(s,PL)/ST)%N;v=Math.min(V[i],v+dt*(5.2-v*.16));s+=v*dt;t+=dt;W.push(t);S.push(s)}
 let f=0;for(let i=1;i<S.length;i++)if(S[i]>=PL*LAP){f=(W[i-1]+(W[i]-W[i-1])*(PL*LAP-S[i-1])/(S[i]-S[i-1]))*1000;break}
 return{npc:true,no,slot,m:mtr?1:0,j:mtr?[4,3,2,0,1][Math.floor(r()*5)]:[2,4,3,1,0][Math.floor(r()*5)],w:Math.floor(r()*8),W,S,geser,finis:Math.round(f),i:0}};
export class Balap{
 // k: {S, D, id, kabar, bunyi, panel, tutup, hud, pinjam(m,j,w,x,z,ry), kembalikan, pasang(), motor(), naikkan(), turun, naik(), laju(v), pindah(x,z,arah), gelap(t,f), masuk(y), pos, label, taruh, buatKen, buang, setir(o,m), ayun, LW, KEN, warna, rp, esc, nama, kirim(b)->bool, level(), jalurMobil, el, hai}
 constructor(k){this.k=k;this.f=0;this.sk=new Sirkuit(k.D);this.R=[];this.jd=0;pasangBatas(()=>this.f>=3?this.i:null)}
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
  else if(d.a==='f'&&this.no===d.no&&Array.isArray(d.F)){this.F=d.F;this.x=d.x||[];this.papanHasil()}}
 mulai(no,b,P,ms){const k=this.k;this.f=3;this.no=no;this.F=[];this.x=[];this.t0=performance.now()+Math.min(12000,Math.max(3500,ms));const aku=Math.max(0,P.indexOf(k.id()));k.gelap('Menuju garis start…',()=>{if(this.f!==3)return;
   this.R=P.map((id,i)=>i===aku?{aku:true,id,slot:i,nama:k.nama()}:{id,slot:i,nama:'Pemain'});for(let i=P.length;i<ISI;i++){const q=buatNpc(b,this.m,i,i);q.nama=ORANG[(b+i*5)%ORANG.length][0];q.id='n'+i;this.R.push(q)}
   for(const q of this.R){const[s,o]=kotakStart(q.slot);q.s=s;q.o=o;q.ix=mod(Math.round(s/ST),N);if(q.npc){q.mb=k.buatKen({m:q.m,j:q.j,w:k.warna(q.w)});const[jk,g]=ORANG[(b+q.no*5)%ORANG.length][2];q.t=new Tokoh(jk,{...g});k.D.add(q.mb,q.t.root);q.l=k.label('bl'+q.no,q.nama);const[x,z,h]=diS(s,o);q.mb.position.set(x,0,z);q.mb.rotation.y=h}}
   const q=this.R[aku],[s,o]=kotakStart(aku),[x,z,h]=diS(s,o);this.aku=q;this.i=q.ix;this.sA=s;this.lap=0;this.tl=0;this.bl=0;this.sl=0;this.dm=0;this.maksS=s;this.berhentiT=0;
   k.tutup();if(typeof this.kd==='number')k.pakai(this.kd,x,z,h);else k.pinjam(this.kd==='pt'?1:0,0,this.kd==='pt'?'#d7261e':'#1647b8',x,z,h);k.naikkan();k.el(true);this.peta();this.gambar(true);k.hud()})}
 // ---- dipakai setir()
 laju(c,nos){const V=lajuB(this.k.KEN(c).v)*(nos?1.24:1),q=this.aku;return q&&Math.abs(q.o)>LB+.9?V*.45:V}
 balik(){const c=this.k.S().parkir,[x,z,h]=diS(mod(this.sA,PL),0);c.x=x;c.z=z;c.ry=h;this.k.laju(0);this.k.taruh2()}
 menyerah(){this.k.kirim({a:'b'});this.k.kabar('Kamu berhenti balap.',2200);this.usai()}
 // posisi setiap pembalap diukur dalam meter sejak garis start, lewat jalan yang benar-benar dilalui
 maju(q,x,z){const e=dekatS(x,z,q.ix,8);let d=e.s-mod(q.s,PL);if(d>PL/2)d-=PL;if(d<-PL/2)d+=PL;q.s+=d;q.o=e.o;q.ix=e.i}
 urut(){const L=PL*LAP,w=q=>q.aku?q.tf:q.npc?q.lewat?q.finis:0:(this.F.find(f=>f[0]===q.id)||[])[1]||0;return this.R.filter(q=>!q.keluar).sort((a,b)=>{const x=w(a),y=w(b);if(x&&y)return x-y;if(x)return-1;if(y)return 1;return Math.min(L,b.s)-Math.min(L,a.s)})}
 gerak(dt,wkt,kam){if(!this.f)return;const k=this.k,p=k.pos(),n=performance.now();if(!diSirkuit(p.x,p.z)&&this.f){this.tinggalkan();k.hud();return}
  if(this.A){const v=this.A.o.root.position,d=Math.hypot(kam.x-v.x,kam.z-v.z);this.A.o.jarak(d);this.A.o.gerak(dt,0,wkt+2);if(d<34&&this.f<3)k.taruh(this.A.l,v,2.02);else this.A.l.style.display='none'}
  if(this.f===2){if(!this.ol&&n>this.mulaiAntre||this.ol&&n>this.mulaiAntre+7000){const b=Math.random()*1e6|0;if(this.ol)k.kirim({a:'b'});this.ol=false;this.mulai('l'+b,b,[k.id()],7000)}else if(((this.jd-=dt))<0){this.jd=1;k.hud()}return}
  if(this.f<3||!this.aku)return;const t=(n-this.t0)/1000;this.t=t;
  // lampu start: lima merah menyala satu per satu, lalu hijau
  if(this.f===3){const l=t<-5?0:Math.min(5,Math.floor(t+6));this.sk.nyala(t<0?l:-1);if(l!==this.lh&&t<0){this.lh=l;if(l)k.bunyi('klik');this.hitung(t>-3.2?String(Math.max(1,Math.ceil(-t))):'')}if(t>=0){this.f=4;this.lh=0;this.sl=0;this.hitung('GAS!');setTimeout(()=>this.f===4&&this.hitung(''),900);k.bunyi('sukses');k.hud()}}
  for(const q of this.R){if(q.npc)this.jalanNpc(q,t,dt,wkt,kam);else if(!q.aku){const w=k.LW().get(q.id);if(w){q.nama=w.nama||q.nama;q.hilangT=0;const v=(w.mb||w.o.root).position;if(diSirkuit(v.x,v.z))this.maju(q,v.x,v.z)}else if((q.hilangT=(q.hilangT||0)+dt)>8&&!this.F.some(f=>f[0]===q.id))q.keluar=true;if(this.x.includes(q.id))q.keluar=true}}
  const c=k.S().parkir,q=this.aku;if(c&&k.naik()){this.maju(q,c.x,c.z);this.i=q.ix;this.sA=q.s;if(this.f===4)this.balapku(q,t,dt,c)}else if(this.f===4){this.menyerah();return}
  if((this.jd-=dt)<0){this.jd=.12;this.gambar()}}
 balapku(q,t,dt,c){const k=this.k;const lap=Math.floor(q.s/PL);if(q.s>=0&&lap>this.lap){const w=(t-this.sl)*1000;this.lap=lap;this.sl=t;if(!this.bl||w<this.bl)this.bl=w;k.bunyi('ting');if(lap<LAP)k.kabar(`Lap ${lap}: ${jamB(w)}${lap===LAP-1?'. Lap terakhir!':''}`,2400);else return this.finis(q,t)}
  // salah arah, dan macet terlalu lama
  const e=Math.cos(sd(c.ry-G[q.ix].h)),v=this.k.lajuKini();this.sar=e<-.25&&v>2?(this.sar||0)+dt:0;const y=this.sar>.7;if(y!==this.ys){this.ys=y;this.hitung(y?'Putar balik!':'')}
  if(q.s>this.maksS+2){this.maksS=q.s;this.dm=0}else if((this.dm+=dt)>7&&v<1.5&&q.s>2){this.dm=0;this.balik();k.kabar('Dikembalikan ke lintasan',1600)}}
 finis(q,t){const k=this.k;q.tf=Math.round(t*1000);this.f=5;this.tF=performance.now();k.bunyi('sukses');k.kirim({a:'f',t:q.tf,l:Math.round(this.bl)});if(typeof this.no==='string'||!this.ol)this.F=[[q.id,q.tf]];const r=this.rekor,S=k.S();if(r.h!==S.hari){r.h=S.hari;r.c=0}this.rk=!r.r[this.m]||this.bl<r.r[this.m];if(this.rk)r.r[this.m]=Math.round(this.bl);r.n++;
  const lawan=this.R.filter(q=>!q.npc&&!q.keluar).length>1;let ur=this.urut().indexOf(q);this.ur=ur;let h=HADIAHB[Math.min(3,ur)];if(!lawan)h/=2;if(r.c>=PENUHB)h*=.2;h=Math.round(h/1000)*1000;r.c++;if(!ur)r.m++;this.hd=h;S.uang+=h;S.like+=ur<3?5-ur:1;k.catat(lawan);k.simpan();this.hitung(ur?`Finis ke-${ur+1}`:'JUARA 1!');setTimeout(()=>{if(this.f===5){this.hitung('');this.siapH=true;this.papanHasil()}},2200);k.hud()}
 papanHasil(){if(this.f!==5||!this.siapH)return;const k=this.k,L=this.urut(),q=this.aku;k.panel(`<h2>${this.ur?`Finis ke-${this.ur+1}`:'Juara 1!'}</h2><p>Hadiah <b>${k.rp(this.hd)}</b>. Waktu ${jamB(q.tf)}, lap terbaik ${jamB(this.bl)}${this.rk?'. <b>Rekor barumu!</b>':''}</p><ol class="hsl">${L.map(a=>{const f=a.aku?a.tf:a.npc?a.lewat?a.finis:0:(this.F.find(f=>f[0]===a.id)||[])[1];return`<li${a.aku?' class="ku"':''}><span>${k.esc(a.aku?k.nama():a.nama)}</span><i>${f?jamB(f):'Masih balapan'}</i></li>`}).join('')}</ol><div class="bw"><button class="b" data-bl="lagi">Balapan lagi</button><button class="b w" data-bl="padok">Ke padok</button></div>`);clearTimeout(this.pt);if(L.some(a=>a.npc&&!a.lewat||!a.npc&&!a.aku&&!this.F.some(f=>f[0]===a.id)))this.pt=setTimeout(()=>{if(this.f===5&&k.mode()==='panel')this.papanHasil()},1500)}
 usai(f){const k=this.k,j=this.ur!==undefined&&this.f===5&&this.ur<3?this.ur:-1;k.gelap('Kembali ke padok…',()=>{this.bersih();this.f=1;if(j>=0&&!f){const d=[0,-1.5,1.5][j],h=[.75,.5,.32][j];k.pindah(PODIUM[0]+d,PODIUM[1]+.1,0,h);k.joget()}else k.pindah(LOKET[0],LOKET[1]+1.9,PI);k.hud();f?.()})}
 bersih(){const k=this.k;clearTimeout(this.pt);if(this.f===2||this.f>=3&&this.f<5)k.kirim({a:'b'});k.turun();k.kembalikan();for(const q of this.R)if(q.npc&&q.mb){k.D.remove(q.mb,q.t.root);k.buang(q.mb);q.t.buang();q.l.style.display='none'}this.R=[];this.aku=null;this.i=null;this.ur=undefined;this.siapH=false;this.ys=false;this.no=null;this.hitung('');k.el(false);this.sk.nyala(0)}
 jalanNpc(q,t,dt,wkt,kam){const{W,S}=q,m=q.mb;let i=q.i;while(i<W.length-2&&W[i+1]<t)i++;q.i=i;const u=t<=0?0:Math.max(0,Math.min(1,(t-W[i])/(W[i+1]-W[i]||1))),s=S[i]+(S[i+1]-S[i])*u,v=t<=0?0:(S[i+1]-S[i])/(W[i+1]-W[i]||1);q.s=s;if(!q.lewat&&t*1000>=q.finis)q.lewat=true;if(s>=PL*LAP+50){m.visible=q.t.root.visible=false;q.l.style.display='none';return}
  const gb=garisBalap(),a=mod(s,PL)/ST,j=Math.floor(a)%N,o=gb[j]+(gb[(j+1)%N]-gb[j])*(a-Math.floor(a)),[,o0]=kotakStart(q.slot),b=Math.max(0,Math.min(1,(s-S[0]-4)/45)),off=Math.max(-LB+1,Math.min(LB-1,o0+(o+q.geser*.9-o0)*b*b*(3-2*b))),[x,z,h]=diS(s,off),lx=q.lx??off,g=Math.atan2(off-lx,Math.max(.05,v*dt));q.lx=off;m.position.set(x,0,z);const e=sd(h+Math.max(-.25,Math.min(.25,g))-m.rotation.y);m.rotation.y+=e*Math.min(1,dt*9);q.o=off;
  m.userData.roda.forEach(r=>r.rotation.x+=v*dt/m.userData.r);k0(this.k,m,dt);const d=Math.hypot(x-kam.x,z-kam.z);m.visible=d<(RINGAN?170:240);const y=d<(q.m?RINGAN?34:60:15);q.t.root.visible=y;if(y){this.k.setir(q.t,m);q.t.jarak(d);q.t.gerak(dt,0,wkt+q.no)}if(d<17)this.k.taruh(q.l,m.position,1.95);else q.l.style.display='none'}
 // ---- layar
 hitung(t){const e=this.eh??=document.getElementById('hit');if(e.textContent!==t){e.textContent=t;e.hidden=!t;e.classList.remove('ada');if(t){void e.offsetWidth;e.classList.add('ada')}}}
 peta(){const c=this.cv??=document.getElementById('bpt'),n=this.UK=220;c.width=c.height=n;const z=[1e9,1e9,-1e9,-1e9];for(const q of G){z[0]=Math.min(z[0],q.x);z[1]=Math.min(z[1],q.z);z[2]=Math.max(z[2],q.x);z[3]=Math.max(z[3],q.z)}const sk=(n-26)/Math.max(z[2]-z[0],z[3]-z[1]);this.pk=(x,y)=>[13+(x-z[0])*sk+(n-26-(z[2]-z[0])*sk)/2,13+(y-z[1])*sk+(n-26-(z[3]-z[1])*sk)/2];const d=this.pt0=document.createElement('canvas');d.width=d.height=n;const x=d.getContext('2d');x.lineJoin='round';for(const[w,s]of[[13,'#0f1a33'],[8,'#ffffff']]){x.lineWidth=w;x.strokeStyle=s;x.beginPath();G.forEach((q,i)=>{const[a,b]=this.pk(q.x,q.z);i?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();x.stroke()}const[a,b]=this.pk(G[0].x,G[0].z);x.fillStyle='#d7261e';x.fillRect(a-2,b-9,4,18)}
 gambar(){const q=this.aku;if(!q||!this.pk)return;const x=this.cv.getContext('2d');x.clearRect(0,0,this.UK,this.UK);x.drawImage(this.pt0,0,0);const ti=(a,r,w)=>{const[u,v]=a.aku||a.npc?diS(a.s,0):[G[a.ix].x,G[a.ix].z],[c,d]=this.pk(u,v);x.beginPath();x.arc(c,d,r,0,7);x.fillStyle=w;x.fill();x.lineWidth=2.5;x.strokeStyle='#0f1a33';x.stroke()};for(const a of this.R)if(!a.aku&&!a.keluar)ti(a,7,a.npc?'#9fb0cc':'#ff8a1e');ti(q,9.5,'#ffd028');
  const L=this.urut(),e=this.ei??={p:document.getElementById('bps'),l:document.getElementById('blp'),t:document.getElementById('bwk')},ps=q.tf&&this.ur!==undefined?this.ur:L.indexOf(q),isi=[`${ps+1}/${L.length}`,`Lap ${Math.max(1,Math.min(LAP,this.lap+1))}/${LAP}`,jamB(Math.max(0,q.tf||this.t*1000||0))];['p','l','t'].forEach((a,i)=>{if(e[a].textContent!==isi[i])e[a].textContent=isi[i]})}
}
const k0=(k,m,dt)=>k.ayun(m,dt);

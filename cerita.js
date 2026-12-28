// Warga Kota SOSMED dan Desa Gelap, serta cerita penyelidikan: kumpulkan tiga bukti, lalu lapor ke pos ronda. Semua tokoh dan pejabat di sini karangan
import {Figuran} from './figuran.js?v=2d75f868';
import {BUKTI,KLUB,diKlub,diRuangLC,ORANGG,ORANGK} from './gelap.js?v=2d75f868';
import {ORANGPJ,RUMAHP} from './pejabat.js?v=2d75f868';
import {Menara} from './rooftop.js?v=2d75f868';
import {buatMobil} from './mobil.js?v=2d75f868';
import {U} from './nyata.js?v=2d75f868';
import {Karaoke,LT2,tengahRoom,nomorRoom} from './karaoke.js?v=2d75f868';
const{x:X,z:Z}=KLUB;
export class Cerita{
 // k: {S, D, desa, label, kabar, adegan, uang, hati, bunyi, tuju, panel, simpan, halangan, pos, soda(), joget(n)}
 constructor(k){this.k=k;this.a=new Figuran(k.D,{...k,id:'k'},ORANGK());this.b=new Figuran(k.D,{...k,id:'g',sekat:p=>p.x>-172?0:diRuangLC(p)?9:1+nomorRoom(p.x-X,p.y,p.z-Z)},[...ORANGG(()=>!this.lapor),...ORANGPJ(()=>!this.lapor)]);this.g=k.desa.userData.gelap;this.kota=k.desa.userData.kota;this.mb=null;this.LC=this.b.L.filter(q=>q.lc);this.kar=new Karaoke({...k,LC:this.LC.map(q=>q.n),lc:R=>this.lcRoom(R),aksiLC:A=>this.aksiRoom(A),tuju:()=>k.tuju('klub')},this.g.L2);this.mn=new Menara(k,this.kota.mn)}
 get s(){const S=this.k.S;return S.slk?.h===S.hari?S.slk:S.slk={h:S.hari,b:0,l:0}}
 get lapor(){return this.k.S.slk?.h===this.k.S.hari&&!!this.k.S.slk.l}
 gerak(dt,wkt,p,kam){const kota=p.x>120&&p.z>-150,gelap=p.x<-118&&p.z>-150&&p.z<-12;if(kota||this.kt){this.a.gerak(dt,wkt,p,kam);this.mn.gerak(dt,wkt,p,kam)}if(gelap||this.gt)this.b.gerak(dt,wkt,p,kam);if(this.kt&&!kota)this.a.kosongkan();if(this.gt&&!gelap)this.b.kosongkan();if(gelap&&!this.gt){this.kar.segar();this.kar.minta()}this.kt=kota;this.gt=gelap;this.kota.gerak(dt,p,kam,kota?[...this.a.L.filter(q=>q.o).map(q=>q.o.root.position),...this.k.orang()]:[]);this.kabut(kam);this.lagu=this.kar.gerak(dt,p,kam,gelap&&diKlub(p),this.k.utama());if(this.mb)this.mb.visible=gelap&&!this.lapor;this.MP?.forEach(m=>m.visible=gelap&&Math.hypot(m.position.x-kam.x,m.position.z-kam.z)<75);if(!gelap)return;
  this.g.gerak(wkt,p,!this.lapor,dt);if(!this.mb&&p.x<-140){const m=this.mb=buatMobil(1,'#101114');m.position.set(-162.2,0,-95.2);m.rotation.y=.5;this.k.D.add(m);this.k.halangan.push({x:-162.2,z:-95.2,w:.95,d:2.2,ry:.5,rumah:1});this.MP=RUMAHP.map(([x,z,r,,,,w],i)=>{const m=buatMobil([1,2,0][i%3],w),s=Math.sin(r),c=Math.cos(r),X=x+4.6*c+5.9*s,Z=z-4.6*s+5.9*c;m.position.set(X,.05,Z);m.rotation.y=r;this.k.D.add(m);this.k.halangan.push({x:X,z:Z,w:.95,d:2.2,ry:r,rumah:1});return m})}
  if(p.x<-150&&!this.k.S.dgl){this.k.S.dgl=1;this.k.simpan();this.k.kabar('Desa Los Gelap, sarang kartel. Ada yang tidak beres di sini. Kumpulkan 3 bukti dari jauh, lalu lapor ke pos ronda.',5200)}
  if(!this.lapor&&!this.kabur){const q=this.b.L.find(q=>q.o&&q.g==='Bandar'&&Math.hypot(q.x-p.x,q.z-p.z)<2.6);if(q){this.kabur=1;this.k.kabar(`${q.n}: Ngapain lihat-lihat? Pergi sana!`,2600);setTimeout(()=>this.kabur=0,9000)}}}
 label(taruh,p){if(this.kt){this.a.label(taruh,p);this.mn.label(taruh,p)}if(this.gt)this.b.label(taruh,p)}
 // udara kota dan desa di malam hari: kabut hangat dari lampu jalan
 kabut(kam){const F=this.k.D.fog,m=U.malam.value,k=kam.z<-150?0:Math.max(0,Math.min(1,(kam.x-128)/45)),g=Math.max(0,Math.min(1,(-128-kam.x)/25))*(kam.z<-8&&kam.z>-150?1:0),e=Math.max(k,g)*m;if(e<.01)return;this.w??=F.color.clone();F.color.lerp(this.w.set(k>g?'#5a3a1f':'#20261f'),e*(k>g?.80:.6));F.near+=((k>g?16:20)-F.near)*e;F.far+=((k>g?205:180)-F.far)*e}
 // ---- LC menunggu di room yang menyewanya, di lantai 2
 lcRoom(R){const L=this.LC,X0=KLUB.x,Z0=KLUB.z;L.forEach((q,i)=>{const r=R.findIndex(a=>a&&a.lc===i);if(r<0){if(q.ikut)this.b.pulang(q);return}if(q.ikut&&q.ikut.n===r)return;q.ikut={n:r,y:LT2};this.tempatLC(q,r,'')})}
 tempatLC(q,r,a){const w=q.ikut,c=KLUB.x+tengahRoom(r);q.aksi=a;w.d=a?0:1;w.x=c+(a==='nyanyi'?.75:a==='joget'?-.95:1.92);w.z=KLUB.z+(a==='nyanyi'?-3.95:a==='joget'?-2.7:1.35);w.y=LT2+(a==='nyanyi'?.125:a?.012:.02);w.r=a?0:-Math.PI/2;(this.kar.lcDi??=[])[r]={x:w.x,z:w.z};q.x=w.x;q.z=w.z;q.o?.root.position.set(w.x,w.y,w.z)}
 aksiRoom(A){A.forEach((a,r)=>{if(a===null)return;const q=this.LC.find(q=>q.ikut?.n===r);if(q&&(q.aksi||'')!==a)this.tempatLC(q,r,a)})}
 klik(b){return this.kar.klik(b)||this.mn.klik(b)}
 // suara diskotik: keras di dalam, sayup dari luar
 dentum(p){if(!this.gt)return 0;const d=Math.hypot(p.x-X,p.z-Z);if(this.lagu)return 0;return diKlub(p)?p.y>2.5?this.kar.di>=0?.1:.35:1:Math.max(0,.3*(1-(d-7)/30))}
 aksi(L,q,p){if(this.kt)this.mn.aksi(L,p);const F0=this.kt&&this.mn.dk&&this.mn.f.dekat(p)?this.mn.f:null,F=F0||(this.kt?this.a:this.gt?this.b:null);if(F){const r=F.dekat(p);if(r&&!r.q.ikut)L.push([1.6,`Ngobrol dengan ${r.q.n}`,()=>{F.bicara=r.q;this.k.adegan(r.q.o,F.ngobrol(r.q),{kata:t=>{const l=r.q.l;if(!l)return;l.firstChild.textContent=t;l.firstChild.hidden=!t},hadap:false,lalu:()=>F.bicara=null})}])}
  if(!this.gt){if(this.s.b===7&&!this.s.l)q(this.k.pos,3.6,'Laporkan Desa Gelap',()=>this.kirim());return}
  if(!this.lapor)BUKTI.forEach(([,x,z],i)=>{if(this.s.b>>i&1)return;const d=Math.hypot(p.x-x,p.z-z);if(d<8.5&&(d>3||i===2))L.push([1.2,'Foto diam-diam',()=>this.ambil(i)])});
  if(Math.hypot(p.x-X,p.z-Z)<16)this.kar.aksiPintu(L);if(diKlub(p)){this.kar.aksi(L);if(p.y>1.5)return;q([X+5.6,Z+4],2.2,'Beli soda dingin',()=>this.k.soda());if(Math.hypot(p.x-X-6,p.z-Z-1.4)<4.4)L.push([.35,this.kar.milik>=0?'Room-ku':'Sewa LC dan room',()=>this.kar.pilih()]);q([X-4,Z+.6],3.4,'Goyang di lantai dansa',()=>this.k.joget('joget'));q([X+8.4,Z-1.2],2.2,'Nyanyi karaoke',()=>this.k.joget('nyanyi'))}}
 ambil(i){const s=this.s;s.b|=1<<i;const n=[0,1,2].filter(e=>s.b>>e&1).length;this.k.bunyi('foto');this.k.simpan();this.k.panel(`<h2>Bukti ${n} dari 3</h2><p><b>${BUKTI[i][0]}.</b> ${BUKTI[i][3]}.</p><p>${n<3?'Cari bukti berikutnya, tetap jaga jarak.':'Buktinya sudah cukup. Laporkan ke pos ronda.'}</p><div class="bw"><button class="b" data-a="tutup">Oke</button></div>`);if(n===3)this.k.tuju('pos')}
 kirim(){const s=this.s;s.l=1;this.k.uang(500000);this.k.hati(8);this.k.bunyi('sukses');this.k.simpan();this.k.panel('<h2>Laporan diterima</h2><p>Polisi langsung menggerebek Desa Los Gelap berkat buktimu. Kamu dapat <b>Rp500.000</b> dan 8 hati.</p><p>Di dunia nyata, kalau kamu atau temanmu butuh bantuan soal narkoba, hubungi BNN di 184.</p><div class="bw"><button class="b" data-a="tutup">Mantap</button></div>')}
}

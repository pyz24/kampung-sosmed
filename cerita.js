// Warga Kota SOSMED dan Desa Gelap, serta cerita penyelidikan: kumpulkan tiga bukti, lalu lapor ke pos ronda. Semua tokoh dan pejabat di sini karangan
import {Figuran} from './figuran.js?v=189d7eaf';
import {BUKTI,KLUB,diKlub,ORANGG,ORANGK} from './gelap.js?v=189d7eaf';
import {buatMobil} from './mobil.js?v=189d7eaf';
const{x:X,z:Z}=KLUB;
export class Cerita{
 // k: {S, D, desa, label, kabar, adegan, uang, hati, bunyi, tuju, panel, simpan, halangan, pos, soda(), joget(n)}
 constructor(k){this.k=k;this.a=new Figuran(k.D,{...k,id:'k'},ORANGK());this.b=new Figuran(k.D,{...k,id:'g'},ORANGG(()=>!this.lapor));this.g=k.desa.userData.gelap;this.mb=null}
 get s(){const S=this.k.S;return S.slk?.h===S.hari?S.slk:S.slk={h:S.hari,b:0,l:0}}
 get lapor(){return this.k.S.slk?.h===this.k.S.hari&&!!this.k.S.slk.l}
 gerak(dt,wkt,p,kam){const kota=p.x>120,gelap=p.x<-118&&p.z>-150&&p.z<-30;if(kota||this.kt)this.a.gerak(dt,wkt,p,kam);if(gelap||this.gt)this.b.gerak(dt,wkt,p,kam);if(this.kt&&!kota)this.a.kosongkan();if(this.gt&&!gelap)this.b.kosongkan();this.kt=kota;this.gt=gelap;if(this.mb)this.mb.visible=gelap&&!this.lapor;if(!gelap)return;
  this.g.gerak(wkt,p,!this.lapor);if(!this.mb&&p.x<-140){const m=this.mb=buatMobil(1,'#101114');m.position.set(-162.2,0,-95.2);m.rotation.y=.5;this.k.D.add(m);this.k.halangan.push({x:-162.2,z:-95.2,w:.95,d:2.2,ry:.5,rumah:1})}
  if(p.x<-150&&!this.k.S.dgl){this.k.S.dgl=1;this.k.simpan();this.k.kabar('Desa Gelap. Ada yang tidak beres di sini. Kumpulkan 3 bukti dari jauh, lalu lapor ke pos ronda.',5200)}
  if(!this.lapor&&!this.kabur){const q=this.b.L.find(q=>q.o&&q.g==='Bandar'&&Math.hypot(q.x-p.x,q.z-p.z)<2.6);if(q){this.kabur=1;this.k.kabar(`${q.n}: Ngapain lihat-lihat? Pergi sana!`,2600);setTimeout(()=>this.kabur=0,9000)}}}
 label(taruh,p){if(this.kt)this.a.label(taruh,p);if(this.gt)this.b.label(taruh,p)}
 // suara diskotik: keras di dalam, sayup dari luar
 dentum(p){if(!this.gt)return 0;const d=Math.hypot(p.x-X,p.z-Z);return diKlub(p)?1:Math.max(0,.3*(1-(d-7)/30))}
 aksi(L,q,p){const F=this.kt?this.a:this.gt?this.b:null;if(F){const r=F.dekat(p);if(r)L.push([1.6,`Ngobrol dengan ${r.q.n}`,()=>{F.bicara=r.q;this.k.adegan(r.q.o,F.ngobrol(r.q),{kata:t=>{const l=r.q.l;if(!l)return;l.firstChild.textContent=t;l.firstChild.hidden=!t},hadap:false,lalu:()=>F.bicara=null})}])}
  if(!this.gt){if(this.s.b===7&&!this.s.l)q(this.k.pos,3.6,'Laporkan Desa Gelap',()=>this.kirim());return}
  if(!this.lapor)BUKTI.forEach(([,x,z],i)=>{if(this.s.b>>i&1)return;const d=Math.hypot(p.x-x,p.z-z);if(d<8.5&&(d>3||i===2))L.push([1.2,'Foto diam-diam',()=>this.ambil(i)])});
  if(diKlub(p)){q([X+5.6,Z+4],2.2,'Beli soda dingin',()=>this.k.soda());q([X-4,Z+.6],3.4,'Joget di lantai dansa',()=>this.k.joget('joget'));q([X+8.4,Z-1.2],2.4,'Nyanyi karaoke',()=>this.k.joget('nyanyi'))}}
 ambil(i){const s=this.s;s.b|=1<<i;const n=[0,1,2].filter(e=>s.b>>e&1).length;this.k.bunyi('foto');this.k.simpan();this.k.panel(`<h2>Bukti ${n} dari 3</h2><p><b>${BUKTI[i][0]}.</b> ${BUKTI[i][3]}.</p><p>${n<3?'Cari bukti berikutnya, tetap jaga jarak.':'Buktinya sudah cukup. Laporkan ke pos ronda.'}</p><div class="bw"><button class="b" data-a="tutup">Oke</button></div>`);if(n===3)this.k.tuju('pos')}
 kirim(){const s=this.s;s.l=1;this.k.uang(500000);this.k.hati(8);this.k.bunyi('sukses');this.k.simpan();this.k.panel('<h2>Laporan diterima</h2><p>Polisi langsung menggerebek Desa Gelap berkat buktimu. Kamu dapat <b>Rp500.000</b> dan 8 hati.</p><p>Di dunia nyata, kalau kamu atau temanmu butuh bantuan soal narkoba, hubungi BNN di 184.</p><div class="bw"><button class="b" data-a="tutup">Mantap</button></div>')}
}

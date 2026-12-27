// Warga Kota SOSMED dan Desa Gelap, serta cerita penyelidikan: kumpulkan tiga bukti, lalu lapor ke pos ronda. Semua tokoh dan pejabat di sini karangan
import {Figuran} from './figuran.js?v=ba44a23f';
import {BUKTI,KLUB,diKlub,ORANGG,ORANGK} from './gelap.js?v=ba44a23f';
import {buatMobil} from './mobil.js?v=ba44a23f';
import {U} from './nyata.js?v=ba44a23f';
const{x:X,z:Z}=KLUB,HARGALC=100000,LAMALC=300;
export class Cerita{
 // k: {S, D, desa, label, kabar, adegan, uang, hati, bunyi, tuju, panel, simpan, halangan, pos, soda(), joget(n)}
 constructor(k){this.k=k;this.a=new Figuran(k.D,{...k,id:'k'},ORANGK());this.b=new Figuran(k.D,{...k,id:'g'},ORANGG(()=>!this.lapor));this.g=k.desa.userData.gelap;this.kota=k.desa.userData.kota;this.sewa=null;this.mb=null}
 get s(){const S=this.k.S;return S.slk?.h===S.hari?S.slk:S.slk={h:S.hari,b:0,l:0}}
 get lapor(){return this.k.S.slk?.h===this.k.S.hari&&!!this.k.S.slk.l}
 gerak(dt,wkt,p,kam){const kota=p.x>120,gelap=p.x<-118&&p.z>-150&&p.z<-30;if(kota||this.kt)this.a.gerak(dt,wkt,p,kam);if(gelap||this.gt)this.b.gerak(dt,wkt,p,kam);if(this.kt&&!kota)this.a.kosongkan();if(this.gt&&!gelap)this.b.kosongkan();this.kt=kota;this.gt=gelap;this.kota.gerak(dt,p,kam,kota?[...this.a.L.filter(q=>q.o).map(q=>q.o.root.position),...this.k.orang()]:[]);this.kabut(kam);if(this.sewa)this.temani(dt,p);if(this.mb)this.mb.visible=gelap&&!this.lapor;if(!gelap)return;
  this.g.gerak(wkt,p,!this.lapor);if(!this.mb&&p.x<-140){const m=this.mb=buatMobil(1,'#101114');m.position.set(-162.2,0,-95.2);m.rotation.y=.5;this.k.D.add(m);this.k.halangan.push({x:-162.2,z:-95.2,w:.95,d:2.2,ry:.5,rumah:1})}
  if(p.x<-150&&!this.k.S.dgl){this.k.S.dgl=1;this.k.simpan();this.k.kabar('Desa Gelap. Ada yang tidak beres di sini. Kumpulkan 3 bukti dari jauh, lalu lapor ke pos ronda.',5200)}
  if(!this.lapor&&!this.kabur){const q=this.b.L.find(q=>q.o&&q.g==='Bandar'&&Math.hypot(q.x-p.x,q.z-p.z)<2.6);if(q){this.kabur=1;this.k.kabar(`${q.n}: Ngapain lihat-lihat? Pergi sana!`,2600);setTimeout(()=>this.kabur=0,9000)}}}
 label(taruh,p){if(this.kt)this.a.label(taruh,p);if(this.gt)this.b.label(taruh,p)}
 // udara kota dan desa di malam hari: kabut hangat dari lampu jalan
 kabut(kam){const F=this.k.D.fog,m=U.malam.value,k=Math.max(0,Math.min(1,(kam.x-128)/45)),g=Math.max(0,Math.min(1,(-128-kam.x)/25))*(kam.z<-30&&kam.z>-150?1:0),e=Math.max(k,g)*m;if(e<.01)return;this.w??=F.color.clone();F.color.lerp(this.w.set(k>g?'#5a3a1f':'#20261f'),e*(k>g?.80:.6));F.near+=((k>g?16:20)-F.near)*e;F.far+=((k>g?205:180)-F.far)*e}
 // ---- LC yang disewa menemani nyanyi dan joget di dalam klub
 pilihLC(){const L=this.b.L.filter(q=>q.lc);this.k.panel(`<h2>Sewa LC</h2><p>LC menemani kamu nyanyi dan joget di klub selama 5 menit. Tarifnya <b>Rp100.000</b>, uangmu ${this.k.rp(this.k.S.uang)}.</p><div class="sg tiga">${L.map(q=>`<button data-lc="${q.i}"${this.k.S.uang<HARGALC?' disabled':''}>${q.n.replace('Mbak ','')}</button>`).join('')}</div><div class="bw"><button class="b w" data-a="tutup">Nanti dulu</button></div>`)}
 klik(b){const v=b.dataset.lc;if(v===undefined)return false;const q=this.b.L[+v];if(!q?.lc||this.k.S.uang<HARGALC)return true;this.k.uang(-HARGALC);this.akhir();q.ikut={x:q.x,y:KLUB.y0,z:q.z,r:0};this.sewa={q,t:LAMALC};this.k.tutup();this.k.kabar(`${q.n} menemani kamu. Ajak nyanyi di mik atau goyang di lantai dansa.`,4200);return true}
 akhir(t){const s=this.sewa;if(!s)return;this.sewa=null;this.b.pulang(s.q);if(t)this.k.kabar(t,3000)}
 temani(dt,p){const s=this.sewa,w=s.q.ikut;s.t-=dt;if(!w||s.t<0)return this.akhir(`Waktunya habis. ${s.q.n} pamit dulu ya!`);if(!diKlub(p))return this.akhir(`${s.q.n} hanya menemani di dalam klub.`);const r=this.k.arah();if(s.q.aksi){if((s.a-=dt)<0){s.q.aksi='';this.k.hati(1)}return}w.x=p.x+Math.cos(r)*.95-Math.sin(r)*.35;w.z=p.z-Math.sin(r)*.95-Math.cos(r)*.35;w.r=r}
 bareng(j){const s=this.sewa,r=this.k.arah();if(s){const w=s.q.ikut,p=this.k.posisi(),a=j==='nyanyi'?.95:0,b=j==='nyanyi'?0:1.15;w.x=p.x+Math.cos(r)*a+Math.sin(r)*b;w.z=p.z-Math.sin(r)*a+Math.cos(r)*b;w.r=r;const o=s.q.o?.root.position;if(o)o.set(w.x,KLUB.y0,w.z);s.q.aksi=j;s.a=9}this.k.joget(j)}
 // suara diskotik: keras di dalam, sayup dari luar
 dentum(p){if(!this.gt)return 0;const d=Math.hypot(p.x-X,p.z-Z);return diKlub(p)?1:Math.max(0,.3*(1-(d-7)/30))}
 aksi(L,q,p){const F=this.kt?this.a:this.gt?this.b:null;if(F){const r=F.dekat(p);if(r&&!r.q.ikut)L.push([1.6,`Ngobrol dengan ${r.q.n}`,()=>{F.bicara=r.q;this.k.adegan(r.q.o,F.ngobrol(r.q),{kata:t=>{const l=r.q.l;if(!l)return;l.firstChild.textContent=t;l.firstChild.hidden=!t},hadap:false,lalu:()=>F.bicara=null})}])}
  if(!this.gt){if(this.s.b===7&&!this.s.l)q(this.k.pos,3.6,'Laporkan Desa Gelap',()=>this.kirim());return}
  if(!this.lapor)BUKTI.forEach(([,x,z],i)=>{if(this.s.b>>i&1)return;const d=Math.hypot(p.x-x,p.z-z);if(d<8.5&&(d>3||i===2))L.push([1.2,'Foto diam-diam',()=>this.ambil(i)])});
  if(diKlub(p)){q([X+5.6,Z+4],2.2,'Beli soda dingin',()=>this.k.soda());const s=this.sewa,n=s?.q.n;if(!s)q([X+5.4,Z+3.4],3.2,'Sewa LC',()=>this.pilihLC());q([X-4,Z+.6],3.4,s?`Goyang bareng ${n}`:'Goyang di lantai dansa',()=>this.bareng('joget'));q([X+8.4,Z-1.2],2.6,s?`Nyanyi bareng ${n}`:'Nyanyi karaoke',()=>this.bareng('nyanyi'))}}
 ambil(i){const s=this.s;s.b|=1<<i;const n=[0,1,2].filter(e=>s.b>>e&1).length;this.k.bunyi('foto');this.k.simpan();this.k.panel(`<h2>Bukti ${n} dari 3</h2><p><b>${BUKTI[i][0]}.</b> ${BUKTI[i][3]}.</p><p>${n<3?'Cari bukti berikutnya, tetap jaga jarak.':'Buktinya sudah cukup. Laporkan ke pos ronda.'}</p><div class="bw"><button class="b" data-a="tutup">Oke</button></div>`);if(n===3)this.k.tuju('pos')}
 kirim(){const s=this.s;s.l=1;this.k.uang(500000);this.k.hati(8);this.k.bunyi('sukses');this.k.simpan();this.k.panel('<h2>Laporan diterima</h2><p>Polisi langsung menggerebek Desa Gelap berkat buktimu. Kamu dapat <b>Rp500.000</b> dan 8 hati.</p><p>Di dunia nyata, kalau kamu atau temanmu butuh bantuan soal narkoba, hubungi BNN di 184.</p><div class="bw"><button class="b" data-a="tutup">Mantap</button></div>')}
}

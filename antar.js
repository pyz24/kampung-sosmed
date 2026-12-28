// Misi gelap: antar paket titipan bandar. Hanya ada di dalam Desa Gelap, ada patroli polisi, dan selalu ada pilihan melapor.
// Ini cerita saja: paket selalu tertutup, tidak bisa dibuka, dibeli, atau dipakai
import {T,RINGAN,kotakB} from './alat.js?v=1f4d7c28';
import {Figuran} from './figuran.js?v=1f4d7c28';
import {diGelap} from './denah.js?v=1f4d7c28';
import {RUMAHP,depanRumah} from './pejabat.js?v=1f4d7c28';
const PI=Math.PI,AMBIL=[-176,-73.4],WAKTU=150,UPAH=150000,DENDA=200000,SEHARI=3,PANDANG=8.5,SUDUT=.5;
const POL={baju:'jaket',wBaju:'#2b3a55',celana:'chino',wCelana:'#1b2436',sepatu:'bot',wSepatu:'#15161a',rambut:'cepak',wRambut:'#1f1512'};
const RUTE=[[[-161,-86.6],[-197,-81.8]],[[-209.5,-81],[-209.5,-45.5],[-162,-44.2]],[[-198.5,-74.6],[-160.5,-72.4]]];
export class Antar{
 // k: {S, D, label, rp, kabar, panel, tutup, uang, hati, bunyi, tuju(k,p,n), batal(), simpan, gelapkan(t,f), pindah(x,z,r), pos, tangan(), bolehkah()}
 constructor(k){this.k=k;this.a=null;this.w=0;this.f=new Figuran(k.D,{...k,id:'p'},RUTE.map((rute,i)=>({n:['Bripka Tegas','Briptu Sigap','Aipda Waspada'][i],g:'Polisi patroli',jk:'cowo',b:POL,rute,ada:()=>!!this.a&&(i<2||this.a.ke>1)})));
  const g=new T.CircleGeometry(PANDANG,RINGAN?10:18,PI/2-SUDUT,SUDUT*2).rotateX(-PI/2).rotateY(PI);this.kr=RUTE.map(()=>{const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffe27a',transparent:true,opacity:.20,depthWrite:false,side:T.DoubleSide}));m.position.y=.10;m.visible=false;m.renderOrder=4;k.D.add(m);return m});
  this.pk=new T.Mesh(kotakB(.30,.16,.22,.03),new T.MeshStandardMaterial({color:'#2f2a26',roughness:.7}));this.pk.visible=false;k.D.add(this.pk)}
 get s(){const S=this.k.S;return S.atr?.h===S.hari?S.atr:S.atr={h:S.hari,n:0,l:0}}
 get aktif(){return!!this.a}
 teks(){const a=this.a;return a?`Antar ke ${this.nama(a.i)}, ${Math.max(0,Math.ceil(a.t))} detik`:''}
 nama(i){return RUMAHP[i][3].toLowerCase().replace(/(^| )\p{L}/gu,m=>m.toUpperCase())}
 tawar(){const s=this.s,k=this.k;if(s.n>=SEHARI)return k.kabar('El Machete: Cukup dulu hari ini. Polisi mulai curiga.',3000);
  k.panel(`<h2>Antar paket sabu</h2><p>El Machete menitipkan paket tertutup untuk seorang pejabat. Upahnya <b>${k.rp(UPAH)}</b>, waktunya 2 menit 30 detik.</p><p>Kalau masuk sorot senter polisi, kamu ditangkap: paket disita, denda ${k.rp(DENDA)}, dan 6 hati hilang. Sisa hari ini ${SEHARI-s.n} kali.</p><div class="bw"><button class="b" data-atr="mau">Antar paketnya</button>${s.l?'':'<button class="b w" data-atr="lapor">Tolak dan lapor polisi</button>'}</div><div class="bw"><button class="b w" data-a="tutup">Pergi saja</button></div>`)}
 klik(b){const v=b.dataset.atr;if(!v)return false;const k=this.k,s=this.s;k.tutup();
  if(v==='mau'&&!this.a&&s.n<SEHARI){let i;do i=Math.random()*RUMAHP.length|0;while(i===this.lama);this.lama=i;s.n++;this.a={i,t:WAKTU,c:0,ke:s.n};const p=depanRumah(i,6);this.a.p=p;k.bunyi('ting');k.simpan();k.tuju('antar',p,'rumah '+this.nama(i));setTimeout(()=>k.kabar('Hindari sorot kuning senter polisi.',3600),2900)}
  if(v==='lapor'&&!s.l){s.l=1;k.hati(4);k.uang(50000);k.bunyi('sukses');k.simpan();k.kabar(`Pilihan bagus! Polisi memberi ${k.rp(50000)} dan 4 hati.`,3800)}return true}
 selesai(){this.a=null;this.pk.visible=false;for(const m of this.kr)m.visible=false;this.f.kosongkan();this.k.batal()}
 serah(){const k=this.k,n=this.nama(this.a.i);this.selesai();k.uang(UPAH);k.hati(-2);k.bunyi('uang');k.simpan();k.kabar(`${n}: Taruh situ, terus pergi. Upah ${k.rp(UPAH)}, tapi 2 hati hilang.`,4400)}
 tangkap(n){const k=this.k,d=Math.min(k.S.uang,DENDA);this.selesai();k.gelapkan(`Ditangkap ${n}`,()=>{k.uang(-d);k.hati(-6);k.pindah(k.pos[0],k.pos[1]);k.simpan();setTimeout(()=>k.panel(`<h2>Kamu ditangkap</h2><p>Paket disita. Denda <b>${k.rp(d)}</b> dan 6 hati hilang. Kamu diantar ke pos ronda untuk dibina.</p><p>Di dunia nyata, mengantar sabu bisa dihukum penjara puluhan tahun, dan paketnya merusak hidup orang. Butuh bantuan soal narkoba? Hubungi BNN di 184.</p><div class="bw"><button class="b" data-a="tutup">Aku mengerti</button></div>`),500)})}
 gerak(dt,wkt,p,kam,sedang){const a=this.a,di=diGelap(p.x,p.z,-9);if(!a)return;if(!di){this.selesai();this.k.kabar('Kamu keluar dari Desa Los Gelap. Paketnya ditinggal dan misinya batal.',3800);return}
  this.f.gerak(dt,wkt,p,kam);const h=this.k.tangan();this.pk.visible=true;this.pk.position.set(p.x+Math.sin(h)*.34,p.y+1.02,p.z+Math.cos(h)*.34);this.pk.rotation.y=h;if(!sedang)return;a.t-=dt;if(a.t<=0){this.selesai();this.k.kabar('Waktunya habis. El Machete mengambil paketnya lagi.',3400);return}
  let lihat=null;this.f.L.forEach((q,i)=>{const m=this.kr[i],o=q.o?.root;m.visible=!!o;if(!o)return;const x=o.position.x,z=o.position.z,r=o.rotation.y;m.position.x=x;m.position.z=z;m.rotation.y=r;const e=p.x-x,f=p.z-z,d=Math.hypot(e,f);let s=Math.atan2(e,f)-r;s=Math.abs(Math.atan2(Math.sin(s),Math.cos(s)));const y=d<PANDANG&&s<SUDUT||d<1.4;m.material.color.set(y?'#ff4a2f':'#ffe27a');if(y&&!this.k.terhalang(x,z,p.x,p.z))lihat=q.n});
  if(lihat){a.c+=dt;if(a.c>.15&&!a.k){a.k=1;this.k.bunyi('ting');this.k.kabar('Ketahuan! Cepat keluar dari sorotnya!',1500)}if(a.c>1)this.tangkap(lihat)}else{a.c=Math.max(0,a.c-dt*.6);if(!a.c)a.k=0}}
 label(taruh,p){if(this.a)this.f.label(taruh,p)}
 aksi(L,q){if(!this.k.bolehkah())return;if(!this.a){q(AMBIL,3,'Tawaran El Machete',()=>this.tawar());return}q(this.a.p,3.4,'Serahkan paket',()=>this.serah());L.push([5,'Buang paketnya',()=>{this.selesai();this.k.hati(1);this.k.kabar('Paketnya kamu buang ke selokan. Keputusan yang bagus.',3200)}])}
}

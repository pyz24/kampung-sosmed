// Memesan GoSOSMED dan FoodSOSMED ke driver yang benar-benar pemain lain.
// Statusnya dititipkan di data diri: ps = pesananku, oj = pekerjaan driver. Jadi tidak perlu pesan tambahan ke server.
import {tarifJarak} from './ojek.js?v=4bd76400';
const jr=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const TUJU=['gapura','mushola','kantor','kafe','resto','warung','angkringan','showroom','motor','vila','pos','rumah1','rumah2','rumah3','rumah5','rumah6'],WARUNG=['warung','angkringan','alun','kafe','resto'];
export class Pesan{
 // k: {S, id, LW, siap(), pos(), TITIK, nama(t), menu(t), rp, kabar, bunyi, hud, hai, tumpang(), numpang(w), lepas(), bebas(), panel, tutup, kerja()}
 constructor(k){this.k=k;this.p=null;this.t=0;this.hitung=0;this.sudah=new Set}
 harga(t,i){return Math.round((5000+this.k.menu(t)[i][2]*600)/1000)*1000}
 ongkir(j,t){const p=this.k.pos(),q=this.k.TITIK[t];return tarifJarak(jr([p.x,p.z],q)*1.25)}
 buat(j,t,m=0){const k=this.k;if(this.p)return;if(!k.siap()){k.kabar('Kamu sedang offline. Nyalakan "Ketemu warga" dulu supaya bisa pesan.',3400);return}if(k.kerja()){k.kabar('Selesaikan pekerjaanmu dulu.',2400);return}const u=this.ongkir(j,t),h=j?this.harga(t,m):0;if(k.S().uang<u+h){k.kabar(`Uangmu kurang. Perlu ${k.rp(u+h)}.`,2800);return}
  this.p={j,t,m,u,h,no:1+(Math.random()*99998|0),s:'',mulai:performance.now()};k.bunyi('ting');k.hai();k.hud();k.kabar(this.driver()?'Pesanan dikirim ke driver yang sedang narik.':'Pesanan dikirim. Belum ada driver yang narik, tunggu ada warga yang mengambil.',3600)}
 driver(){return[...this.k.LW().values()].filter(w=>w.oj).length}
 batal(){const p=this.p;if(!p)return;if(p.s&&this.k.tumpang()===p.s){this.k.kabar('Kamu sedang diantar. Turun dulu kalau mau batal.',2600);return}this.p=null;this.k.hai();this.k.hud();this.k.kabar('Pesanan dibatalkan.',2000)}
 wujud(){const p=this.p;return p?{j:p.j,t:p.t,m:p.m,no:p.no,u:p.u,s:p.s||undefined,b:p.b||undefined,tp:p.tip||undefined}:undefined}
 get w(){return this.p?.s?this.k.LW().get(this.p.s):null}
 teks(){const p=this.p,w=this.w;if(!p||p.ok)return'';if(!w)return p.j?`Mencari driver untuk ${this.k.menu(p.t)[p.m][0]}…`:'Mencari driver GoSOSMED…';if(this.k.tumpang()===w.id)return`Diantar ${w.nama} ke ${this.k.nama(p.t)}`;const q=w.o?.root.position,a=this.k.pos(),d=q?Math.max(5,Math.round(Math.hypot(q.x-a.x,q.z-a.z)/5)*5):0;return p.j?w.oj?.f?`${w.nama} mengantar makananmu, ${d} m lagi`:`${w.nama} sedang mengambil makananmu`:d<9?`${w.nama} sudah sampai. Naik, yuk!`:`${w.nama} menjemputmu, ${d} m lagi`}
 tujuan(){const w=this.w;if(!w?.o||this.p.ok)return null;if(this.k.tumpang()===w.id)return this.k.TITIK[this.p.t];const q=w.o.root.position;return[q.x,q.z]}
 aksi(L){const w=this.w,p=this.p;if(!w?.mb||p.ok||p.j||this.k.tumpang())return;const a=this.k.pos(),m=w.mb.position;if(Math.hypot(a.x-m.x,a.z-m.z)<5&&Math.abs(w.p?.[3]||0)<.4)L.push([-2,`Naik ke ${w.nama}`,()=>this.k.numpang(w)])}
 gerak(dt){this.t-=dt;if(this.t>0)return;this.t=.3;const k=this.k,p=this.p,n=performance.now();
  // kabar kalau ada warga lain yang memesan
  for(const w of k.LW().values()){const s=w.ps;if(!s||s.s||s.b)continue;const i=w.id+s.no;if(this.sudah.has(i))continue;if(this.sudah.size>300)this.sudah.clear();this.sudah.add(i);if(!p&&n-(this.tk||-1e9)>9000&&k.bebas()&&!k.tumpang()){this.tk=n;k.bunyi('ting');k.kabar(k.kerja()===2?`${w.nama} pesan ${s.j?'FoodSOSMED':'GoSOSMED'}.`:`${w.nama} pesan ${s.j?'FoodSOSMED':'GoSOSMED'}. Mau narik? Buka HP, GoSOSMED.`,4200)}}
  if(!p)return;
  if(p.ok){if(p.tanya&&k.bebas()&&!k.tumpang()){p.tanya=0;this.tanyaNilai()}else if(n-p.ok>(p.b?9000:40000)){this.p=null;k.hai()}return}
  const cocok=w=>w.oj?.ke===k.id()&&w.oj.no===p.no;
  if(!p.s){const w=[...k.LW().values()].find(cocok);if(w){p.s=w.id;p.hilang=0;k.hai();k.bunyi('sukses');k.kabar(p.j?`${w.nama} ambil pesananmu.`:`${w.nama} menjemputmu. Tunggu di pinggir jalan, ya.`,3400);k.hud()}return}
  const w=this.w;if(!w||!cocok(w)){p.hilang=p.hilang||n;if(n-p.hilang>7000){p.s='';p.hilang=0;k.hai();k.hud();k.kabar('Driver batal. Dicarikan driver lain.',3000)}return}p.hilang=0;
  if(w.oj.f===2)this.selesai(w);else if(n-(this.th||0)>1000){this.th=n;k.hud()}}
 selesai(w){const k=this.k,p=this.p,S=k.S();if(p.ok)return;p.ok=performance.now();p.tanya=1;p.nd=w.nama;S.uang=Math.max(0,S.uang-p.u-p.h);if(p.j){const m=k.menu(p.t)[p.m];S.bekal.push([m[0],m[2]]);k.kabar(`${m[0]} sampai dan masuk bekalmu. Bayar ${k.rp(p.u+p.h)}.`,3600)}else{if(k.tumpang()===w.id)k.lepas();k.kabar(`Sampai di ${k.nama(p.t)}. Bayar ${k.rp(p.u)}.`,3400)}k.bunyi('uang');k.hud()}
 tanyaNilai(){const p=this.p;this.k.panel(`<h2>Gimana drivernya?</h2><p>Beri bintang untuk <b>${this.k.esc(p.nd)}</b>. Tip boleh diisi, boleh tidak.</p><div class="bw btg">${[1,2,3,4,5].map(b=>`<button class="b w" data-nl="${b}" aria-label="${b} bintang">${b} ★</button>`).join('')}</div><div class="bw"><button class="b" data-nl="5:5000">Bintang 5, tip Rp5.000</button><button class="b" data-nl="5:10000">Bintang 5, tip Rp10.000</button></div>`)}
 nilai(v){const p=this.p,[b,t]=v.split(':').map(Number),k=this.k;k.tutup();if(!p?.ok||p.b)return;p.b=b;p.tip=t&&k.S().uang>=t?t:0;k.S().uang-=p.tip;p.ok=performance.now();k.hai();k.hud();k.kabar('Makasih! Penilaianmu terkirim.',2000)}
}

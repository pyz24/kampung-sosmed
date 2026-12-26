// Tugas: cerita warga baru (sekali jalan), misi harian (sama untuk semua pemain di hari yang sama), dan level kerja.
// Semua dihitung dari simpanan pemain sendiri, jadi tidak menambah beban server.
export const hariKe=()=>Math.floor((Date.now()+252e5)/864e5);// berganti tengah malam WIB
// ---- level kerja
export const BIDANG=[['ojol','Driver',['Ojol Baru','Ojol Rajin','Ojol Andalan','Ojol Bintang','Ojol Legend'],[0,10,30,75,150],'orderan'],
 ['tani','Tani',['Petani Baru','Petani Rajin','Petani Andalan','Juragan Tani','Legenda Tani'],[0,3,10,25,50],'kerjaan'],
 ['saji','Pelayan',['Pelayan Baru','Pelayan Rajin','Pelayan Andalan','Kepala Pelayan','Legenda Pelayan'],[0,3,10,25,50],'kerjaan'],
 ['antar','Kurir warung',['Kurir Baru','Kurir Rajin','Kurir Andalan','Kepala Kurir','Legenda Kurir'],[0,3,10,25,50],'kerjaan'],
 ['ronda','Ronda',['Peronda Baru','Peronda Rajin','Peronda Andalan','Komandan Ronda','Legenda Ronda'],[0,3,10,25,50],'kerjaan']];
export const bidang=j=>j==='ojek'||j==='food'?0:j==='kafe'||j==='resto'?2:j==='warung'?3:j==='ronda'?4:1;
export const jumlahKerja=(S,b)=>b?S.kr?.[b]||0:S.oj?.[0]||0;
export const level=(S,b)=>{const n=jumlahKerja(S,b),A=BIDANG[b][3];let l=0;while(l<4&&n>=A[l+1])l++;return l};
// gelar di bawah nama, dikirim ke pemain lain sebagai satu angka
export const gelarKode=S=>{let k=0;for(let b=0;b<5;b++){const l=level(S,b);if(l&&l>k%10)k=(b+1)*10+l}return k||(S.cr>=7?1:0)},gelarNama=k=>k===1?'Warga Tetap':BIDANG[Math.floor(k/10)-1]?.[2][k%10]||'';
// ---- cerita. [judul, cara, uang, hati, tujuan, sudah(S)]
export const CERITA=[
 ['Sapa Pak Afis','Kenalan dulu dengan Kepala Desa di Balai Desa.',50000,3,'kades',S=>!!S.salam||!!S.spa],
 ['Kerja pertama','Ambil satu kerjaan. Yang paling gampang antar pesanan warung.',50000,3,'warung',S=>!!S.kerja],
 ['Isi energi','Beli makanan atau minuman di warung mana saja.',30000,2,'angkringan',S=>!!S.mkn],
 ['Punya SIM driver','Daftar lewat HP, aplikasi GoSOSMED, lalu lulus tesnya.',100000,5,'',S=>!!S.sim],
 ['Antar 3 orderan','Narik GoSOSMED atau FoodSOSMED sampai 3 orderan selesai.',100000,5,'ojek',S=>(S.oj?.[0]||0)>=3],
 ['Kendaraan sendiri','Beli motor atau mobil pertamamu di showroom.',150000,5,'motor',S=>(S.mobil||[]).some(c=>!c.pj&&(c.m||c.j<5))],
 ['Punya rumah','Beli rumah di kampung. Setelah ini kamu jadi Warga Tetap.',300000,10,'rumah1',(S,k)=>Object.keys(S.rumah||{}).length>0||!!k?.vila()]];
// ---- misi harian: [kode, judul, jumlah, tujuan]
const TEMPATF=[['taman','Alun-alun'],['gapura','Gapura'],['mushola','Mushola'],['menara','Menara pantai'],['bukit','Sawah bertingkat'],['balai','Balai nikah']],MAKANDI=[['kafe','Kafe'],['resto','Resto'],['warung','Warung'],['angkringan','Angkringan'],['alun','Kios bakso']],PERGI=[['mushola','Mushola'],['hijau','Pendakian bukit'],['bunga','Kebun bunga'],['sawah','Sawah'],['showroom','Showroom mobil'],['gapura','Gapura'],['vila','Vila Noorpyz']],KERJAAN=[['warung','Antar pesanan warung'],['pos','Ronda kampung'],['kafe','Jadi pelayan kafe'],['resto','Jadi pelayan resto']];
export const harian=(h,sim)=>{let s=h*2654435761>>>0;const r=n=>{s=Math.imul(s^s>>>15,2246822519)>>>0;s=(s+0x9e3779b9)>>>0;return((s^s>>>13)>>>0)%n},A=[()=>{const[k,n]=KERJAAN[r(4)];return['kerja:'+(k==='pos'?'ronda':k),n+' sekali',1,k]},()=>{const[k,n]=TEMPATF[r(6)];return['foto:'+k,'Unggah foto di '+n,1,k]},()=>{const[k,n]=MAKANDI[r(5)];return['makan:'+k,'Beli makan atau minum di '+n,1,k]},()=>{const[k,n]=PERGI[r(7)];return['tiba:'+k,'Jalan-jalan ke '+n,1,k]},()=>['menara','Naik sampai puncak menara',1,'menara'],()=>['ojol','Antar 2 orderan GoSOSMED atau FoodSOSMED',2,'ojek']];
 const I=[0,1,2,3,4,5],L=[];while(L.length<3){const i=I.splice(r(I.length),1)[0];L.push(A[i]())}
 // yang belum punya SIM mendapat pengganti yang pasti bisa dikerjakan
 return L.map(m=>m[0]==='ojol'&&!sim?['kerja','Selesaikan 2 kerjaan apa saja',2,'warung']:m)};
export const HADIAH=40000,LENGKAP=100000,SOSIAL=30000;
export class Misi{
 // k: {S, kabar, bunyi, rp, hai, vila(), pos(), TITIK, adaKades(), bebas()}
 constructor(k){this.k=k;this.t=0;this.L=[];this.A=[];const S=k.S();
  // pemain lama: langkah yang sudah pernah dilewati langsung dianggap selesai
  if(S.cr===undefined){if(S.kerja||S.salam)S.mkn=1;S.cr=0;while(S.cr<7&&CERITA[S.cr][5](S,k))S.cr++}this.hari()}
 hari(){const S=this.k.S(),h=hariKe();S.hari=h;if(S.mh?.d!==h){S.mh={d:h,p:[0,0,0],s:0,o:S.sim?1:0}}if(this.h!==h||this.o!==S.mh.o){this.h=h;this.o=S.mh.o;this.H=harian(h,this.o)}return this.H}
 // hadiah ditampilkan bergantian supaya tidak menimpa kabar lain
 beri(t,u,l){const S=this.k.S();S.uang+=u;S.like+=l;this.A.push([t,u,l])}
 catat(j,x){const S=this.k.S(),H=this.hari(),m=S.mh;if(j==='makan')S.mkn=1;if(j==='kerja'){const b=bidang(x);if(b){const l=level(S,b);(S.kr??=[0,0,0,0,0])[b]=(S.kr[b]||0)+1;this.naik(b,l)}}
  if(j==='sosial'){if(!m.s){m.s=1;this.beri('Bonus sosial selesai',SOSIAL,3)}}else H.forEach((q,i)=>{const[a,b]=q[0].split(':');if(a!==j||b&&b!==x||m.p[i]>=q[2])return;if(++m.p[i]>=q[2])this.beri(`Misi selesai: ${q[1]}`,HADIAH,3)});
  if(!m.b&&m.p.every((n,i)=>n>=H[i][2])){m.b=1;this.beri('Semua misi hari ini selesai',LENGKAP,5)}this.cekCerita()}
 naik(b,l){const S=this.k.S(),n=level(S,b);if(n>l){this.A.push([`Naik level: ${BIDANG[b][2][n]}. Upahmu naik ${n*10}%`,0,0]);this.k.hai()}}
 cekCerita(){const S=this.k.S();while(S.cr<7&&CERITA[S.cr][5](S,this.k)){const c=CERITA[S.cr++];this.beri(S.cr===7?'Cerita tamat! Kamu resmi jadi Warga Tetap':`Tugas selesai: ${c[0]}`,c[2],c[3]);if(S.cr===7)this.k.hai()}}
 gerak(dt){if((this.t-=dt)>0)return;this.t=.5;const k=this.k,S=k.S(),p=k.pos(),H=this.hari();if(k.bebas()){for(let i=0;i<3;i++){const[a,b]=H[i][0].split(':');if(a==='tiba'&&!S.mh.p[i]){const t=k.TITIK[b];if(Math.hypot(p.x-t[0],p.z-t[1])<7)this.catat('tiba',b)}}if(S.cr===0&&!S.spa&&k.adaKades()){const t=k.TITIK.kades;if(Math.hypot(p.x-t[0],p.z-t[1])<5)S.spa=1}this.cekCerita();
   if(this.A.length&&(this.jd||0)<performance.now()){this.jd=performance.now()+3300;const[t,u,l]=this.A.shift();k.bunyi('sukses');k.kabar(t+(u?`. Dapat ${k.rp(u)} dan ${l} hati`:''),3200);k.hud()}}}
 // langkah berikutnya untuk tulisan di layar: [teks, tujuan]
 lanjut(){const S=this.k.S();if(S.cr<7){const c=CERITA[S.cr];return[`Tugas ${S.cr+1} dari 7: ${c[0]}`,c[4]]}const H=this.hari(),i=H.findIndex((q,i)=>S.mh.p[i]<q[2]);return i<0?null:[`Misi harian: ${H[i][1]}`,H[i][3]]}
 halaman(kerjaBtn){const S=this.k.S(),k=this.k,H=this.hari(),m=S.mh,c=CERITA[S.cr],sl=H.filter((q,i)=>m.p[i]>=q[2]).length,jam=24-(Date.now()+252e5)%864e5/36e5,rb=n=>k.rp(n);
  return(c?`<div class="ks ms"><b>Cerita warga baru</b><div class="dnb"><i style="width:${S.cr/7*100}%"></i></div><p class="msj">${S.cr+1}. ${c[0]}</p>${c[1]}<br>Hadiah ${rb(c[2])} dan ${c[3]} hati.${c[4]?`<button class="b" data-k="${c[4]}">Tunjukkan jalan</button>`:'<button class="b" data-p="daftarsim">Daftar sekarang</button>'}${S.cr<6?`<small>Berikutnya: ${CERITA.slice(S.cr+1).map(q=>q[0].replace(/^./,a=>a.toLowerCase())).join(', ')}.</small>`:''}</div>`:'<div class="ks ms"><b>Cerita warga baru sudah tamat</b>Kamu Warga Tetap Kampung SOSMED.</div>')
  +`<h3 class="dnh">Misi hari ini, ${sl} dari 3</h3><p style="margin:0 0 9px">Tiap misi ${rb(HADIAH)} dan 3 hati. Selesai semua, tambah ${rb(LENGKAP)}. Berganti ${jam<1?`${Math.max(1,Math.ceil(jam*60))} menit`:`${Math.ceil(jam)} jam`} lagi.</p>`
  +H.map((q,i)=>{const y=m.p[i]>=q[2];return`<div class="ks mh${y?' su':''}"><span><b>${q[1]}</b>${y?'Selesai':q[2]>1?`${m.p[i]} dari ${q[2]}`:'Belum'}</span>${y?'':`<button class="b" data-k="${q[3]}">Ke sana</button>`}</div>`}).join('')
  +`<div class="ks mh${m.s?' su':''}"><span><b>Bonus: sapa, salaman, atau kasih hati ke pemain lain</b>${m.s?'Selesai':`${rb(SOSIAL)} dan 3 hati`}</span></div>`
  +`<h3 class="dnh">Level kerja</h3><p style="margin:0 0 9px">Makin tinggi level, upah naik 10% tiap tingkat. Gelarnya tampil di bawah namamu.</p>`
  +BIDANG.map((B,b)=>{const l=level(S,b),n=jumlahKerja(S,b),a=B[3][l],z=B[3][l+1];return`<div class="ks"><b>${B[2][l]}</b><div class="dnb"><i style="width:${z?(n-a)/(z-a)*100:100}%"></i></div>${z?`${n} dari ${z} ${B[4]} menuju ${B[2][l+1]}`:`${n} ${B[4]}, level tertinggi`}</div>`}).join('')+kerjaBtn}
}

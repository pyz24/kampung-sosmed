// Pendaftaran driver: tes teori di meja petugas, lalu tes praktik naik motor. Tempatnya tidak ada di peta kampung.
// Semua yang mendaftar datang ke tempat yang sama, jadi peserta lain ikut terlihat. Kerucut dan garis arah hanya milik masing-masing.
import {T,RINGAN,Tumpuk,TANAHLIAT,KILAP,tabung,kotakB,bola} from './alat.js?v=0e497493';
import {Tokoh} from './tokoh.js?v=0e497493';
import {papan,halangan,KURSI} from './desa.js?v=0e497493';
import {UJIAN,diUjian} from './denah.js?v=0e497493';
import {tanahNyata,BTANAM} from './nyata.js?v=0e497493';
const PI=Math.PI,[X0,Z0]=[UJIAN.x,UJIAN.z],W=(x,z)=>[X0+x,Z0+z],acak=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[L[i],L[k]]=[L[k],L[i]]}return L};
// [pertanyaan, jawaban benar, dua jawaban salah, penjelasan]
export const SOAL=[
 ['Lampu lalu lintas menyala merah. Kamu harus apa?','Berhenti di belakang garis',['Jalan pelan kalau sepi','Bunyikan klakson lalu lewat'],'Merah berarti berhenti, walaupun jalannya kosong.'],
 ['Lampu kuning baru menyala dan kamu masih jauh dari garis.','Kurangi laju dan bersiap berhenti',['Tancap gas supaya sempat','Pindah ke trotoar'],'Kuning tanda bersiap berhenti, bukan tanda ngebut.'],
 ['Di Indonesia kendaraan berjalan di sebelah mana?','Kiri',['Kanan','Tengah'],'Jalur kiri untuk berjalan, kanan untuk mendahului.'],
 ['Siapa yang wajib pakai helm saat naik motor?','Driver dan penumpang',['Driver saja','Hanya kalau jaraknya jauh'],'Dua-duanya wajib, sedekat apa pun tujuannya.'],
 ['HP bunyi, ada orderan baru, padahal kamu sedang jalan.','Menepi dulu, baru buka HP',['Buka HP sambil jalan pelan','Minta penumpang pegang setang'],'Lihat HP sambil berkendara sering bikin celaka.'],
 ['Ada orang mau menyeberang di zebra cross.','Berhenti dan beri jalan',['Klakson supaya cepat','Lewat di depannya'],'Pejalan kaki di zebra cross didahulukan.'],
 ['Kamu mau belok kiri. Apa yang dilakukan lebih dulu?','Nyalakan sein kiri dan lihat spion',['Langsung belok','Rem mendadak'],'Sein memberi tahu orang di belakangmu.'],
 ['Berapa penumpang yang boleh dibonceng motor?','Satu orang',['Dua orang','Tiga orang asal kecil'],'Motor dibuat untuk dua orang, termasuk driver.'],
 ['Ambulans di belakangmu menyalakan sirene.','Menepi dan beri jalan',['Ikut ngebut di depannya','Tetap di tengah'],'Kendaraan darurat harus didahulukan.'],
 ['Hujan deras dan jalan licin.','Pelan dan jaga jarak',['Ngebut supaya cepat sampai','Rem depan sekuatnya'],'Di jalan basah motor butuh jarak lebih panjang untuk berhenti.'],
 ['Orderan makananmu hampir telat.','Tetap tertib dan kabari pemesan',['Lawan arah sebentar','Terobos lampu merah'],'Telat sedikit lebih baik daripada celaka.'],
 ['Kamu lelah dan mengantuk di jalan.','Berhenti dan istirahat',['Buka kaca helm lalu lanjut','Ngebut supaya cepat pulang'],'Mengantuk sama bahayanya dengan tidak melihat jalan.']];
const PERLU=4,BUTIR=5,MAKSK=2,WAKTU=100;
// lintasan: berhenti tepat, zig-zag, putar balik, jalur sempit, berhenti di garis akhir
const JALAN=[[-29,8],[-24,8],[-18,8],[-13.5,8],[-8,8],[-3.5,8],[0,6.3],[2.6,6.1],[5,8],[7.4,9.9],[10,9.9],[12.4,8],[14.8,6.1],[17.4,6.2],[20,7.4],[24.6,8.6],[28,12],[28,16.6],[24.6,20.4],[19,21],[12,21],[4,21],[-6,21],[-16,21],[-22,21]].map(p=>W(...p));
const KERUCUT=[[2.6,8],[7.4,8],[12.4,8],[17.2,8],...[0,1,2,3,4].flatMap(i=>[[12-i*3.4,22.35],[12-i*3.4,19.65]])],GERBANG=[[-3.5,8],[5,8],[14.8,6.6],[27.6,14.4],[12.5,21],[-3,21]].map(p=>W(...p)),STOP1=W(-13.5,8),STOP2=W(-22,21),MULAI=W(-29,8),MEJA=W(-5,-15.2),LAPOR=W(-26,1.2),PULANG=W(9,-14.6);
export {diUjian};
export class UjiSim{
 // k: {S, D, kabar, bunyi, panel, tutup, hud, pinjam(x,z,ry), kembalikan(), motor(), naik(), laju(), henti(), pindah(x,z,arah), gelap(teks,f), pos, label, taruh, ucap, sap, esc, nama, narik(), lulus()}
 constructor(k){this.k=k;this.on=false;this.f=0;this.G=null;this.P=null}
 get di(){return this.on}
 bangun(){if(this.G)return;const g=this.G=new T.Group,t=new Tumpuk,TK=new Tumpuk,B='#1450d2',P='#f3f1ea';g.position.set(X0,-.026,Z0);
  // tanah dan perbukitan yang mengelilingi, supaya terasa tempat lain
  const tn=new Tumpuk;tn.isi(new T.CircleGeometry(150,40).rotateX(-PI/2),'#6f9a4a',{p:[0,-.02,0]});for(let i=0;i<26;i++){const a=i/26*PI*2,r=96+(i*37%17),h=13+(i*53%11);tn.isi(bola(14,8),i%2?'#5f8a42':'#688f49',{p:[Math.cos(a)*r,-3,Math.sin(a)*r],s:[21,h,19]})}
  const tb=new T.Mesh(tn.jadi(TANAHLIAT).geometry,tanahNyata(new T.MeshStandardMaterial({vertexColors:true,roughness:.95})));tb.receiveShadow=true;g.add(tb);
  // lapangan tes dan pelataran kantor
  TK.isi(kotakB(70,.06,32,.02),'#4a4e55',{p:[0,-.005,14]});TK.isi(kotakB(44,.06,11,.02),'#b9b3a6',{p:[0,-.002,-9]});const G=(x,z,w,d,c='#f4f2ea',r=0)=>TK.isi(new T.PlaneGeometry(w,d).rotateX(-PI/2),c,{p:[x,.034,z],r:[0,r,0]});
  for(const[a,b,c,d]of[[-34,-1.4,34,-1.4],[-34,29.4,34,29.4]])G((a+c)/2,b,c-a,.16);for(const x of[-34,34])G(x,14,.16,30.8);
  for(const z of[6.2,9.8])for(let x=-31;x<-2;x+=2)G(x,z,1.2,.12);for(const z of[19.2,22.8])for(let x=-25;x<-7;x+=2)G(x,z,1.2,.12);
  for(const[x,z]of[[-13.5,8],[-22,21]]){for(const s of[-1,1])G(x+s*2.1,z,.30,3.5,'#ffd028');for(const s of[-1,1])G(x,z+s*1.7,4.2,.16,'#ffd028')}G(-29,8,.5,3.4);
  for(let i=0;i<8;i++)for(let j=0;j<2;j++)G(-19.6+j*.42,19.5+i*.42,.42,.42,(i+j)%2?'#22252e':'#ffffff');
  // gedung: dinding kaca, atap datar biru, teras tempat meja petugas
  t.isi(kotakB(26,4.2,7,.06),P,{p:[0,2.1,-21.6]});t.isi(kotakB(28,.5,12.4,.08),B,{p:[0,4.45,-19]});t.isi(kotakB(28.2,.12,12.6,.04),'#ffd028',{p:[0,4.16,-19]});for(const x of[-13,-6.5,0,6.5,13])t.isi(tabung(.14,.16,4.2,14),'#dfe3ea',{p:[x,2.1,-13.4]});t.isi(kotakB(28,.10,5.6,.03),'#cfc9bc',{p:[0,.03,-15.4]});
  const kc=new Tumpuk;for(const x of[-10.4,-7.4,-4.4,4.4,7.4,10.4])kc.isi(kotakB(2.5,2.3,.06,.02),'#24374a',{p:[x,1.75,-18.07]});kc.isi(kotakB(2.6,2.9,.06,.02),'#1b2b3b',{p:[0,1.5,-18.07]});for(const x of[-10.4,-7.4,-4.4,4.4,7.4,10.4])t.isi(kotakB(2.7,.08,.16,.02),'#ffffff',{p:[x,.56,-18.04]});g.add(kc.jadi(KILAP));
  t.isi(kotakB(3.4,.86,.8,.05),'#a5713f',{p:[-5,.51,-16.6]});t.isi(kotakB(3.6,.07,.96,.03),'#f2ead2',{p:[-5,.96,-16.6]});t.isi(kotakB(.52,.34,.05,.02),'#22252e',{p:[-5.9,1.2,-16.6],r:[-.15,0,0]});t.isi(kotakB(.34,.05,.24,.01),'#ffffff',{p:[-4.3,1.02,-16.5]});
  for(const x of[3.4,4.6,5.8,7,8.2]){t.isi(kotakB(.62,.08,.58,.03),B,{p:[x,.47,-17]});t.isi(kotakB(.62,.62,.07,.03),B,{p:[x,.86,-17.27],r:[-.12,0,0]});for(const s of[-1,1])t.isi(tabung(.025,.025,.44,8),'#8d9096',{p:[x+s*.24,.25,-17]});KURSI.push([X0+x,Z0-16.92,0,.55])}
  // pos penguji di pinggir lapangan
  t.isi(kotakB(2.4,.08,2.2,.03),'#cfc9bc',{p:[-27.4,.04,-.6]});for(const[x,z]of[[-28.4,-1.5],[-26.4,-1.5],[-28.4,.3],[-26.4,.3]])t.isi(tabung(.05,.05,2.5,10),'#dfe3ea',{p:[x,1.25,z]});t.isi(kotakB(2.8,.12,2.6,.04),'#d7261e',{p:[-27.4,2.55,-.6]});
  // pagar keliling
  for(let x=-36;x<=36;x+=4)for(const z of[-31,32]){t.isi(kotakB(.14,1.2,.14,.02),'#f3f1ea',{p:[x,.6,z]});if(x<36)for(const y of[.45,.95])t.isi(kotakB(4,.08,.05,.01),'#f3f1ea',{p:[x+2,y,z]})}for(let z=-31;z<=32;z+=4.2)for(const x of[-36,36]){t.isi(kotakB(.14,1.2,.14,.02),'#f3f1ea',{p:[x,.6,z]});if(z<28)for(const y of[.45,.95])t.isi(kotakB(.05,.08,4.2,.01),'#f3f1ea',{p:[x,y,z+2.1]})}
  // lampu lapangan
  for(const[x,z]of[[-33,30],[33,30],[33,-3],[-33,-6]]){t.isi(tabung(.07,.10,6,12),'#5b6470',{p:[x,3,z]});t.isi(kotakB(.9,.14,.4,.03),'#f7f2dc',{p:[x*.985,6,z]})}
  const m=t.jadi(TANAHLIAT);m.castShadow=m.receiveShadow=true;g.add(m);const l=TK.jadi(TANAHLIAT);l.castShadow=false;l.receiveShadow=true;g.add(l);
  const pp=(s,x,y,z,w,h,r=0,b='#ffffff',c=B)=>{const q=papan(s,w,h,b,c,'#ffd028');q.position.set(x,y,z);q.rotation.y=r;g.add(q)};pp('KANTOR SIM SOSMED',0,5.35,-12.9,10.4,1.3,0,B,'#ffffff');pp('TES TEORI',-5,3.35,-13.1,2.6,.5);pp('PULANG',9,3.35,-13.1,2,.5);pp('TES PRAKTIK',-27.4,3.0,.72,2.6,.5);pp('MULAI',-29,1.1,4.9,1.5,.42);pp('BERHENTI',-13.5,1.1,4.9,1.9,.42);pp('ZIG-ZAG',7.4,1.1,3.6,1.7,.42);pp('JALUR SEMPIT',5,1.1,17.4,2.5,.42);pp('SELESAI',-22,1.1,24.4,1.7,.42,PI);pp('SELESAI',-22,1.1,24.35,1.7,.42);
  // pepohonan di luar pagar
  const N=RINGAN?46:80,M=new T.Matrix4,Q=new T.Quaternion,U=new T.Vector3(0,1,0),[f,b]=BTANAM.pohon,ph=new T.InstancedMesh(f(),[TANAHLIAT,b],N);for(let i=0;i<N;i++){const a=i*2.399,r=1.06+(i*29%13)/18,x=Math.cos(a),z=Math.sin(a),j=1/Math.max(Math.abs(x)/40,Math.abs(z)/36),s=.95+(i*17%9)/16;ph.setMatrixAt(i,M.compose(new T.Vector3(x*j*r,-.05,z*j*r),Q.setFromAxisAngle(U,i),new T.Vector3(s,s,s)))}ph.computeBoundingSphere();ph.receiveShadow=true;g.add(ph);
  // kerucut
  const kt=new Tumpuk;kt.isi(new T.ConeGeometry(.17,.62,16),'#f0641e',{p:[0,.35,0]});kt.isi(tabung(.115,.142,.12,16),'#ffffff',{p:[0,.33,0]});kt.isi(kotakB(.42,.05,.42,.02),'#22252e',{p:[0,.03,0]});const kg=kt.jadi(TANAHLIAT);this.KR=KERUCUT.map(([x,z])=>{const q=new T.Mesh(kg.geometry,TANAHLIAT);q.castShadow=true;q.position.set(x,.03,z);g.add(q);return{q,x,z,j:0,a:0,t:0}});
  // badan kantor dan tiang tidak bisa ditembus
  const H=(x,z,w,d)=>halangan.push({x:X0+x,z:Z0+z,w:w/2,d:d/2,ry:0});H(0,-21.6,26,7);H(-5,-16.6,3.6,.9);H(5.8,-17.2,5.6,.5);for(const x of[-13,-6.5,0,6.5,13])halangan.push({x:X0+x,z:Z0-13.4,r:.2});
  // petugas
  const gy=(w,o)=>({kulit:'#c98d62',rambut:'crop',baju:'kemeja',wBaju:w,celana:'panjang',wCelana:'#22252e',sepatu:'sneaker',wSepatu:'#22252e',...o});this.A=[[new Tokoh('cewe',{rambut:'hijab_segiempat',wHijab:'#1647b8',baju:'kemeja',wBaju:'#ffffff',celana:'panjang',wCelana:'#22252e',sepatu:'sneaker',wSepatu:'#22252e'}),-5,-17.35,0,'Bu Rina'],[new Tokoh('cowo',gy('#1450d2',{rambut:'peci'})),-26,-.35,0,'Pak Joko']].map(([o,x,z,r,n])=>{o.root.position.set(X0+x,.05,Z0+z);o.root.rotation.y=r;this.k.D.add(o.root);return{o,n,l:this.k.label('uji'+n.slice(0,2),n)}});
  this.k.D.add(g)}
 tampil(y){if(!this.G)return;this.G.visible=y;this.A.forEach(a=>{a.o.root.visible=y;if(!y)a.l.style.display='none'})}
 // ---- pendaftaran dari HP
 formulir(){const k=this.k,S=k.S();return`<div class="ks"><b>Daftar jadi driver</b>Satu kali daftar untuk GoSOSMED dan FoodSOSMED. Gratis, dan motornya disediakan.</div><div class="ks"><b>Data kamu</b>Nama: ${k.esc(k.nama())}<br>Tes teori: ${S.simT?'sudah lulus':`${BUTIR} pertanyaan, benar ${PERLU}`}<br>Tes praktik: berhenti tepat, zig-zag, putar balik, jalur sempit</div><label class="ks" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="stj" style="width:24px;height:24px;flex:none"><span>Saya mau tertib di jalan dan sopan ke penumpang.</span></label><button class="b" data-p="simjalan" style="width:100%">${S.simT?'Lanjut tes praktik':'Berangkat ke kantor tes'}</button><p style="margin-top:10px">Kamu langsung diantar ke Kantor SIM. Setelah selesai, kamu kembali ke tempatmu sekarang.</p>`}
 berangkat(){const k=this.k,p=k.pos();this.asal=[p.x,p.z];k.gelap('Menuju Kantor SIM SOSMED…',()=>{this.bangun();this.on=true;this.f=k.S().simT?2:0;this.tampil(true);k.masuk(true);k.pindah(...W(-5,-9.5),PI);k.hud();k.kabar(this.f?'Teorimu sudah lulus. Temui Pak Joko di pinggir lapangan.':'Selamat datang di Kantor SIM. Temui Bu Rina di meja depan.',3800)})}
 pulang(){const k=this.k;k.gelap('Pulang ke kampung…',()=>{this.batal();const[x,z]=this.asal||[0,27];k.pindah(x,z,0);k.hud()})}
 batal(){if(!this.on)return;this.on=false;this.P=null;this.f=0;this.k.kembalikan();this.tampil(false);this.k.masuk(false)}
 teks(){const P=this.P;if(!P)return this.f===3?'Lulus! Ketuk Pulang untuk mulai narik':this.f===2?'Temui Pak Joko untuk tes praktik':'Temui Bu Rina untuk tes teori';return[`Naik motornya, lalu ikuti garis biru`,`Berhenti di kotak kuning pertama`,`Zig-zag, hindari kerucut (kena ${P.kena})`,`Berhenti di kotak kuning terakhir`][P.t]}
 get batasLaju(){return this.P?6.2:99}
 tujuan(){const P=this.P;if(!P)return this.f===3?PULANG:this.f===2?LAPOR:MEJA;if(!this.k.naik())return null;return P.t<2?STOP1:P.t===2?GERBANG[P.g]:STOP2}
 // rute untuk garis biru: mengikuti lintasan, bukan jalan kampung
 rute(){const P=this.P;if(P&&this.k.naik())return JALAN;const p=this.k.pos();return this.jl&&Math.hypot(this.jl[1][0]-this.tujuan()?.[0],this.jl[1][1]-this.tujuan()?.[1])<.1?this.jl:this.tujuan()?(this.nr=(this.nr||1)+1,this.jl=[[p.x,p.z],this.tujuan()]):null}
 get versi(){return this.P&&this.k.naik()?9e5+this.P.no:1e6+(this.nr||0)}
 aksi(L){const k=this.k,p=k.pos(),j=q=>Math.hypot(p.x-q[0],p.z-q[1]);if(k.naik())return;if(!this.P){if(!this.f&&j(MEJA)<2.6)L.push([-3,'Mulai tes teori',()=>this.teori()]);if(this.f===2&&j(LAPOR)<3)L.push([-3,'Mulai tes praktik',()=>this.praktik()]);if(j(PULANG)<3)L.push([-2,'Pulang ke kampung',()=>this.pulang()])}else L.push([9,'Berhenti tes',()=>this.gagal('Tes dihentikan. Kamu bisa mengulang kapan saja.')])}
 // ---- teori
 teori(){this.T={L:acak(SOAL).slice(0,BUTIR).map(q=>({q,J:acak([q[1],...q[2]])})),i:0,b:0};this.k.bunyi('klik');this.soal()}
 soal(pilih){const t=this.T,{q,J}=t.L[t.i],k=this.k,sd=pilih!==undefined,bn=sd&&J[pilih]===q[1];k.panel(`<h2>Tes teori</h2><p>Pertanyaan ${t.i+1} dari ${BUTIR}, benar ${t.b}</p><p><b>${q[0]}</b></p><div class="mn">${J.map((a,i)=>`<button data-uj="${i}"${sd?' disabled':''} style="${sd?a===q[1]?'background:#d9f2dd;color:#12411c':i===pilih?'background:#fbdcd8;color:#6d120b':'':''};opacity:1"><span>${a}</span></button>`).join('')}</div>${sd?`<p style="margin-top:12px"><b>${bn?'Betul!':'Belum tepat.'}</b> ${q[3]}</p><div class="bw"><button class="b" data-uj="lanjut">${t.i+1<BUTIR?'Lanjut':'Lihat hasil'}</button></div>`:''}`)}
 klik(v){const t=this.T,k=this.k;if(v==='pulang'){k.tutup();this.pulang();return}if(v==='narik'){k.tutup();this.narik=1;const f=()=>{this.batal();k.narik()};k.gelap('Menuju pangkalan…',f);return}if(v==='ulangt'){this.teori();return}if(v==='ulangp'){k.tutup();this.praktik();return}if(v==='tutup'){k.tutup();return}if(!t)return;
  if(v!=='lanjut'){const i=+v,b=t.L[t.i].J[i]===t.L[t.i].q[1];if(b)t.b++;k.bunyi(b?'ting':'klik');this.soal(i);return}
  if(++t.i<BUTIR){this.soal();return}this.T=null;if(t.b>=PERLU){k.S().simT=1;this.f=2;k.bunyi('sukses');k.panel(`<h2>Lulus teori!</h2><p>Benar ${t.b} dari ${BUTIR}. Sekarang tes praktik. Pak Joko menunggu di pinggir lapangan, ikuti garis biru.</p><div class="bw"><button class="b" data-uj="tutup">Siap</button></div>`);k.hud()}else k.panel(`<h2>Belum lulus</h2><p>Benar ${t.b} dari ${BUTIR}, perlu ${PERLU}. Tidak apa-apa, coba lagi.</p><div class="bw"><button class="b" data-uj="ulangt">Ulangi tes</button><button class="b w" data-uj="tutup">Nanti dulu</button></div>`)}
 // ---- praktik
 praktik(){const k=this.k;this.KR.forEach(c=>{c.j=c.t=0;c.q.rotation.set(0,0,0);c.q.position.set(c.x,.03,c.z)});k.kembalikan();k.pinjam(MULAI[0],MULAI[1],PI/2);this.f=2;this.P={t:0,g:0,kena:0,diam:0,w:0,no:(this.no=(this.no||0)+1)};k.pindah(MULAI[0]+.3,MULAI[1]-1.7,0);k.kabar('Helm dipakai, motor siap. Naik motornya, lalu ikuti garis biru.',3600);k.ucap(`Santai saja ${k.sap()}, pelan tapi pasti.`,'bapak');k.hud()}
 gagal(s){const k=this.k;k.henti();this.P=null;k.kembalikan();const p=LAPOR;k.pindah(p[0]+1.4,p[1]+.6,PI);k.bunyi('klik');k.panel(`<h2>Belum lulus</h2><p>${s}</p><div class="bw"><button class="b" data-uj="ulangp">Coba lagi</button><button class="b w" data-uj="tutup">Nanti dulu</button></div>`);k.hud()}
 lulus(){const k=this.k,S=k.S(),n=this.P.kena,d=Math.round(this.P.w);k.henti();this.P=null;this.f=3;const no='SM'+String(Date.now()%1e6).padStart(6,'0');S.sim={no,t:Date.now()};k.kembalikan();k.pindah(LAPOR[0]+1.4,LAPOR[1]+.6,PI);k.bunyi('sukses');k.lulus();k.panel(`<h2>Lulus! Ini SIM kamu</h2>${kartuSim(S.sim,k.esc(k.nama()))}<p>Selesai ${d} detik, ${n?`${n} kerucut tersentuh`:'tanpa menyentuh kerucut'}. Sekarang kamu resmi jadi driver.</p><div class="bw"><button class="b" data-uj="narik">Mulai narik</button><button class="b w" data-uj="pulang">Pulang dulu</button></div>`);k.hud()}
 // dipanggil tiap gambar
 gerak(dt,wkt,kam){if(!this.on)return;const k=this.k,p=k.pos();if(!diUjian(p.x,p.z)){this.batal();k.hud();return}
  for(const a of this.A){const v=a.o.root.position,d=Math.hypot(p.x-v.x,p.z-v.z);if(d<6){const h=Math.atan2(p.x-v.x,p.z-v.z),e=Math.atan2(Math.sin(h-a.o.root.rotation.y),Math.cos(h-a.o.root.rotation.y));a.o.root.rotation.y+=e*Math.min(1,dt*4);if((a.t=(a.t||0)-dt)<0&&!k.naik()){a.t=6;a.o.lambai=1.3}}a.o.jarak(Math.hypot(kam.x-v.x,kam.z-v.z));a.o.gerak(dt,0,wkt+3);k.taruh(a.l,v,v.y+2.02)}
  const P=this.P;if(!P)return;for(const c of this.KR)if(c.j&&c.t<1){c.t=Math.min(1,c.t+dt*3.2);c.q.rotation.set(Math.cos(c.a)*1.45*c.t,0,-Math.sin(c.a)*1.45*c.t);c.q.position.set(c.x+Math.sin(c.a)*.55*c.t,.03+.14*c.t+.5*c.t*(1-c.t),c.z+Math.cos(c.a)*.55*c.t)}
  if(!k.naik()){if(P.t){P.lp=(P.lp||0)+dt;if(P.lp>12)this.gagal('Kamu turun dari motor terlalu lama.')}return}P.lp=0;const M=k.motor();if(!M)return;const v=M.position,h=M.rotation.y,lj=Math.abs(k.laju()),dk=(q,r)=>Math.hypot(v.x-q[0],v.z-q[1])<r;if(!P.t){P.t=1;k.hud()}if(P.w>0||lj>.6)P.w+=dt;if(P.w>WAKTU)return this.gagal(`Waktunya habis, batasnya ${WAKTU} detik.`);
  // sentuhan kerucut: roda depan, badan, roda belakang
  for(const c of this.KR){if(c.j)continue;for(const s of[.62,0,-.62]){const x=v.x+Math.sin(h)*s-X0-c.x,z=v.z+Math.cos(h)*s-Z0-c.z;if(x*x+z*z<.105){c.j=1;c.a=Math.atan2(-x,-z)+(k.laju()>0?0:PI);P.kena++;k.bunyi('jatuh');k.hud();if(P.kena>MAKSK)return this.gagal(`${P.kena} kerucut tersentuh, batasnya ${MAKSK}. Coba lebih pelan di zig-zag.`);k.kabar(`Kena kerucut, ${P.kena} dari ${MAKSK}`,1500);break}}}
  const lok=[v.x-X0,v.z-Z0],diam=lj<.35;
  if(P.t===1){if(lok[0]>-10.6&&Math.abs(lok[1]-8)<6)return this.gagal('Garis berhentinya terlewat. Tahan tombol Rem sebelum kotak kuning.');if(diam&&Math.abs(lok[0]+13.5)<2.2&&Math.abs(lok[1]-8)<1.9){P.diam+=dt;if(P.diam>.7){P.t=2;P.diam=0;k.bunyi('ting');k.kabar('Berhentinya pas! Lanjut zig-zag, pelan saja.',2400);k.hud()}}else P.diam=0}
  else if(P.t===2){if(dk(GERBANG[P.g],P.g===3?6:3.4)&&++P.g>=GERBANG.length){P.t=3;k.bunyi('ting');k.kabar('Bagus! Terakhir, berhenti di kotak kuning.',2400);k.hud()}}
  else{if(lok[0]<-25.4&&Math.abs(lok[1]-21)<5)return this.gagal('Garis akhirnya terlewat. Rem lebih awal.');if(diam&&Math.abs(lok[0]+22)<2.2&&Math.abs(lok[1]-21)<1.9){P.diam+=dt;if(P.diam>.7)this.lulus()}else P.diam=0}}
}
export const kartuSim=(s,nama)=>`<div class="kc sim"><b>SIM SOSMED</b>Izin driver GoSOSMED dan FoodSOSMED<table><tr><td>Nama</td><td>${nama}</td></tr><tr><td>Nomor</td><td>${s.no}</td></tr><tr><td>Lulus tes</td><td>${new Date(s.t).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</td></tr></table><small>Hanya berlaku di dalam game</small></div>`;

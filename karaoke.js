// Karaoke di lantai 2: empat room, siapa yang memakai, LC yang disewa, undangan teman, dan lagu.
// Lagunya MP3 milik pemain sendiri, disimpan di HP-nya dan lewat pengolah suara game, jadi ikut terekam.
// Teman di room yang sama mendengarnya lewat siaran.js
import {T,IRIT,Tumpuk,kotak} from './alat.js?v=1c8a73e8';
import {Siaran} from './siaran.js?v=1c8a73e8';
import {U} from './nyata.js?v=1c8a73e8';
import {buatIstana,TINGGI} from './megah.js?v=1c8a73e8';
import {siapkanBawaan} from './lagu.js?v=1c8a73e8';
import {LAGU,alamat} from './lagubebas.js?v=1c8a73e8';
import {lembarT} from './jalankota.js?v=1c8a73e8';
const PI=Math.PI,HR='"Barlow Condensed",Barlow,Arial,sans-serif';
export const LT2=4.62,LAMA=600,TARIF=100000,TANGGA={x0:-1.9,n:18,l:.36,z:5.62,w:1.3};
const RW=4.925,Z0=-4.6,Z1=3.1,NW=['#ff4f9a','#35c4ff','#b26bff','#ffb23a'];
export const tengahRoom=r=>-9.85+(r+.5)*RW;
// x,z di sini relatif ke tengah klub
export const nomorRoom=(x,y,z)=>y<LT2-.6||z<Z0||z>Z1||Math.abs(x)>9.85?-1:Math.min(3,Math.floor((x+9.85)/RW));
// ---- MP3 di HP pemain. MP3HP dikirim ke server sebagai tanda saja, supaya warga lain melihat LC bernyanyi
const MP3HP='mp3-dari-hp',MAKSB=30e6,buka=()=>new Promise((y,n)=>{const r=indexedDB.open('kampunglagu',1);r.onupgradeneeded=()=>r.result.createObjectStore('lagu',{keyPath:'id'});r.onsuccess=()=>y(r.result);r.onerror=r.onblocked=()=>n(r.error)}),simpanan=async(m,f)=>{const d=await buka();try{return await new Promise((y,n)=>{const t=d.transaction('lagu',m),r=f(t.objectStore('lagu'));t.oncomplete=()=>y(r.result);t.onerror=t.onabort=()=>n(t.error)})}finally{d.close()}};
export class LaguHP{
 constructor(BY,k){Object.assign(this,{BY,k,L:[],on:null,sr:new Siaran})}
 async muat(){if(!this.bw){this.bw=1;siapkanBawaan(H=>{this.L=[...this.L.filter(q=>!q.bw),...H]}).catch(e=>console.warn('lagu',e.message))}if(this.dm)return;try{const M=(await simpanan('readonly',s=>s.getAll())).sort((a,b)=>a.n.localeCompare(b.n));this.L=[...M,...this.L.filter(q=>q.bw)];this.dm=1}catch{}}
 // lagu milik pemain, tanpa bawaan game
 get milik(){return this.L.filter(q=>!q.bw)}
 async tambah(F){let n=0;for(const f of F){if(!/^audio\//.test(f.type)&&!/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name)||f.size>MAKSB||!f.size)continue;const q={id:Date.now()+n+'',n:f.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').trim().slice(0,60)||'Lagu',b:new Blob([await f.arrayBuffer()],{type:f.type||'audio/mpeg'})};this.L.push(q);n++;try{await simpanan('readwrite',s=>s.put(q))}catch{this.penuh=1}}return n}
 hapus(id){if(this.on?.id===id)this.henti();this.L=this.L.filter(q=>q.id!==id);simpanan('readwrite',s=>s.delete(id)).catch(()=>{})}
 // harus dipanggil langsung dari ketukan, karena HP melarang suara tanpa sentuhan
 main(id,usai,gagal){const q=typeof id==='string'?this.L.find(q=>q.id===id):id,B=this.BY;if(!q)return false;B.nyala();if(!B.c)return false;this.henti();if(!this.a){const a=this.a=new Audio;a.preload='auto';a.playsInline=true;a.crossOrigin='anonymous';this.g=B.c.createGain();this.g.gain.value=.85;B.c.createMediaElementSource(a).connect(this.g);this.g.connect(B.induk)}const o=this.on={id:q.id,n:q.n,t:performance.now()},a=this.a;this.u=a.src=q.u||URL.createObjectURL(q.b);a.onended=()=>{if(this.on===o)/* sisa siaran di HP teman habis dulu */setTimeout(()=>{if(this.on===o){this.henti();usai()}},2600)};a.onerror=()=>{if(this.on===o){this.henti();gagal()}};this.sr.mulai(B.c,this.g,m=>{if(this.on===o)this.k.siar(o,m)});a.play().catch(e=>{if(this.on===o&&e.name==='NotSupportedError'){this.henti();gagal()}});return true}
 henti(){this.on=null;this.sr.henti();if(this.a&&this.u){this.a.pause();this.a.removeAttribute('src');if(this.u.startsWith('blob:'))URL.revokeObjectURL(this.u);this.u=''}}
 // terhenti sendiri karena telepon atau pindah aplikasi: lanjut lagi
 jaga(n){const a=this.a;if(this.on&&a.paused&&!a.ended&&!document.hidden&&n-(this.tj||0)>1500){this.tj=n;a.play().catch(()=>{})}}
}
// ---- bangunan lantai 2: bentuk dasar, tabrakan, kursi, dan pintu. Hiasannya di megah.js
const DW=1.7;
export const bangunLantai2=({X,Z,G,bahan,papan,halangan,RUANG,pijakan,KURSI,neon,layar})=>{const I=new T.Group,k=new Tumpuk,tg=TANGGA,xe=tg.x0-tg.n*tg.l,zd=tg.z-tg.w/2,IS=buatIstana({X,Z,LT2,RW,Z0,Z1,NW,TANGGA,tengah:tengahRoom}),{RG,FR,LB}=IS,FK=[[],[],[],[]],AT=LT2+TINGGI+.2;G.add(I,IS.TG);I.add(...RG,...FR,LB,IS.LS);
 const P=(x0,z0,x1,z1)=>{pijakan.push({x:X+(x0+x1)/2,z:Z+(z0+z1)/2,w:(x1-x0)/2-.18,d:(z1-z0)/2-.18,t:LT2});RUANG.push({x:X+(x0+x1)/2,z:Z+(z0+z1)/2,w:(x1-x0)/2,d:(z1-z0)/2,ry:0,y0:4.34,y1:4.6});k.isi(kotak(x1-x0,.28,z1-z0),'#3a2b45',{p:[X+(x0+x1)/2,LT2-.14,Z+(z0+z1)/2]})};
 P(-9.85,-6.35,9.85,zd);P(-9.85,zd,xe,6.35);P(tg.x0,zd,9.85,6.35);
 const dd=(x,z,w,d,o={})=>halangan.push({x:X+x,z:Z+z,w:w/2,d:d/2,ry:0,rumah:1,...o}),kam=(x,z,w,d,a,b)=>RUANG.push({x:X+x,z:Z+z,w:w/2,d:d/2,ry:0,y0:a,y1:b}),kt=(w,h,d,c,x,y,z)=>k.isi(kotak(w,h,d),c,{p:[X+x,y,Z+z]});
 // tangga: tiap anak tangga bisa dipijak, termasuk yang paling atas, supaya tidak ada celah ke lantai bawah
 for(let i=0;i<tg.n;i++){const y=.12+(i+1)*(LT2-.12)/tg.n,x=tg.x0-(i+.5)*tg.l;pijakan.push({x:X+x,z:Z+tg.z,w:tg.l/2-.17+(i===tg.n-1?.12:0),d:tg.w/2,t:y});if(i<tg.n-1)halangan.push({x:X+x,z:Z+tg.z,w:tg.l/2,d:tg.w/2,ry:0,t:y,anak:1})}
 // pagar: sisi tangga di bawah, lalu keliling lubang di atas
 dd(tg.x0-tg.n*tg.l/2-.35,zd-.02,tg.n*tg.l-.7,.10,{y1:LT2+.3});dd((xe+tg.x0)/2,zd-.02,tg.x0-xe,.12,{y0:LT2+.6});dd(tg.x0+.04,tg.z,.08,tg.w,{y0:LT2+.6});
 dd(0,Z0-.9,19.7,1.8,{y0:LT2});kam(0,Z0-.07,19.7,.14,LT2-.2,AT);kt(19.7,TINGGI,.10,'#2c1f3a',0,LT2+TINGGI/2,Z0-.08);
 const PT=[],LY=[],sw=(RW-DW)/2;for(let r=0;r<4;r++){const c=tengahRoom(r);
  if(r){kt(.10,TINGGI,Z1-Z0,'#33244a',c-RW/2,LT2+TINGGI/2,(Z0+Z1)/2);dd(c-RW/2,(Z0+Z1)/2,.14,Z1-Z0,{y0:LT2});kam(c-RW/2,(Z0+Z1)/2,.14,Z1-Z0,LT2-.2,AT)}
  for(const s of[-1,1]){dd(c+s*(DW/2+sw/2),Z1,sw,.16,{y0:LT2});kam(c+s*(DW/2+sw/2),Z1,sw,.14,LT2-.2,AT);FK[r].push(RUANG.at(-1))}
  for(const s of[-1,1]){const x=c+s*(RW/2-.55);dd(x+s*.10,.1,.70,4.1,{y0:LT2});for(const z of[-1.1,.1,1.3])KURSI.push([X+x-s*.10,Z+z,-s*PI/2,LT2+.51,undefined,undefined,LT2])}
  dd(c,.2,.8,1.8,{y0:LT2});for(const s of[-1,1])dd(c+s*2,Z0+.62,.42,.42,{y0:LT2});pijakan.push({x:X+c,z:Z+Z0+.70,w:1.62,d:.50,t:LT2+.125});
  const h={x:X+c,z:Z+Z1,w:DW/2,d:.09,ry:0,rumah:1,y0:LT2};halangan.push(h);PT.push({h,x:X+c,u:0,r});
  const l=new T.Mesh(new T.PlaneGeometry(3.36,1.89),null);l.position.set(X+c,LT2+2.25,Z+Z0+.12);RG[r].add(l);LY.push(l);const y=LT2+TINGGI-.29;RG[r].add(neon(NW[r],[[[RW-.6,.03,.03],[X+c,y,Z+Z0+.24]],[[.03,.03,Z1-Z0-.5],[X+c-RW/2+.30,y,Z+(Z0+Z1)/2]],[[.03,.03,Z1-Z0-.5],[X+c+RW/2-.30,y,Z+(Z0+Z1)/2]]]))}
 // lobi: sofa panjang dan piano
 dd(2.6,5.92,4.1,.78,{y0:LT2});for(const x of[1.4,2.6,3.8])KURSI.push([X+x,Z+5.76,PI,LT2+.51,undefined,undefined,LT2]);dd(8.8,5.42,1.6,1.4,{y0:LT2});KURSI.push([X+7.34,Z+5.42,PI/2,LT2+.55,undefined,undefined,LT2]);for(const[x,z]of[[.05,5.92],[5.15,5.92]])halangan.push({x:X+x,z:Z+z,r:.26,y0:LT2,rumah:1});
 I.add(k.jadi(bahan,false));
 const diam=papan('KARAOKE SOSMED',3.3,1.85,'#1a1030','#ffd0ee','#ff5fb4').material.map,mD=new T.MeshBasicMaterial({map:diam}),mM=layar();LY.forEach(l=>l.material=mD);
 {const q=papan('KARAOKE SOSMED',2.92,1.64,'#2a0a12','#f4d48a','#c99a3e');q.material=new T.MeshBasicMaterial({map:q.material.map});q.position.set(X+2.6,LT2+2.62,Z+6.27);q.rotation.y=PI;LB.add(q)}
 // papan nomor dan status di atas pintu
 const w=IRIT?256:384,hh=w/4,c=document.createElement('canvas');c.width=w;c.height=hh*4;const x=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const st=lembarT([0,1,2,3].map(r=>[X+tengahRoom(r),LT2+3.71,Z+Z1+.12,0,2.4,.6,0,1-(r+1)/4,1,1-r/4]),new T.MeshBasicMaterial({map:tx}));LB.add(st);
 const tulis=(r,isi,nama)=>{x.fillStyle='#1c0a10';x.fillRect(0,r*hh,w,hh);x.strokeStyle='#d9ae55';x.lineWidth=hh*.05;x.strokeRect(hh*.05,r*hh+hh*.05,w-hh*.1,hh*.9);x.fillStyle=NW[r];x.fillRect(hh*.1,r*hh+hh*.82,w-hh*.2,hh*.05);x.textBaseline='middle';x.textAlign='left';x.fillStyle='#ffe9bf';x.font=`800 ${hh*.46|0}px ${HR}`;x.fillText('ROOM '+(r+1),hh*.2,(r+.50)*hh,w*.42);x.textAlign='right';x.fillStyle=isi?'#ff5a4a':'#53e07f';x.font=`800 ${hh*(isi&&nama?.36:.40)|0}px ${HR}`;x.fillText(isi?'PENUH':'KOSONG',w-hh*.25,(r+(isi&&nama?.32:.50))*hh,w*.42);if(isi&&nama){x.fillStyle='#e9d7f2';x.font=`600 ${hh*.24|0}px ${HR}`;x.fillText(nama.slice(0,14),w-hh*.25,(r+.66)*hh)}tx.needsUpdate=true};
 I.visible=false;return{I,FR,FK,RG,LB,IS,PT,LY,mD,mM,tulis,X,Z}};
// ---- sistem room
export class Karaoke{
 // k: {S,rp,esc,uang,kabar,panel,tutup,bunyi,posisi,LW,kirim(o),id(),nama(),tuju(),LC:[nama],lc(r,i,aksi),joget(j),BY}
 constructor(k,B){Object.assign(this,{k,B,R:[null,null,null,null],di:-1,mp:new LaguHP(k.BY,{...k,siar:(o,m)=>{const q=this.R[o.r];if(q?.v===MP3HP&&q.P.length>1&&!k.macet?.())k.kirim({a:'m',r:o.r,m})}})});for(let r=0;r<4;r++)B.tulis(r,false);
  const s=document.createElement('style');s.textContent='.sg button[data-kr][disabled]{opacity:.38}#kar{position:fixed;z-index:7;left:calc(10px + env(safe-area-inset-left));top:calc(142px + env(safe-area-inset-top));width:min(60vw,300px);background:#120d1a;border-radius:12px;overflow:hidden;box-shadow:0 6px 24px #0008}#kar div{display:flex;gap:6px;padding:6px;align-items:center;color:#fff;font-size:14px}#kar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:4px}#kar button{border:0;border-radius:8px;background:#fff;color:#12203f;font-weight:700;font-size:14px;min-height:36px;padding:4px 10px}@media(orientation:landscape) and (max-height:540px){#kar{left:calc(84px + env(safe-area-inset-left));top:calc(56px + env(safe-area-inset-top));width:min(34vw,240px)}}';document.head.append(s);const e=this.e=document.createElement('div');e.id='kar';e.hidden=true;document.body.append(e);e.addEventListener('click',v=>{const b=v.target.closest('button');if(b)this.klik(b)})}
 get milik(){const i=this.k.id();return this.R.findIndex(q=>q&&q.P[0]===i)}
 boleh(r){const q=this.R[r];return!q||q.P.includes(this.k.id())}
 sisa(q){return Math.max(0,q.s-(performance.now()-q.w)/1000)}
 detik(q){return(q.d||0)+(performance.now()-q.w)/1000}
 minta(){this.k.kirim({a:'l'})}
 // d: {R:[[nama,lc,sisa detik,video,detik lagu,[id]]|0,...]}, id pertama = pemilik, atau {u:nama,r:no} ajakan, {g:alasan}, {ok}
 terima(d){if(d.m!==undefined){if(d.r===this.di&&this.R[d.r]?.v===MP3HP&&!this.mp.on&&typeof d.m==='string'){this.k.BY.nyala();if(this.k.BY.c)this.mp.sr.dengar(d.m,this.k.BY.c,this.k.BY.induk)}return}if(d.R){const n=performance.now();this.R=d.R.map(q=>q?{n:q[0],lc:q[1],s:q[2],v:q[3]===MP3HP?MP3HP:'',j:String(q[6]||''),d:q[4],P:q[5],w:n}:null);this.segar();if(this.tg&&this.milik>=0){this.tg=0;this.jadi()}}
  if(d.g){this.tg=0;this.k.kabar({penuh:'Room itu baru saja dipakai. Pilih room lain ya.',lc:'LC itu sedang menemani room lain.',satu:'Kamu masih punya room yang aktif.',izin:'Kamu belum diundang ke room ini.'}[d.g]||'Belum bisa. Coba lagi ya.',3400)}
  if(d.u!==undefined)this.ajak={n:String(d.u).slice(0,16),r:d.r,t:Date.now()}}
 segar(){this.R.forEach((q,r)=>this.B.tulis(r,!!q,q?.n));this.k.lc(this.R)}
 jadi(){const r=this.milik;this.k.uang(-TARIF);this.k.bunyi('sukses');this.k.kabar(`Room ${r+1} siap! ${this.k.LC[this.R[r].lc]} menunggu di sana. Naik tangga di kiri pintu masuk.`,5200)}
 // sewa: tanpa sambungan server tetap bisa, hanya di HP sendiri
 ambil(r,lc){if(this.R[r]){this.k.kabar(`Room ${r+1} penuh.`,2400);return}if(this.k.kirim({a:'s',r,lc,p:this.k.nama()}))this.tg=1;else{this.R[r]={n:this.k.nama(),lc,s:LAMA,v:'',d:0,P:[this.k.id()],w:performance.now()};this.segar();this.jadi()}this.k.tutup()}
 putar(v,n){const r=this.di;if(r<0||!this.R[r])return;if(!this.k.kirim({a:'v',r,v,n})){const q=this.R[r];q.s=this.sisa(q);q.w=performance.now();q.v=v;q.d=0;this.segar()}this.k.tutup()}
 lepas(){const r=this.milik;if(r<0)return;if(!this.k.kirim({a:'k'})){this.R[r]=null;this.segar()}this.k.tutup()}
 pilih(r=-1){const{k}=this,S=k.S,m=this.milik,pakai=this.R.filter(Boolean).map(q=>q.lc);if(m>=0){k.panel(`<h2>Room ${m+1} milikmu</h2><p>${k.LC[this.R[m].lc]} menunggu di sana. Sisa waktu ${Math.ceil(this.sisa(this.R[m])/60)} menit.</p><div class="bw"><button class="b" data-kr="ajak">Ajak teman</button><button class="b w" data-kr="lepas">Selesai</button></div><button class="b w" data-a="tutup" style="width:100%;margin-top:8px">Tutup</button>`);return}
  if(this.R.every(Boolean)){k.panel(`<h2>Semua room PENUH</h2><p>Keempat room sedang dipakai. Yang paling cepat kosong sekitar ${Math.ceil(Math.min(...this.R.map(q=>this.sisa(q)))/60)} menit lagi.</p><div class="bw"><button class="b" data-a="tutup">Oke</button></div>`);return}
  if(r<0||this.R[r])r=this.R.findIndex(q=>!q);if(this.pr===undefined||this.R[this.pr]||r!==this.pr&&!this.ganti)this.pr=r;this.ganti=0;if(this.pc===undefined||pakai.includes(this.pc))this.pc=k.LC.findIndex((_,i)=>!pakai.includes(i));const kr=S.uang<TARIF;
  k.panel(`<h2>Sewa LC dan room</h2><p>Satu LC menemani nyanyi dan goyang di room selama 10 menit. Tarifnya <b>${k.rp(TARIF)}</b>, uangmu ${k.rp(S.uang)}.</p><p style="margin-bottom:4px"><b>Pilih room</b></p><div class="sg" style="grid-template-columns:1fr 1fr">${this.R.map((q,i)=>`<button data-kr="r${i}" aria-pressed="${i===this.pr}"${q?' disabled':''}>Room ${i+1}: ${q?'PENUH':'kosong'}</button>`).join('')}</div><p style="margin:10px 0 4px"><b>Pilih LC</b></p><div class="sg tiga">${k.LC.map((n,i)=>`<button data-kr="c${i}" aria-pressed="${i===this.pc}"${pakai.includes(i)?' disabled':''}>${n.replace('Mbak ','')}</button>`).join('')}</div><div class="bw"><button class="b" data-kr="sewa"${kr?' disabled':''}>${kr?'Uang belum cukup':'Sewa'}</button><button class="b w" data-a="tutup">Nanti dulu</button></div>`)}
 async pilihLagu(hps=0){const{k,mp}=this;await mp.muat();const DL=hps?mp.milik:[...mp.L].sort((a,b)=>(a.bw||0)-(b.bw||0));k.panel(`<h2>${hps?'Hapus lagu':'Pilih lagu'}</h2>${DL.length?`<div class="sg" style="grid-template-columns:1fr;max-height:min(38vh,320px);overflow-y:auto;margin-top:12px">${DL.map(q=>`<button data-kr="${hps?'x':'m'}${q.id}">${hps?'Hapus: ':''}${k.esc(q.n)}</button>`).join('')}</div>`:'<p>Lagunya sedang disiapkan. Buka lagi sebentar lagi.</p>'}<div class="bw">${hps?'<button class="b" data-kr="lagu">Selesai</button>':`<label class="b" style="cursor:pointer">Tambah MP3<input id="krf" type="file" accept="audio/*,.mp3,.m4a" multiple style="position:absolute;width:1px;height:1px;opacity:0"></label>${mp.milik.length?'<button class="b w" data-kr="kelola">Hapus lagu</button>':''}`}</div>${hps?'':`<p>Mau lagu lain? Tambahkan MP3-nya dari HP sekali saja, nanti selalu ada di paling atas. Teman di room yang sama ikut mendengar.</p><p style="margin:14px 0 0"><b>Band Indonesia, tinggal putar</b></p>${LAGU.map((g,i)=>`<p style="margin:8px 0 4px">${k.esc(g.a)}</p><div class="sg" style="grid-template-columns:1fr 1fr">${g.L.map(([n],j)=>`<button data-kr="d${i}-${j}">${k.esc(n)}</button>`).join('')}</div>`).join('')}<p style="margin-top:12px">Lagu-lagu ini dibagikan gratis oleh labelnya. <a href="musik/" target="_blank" rel="noopener">Lihat artis dan lisensinya</a></p>`}<button class="b w" data-a="tutup" style="width:100%;margin-top:8px">Tutup</button>`);
  const f=document.getElementById('krf');if(f)f.onchange=async()=>{const n=await mp.tambah([...f.files]);k.kabar(!n?'Pilih berkas lagu, paling besar 30 MB.':mp.penuh?'Lagunya bisa diputar sekarang, tapi memori HP penuh jadi tidak tersimpan.':'Lagu tersimpan. Ketuk judulnya untuk memutar.',3400);if(f.isConnected)this.pilihLagu()}}
 mainMp3(id){const r=this.di;if(r<0||!this.R[r]){this.k.tutup();return}const usai=()=>this.stopMp3(r);if(this.mp.main(id,usai,()=>{usai();this.k.kabar(typeof id==='string'?'Berkas ini tidak bisa diputar. Coba MP3 lain.':'Lagunya belum bisa dimuat. Cek internetmu, lalu coba lagi.',3200)})){this.mp.on.r=r;this.putar(MP3HP,this.mp.on.n)}}
 // lagu selesai atau pemiliknya keluar room
 stopMp3(r){this.mp.henti();const q=this.R[r];if(q?.v!==MP3HP)return;if(!this.k.kirim({a:'v',r,v:''})){q.s=this.sisa(q);q.w=performance.now();q.v='';q.d=0;this.segar()}}
 pilihTeman(){const{k}=this,r=this.milik,L=[...k.LW().values()].slice(0,40),p=this.R[r]?.P||[];k.panel(`<h2>Ajak teman ke Room ${r+1}</h2>${L.length?`<div class="sg" style="grid-template-columns:1fr 1fr">${L.map(w=>`<button data-kr="u${k.esc(w.id)}"${p.includes(w.id)?' disabled':''}>${k.esc(w.nama)}${p.includes(w.id)?' (diajak)':''}</button>`).join('')}</div>`:'<p>Belum ada warga lain yang online sekarang.</p>'}<div class="bw"><button class="b w" data-a="tutup">Tutup</button></div>`)}
 klik(b){const v=b.dataset.kr;if(v===undefined)return false;const a=v[0],s=v.slice(1);if(v==='sewa'){if(this.k.S.uang>=TARIF)this.ambil(this.pr,this.pc)}else if(v==='ajak')this.pilihTeman();else if(v==='lepas')this.lepas();else if(v==='lagu')this.pilihLagu();else if(v==='kelola')this.pilihLagu(1);else if(v==='stop'){this.mp.henti();this.putar('')}else if(v==='ikut'||v==='tidak'){const q=this.ajak;this.ajak=null;this.k.tutup();if(v==='ikut'&&q){this.k.tuju();this.k.kabar(`Room ${q.r+1} ada di lantai 2 diskotik. Naik tangga di kiri pintu masuk.`,5200)}}
  else if(a==='r'){this.pr=+s;this.ganti=1;this.pilih(+s)}else if(a==='c'){this.pc=+s;this.ganti=1;this.pilih(this.pr)}else if(a==='m')this.mainMp3(s);else if(a==='d'){const[i,j]=s.split('-').map(Number),q=LAGU[i];if(q?.L[j])this.mainMp3({id:v,n:q.L[j][0]+', '+q.a,u:alamat(q,j)})}else if(a==='x'){this.mp.hapus(s);this.pilihLagu(this.mp.milik.length?1:0)}else if(a==='u'){this.k.kirim({a:'u',ke:s,p:this.k.nama()});this.k.kabar('Ajakan terkirim.',2200);this.k.tutup()}return true}
 // tombol di sekitar pemain
 aksi(L){const p=this.k.posisi(),x=p.x-this.B.X,z=p.z-this.B.Z;if(p.y<LT2-.6)return;const r=nomorRoom(x,p.y,z);if(r>=0){const q=this.R[r];if(q&&this.boleh(r)){if(!q.v)L.push([.3,'Pilih lagu',()=>this.pilihLagu()]);L.push([.6,`Goyang bareng ${this.k.LC[q.lc].replace('Mbak ','')}`,()=>{q.jg=performance.now()+9e3;this.k.joget('joget')}]);if(this.milik===r)L.push([.9,'Ajak teman',()=>this.pilihTeman()]);else L.push([.9,'Nyanyi',()=>this.k.joget('nyanyi')])}else L.push([.5,`Sewa Room ${r+1}`,()=>this.pilih(r)]);return}
  for(let i=0;i<4;i++){const d=Math.hypot(x-tengahRoom(i),z-Z1-.9);if(d<1.5)L.push([d,this.R[i]?this.boleh(i)?`Room ${i+1}`:`Room ${i+1} penuh`:`Sewa Room ${i+1}`,()=>this.R[i]&&!this.boleh(i)?this.k.kabar(`Room ${i+1} sedang dipakai ${this.R[i].n}.`,2600):this.pilih(i)])}}
 gerak(dt,p,kam,dalam,utama){const B=this.B,x=p.x-B.X,z=p.z-B.Z,atas=dalam&&p.y>1.2;B.I.visible=atas||dalam&&kam.y>LT2;const r=dalam?nomorRoom(x,p.y,z):-1;
  if(Math.abs(x)<48&&Math.abs(z)<48){B.IS.muat();if(!this.ml){this.ml=1;this.mp.muat()}}B.IS.A.L.value=r>=0&&this.R[r]?.v?1:0;{const o=B.IS.A.OR.value,l=r>=0&&this.R[r]&&this.lcDi?.[r];o[0].set(x,p.y-LT2,z);l?o[1].set(l.x-B.X,l.w?.35:.02,l.z-B.Z):o[1].y=-99}
  if(dalam)B.PT.forEach((q,i)=>{const b=this.boleh(i),d=Math.hypot(p.x-q.x,p.z-q.h.z)<1.9&&p.y>LT2-1,u=b&&d?1:0;if(u&&!q.bk)this.k.bunyi('pintu');q.bk=u;q.u+=(u-q.u)*Math.min(1,dt*6);if(u-q.u<.004&&u)q.u=1;if(!u&&q.u<.004)q.u=0;for(const o of B.IS.DN[i])o.rotation.y=o.userData.s*-1.5*q.u;const hx=b?999:q.x;if(q.h.x!==hx)q.h.x=hx;/* isi room hanya digambar kalau pintunya terbuka atau pemain di dalam */B.RG[i].visible=r<0?q.u>0:r===i;const l=this.R[i]?.v?B.mM:B.mD;if(B.LY[i].material!==l)B.LY[i].material=l});
  // room yang baru dipakai orang lain: yang tidak diundang berdiri di lorong
  if(r>=0&&!this.boleh(r)){this.k.bangun();p.set(B.X+tengahRoom(r),LT2,B.Z+Z1+.9);this.k.kabar(`Room ${r+1} sudah disewa ${this.R[r].n}.`,2800);this.di=-1;return}this.di=r;
  /* di dalam room: dinding depannya dan hiasan lorong disembunyikan supaya kamera leluasa */if(this.rs!==r){this.rs=r;B.LB.visible=r<0;B.FR.forEach((g,i)=>{for(const q of B.FK[i])q.mati=r===i})}B.FR.forEach((g,i)=>g.visible=r!==i||kam.z-B.Z<Z1-.25);const n=performance.now();for(let i=0;i<4;i++){const q=this.R[i];if(!q)continue;if(this.sisa(q)<=0){const m=this.milik===i;this.R[i]=null;this.segar();if(m)this.k.kabar('Waktu karaoke habis. Terima kasih sudah mampir!',3600)}}
  this.k.aksiLC(this.R.map(q=>q?q.jg>n?'joget':q.v&&this.detik(q)<900?'nyanyi':'':null));
  // pemutar: hanya untuk yang sedang di dalam room
  {const m=this.mp;if(m.on){const o=m.on,q=this.R[o.r];if(r!==o.r)this.stopMp3(o.r);else if(n-o.t>5000&&(q?.v!==MP3HP||q.w-q.d*1000-o.t>4000))m.henti();else m.jaga(n)}}
  const q=r>=0?this.R[r]:null,v=q?.v||'',mk=v?q.w-q.d*1000:0;if(v!==this.vk||r!==this.rk||Math.abs(mk-this.mk)>3000){this.vk=v;this.rk=r;this.mk=mk;this.e.innerHTML='';this.mp.sr.usai();if(v){const b=document.createElement('div');b.innerHTML=`<span></span><button data-kr="lagu">Ganti</button><button data-kr="stop">Stop</button>`;b.firstChild.textContent=this.mp.on?.n||q.j||'Lagu karaoke';this.e.append(b)}}
  {const B=this.k.BY,l=!!v||!!B.live;if(!!B.lagu!==l){B.lagu=l;B.atur()}}const t=!!v;if(this.e.hidden===t)this.e.hidden=!t;
  if(this.ajak&&utama){const a=this.ajak;if(Date.now()-a.t>45000)this.ajak=null;else if(!a.on){a.on=1;this.k.panel(`<h2>${this.k.esc(a.n)} mengajakmu karaoke</h2><p>Tempatnya di Room ${a.r+1}, lantai 2 diskotik Desa Los Gelap.</p><div class="bw"><button class="b" data-kr="ikut">Ikut</button><button class="b w" data-kr="tidak">Nanti dulu</button></div>`)}}
  return!!v}
}

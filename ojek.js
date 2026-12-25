// GoSOSMED: antar penumpang. FoodSOSMED: antar makanan. Tiga orderan sekali narik, dibayar tiap orderan sampai.
import {T,Tumpuk,TANAHLIAT,KILAP,bola,tabung,kotakB} from './alat.js?v=cfedbc40';
import {Tokoh} from './tokoh.js?v=cfedbc40';
import {papan,tabrak,bukitT,halangan,KURSI} from './desa.js?v=cfedbc40';
import {JALUR,titikJalan,jarakGaris} from './denah.js?v=cfedbc40';
const PI=Math.PI,pilih=L=>L[Math.random()*L.length|0],putar=(o,a,k)=>{const e=Math.atan2(Math.sin(a-o.rotation.y),Math.cos(a-o.rotation.y));o.rotation.y+=e*Math.min(1,k)};
export const PANGKAL=[23.9,20.9],ARAH=-PI*.75,diPangkal=(x,z)=>{const c=Math.cos(ARAH),s=Math.sin(ARAH);return[PANGKAL[0]+x*c+z*s,PANGKAL[1]-x*s+z*c]};
export const LAYANAN={ojek:{n:'GoSOSMED',w:'#1450d2',d:'Jemput 3 penumpang, lalu antar sampai tujuan.'},food:{n:'FoodSOSMED',w:'#d7261e',d:'Ambil 3 pesanan makanan, lalu antar ke rumah pembeli.'}};
const cw=(k,b,w,o)=>['cowo',{kulit:k,rambut:'crop',baju:b,wBaju:w,celana:'panjang',wCelana:'#22252e',sepatu:'sneaker',wSepatu:'#ffffff',...o}],ce=(b,w,h)=>['cewe',{rambut:'hijab_segiempat',wHijab:h,baju:b,wBaju:w,...(b==='gamis'?{}:{celana:'panjang',wCelana:'#2b3552'}),sepatu:'sneaker',wSepatu:'#ffffff'}];
const ORANG=[['Mbak Sinta','cewe',ce('kemeja','#ffd028','#22252e')],['Mas Bayu','cowo',cw('#c98d62','kaos','#39b7a5')],['Bu Ratna','ibu',ce('kemeja','#7a4fd0','#ece4d8')],['Pak Hadi','bapak',cw('#9a6440','kemeja','#ffffff')],['Mbak Dewi','cewe',ce('kemeja','#ff8fb0','#7d1730')],['Mas Reza','cowo',cw('#e9b48a','hoodie','#d7261e')],['Pak Slamet','bapak',cw('#c98d62','jaket','#6b7a4a')],['Mas Dimas','cowo',cw('#e9b48a','kaos','#22252e')]];
// titik tunggu di pinggir jalan terdekat. Kalau jalannya jauh, tunggu di depan tempatnya
const tepi=p=>{let b=null;for(const j of JALUR)for(const[x,z]of titikJalan(j.p,1.5)){const d=Math.hypot(x-p[0],z-p[1]);if(!b||d<b.d)b={d,x,z,w:j.w/2+.9}}if(b.d>14||b.d<b.w)return p;const u=b.w/b.d,v={x:b.x+(p[0]-b.x)*u,y:0,z:b.z+(p[1]-b.z)*u};tabrak(v,.5);return jarakGaris([[b.x,b.z],[b.x+.01,b.z]],v.x,v.z)>7?p:[v.x,v.z]};
export class Ojek{
 // k: {S, misi, motor(), naik(), laju(), pos(), label, TITIK, menu(j), ucap, sap, kabar, bunyi, hud, rp, panel, antar(titik,jadi,selesai), selesai()}
 constructor(D,k){this.D=D;this.k=k;this.P=null;this.bangun();
  const t=new Tumpuk;t.isi(kotakB(.46,.42,.44,.04),'#d7261e',{p:[0,.21,0]});t.isi(kotakB(.48,.05,.46,.02),'#a5170f',{p:[0,.43,0]});t.isi(kotakB(.30,.03,.05,.012),'#22252e',{p:[0,.465,0]});const g=this.tas=new T.Group;g.add(t.jadi(TANAHLIAT));for(const[x,z,r]of[[0,-.224,PI],[.234,0,PI/2],[-.234,0,-PI/2]]){const m=papan('FoodSOSMED',.40,.13,'#ffffff','#d7261e');m.position.set(x,.22,z);m.rotation.y=r;g.add(m)}g.visible=false;D.add(g)}
 bangun(){const G=new T.Group,t=new Tumpuk,B='#1450d2',K='#f2ead2';for(const[x,z]of[[-1.7,-.75],[1.7,-.75],[-1.7,.75],[1.7,.75]]){t.isi(tabung(.055,.06,2.5,12),B,{p:[x,1.25,z]});t.isi(tabung(.12,.14,.12,12),'#8d9096',{p:[x,.06,z]});const[a,b]=diPangkal(x,z);halangan.push({x:a,z:b,r:.14})}
  t.isi(kotakB(3.7,.10,1.95,.03),K,{p:[0,.05,0]});t.isi(kotakB(3.9,.08,2.2,.03),'#c9452e',{p:[0,2.60,0],r:[.10,0,0]});t.isi(kotakB(3.9,.12,.06,.02),B,{p:[0,2.50,1.10]});for(const z of[-.6,0,.6])t.isi(kotakB(3.6,.06,.06,.01),'#7a5236',{p:[0,2.53-z*.10,z]});
  t.isi(kotakB(2.9,.07,.46,.025),'#a5713f',{p:[0,.55,-.42]});for(const x of[-1.2,0,1.2])t.isi(kotakB(.09,.44,.38,.02),'#7a5236',{p:[x,.32,-.42]});t.isi(kotakB(2.9,.34,.05,.02),'#a5713f',{p:[0,.98,-.70],r:[-.1,0,0]});
  const m=t.jadi(TANAHLIAT);m.castShadow=m.receiveShadow=true;G.add(m);const p=papan('GoSOSMED',2.5,.62,'#1450d2','#ffffff','#ffd028');p.position.set(0,2.98,.98);G.add(p);const q=papan('FoodSOSMED',2.5,.62,'#1450d2','#ffffff','#ffd028');q.position.set(0,2.98,.93);q.rotation.y=PI;G.add(q);const u=new Tumpuk;for(const x of[-1.1,1.1])u.isi(tabung(.03,.03,.5,8),'#2c3a4d',{p:[x,2.75,.955]});G.add(u.jadi(TANAHLIAT));
  G.position.set(PANGKAL[0],0,PANGKAL[1]);G.rotation.y=ARAH;this.D.add(G);{const[a,b]=diPangkal(0,-.45);halangan.push({x:a,z:b,w:1.5,d:.28,ry:ARAH,b:0})}for(const x of[-.8,.1,.95]){const[a,b]=diPangkal(x,-.40);KURSI.push([a,b,ARAH,.585])}}
 get aktif(){return !!LAYANAN[this.k.misi()?.j]}
 // orderan baru: tidak mengulang orang dan tempat sebelumnya
 orderan(j,lalu){const {TITIK,NT}=this.k,R=['rumah1','rumah2','rumah3','rumah5','rumah6'],W=['gapura','mushola','kantor','kafe','resto','warung','showroom','vila',...R],o=pilih(ORANG.filter(q=>q[0]!==lalu?.o[0])),nm=i=>i==='alun'?'Kios bakso':NT[i];let a,b,A,B,n=0;do{a=j==='food'?pilih(['warung','angkringan','alun','kafe','resto']):pilih(W);b=pilih(j==='food'?[...R,'vila','mushola','showroom']:W);A=TITIK[a];B=TITIK[b]}while(++n<40&&(a===b||Math.hypot(A[0]-B[0],A[1]-B[1])<32||a===lalu?.a||b===lalu?.b));
  const jauh=Math.hypot(A[0]-B[0],A[1]-B[1])*1.25;return{o,a,b,na:nm(a),nb:nm(b),A:j==='food'?A:tepi(A),B:j==='food'?B:tepi(B),jauh,tarif:Math.round((17000+jauh*170)/1000)*1000,m:j==='food'?pilih(this.k.menu(a)):''}}
 mulai(j){const m={j,L:[],n:3,i:0,f:0,ku:0,muat:0,r:0,dpt:0,bt:[]};m.L[0]=this.orderan(j);return m}
 get q(){const m=this.k.misi();return m.L[m.i]}
 // f: 0 menuju titik jemput atau penjual, 1 menuju tujuan
 tujuan(){const m=this.k.misi();return m.f?this.q.B:this.q.A}
 teks(){const m=this.k.misi(),q=this.q,s=` (${m.i+1} dari ${m.n})`;return m.j==='food'?m.f?`Antar ${q.m} ke ${q.o[0]} di ${q.nb}${s}`:`Ambil ${q.m} di ${q.na}${s}`:m.f?`Antar ${q.o[0]} ke ${q.nb}${s}`:`Jemput ${q.o[0]} di ${q.na}${s}`}
 kartu(){const m=this.k.misi(),q=this.q,k=this.k;return`<h2>Orderan ${LAYANAN[m.j].n}</h2><p><b>${q.o[0]}</b>, orderan ${m.i+1} dari ${m.n}</p><div class="ks"><b>${m.j==='food'?`Ambil ${q.m}`:'Jemput'}</b>${q.na}</div><div class="ks"><b>Antar ke</b>${q.nb}, sekitar ${Math.round(q.jauh/10)*10} meter</div><div class="ks"><b>Ongkos ${k.rp(q.tarif)}</b>Tepat waktu dapat bintang 5 dan tip Rp5.000.</div><div class="bw"><button class="b" data-oj="ambil">Ambil orderan</button><button class="b w" data-oj="lain">Cari yang lain</button></div>`}
 lain(){const m=this.k.misi();m.L[m.i]=this.orderan(m.j,this.q)}
 // orang yang menunggu, membonceng, atau menerima makanan
 orang(q,p){const[,su,[jk,g]]=q.o;if(!this.P||this.P.o.jk!==jk){if(this.P){this.D.remove(this.P.o.root);this.P.o.buang()}this.P={o:new Tokoh(jk,g),l:this.P?.l||this.k.label('penumpang','')};this.D.add(this.P.o.root)}else this.P.o.dandan(g);const P=this.P,o=P.o;P.q=q;P.su=su;P.bonceng=false;P.pergi=0;o.duduk=0;o.root.scale.setScalar(1);o.root.rotation.z=0;this.taruh(p);P.l.firstChild.hidden=true;P.l.classList.add('oj');return P}
 taruh(p){const v=this.P.o.root.position;v.set(p[0],0,p[1]);tabrak(v,.4);v.y=bukitT(v.x,v.z)}
 kata(t,ms=3000){const e=this.P.l.firstChild;e.textContent=t;e.hidden=false;clearTimeout(e.t);e.t=setTimeout(()=>e.hidden=true,ms);this.k.ucap(t,this.P.su)}
 aksi(L){const k=this.k,m=k.misi();if(!m||!LAYANAN[m.j])return;const q=this.q,p=k.pos(),t=this.tujuan(),d=Math.hypot(p.x-t[0],p.z-t[1]),pelan=Math.abs(k.laju())<2.2;
  if(m.j==='ojek'){if(!m.f&&d<6.5&&this.P){if(!k.naik())L.push([-2,'Naik kendaraan dulu',()=>k.kabar('Naik motor atau mobilmu, lalu berhenti di dekat penumpang.',2800)]);else if(pelan)L.push([-2,`Jemput ${q.o[0]}`,()=>this.jemput()])}else if(m.f&&d<7.5&&k.naik()&&pelan)L.push([-2,`Turunkan ${q.o[0]}`,()=>this.sampai()])}
  else if(!m.f&&d<3.2){if(k.naik())return;L.push([-2,`Ambil ${q.m}`,()=>{m.f=1;m.bawa=1;q.t=Date.now();k.bunyi('ting');k.kabar(`${q.m} siap. Antar ke ${q.nb} selagi hangat.`,2800);k.ucap(`Ini pesanannya, ${q.m} satu. Hati-hati ya ${k.sap()}!`,'cewe');k.hud()}])}
  else if(m.f&&!k.naik()){const w=this.P?.o.root.position,j=w?Math.hypot(p.x-w.x,p.z-w.z):9;if(j<3)L.push([-2,'Serahkan pesanan',()=>k.antar([w.x,w.z],()=>{this.kata(`Makasih ${k.sap()}, masih hangat!`);this.P.o.lambai=1.4;m.bawa=0},()=>this.sampai())])}}
 jemput(){const m=this.k.misi(),q=this.q,P=this.P;if(m.f||!P)return;m.f=1;q.t=Date.now();P.bonceng=true;this.k.bunyi('duduk');this.kata(`Ke ${q.nb} ya ${this.k.sap()}, sesuai aplikasi.`,3600);this.k.hud()}
 sampai(){const k=this.k,m=k.misi(),q=this.q;if(!m?.f||q.ok)return;q.ok=1;const dtk=(Date.now()-q.t)/1000,wajar=q.jauh/5+(m.j==='food'?28:18),b=dtk<=wajar?5:dtk<=wajar*1.7?4.5:4,tip=b===5?5000:0,P=this.P;
  if(P.bonceng){const M=k.motor(),r=M.rotation.y,s=M.userData.motor?1:1.75;P.bonceng=false;P.o.duduk=0;P.o.root.rotation.z=0;P.o.root.scale.setScalar(1);this.taruh([M.position.x+Math.cos(r)*s,M.position.z-Math.sin(r)*s]);P.o.lambai=1.6;this.kata(`Makasih ${k.sap()}! Bintang ${String(b).replace('.',',')} ya.`)}
  P.pergi=performance.now()+5000;m.bt.push(b);m.dpt+=q.tarif+tip;const S=k.S();S.uang+=q.tarif+tip;S.kenyang=Math.max(0,S.kenyang-5);const o=S.oj||[0,0];S.oj=[o[0]+1,Math.round((o[1]+b)*2)/2];k.bunyi('uang');k.kabar(`Dapat ${k.rp(q.tarif)}${tip?' dan tip Rp5.000':''}. Bintang ${String(b).replace('.',',')}`,3000);
  m.f=0;m.bawa=0;m.i++;if(m.i>=m.n){m.i=m.n-1;m.usai=1;k.hud();setTimeout(()=>k.selesai(),2300);return}m.L[m.i]=this.orderan(m.j,q);m.jeda=performance.now()+2300;k.hud()}
 // dipanggil tiap gambar
 gerak(dt,wkt,kam){const k=this.k,m=k.misi(),A=m&&LAYANAN[m.j]?m:null,M=k.motor(),n=performance.now();
  if(A&&A.jeda&&n>A.jeda&&k.bebas()){A.jeda=0;k.tawar()}
  this.tas.visible=!!(A&&A.j==='food'&&M?.userData.motor);if(this.tas.visible){const u=M.userData.duduk,r=M.rotation.y,z=u[1]-.44,y=u[0]-.02,l=M.userData.badan.rotation.z,x=-Math.sin(l)*y;this.tas.position.set(M.position.x+x*Math.cos(r)+z*Math.sin(r),M.position.y+y,M.position.z-x*Math.sin(r)+z*Math.cos(r));this.tas.rotation.set(0,r,l,'YXZ')}
  const q=A&&!A.usai&&!A.jeda?this.q:null,mau=q&&(A.j==='ojek'||A.f);if(mau&&this.P?.q!==q&&(!this.P?.pergi||n>this.P.pergi||A.f||Math.hypot(kam.x-q.A[0],kam.z-q.A[1])<60))this.orang(q,A.j==='food'?q.B:q.A);
  const P=this.P;if(!P)return;const o=P.o,v=o.root.position;if(P.bonceng&&A&&M){k.bonceng(o,M);o.root.visible=true}else if(P.pergi&&n>P.pergi||!A&&!P.pergi)o.root.visible=false;else{const p=k.pos(),d=Math.hypot(p.x-v.x,p.z-v.z);o.root.visible=Math.hypot(kam.x-v.x,kam.z-v.z)<55;if(d<16){putar(o.root,Math.atan2(p.x-v.x,p.z-v.z),dt*5);if(!P.pergi&&!P.bonceng&&d>4&&(P.lb=(P.lb||0)-dt)<0){P.lb=3.5;o.lambai=1.5}}}
  if(!o.root.visible){P.l.style.display='none';return}o.jarak(Math.hypot(kam.x-v.x,kam.z-v.z));o.gerak(dt,0,wkt+2);if(P.l.firstChild.hidden)P.l.style.display='none';else k.taruhL(P.l,v,v.y+(P.bonceng?1.65:2))}
 henti(){const P=this.P;if(P){P.bonceng=false;P.pergi=P.pergi||1;P.o.duduk=0;P.o.root.rotation.z=0;P.o.root.scale.setScalar(1)}}
 bintang(){const o=this.k.S().oj;return o?.[0]?(o[1]/o[0]).toFixed(1).replace('.',','):'-'}
}

// RUKO MENARA SOSMED di ujung jalan utama: dua lantai toko, lift, parkir depan belakang, dan rooftop dengan live musik.
// Lagu rooftop: MP3 milik pemain sendiri yang tersimpan di HP-nya, menyala otomatis saat naik. Tanpa MP3, band memainkan lagu buatan game
import {T,RINGAN,IRIT,Tumpuk,kotak,kotakB,tabung,bola} from './alat.js?v=9d35436c';
import {muatBenda,bentukBenda,BAHANB,BENING} from './boga.js?v=9d35436c';
const PI=Math.PI,acak=(b=>()=>((b=Math.imul(b^b>>>15,1|b)+0x6D2B79F5|0)>>>0)/4294967296)(77);
export const MN={x:284.6,z:46.5,w:6,d:23,F:[.12,4.92,9.72]};
export const{x:X,z:Z,w:W,d:D,F}=MN,ZL=Z+D-2,PG=3.3;// ZL letak lift, PG lebar pintu masuk
const HTM='#17191e',PTH='#efece5',EM='#c99a3e';
// rak lantai 1 dan 2: [z, kelompok barang]
export const R1=[27,30,33,36,39,54,57,60],R2=[27.5,31.5,35.5,39.5,53.5,57.5,61.5],K1=[0,0,2,2,3,1,1,4],K2=[5,5,4,4,5,5,4];
export const MEJA=[];for(const z of[32,35.2,38.4,41.6,44.8])for(const x of[-3.7,0,3.7])MEJA.push([x,z-Z]);
const SOFA=[];for(const s of[-1,1])for(const z of[50,54.6,59.2])SOFA.push([s*2.7,z-Z,s]);
export const PG0=F[2]+.30;
export const dalamMenara=p=>Math.abs(p.x-X)<W+.2&&Math.abs(p.z-Z)<D+.2;
export const buatMenara=({G,t,papan,halangan,RUANG,KURSI,pijakan,LAMPU})=>{
 const I=[new T.Group,new T.Group,new T.Group],KL=new T.Group;G.add(...I,KL);const dd=(x,z,w,d,o={})=>halangan.push({x:X+x,z:Z+z,w:w/2,d:d/2,ry:0,rumah:1,...o}),kam=(x,z,w,d,a,b)=>RUANG.push({x:X+x,z:Z+z,w:w/2,d:d/2,ry:0,y0:a,y1:b}),K=(k,w,h,d,c,x,y,z,r)=>k.isi(kotak(w,h,d),c,{p:[X+x,y,Z+z],r});
 // cahaya toko tetap terang siang malam
 const terang=(q,ka=.65)=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:ka});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.95,.87)*${q}*(.72+.28*vNormal.y);`)};m.customProgramCacheKey=()=>'menara'+q;return m},BI=terang('.30'),BR=terang('.10',.7);
 // ---- badan: pelat lantai, dinding ujung, rangka kaca, pintu masuk depan dan belakang
 for(const[y,c]of[[F[1],'#3a3d44'],[F[2],'#3a3d44']]){K(t,W*2+.3,.30,D*2+.3,c,0,y-.16,0);kam(0,0,W*2,D*2,y-.30,y-.02)}K(t,W*2+.6,.12,D*2+.6,'#6d7076',0,.05,0);
 for(const f of F)pijakan.push({x:X,z:Z,w:W-.05,d:D-.05,t:f});
 for(const s of[-1,1]){K(t,W*2+.3,F[2]-.02,.3,'#22252c',0,F[2]/2,s*D);for(let i=0;i<5;i++)K(t,.10,F[2]-.1,.06,'#3a3f49',-4.8+i*2.4,F[2]/2,s*(D+.17));dd(0,s*D,W*2+.3,.3);kam(0,s*D,W*2,.3,-1,F[2]);
  const n=20,l=D*2/n;for(let i=0;i<=n;i++)if(Math.abs(-D+i*l)>PG/2||1)for(const[a,b]of[[.12,F[1]-.3],[F[1],F[2]-.3]]){if(a<1&&Math.abs(-D+i*l)<PG/2-.05)continue;K(t,.12,b-a,.09,HTM,s*W,(a+b)/2,-D+i*l)}
  for(const y of[.22,2.95,F[1]+.08,F[1]+2.9]){if(y<1){for(const e of[-1,1])K(t,.14,.2,D-PG/2,HTM,s*W,y,e*(D+PG/2)/2)}else K(t,.12,.08,D*2,HTM,s*W,y,0)}
  // topi emas di tiap lantai dan kanopi pintu
  K(t,.34,.62,D*2+.5,HTM,s*(W+.08),F[1]-.18,0);K(t,.40,.05,D*2+.52,EM,s*(W+.08),F[1]+.15,0);K(t,.40,.05,D*2+.52,EM,s*(W+.08),F[1]-.50,0);K(t,.36,.50,D*2+.5,HTM,s*(W+.08),F[2]-.14,0);K(t,.42,.05,D*2+.52,EM,s*(W+.08),F[2]+.12,0);
  K(t,1.9,.16,PG+1.6,HTM,s*(W+.95),3.15,0);K(t,1.94,.05,PG+1.64,EM,s*(W+.95),3.05,0);for(const e of[-1,1]){t.isi(tabung(.07,.07,3,10),EM,{p:[X+s*(W+1.7),1.55,Z+e*(PG/2+.55)]});halangan.push({x:X+s*(W+1.7),z:Z+e*(PG/2+.55),r:.12});dd(s*W,e*(D+PG/2)/2,.24,D-PG/2,{y1:F[1]-.1})}
  K(t,1.6,.07,PG+.5,'#8a1226',s*(W+1.0),.10,0);
  dd(s*W,0,.24,D*2,{y0:F[1]});kam(s*W,0,.14,D*2,3,F[2]-.2);for(const e of[-1,1])kam(s*W,e*(D+PG/2)/2,.14,D-PG/2,-1,3.1);
  // papan nama besar menghadap depan dan belakang
  for(const[n,w,h,y,l,c]of[['RUKO MENARA SOSMED',17,1.62,F[1]+.02,'#14161c','#ffd35a'],['ROOFTOP LIVE MUSIC',8.4,.62,F[2]-.14,'#7a1024','#fff2d8']]){const q=papan(n,w,h,l,c,'#c99a3e');q.position.set(X+s*(W+.32),y,Z);q.rotation.y=s*PI/2;q.material=new T.MeshBasicMaterial({map:q.material.map});G.add(q)}
  {const q=papan('MILIK PAK AFIS, KEPALA DESA',3.4,.34,'#efece5','#22252c','#c99a3e');q.position.set(X+s*(W+1.92),3.15,Z);q.rotation.y=s*PI/2;q.material=new T.MeshBasicMaterial({map:q.material.map});G.add(q)}}
 // kaca: satu gambar untuk semua
 {const k=new Tumpuk;for(const s of[-1,1]){for(const e of[-1,1])k.isi(kotak(.03,F[1]-.4,D-PG/2),'#ffffff',{p:[X+s*W,(F[1]-.2)/2+.05,Z+e*(D+PG/2)/2]});k.isi(kotak(.03,F[2]-F[1]-.35,D*2),'#ffffff',{p:[X+s*W,(F[1]+F[2])/2-.12,Z]});k.isi(kotak(.03,1.0,D*2),'#ffffff',{p:[X+s*W,F[2]+.62,Z]})}for(const s of[-1,1])k.isi(kotak(W*2,1.0,.03),'#ffffff',{p:[X,F[2]+.62,Z+s*D]});const m=new T.MeshStandardMaterial({color:'#bfe0ee',roughness:.05,metalness:.1,transparent:true,opacity:.20,depthWrite:false,envMapIntensity:1.6}),g=k.jadi(m,false);g.receiveShadow=false;g.renderOrder=4;G.add(g)}
 for(const s of[-1,1]){K(t,.09,.06,D*2+.1,HTM,s*W,F[2]+1.14,0);K(t,W*2,.06,.09,HTM,0,F[2]+1.14,s*D);dd(0,s*D,W*2,.2,{y0:F[2]})}
 // ---- parkir depan dan belakang
 {const a='#3b3e44',g='#f1efe8',kot=(x0,x1)=>{const w=x1-x0,m=(x0+x1)/2-X;for(const e of[-1,1]){K(t,w,.05,D-PG/2-.6,a,m,.045,e*(D+PG/2+.6)/2);for(let i=0;i<=7;i++)K(t,w-.5,.012,.10,g,m,.076,e*(PG/2+1.3+i*2.75))}K(t,w,.05,PG+1.2,'#b9b3a6',m,.046,0);for(let i=0;i<6;i++)K(t,.42,.012,PG+.6,g,x0-X+.45+i*(w-.9)/5,.078,0)};kot(272.7,278.0);kot(291.2,296.6);
  for(const[x,s]of[[274.0,-1],[295.6,1]]){for(const e of[-1,1]){t.isi(tabung(.05,.06,2.7,8),HTM,{p:[x,1.35,Z+e*(PG/2+.95)]});halangan.push({x,z:Z+e*(PG/2+.95),r:.1});const q=papan('P',.62,.62,'#1450d2','#ffffff','#ffffff');q.position.set(x+s*.06,2.4,Z+e*(PG/2+.95));q.rotation.y=s*PI/2;G.add(q)}}}
 // ---- lift: sumur kaca di ujung selatan, pintunya menghadap ruangan
 const PL=[];{const zz=ZL-Z;kam(0,zz,2.9,2.7,-1,F[2]+2.95);const LT=F.map((f,i)=>[f,i<2?F[i+1]-f-.32:2.9]);LT.forEach(([y,h],i)=>{const k=new Tumpuk;K(k,2.9,h,.10,'#2b2e36',0,y+h/2,zz+1.35);for(const s of[-1,1]){K(k,.10,h,2.7,'#2b2e36',s*1.4,y+h/2,zz);K(k,.62,h,.10,PTH,s*1.13,y+h/2,zz-1.32)}K(k,1.7,h-2.35,.10,PTH,0,y+2.35+(h-2.35)/2,zz-1.32);K(k,2.7,.03,2.5,'#5a4632',0,y+.02,zz);for(const s of[-1,1])K(k,.05,2.35,.16,EM,s*.84,y+1.17,zz-1.34);K(k,1.72,.05,.16,EM,0,y+2.36,zz-1.34);K(k,.12,.30,.03,EM,1.12,y+1.2,zz-1.385);if(i===2)K(k,3.1,.14,2.95,HTM,0,y+h+.05,zz);const m=k.jadi(BI,false);I[i].add(m);
   for(const s of[-1,1]){const q=new Tumpuk;q.isi(kotakB(.83,2.32,.05,.01),'#c3c7ce',{p:[0,1.17,0]});q.isi(kotak(.03,2.2,.06),'#8d929b',{p:[-s*.36,1.17,0]});const g=q.jadi(BI,false);g.position.set(X+s*.42,y,Z+zz-1.30);I[i].add(g);PL.push({g,s,i,u:0})}
   const q=papan(i<2?`LIFT, LANTAI ${i+1}`:'LIFT TURUN',1.9,.32,'#14161c','#ffd35a','#c99a3e');q.material=new T.MeshBasicMaterial({map:q.material.map});q.rotation.y=PI;q.position.set(X,y+2.62,Z+zz-1.40);I[i].add(q);
   const o={y0:y,y1:y+3};dd(0,zz+1.35,2.9,.16,o);for(const s of[-1,1]){dd(s*1.4,zz,.16,2.7,o);dd(s*1.13,zz-1.32,.62,.16,o)}dd(0,zz-1.32,1.7,.10,o)})}
 // ---- isi dua lantai toko
 const rakIsi=(k,z,y,w,j,x0=0)=>{const n=RINGAN?9:14,WN=['#d7261e','#ffd028','#1450d2','#2f9a5a','#f2efe8','#e8862a','#8a3fa0','#39b7a5','#ff8fb0','#7a4a24'];K(k,w,.12,.92,'#30333a',x0,y+.06,z);K(k,w,1.62,.05,'#e4e1d9',x0,y+.88,z);for(const s of[-1,1])K(k,.06,1.7,.90,'#30333a',x0+s*w/2,y+.86,z);K(k,w+.06,.10,.94,EM,x0,y+1.74,z);
  for(const s of[-1,1])for(let e=0;e<4;e++){const h=y+.14+e*.40;K(k,w-.06,.03,.42,'#f6f4ee',x0,h,z+s*.23);K(k,w-.06,.05,.012,'#ffd028',x0,h-.005,z+s*.445);for(let i=0;i<n;i++){const a=acak(),c=WN[(e*3+(i/3|0)+j*2+(s>0?4:0))%10],x=x0-w/2+.28+i*(w-.56)/(n-1);if((e+j)%3===1)k.isi(tabung(.055,.062,.24+a*.05,7),c,{p:[X+x,h+.15,Z+z+s*.25]});else K(k,.17+.10*a*(9/n),.20+.10*a,.22,c,x,h+.13+.05*a,z+s*.25)}}};
 {const k=new Tumpuk,y=F[0];K(k,W*2-.1,.02,D*2-.3,'#d9d4c8',0,y+.005,0);for(let i=0;i<12;i++)K(k,.03,.006,D*2-.3,'#b9b3a5',-5.5+i,y+.018,0);for(let i=0;i<23;i++)K(k,W*2-.1,.006,.03,'#b9b3a5',0,y+.018,-22+i*2);K(k,W*2-.1,.04,D*2-.3,'#f4f1ea',0,F[1]-.34,0);for(let i=0;i<11;i++)for(const s of[-1,1])K(k,.24,.05,2.4,'#ffffff',s*2.6,F[1]-.38,-20+i*4);
  R1.forEach((z,i)=>{rakIsi(k,z-Z,y,6.2,i);dd(0,z-Z,6.3,.94,{y1:F[1]-.2})});
  // meja kasir di tengah, dan lemari pendingin di dinding utara
  for(const s of[-1,1]){K(k,.75,.95,2.2,'#14161c',s*2.1,y+.48,0);K(k,.85,.06,2.3,'#f4f1ea',s*2.1,y+.98,0);K(k,.06,.18,2.2,EM,s*(2.1+.40),y+.70,0);K(k,.34,.26,.05,'#22252c',s*2.0,y+1.24,-.4,[0,s*PI/2,0]);K(k,.24,.10,.26,'#2b2e36',s*2.0,y+1.06,.35);dd(s*2.1,0,.85,2.3,{y1:F[1]-.2})}
  for(let i=0;i<4;i++){const x=-4.4+i*2.93;K(k,2.8,2.3,.6,'#e9ebee',x,y+1.15,-D+.5);K(k,2.6,2.0,.02,'#cfe6f0',x,y+1.18,-D+.81);for(let e=0;e<4;e++)for(let j=0;j<(RINGAN?6:9);j++)k.isi(tabung(.06,.06,.26,7),['#1f8a4a','#d7261e','#f0a23a','#2f6fb0'][(e+i)%4],{p:[X+x-1.1+j*2.2/(RINGAN?5:8),y+.45+e*.48,Z-D+.9]})}dd(0,-D+.55,W*2,.8,{y1:F[1]-.2});I[0].add(k.jadi(BI,false))}
 {const k=new Tumpuk,y=F[1];K(k,W*2-.1,.02,D*2-.3,'#a9794c',0,y+.005,0);for(let i=0;i<46;i++)if(i%2)K(k,W*2-.1,.004,.5,'#9c6e43',0,y+.017,-22.5+i);K(k,W*2-.1,.04,D*2-.3,'#26282e',0,F[2]-.34,0);for(let i=0;i<11;i++)for(const s of[-1,1])K(k,.10,.05,3.4,'#fff3dc',s*2.8,F[2]-.39,-20+i*4);
  const WN=['#d7261e','#1450d2','#ffffff','#22252c','#2f9a5a','#ffd028','#ff8fb0','#6a35c8'];R2.forEach((z,i)=>{z-=Z;if(i%2){/* gantungan baju */for(const s of[-1,1]){const x=s*2.0;K(k,3.0,.04,.04,'#1d1f24',x,y+1.55,z);for(const e of[-1,1]){K(k,.04,1.55,.04,'#1d1f24',x+e*1.5,y+.78,z);K(k,.04,.04,.6,'#1d1f24',x+e*1.5,y+.03,z)}for(let j=0;j<(RINGAN?9:14);j++){const u=x-1.3+j*2.6/(RINGAN?8:13),c=WN[(j*3+i)%8];K(k,.055,.70,.46,c,u,y+1.12,z);K(k,.05,.20,.74,c,u,y+1.36,z)}dd(x,z,3.1,.6,{y0:y})}}else{/* meja pajang */for(const s of[-1,1]){const x=s*2.0;K(k,2.9,.07,1.2,'#e9d9bd',x,y+.80,z);for(const e of[-1,1])K(k,.08,.78,1.0,'#1d1f24',x+e*1.3,y+.39,z);for(let j=0;j<10;j++){const u=x-1.15+(j%5)*.575,v=z+(j<5?-.3:.3),c=WN[(j*5+i)%8],a=acak();if(j%3===0)k.isi(bola(10,8),c,{p:[X+u,y+.98,Z+v],s:.14});else if(j%3===1)for(let q=0;q<3;q++)K(k,.34,.05,.28,WN[(j+q)%8],u,y+.86+q*.055,v);else K(k,.24,.26+.1*a,.16,c,u,y+.98,v)}dd(x,z,2.9,1.2,{y0:y})}}});I[1].add(k.jadi(BI,false))}
 ['Makanan','Dapur','Minuman','Kue dan buah','Rumah','Lainnya'].forEach((n,j)=>{[[0,R1,K1],[1,R2,K2]].forEach(([f,R,KK])=>{const i=KK.indexOf(j);if(i<0)return;const q=papan(n.toUpperCase(),2.6,.42,'#14161c','#ffd35a','#c99a3e');q.material=new T.MeshBasicMaterial({map:q.material.map});q.position.set(X,F[f]+2.75,R[i]+.01);const q2=q.clone();q2.rotation.y=PI;q2.position.z=R[i]-.01;I[f].add(q,q2)})});
 // ---- rooftop
 {const k=new Tumpuk,y=F[2];for(let i=0;i<(RINGAN?46:92);i++){const l=D*2/(RINGAN?46:92);K(k,W*2-.14,.03,l-.02,['#8a5f3a','#7d5533','#946843','#845a37'][i*7%4],0,y+.012,-D+l*(i+.5))}
  // panggung, layar, dan tiang rangka
  K(k,9.6,.30,5,'#15161b',0,y+.15,-D+2.9);K(k,9.7,.04,.04,EM,0,y+.29,-D+5.4);for(const s of[-1,1])for(const e of[-1,1])for(const q of[-1,1])K(k,.05,4.2,.05,'#9aa0a8',s*4.9+q*.13,y+2.1,-D+.55+e*.13);for(const e of[-1,1])for(const q of[-1,1])K(k,10,.05,.05,'#9aa0a8',0,y+4.1+q*.13,-D+.55+e*.13);K(k,7.4,3.0,.12,'#0c0c10',0,y+2.1,-D+.45);
  pijakan.push({x:X,z:Z-D+2.9,w:4.65,d:2.35,t:PG0});
  // bar
  K(k,.9,1.05,3.6,'#3a2417',4.6,y+.53,ZL-Z-3.4);K(k,1.05,.07,3.8,'#efe6d6',4.6,y+1.09,ZL-Z-3.4);for(let i=0;i<9;i++)k.isi(tabung(.04,.05,.26,7),['#2f9a5a','#a8551c','#c4302a'][i%3],{p:[X+4.75,y+1.25,ZL-3.4-1.4+i*.35]});dd(4.6,ZL-Z-3.4,1.05,3.8,{y0:y});
  // tiang lampu gantung
  for(const s of[-1,1])for(const z of[-14.8,-4.5,5.8,16])K(k,.07,4.2,.07,HTM,s*5.75,y+2.1,z);
  const q=k.jadi(BR,false);q.receiveShadow=true;I[2].add(q);
  const b=new Tumpuk,kb=[];for(const x of[-5.75,-1.9,1.9,5.75])for(let e=0;e<3;e++){const z0=-14.8+e*10.3;for(let i=0;i<(RINGAN?9:13);i++){const u=i/(RINGAN?9:13);b.isi(bola(8,6),'#ffffff',{p:[X+x,y+4.12-.42*Math.sin(PI*u),Z+z0+10.3*u],s:.045})}}const m=b.jadi(new T.MeshBasicMaterial({color:'#ffcf87'}),false);m.geometry.deleteAttribute('color');I[2].add(m);
  {const P=[];for(const x of[-5.75,-1.9,1.9,5.75])for(let e=0;e<3;e++)for(let i=0;i<8;i++)for(const u of[i/8,(i+1)/8])P.push(X+x,y+4.17-.42*Math.sin(PI*u),Z-14.8+e*10.3+10.3*u);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));I[2].add(new T.LineSegments(g,new T.LineBasicMaterial({color:'#17191e'})))}
  for(const[c,s,p]of[['#ff2d55',[9.6,.05,.03],[X,y+.20,Z-D+5.42]],['#2f6bff',[.05,2.95,.05],[X-3.75,y+2.1,Z-D+.55]],['#2f6bff',[.05,2.95,.05],[X+3.75,y+2.1,Z-D+.55]],['#ffb23a',[.03,.05,3.6],[X+4.12,y+.16,ZL-3.4]]])I[2].add(Object.assign(new T.Mesh(kotak(...s),new T.MeshBasicMaterial({color:c})),{}).translateX(p[0]).translateY(p[1]).translateZ(p[2]));
  const lc=papan('LIVE MUSIC',7,2.6,'#1a0a14','#ffd35a','#ff2d55');lc.material=new T.MeshBasicMaterial({map:lc.material.map});lc.position.set(X,y+2.1,Z-D+.53);I[2].add(lc);const br=papan('BAR ROOFTOP',2.6,.42,'#14161c','#ffd35a','#c99a3e');br.material=new T.MeshBasicMaterial({map:br.material.map});br.position.set(X+4.6,y+2.55,ZL-3.4);br.rotation.y=-PI/2;I[2].add(br);
  // kursi dan meja: letak duduk dan tabrakan
  for(const[x,z]of MEJA){halangan.push({x:X+x,z:Z+z,r:.36,y0:y,rumah:1});for(let i=0;i<4;i++){const a=PI/4+i*PI/2;KURSI.push([X+x+Math.sin(a)*.82,Z+z+Math.cos(a)*.82,a+PI,y+.48,undefined,undefined,y])}}
  for(const[x,z,s]of SOFA){dd(x-s*.15,z,.7,4.1,{y0:y});dd(x+s*1.45,z,.8,1.8,{y0:y});for(const e of[-1.2,0,1.2])KURSI.push([X+x+s*.1,Z+z+e,s*PI/2,y+.51,undefined,undefined,y])}
  for(const z of[33,41,49,58])LAMPU.push([X,y+4.0,z]);for(const z of[32,46.5,60])LAMPU.push([X,F[1]+3.6,z])}
 // ---- benda rinci
 const M4=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,S=new T.Vector3,taruh=(g,n,L,w,by)=>{for(const{k,G:q}of bentukBenda(n)||[]){const m=new T.InstancedMesh(q,k==='k'?BENING:BAHANB,L.length);L.forEach(([x,y,z,ry=0,s=1,rz=0],i)=>{m.setMatrixAt(i,M4.compose(V.set(X+x,y,Z+z),Q.setFromEuler(E.set(0,ry,rz,'YXZ')),S.setScalar(s)));if(w)m.setColorAt(i,new T.Color(Array.isArray(w)?w[i%w.length]:w))});m.computeBoundingSphere();m.castShadow=!!by&&k!=='k'&&!RINGAN;m.receiveShadow=true;g.add(m)}};
 let mulai=0;const muat=()=>{if(mulai)return;mulai=1;Promise.all([muatBenda('rinci-menara'),muatBenda('rinci-klub')]).then(()=>{const g=I[2],y=F[2],KS=[];for(const[x,z]of MEJA)for(let i=0;i<4;i++){const a=PI/4+i*PI/2;KS.push([x+Math.sin(a)*.82,y+.03,z+Math.cos(a)*.82,a+PI])}
  taruh(g,'kursikafe',KS,0,1);taruh(g,'mejakafe',MEJA.map(([x,z])=>[x,y+.03,z]),0,1);const sf=SOFA.map(([x,z,s])=>[x,y+.03,z,s*PI/2]);taruh(g,'sofa',sf,['#7a1024','#1f3f5c','#3a3d44'],1);taruh(g,'sofaemas',sf);taruh(g,'meja',SOFA.map(([x,z,s])=>[x+s*1.45,y+.03,z]),0,1);
  taruh(g,'pot',[[0,y+.03,3],[0,y+.03,7.6],[0,y+.03,12.4],[-5.4,y+.03,-16.8],[5.4,y+.03,-16.8],[-5.4,y+.03,21.6],[5.4,y+.03,21.6]],0,1);for(const z of[3,7.6,12.4])halangan.push({x:X,z:Z+z,r:.28,y0:y,rumah:1});
  taruh(g,'drum',[[.2,PG0,-D+1.75]],0,1);taruh(g,'toa',[[-4.2,PG0,-D+4.7,.2],[4.2,PG0,-D+4.7,-.2],[-4.2,PG0,-D+1.4,.2],[4.2,PG0,-D+1.4,-.2]],0,1);taruh(g,'tiangmik',[[0,PG0,-D+4.55],[-2.2,PG0,-D+4.35]]);taruh(g,'gitar',[[-2.18,PG0+1.03,-D+3.93,0,1,.20],[2.28,PG0+1.03,-D+3.73,0,1.12,.20]],['#c4302a','#e0a030'],1);
  taruh(I[0],'pot',[[-4.9,F[0],-5.4],[4.9,F[0],-5.4],[-4.9,F[0],5.4],[4.9,F[0],5.4]]);taruh(I[1],'sofa',[[0,F[1],0,0],[0,F[1],-1.2,PI]],'#8a1226');taruh(I[1],'sofaemas',[[0,F[1],0,0],[0,F[1],-1.2,PI]]);taruh(I[1],'pot',[[-3,F[1],-.6],[3,F[1],-.6]])}).catch(()=>setTimeout(()=>mulai=0,9000))};
 dd(0,-.6,4.1,1.9,{y0:F[1],y1:F[2]});for(const e of[-1.2,0,1.2])KURSI.push([X+e,Z+.1,0,F[1]+.51,undefined,undefined,F[1]],[X+e,Z-1.3,PI,F[1]+.51,undefined,undefined,F[1]]);
 // mobil yang sedang parkir
 let mb=0;const MB=[],mobil=buatMobil=>{if(mb)return;mb=1;for(const[x,i,j,w]of[[275.3,-6,1,'#101114'],[275.3,-3,0,'#c3201b'],[275.3,3,2,'#e9ebee'],[275.3,5,1,'#1f5a7a'],[293.9,-5,0,'#ffffff'],[293.9,-2,1,'#7a1e35'],[293.9,2,2,'#2b2e36'],[293.9,4,0,'#c9a45c']].slice(0,IRIT>1?3:IRIT?4:8)){const z=Z+Math.sign(i)*(PG/2+1.3+(Math.abs(i)-.5)*2.75),r=x<X?-PI/2:PI/2,m=buatMobil(j,w);m.position.set(x,.05,z);m.rotation.y=r;if(RINGAN)m.traverse(q=>q.castShadow=false);G.add(m);MB.push(m);halangan.push({x,z,w:.95,d:2.2,ry:r,rumah:1})}};
 return{I,PL,muat,mobil,MB}};

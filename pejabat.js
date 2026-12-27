// Kompleks pejabat di Desa Gelap: sepuluh rumah mewah di tengah desa kumuh. Semua nama, jabatan, dan orangnya karangan
import {rinci} from './detail.js?v=eca69b2c';
import {T,RINGAN,Tumpuk,TANAHLIAT,kotak,kotakB,tabung,bola,DEKAT} from './alat.js?v=eca69b2c';
import {sorotLampu,kabel} from './jalankota.js?v=eca69b2c';
const PI=Math.PI,GLOW='#ffe9ae';
// [x, z, arah hadap, nama di papan, warna dinding, warna atap, warna mobil]
export const RUMAHP=[
 [-220.6,-79,PI/2,'DON LICIN','#efe9dc','#6b2f24','#101114'],[-220.6,-62.5,PI/2,'DONA VIPERA','#f3dfe0','#3a4254','#f4f2ea'],[-220.6,-46,PI/2,'DON MULUS','#dfe8ea','#22262d','#7a1e35'],
 [-199,-56.4,0,'DON AMPLOP','#f1e6cf','#5a2f1c','#101114'],[-182.5,-56.4,0,'DONA BOCOR','#e9e4f0','#6b2f24','#c9a45c'],[-166,-56.4,0,'DON SETOR','#eef0e2','#2f4a3a','#f4f2ea'],
 [-199,-33,PI,'DON PROYEK','#efe9dc','#22262d','#101114'],[-182.5,-33,PI,'DON KOMISI','#e6ebf2','#6b2f24','#5a5f66'],[-166,-33,PI,'DONA ESCORPIA','#f3e4d6','#3a4254','#7a1e35']];
const W=10.4,D=7.4;
export const depanRumah=(i,d=7.4,s=0)=>{const[x,z,r]=RUMAHP[i];return[x+Math.sin(r)*d+Math.cos(r)*s,z+Math.cos(r)*d-Math.sin(r)*s]};
export const buatPejabat=function*({g,papan,halangan,RUANG,LAMPU}){
 const G=new T.Group,t=new Tumpuk,ML=[],LP=[];
 const isi=(X,Z,r,x,z,w,d,h)=>{const c=Math.cos(r),s=Math.sin(r),a=X+x*c+z*s,b=Z-x*s+z*c;halangan.push({x:a,z:b,w:w/2,d:d/2,ry:r,rumah:1});if(h)RUANG.push({x:a,z:b,w:w/2,d:d/2,ry:r,y0:-1,y1:h})};
 for(const[i,[X,Z,r,n,c,a,m]]of RUMAHP.entries()){const K=(q,o)=>{const s=Math.sin(r),e=Math.cos(r);ML.push([q,[X+o[0]*e+o[2]*s,o[1],Z-o[0]*s+o[2]*e],r+(o[3]||0)])},tua='#5a2f1c',pt='#fbf8f0';
  isi(X,Z,r,0,0,W,D,8.6);rinci('gelap','atap',X,6.98,Z,r,1,a==='#6b2f24'?'#b58876':a==='#3a4254'?'#8295b5':a==='#22262d'?'#6d737d':a==='#5a2f1c'?'#b39478':'#7fa588');for(const[n,u,v,e]of[['semak',-2.9,D/2+2.9,.95],['semak',2.9,D/2+2.9,.95],['semak',-5.4,D/2+2.2,1.5],['semak',-5.6,-1,1.3],['rumput',-5.2,D/2+3.6,1],['batulumut',-4.6,D/2+3.2,1.1]])rinci('gelap',n,X+u*Math.cos(r)+v*Math.sin(r),n==='semak'&&e<1?.38:0,Z-u*Math.sin(r)+v*Math.cos(r),u,e);
  // rambatan, kotak bunga, dan lentera di tembok rumah
  {const L9=(n,u,v,y,q,e)=>rinci('gelap',n,X+u*Math.cos(r)+v*Math.sin(r),y,Z-u*Math.sin(r)+v*Math.cos(r),r+q,e);for(const s of[-1,1]){L9('rambatan',s*(W/2+.03),2.9,.05,s*PI/2,1.3);L9('rambatan',s*(W/2+.03),-.2,.05,s*PI/2,1.35);L9('kotakbunga',s*3.5,D/2+.12,.86,0,1.9);L9('lentera',s*1.75,D/2+.03,2.25,0,1.6);if(i%2)L9('rambatan',s*4.7,D/2+.03,.2,0,.95)}}
  t.dalam(X,0,Z,r,()=>{
   // badan dua lantai, lis, dan atap limas bertingkat
   t.isi(kotak(W+1.2,.34,D+3.4),'#cfc8b8',{p:[0,.1,1]});t.isi(kotak(W,3.3,D),c,{p:[0,1.9,0]});t.isi(kotak(W-.5,3,D-.5),c,{p:[0,5.1,0]});t.isi(kotakB(W+.5,.28,D+.5,.05),pt,{p:[0,3.62,0]});t.isi(kotakB(W+.6,.26,D+.6,.05),pt,{p:[0,6.7,0]});
   for(let k=0;k<6;k++){const e=(1-k/6.4)*.89;t.isi(kotak((W+1.5)*e,.30,(D+1.5)*e),k%2?a:new T.Color(a).multiplyScalar(1.18),{p:[0,6.92+k*.34,0]})}
   // teras berpilar emas dan balkon
   for(const e of[-3.6,-1.5,1.5,3.6]){t.isi(tabung(.21,.24,3.1,14),pt,{p:[e,1.85,D/2+1.7]});for(const y of[.42,3.28])t.isi(kotakB(.62,.2,.62,.04),'#c9a45c',{p:[e,y,D/2+1.7]})}t.isi(kotakB(8.4,.3,2.3,.05),pt,{p:[0,3.5,D/2+1.05]});
   for(const y of[3.78,4.42])t.isi(kotak(8.3,.09,.12),pt,{p:[0,y,D/2+2.1]});for(let k=0;k<(RINGAN?13:21);k++)t.isi(tabung(.05,.07,.6,6),pt,{p:[-4+k*8/(RINGAN?12:20),4.1,D/2+2.1]});for(const s of[-1,1])t.isi(kotak(.12,.09,2),pt,{p:[s*4.1,4.42,D/2+1.1]});
   // pintu ganda, jendela lengkung, ukiran
   for(const s of[-.62,.62]){t.isi(kotakB(1.16,2.5,.14,.03),tua,{p:[s,1.52,D/2+.04]});for(const y of[.95,2.05])t.isi(kotakB(.8,.8,.06,.02),'#7a4327',{p:[s,y,D/2+.13]});t.isi(bola(8,6),'#e3c05a',{p:[s*.18,1.5,D/2+.18],s:.06})}t.isi(kotak(2.9,.16,.24),'#c9a45c',{p:[0,2.88,D/2+.06]});
   for(const y of[1.95,5.2])for(const e of y<3?[-3.5,3.5]:[-3.5,0,3.5]){t.isi(kotakB(2,1.9,.16,.04),pt,{p:[e,y,D/2-(y>3?.25:0)+.02]});K([1.66,1.56,.05],[e,y,D/2-(y>3?.25:0)+.12]);for(const k of[-.28,.28])t.isi(kotak(.06,1.56,.05),pt,{p:[e+k,y,D/2-(y>3?.25:0)+.16]});t.isi(kotak(1.7,.06,.05),pt,{p:[e,y+.35,D/2-(y>3?.25:0)+.16]})}
   for(const s of[-1,1])for(const y of[1.95,5.2])for(const e of[-1.9,1.5]){const X1=s*(W/2-(y>3?.25:0));t.isi(kotakB(.16,1.6,1.7,.04),pt,{p:[X1,y,e]});K([.05,1.3,1.4],[X1+s*.09,y,e]);t.isi(kotak(.05,1.3,.06),pt,{p:[X1+s*.14,y,e]})}
   // pagar tembok dengan jeruji emas, gerbang terbuka, pot, patung bola
   const F=D/2+4.6;for(const s of[-1,1]){t.isi(kotak(4.1,.8,.3),c,{p:[s*4.05,.4,F]});t.isi(kotak(4.2,.12,.4),pt,{p:[s*4.05,.84,F]});for(let k=0;k<(RINGAN?7:12);k++){const x=s*(2.2+k*3.8/(RINGAN?6:11));t.isi(kotak(.05,1,.05),'#1f2226',{p:[x,1.4,F]});t.isi(bola(6,4),'#c9a45c',{p:[x,1.94,F],s:.06})}t.isi(kotak(3.9,.06,.06),'#1f2226',{p:[s*4.05,1.72,F]});t.isi(kotakB(.6,2.3,.6,.05),pt,{p:[s*1.9,1.15,F]});t.isi(bola(12,8),GLOW,{p:[s*1.9,2.5,F],s:.21});t.isi(tabung(.32,.24,.5,12),'#b5613c',{p:[s*2.9,.3,D/2+2.9]});}
   // mobil dinas mengkilap di samping teras
   t.isi(kotak(3,.04,4.6),'#8f8b82',{p:[4.6,.03,D/2+2.2]});
  });
  for(const s of[-1,1])isi(X,Z,r,s*4,D/2+4.6,4.4,.4);for(const e of[-3.6,-1.5,1.5,3.6]){const s=Math.sin(r),q=Math.cos(r);halangan.push({x:X+e*q+(D/2+1.7)*s,z:Z-e*s+(D/2+1.7)*q,r:.27})}
  const q=papan('RUMAH '+n,4.4,.52,'#1b1820','#ffe08a','#c9a45c'),s=Math.sin(r);q.position.set(X+s*(D/2+2.24),3.5,Z+Math.cos(r)*(D/2+2.24));q.rotation.y=r;G.add(q);DEKAT.push([q,X,Z,48]);yield}
 // jendela menyala, satu gambar untuk semua rumah
 {const k=new Tumpuk;for(const[q,p,r]of ML)k.isi(kotak(...q),'#ffffff',{p,r:[0,r,0]});const m=k.jadi(new T.MeshBasicMaterial({color:'#a87c3c'}),false);m.geometry.deleteAttribute('color');G.add(m)}
 // lampu jalan mewah, tempat sampah penuh amplop, papan sindiran
 for(const[x,z,r]of[[-213.6,-71,PI/2],[-213.6,-54.5,PI/2],[-190.7,-47.4,0],[-174.2,-47.4,0],[-190.7,-41,PI],[-174.2,-41,PI]]){const s=Math.sin(r),c=Math.cos(r);t.isi(tabung(.07,.12,4.8,8),'#1f2226',{p:[x,2.4,z]});t.isi(kotak(Math.abs(s)>.5?1.3:.1,.1,Math.abs(s)>.5?.1:1.3),'#1f2226',{p:[x+s*.6,4.75,z+c*.6]});t.isi(bola(10,8),GLOW,{p:[x+s*1.2,4.6,z+c*1.2],s:.18});LP.push([x+s*1.2,z+c*1.2,4.5,2.5]);LAMPU.push([x+s*1.2,4.2,z+c*1.2]);halangan.push({x,z,r:.16})}
 {const q=papan('KOMPLEKS PEJABAT',3.6,.6,'#7a1e35','#ffe08a','#c9a45c');q.position.set(-205.2,2.5,-76.4);q.rotation.y=PI*.82;G.add(q);for(const e of[-1,1])t.isi(tabung(.06,.08,2.6,8),'#1f2226',{p:[-205.2+Math.cos(PI*.82)*e*1.5,1.3,-76.36-Math.sin(PI*.82)*e*1.5]});halangan.push({x:-205.2,z:-76.4,r:.5})}
 G.add(sorotLampu(LP));yield;G.add(t.petak(TANAHLIAT,26));g.add(G);DEKAT.push([G,-190,-58,RINGAN?120:190]);return G};
// ---- penghuninya
const L=(n,w,b,c,k)=>({rambut:n,wRambut:w,baju:b,wBaju:c,...k}),dinas={celana:'chino',wCelana:'#7d6b46',sepatu:'bot',wSepatu:'#15161a'},K=(...L)=>L;
export const ORANGPJ=boleh=>[
 [0,'Don Licin','cowo','klimis','#1f1512',K('Rumah saya? Hasil menabung, dong.','Menabung berapa lama, Don?','Dua bulan. Sudah, jangan tanya terus.')],
 [1,'Dona Vipera','cewe','bob','#1f1512',K('Saya wakil rakyat.','Terus rakyatnya di mana, Dona?','Di gang sana, yang atapnya seng.')],
 [3,'Don Amplop','cowo','peci','#1f1512',K('Kalau mau cepat, ada jalurnya.','Jalur apa, Don?','Jalur cokelat. Tipis, bisa dilipat.')],
 [4,'Dona Bocor','cewe','hijab_pashmina','#1f1512',K('Kas desa kosong, Dik.','Kok rumah Dona ada balkonnya?','Itu… bocor ke sini.')],
 [6,'Don Proyek','cowo','low_taper','#1f1512',K('Jalan desa sudah saya aspal.','Yang mana, Don?','Yang di depan rumah saya ini.')],
 [7,'Don Komisi','cowo','klimis','#b9b0a4',K('Saya anti suap.','Serius, Don?','Serius. Kalau kurang dari satu miliar, saya anti.')]
].map(([i,n,jk,rb,w,k])=>{const[x,z]=depanRumah(i,6.3,1.4),r=RUMAHP[i][2];return{n,g:'Pejabat curang',jk,b:L(rb,w,'blus','#b39b68',{...dinas,wHijab:'#ece4d8'}),p:[x,z,r],ada:boleh,kata:[k]}});

// Kota SOSMED di tengah laut: gedung tinggi, jembatan, dan 50 toko Warung Sosmed yang siap dicari pemiliknya.
// Gedung cuma kotak dan tabung. Jendelanya dihitung di kartu grafis, jadi seluruh kota satu-dua kali gambar saja
import {T,RINGAN,IRIT,Tumpuk,TANAHLIAT,kotak,kotakB,tabung,bola,donat,DEKAT} from './alat.js?v=189d7eaf';
import {KOTA,JB} from './denah.js?v=189d7eaf';
import {nyatakan,U} from './nyata.js?v=189d7eaf';
const PI=Math.PI,acak=(b=>()=>((b=Math.imul(b^b>>>15,1|b)+0x6D2B79F5|0)>>>0)/4294967296)(505),KACA='#ffe9ae';
// ---- 50 toko: [x, z tepi depan, arah hadap]. 24 di jalan utama, 24 di jalan lingkar, 2 di tengah
const LB=5.7;export const TOKO=[];
for(const[z,r]of[[40,0],[53,PI],[13.4,PI],[79.6,0]])for(const x0 of[185.5,230.4])for(let i=0;i<6;i++)TOKO.push([x0+LB*(i+.5),z,r]);
TOKO.push([219.7,26.7,PI/2],[230.3,66.3,-PI/2]);
export const depanToko=(i,d=2.1)=>{const[x,z,r]=TOKO[i];return[x+Math.sin(r)*d,z+Math.cos(r)*d]};
// ---- gedung: [x, z, lebar, dalam, tinggi, warna, bentuk]. bentuk 0 kotak bertingkat, 1 menara bulat, 2 tangga, 3 sirip
const GEDUNG=[[199.2,26.7,22,12,44,'#c9d3da',2],[247.4,26.7,24,12,33,'#d9c7a6',0],[202.6,66.3,24,12,29,'#e6e2d8',0],[251.6,66.3,22,12,51,'#8fb3c6',2],
 [188,-5.5,13,12,38,'#9fbccb',0],[205,-5.5,13,12,26,'#e3d6bf',3],[225,-5.5,14,13,62,'#7fa6bd',2],[245,-5.5,13,12,34,'#e8e5dd',0],[262,-5.5,12,12,47,'#a9c2cc',1],
 [190,97.5,13,12,24,'#d8c9ae',3],[208,97.5,12,12,46,'#8aaec4',1],[228,97.5,14,13,31,'#e9e4d9',0],[247,97.5,13,12,56,'#86a9bf',2],[264,97.5,12,12,28,'#dccdb2',3],
 [282.5,14,12,13,36,'#b9ccd4',0],[282.5,30.5,12,12,53,'#8fb0c2',3],[283,47,14,15,86,'#6f9cb8',2],[282.5,63.5,12,12,42,'#e5dfd2',0],[282.5,79.5,12,13,60,'#93b4c4',1]];
const bahanGedung=()=>nyatakan(new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.08}),`vec3 an=abs(vNW);if(an.y<.5){vec3 w0=diffuseColor.rgb;float kc0=step(w0.r+.06,w0.b),u=an.x>an.z?vW.z:vW.x;vec2 p=vec2(u/mix(2.3,1.55,kc0),vW.y/3.25),f=fract(p),id=floor(p),fw=fwidth(p);
float a=mix(.17,.05,kc0),b=mix(.26,.13,kc0),hl=1.-smoothstep(.22,.75,max(fw.x,fw.y)),j=smoothstep(a-fw.x,a+fw.x,f.x)*smoothstep(a-fw.x,a+fw.x,1.-f.x)*smoothstep(b-fw.y,b+fw.y,f.y)*smoothstep(.08-fw.y,.08+fw.y,1.-f.y);j=mix((1.-2.*a)*(.92-b),j,hl);
float h=fract(sin(dot(id+floor(vNW.xz*2.+.5),vec2(127.1,311.7)))*43758.5453),ny=step(.52,h);h=mix(.5,h,hl);ny=mix(.42,ny,hl);
vec3 kaca=mix(vec3(.035,.07,.10),vec3(.30,.44,.54),clamp(vW.y/95.+.16+.34*(h-.5)+.18*sin(vW.y*.11+u*.05),0.,1.));diffuseColor.rgb=mix(w0*(kc0>.5?.72:1.),kaca,j);kc=j*(.03+.62*ny)*step(5.4,vW.y);kt=h;}`,'normal=normal;');
const WD=['#f3e6cf','#e9d2b4','#dfe7e4','#f1d9c4','#d7e0ea','#efe9da','#e3cbb8'],WT=['#d7261e','#1f7a4a','#1450d2','#c9771f','#7a4fd0','#0f7f86'],WB=['#d7261e','#ffd028','#39b7a5','#ff8a3d','#4f8fd6','#f4f2ea','#8fbf4d'];
const toko=(t,i)=>{const[X,Z,r]=TOKO[i],d=WD[(i*5+2)%WD.length],k=WT[(i*7+1)%WT.length],h=6.2+(i*3%4)*.35,H=LB/2;t.dalam(X,0,Z,r,()=>{
 t.isi(kotak(LB,h,5),d,{p:[0,h/2,-4]});t.isi(kotak(LB,h-3.05,1.52),d,{p:[0,3.05+(h-3.05)/2,-.76]});for(const s of[-1,1])t.isi(kotak(.3,3.1,1.5),d,{p:[s*(H-.15),1.55,-.75]});
 t.isi(kotakB(LB+.02,.26,.28,.04),'#ffffff',{p:[0,h+.04,.02]});t.isi(kotak(LB-.6,.5,1.45),'#cbb89a',{p:[0,-.12,-.75]});t.isi(kotak(LB,.42,.06),k,{p:[0,.21,.02]});
 // lantai atas: jendela dan daun jendela
 for(const s of[-1,1]){t.isi(kotak(1.25,1.45,.06),'#6b4a33',{p:[s*1.3,5.05,.02]});t.isi(kotak(1.08,1.28,.08),KACA,{p:[s*1.3,5.05,.02]});t.isi(kotak(1.5,.09,.26),'#ffffff',{p:[s*1.3,4.28,.1]})}
 // isi toko: rak, barang, meja layan, lampu
 t.isi(kotak(LB-.6,2.7,.04),'#7b6248',{p:[0,1.5,-1.47]});t.isi(kotak(2.6,.05,.12),KACA,{p:[0,2.92,-.9]});for(let e=0;e<3;e++){t.isi(kotak(4.4,.05,.34),'#a8743f',{p:[0,.95+e*.62,-1.28]});for(let n=0;n<(RINGAN?7:11);n++){const w=(RINGAN?.44:.28);t.isi(kotak(w,.3+(n*e%3)*.07,.22),WB[(n+e*2+i)%WB.length],{p:[-1.95+n*(3.9/(RINGAN?6:10)),1.16+e*.62,-1.26]})}}
 t.isi(kotakB(3,.92,.5,.03),k,{p:[-.55,.5,-.34]});t.isi(kotakB(3.1,.06,.62,.02),'#f3e3c8',{p:[-.55,.99,-.34]});t.isi(kotakB(.34,.26,.3,.02),'#2c3034',{p:[.5,1.14,-.36]});
 // kanopi belang dan peti barang
 for(let n=0;n<6;n++)t.isi(kotak(LB/6-.01,.05,1.35),n%2?'#fff8ea':k,{p:[-H+(n+.5)*LB/6,2.86,.55],r:[.3,0,0]});for(const s of[-1,1]){t.isi(kotak(.72,.42,.5),'#a8743f',{p:[s*2.2,.22,.42]});for(let n=0;n<4;n++)t.isi(bola(6,5),WB[(n+i)%4],{p:[s*2.2-.22+n*.15,.47,.42+(n%2)*.14],s:.11})}})};
export const buatKota=function*({t:_,g,papan,tanam,halangan,RUANG,KURSI}){
 const G=new T.Group,t=new Tumpuk,b=new Tumpuk,W=KOTA.x1-KOTA.x0,D=KOTA.z1-KOTA.z0,cx=(KOTA.x0+KOTA.x1)/2,cz=(KOTA.z0+KOTA.z1)/2,tembok=(x,z,w,d,h,ry=0)=>{halangan.push({x,z,w:w/2,d:d/2,ry,rumah:1});if(h)RUANG.push({x,z,w:w/2,d:d/2,ry,y0:-1,y1:h})};
 // ---- pulau, jalur pejalan, dan taman
 t.isi(kotak(W,4,D),'#b7b1a4',{p:[cx,-2.006,cz]});for(const[x,z,w,d]of[[cx,KOTA.z0,W+1,.9],[cx,KOTA.z1,W+1,.9],[KOTA.x1,cz,.9,D],[KOTA.x0,cz-(cz-KOTA.z0+46.5-JB.w-cz)/1,.9,1]].slice(0,3))t.isi(kotak(w,.5,d),'#d9d4c7',{p:[x,.05,z]});
 for(const[a,c]of[[KOTA.z0,JB.z-JB.w-.4],[JB.z+JB.w+.4,KOTA.z1]])t.isi(kotak(.9,.5,c-a),'#d9d4c7',{p:[KOTA.x0,.05,(a+c)/2]});
 for(const[x,z,w,d]of[[cx,-20,W-6,8],[cx,112.5,W-6,8],[294.5,cz,7,D-24]]){t.isi(kotak(w,.06,d),'#a98a63',{p:[x,.0,z]})}
 for(const[x,z,w,d]of[[171.5,8,9,46],[171.5,87,9,48],[225,-13.6,120,1.8],[225,105.6,120,1.8],[196.6,-5.5,3.4,12],[215,-5.5,5.6,12],[235,-5.5,6,12],[253.8,-5.5,4,12],[199,97.5,4,12],[217.6,97.5,5,12],[237.7,97.5,4,12],[255.8,97.5,4,12],[282.5,22.4,12,3.2],[282.5,37.8,12,2.6],[282.5,56,12,2.4],[282.5,71.4,12,2.8]])t.isi(kotak(w,.08,d),'#6f9a4a',{p:[x,.02,z]});
 // ---- jembatan: lantai, pagar, tiang di laut, dan gapura
 {const L=JB.x1-105.6,X=105.6+L/2;t.isi(kotak(L,.7,8.6),'#c3beb2',{p:[X,-.362,JB.z]});for(const s of[-1,1]){t.isi(kotak(L-2,.12,.16),'#f1eee6',{p:[X+1,1.06,JB.z+s*4.1]});t.isi(kotak(L-2,.07,.09),'#f1eee6',{p:[X+1,.62,JB.z+s*4.1]});for(let x=108;x<JB.x1;x+=3)t.isi(kotak(.16,1.1,.16),'#f1eee6',{p:[x,.5,JB.z+s*4.1]})}for(let x=118;x<JB.x1;x+=13)for(const s of[-1,1])t.isi(tabung(.6,.75,4,12),'#a9a397',{p:[x,-2.4,JB.z+s*2.8]});
  // dua tiang gantung dan kabelnya
  for(const x of[124,150]){for(const s of[-1,1])t.isi(kotakB(1.1,15,1.1,.12),'#e9e5da',{p:[x,7,JB.z+s*4.7]});t.isi(kotakB(.9,1.1,9.2,.1),'#e9e5da',{p:[x,12.6,JB.z]});for(const s of[-1,1])for(const e of[-1,1])for(const j of[4.5,8.5,12.5]){const y=14.2-j*.12,l=Math.hypot(j,y);t.isi(tabung(.045,.045,l,5),'#f4f2ea',{p:[x+e*j/2,y/2+.5,JB.z+s*4.5],r:[0,0,e*Math.atan2(j,y)]})}}
  for(const s of[-1,1]){t.isi(kotakB(1.3,8.4,1.3,.1),'#efeadf',{p:[169,4.2,JB.z+s*6]});t.isi(kotakB(1.5,.5,1.5,.08),'#c9a45c',{p:[169,8.5,JB.z+s*6]});tembok(169,JB.z+s*6,1.3,1.3)}t.isi(kotakB(1,1.9,12.6,.1),'#12305e',{p:[169,7.2,JB.z]});const q=papan('KOTA SOSMED',9.6,1.35,'#12305e','#ffe08a','#c9a45c');q.position.set(168.46,7.2,JB.z);q.rotation.y=-PI/2;G.add(q)}
 yield;
 // ---- gedung
 GEDUNG.forEach(([x,z,w,d,h,c,j],i)=>{tembok(x,z,w,d,h);t.isi(kotakB(w,4.6,d,.1),i%2?'#d6cfc1':'#8b8478',{p:[x,2.3,z]});for(const s of[-1,1]){t.isi(kotak(w*.8,2.6,.1),KACA,{p:[x,1.75,z+s*(d/2+.02)]});t.isi(kotak(.1,2.6,d*.8),KACA,{p:[x+s*(w/2+.02),1.75,z]});t.isi(kotak(w*.42,.16,1.5),'#2c3034',{p:[x,3.35,z+s*(d/2+.7)]})}t.isi(kotak(w+.5,.4,d+.5),'#efeadf',{p:[x,4.75,z]});
  const w1=w*.92,d1=d*.92;if(j===1){const R=Math.min(w,d)*.46;b.isi(tabung(R,R,h-5,20),c,{p:[x,5+(h-5)/2,z]});t.isi(tabung(R*.8,R,1.6,20),'#e9e5da',{p:[x,h+.8,z]});t.isi(donat(R*.98,.16),'#c9a45c',{p:[x,h+.1,z],r:[PI/2,0,0]})}
  else if(j===2){const a=h*.62,e=h*.86;b.isi(kotak(w1,a-5,d1),c,{p:[x,5+(a-5)/2,z]});b.isi(kotak(w1*.76,e-a,d1*.8),c,{p:[x,(a+e)/2,z]});b.isi(kotak(w1*.5,h-e,d1*.58),c,{p:[x,(e+h)/2,z]});for(const[y,k]of[[a,1],[e,.79],[h,.55]])t.isi(kotak(w1*k+.3,.5,d1*(k===1?1:k+.03)+.3),'#eeeae0',{p:[x,y+.2,z]});if(h>50){t.isi(tabung(.08,.3,h*.17,8),'#c9ccd1',{p:[x,h+h*.085,z]});t.isi(bola(8,6),'#ff5a3c',{p:[x,h*1.17,z],s:.35})}}
  else{b.isi(kotak(w1,h-5,d1),c,{p:[x,5+(h-5)/2,z]});t.isi(kotak(w1+.4,.9,d1+.4),'#e9e5da',{p:[x,h+.3,z]});t.isi(kotak(w1*.4,2.4,d1*.45),'#a9a397',{p:[x+w1*.12,h+1.5,z]});if(j===3)for(let k=0;k<=4;k++)for(const s of[-1,1])t.isi(kotak(.4,h-4.6,.5),'#f3efe6',{p:[x-w1/2+k*w1/4,5+(h-5)/2,z+s*(d1/2+.15)]});else t.isi(tabung(1.6,1.6,1.6,14),'#8d9299',{p:[x-w1*.28,h+1.2,z]})}});
 yield;
 // nama gedung
 for(const[n,x,y,z,r,w,l,c]of[['MENARA SOSMED',275.8,8.2,47,-PI/2,11,'#0e1a33','#ffd028'],['BANK KAMPUNG',199.2,7.4,20.6,PI,8,'#1f5a3c','#ffffff'],['HOTEL OMBAK',251.6,7.4,72.4,0,8,'#7a1e35','#ffe9c4'],['PLAZA PENGUSAHA',225,7.4,1.2,0,9,'#22262d','#ffffff'],['MALL PESISIR',228,7.4,90.8,PI,9,'#c33a56','#ffffff']]){const q=papan(n,w,w*.13,l,c);q.position.set(x,y,z);q.rotation.y=r;G.add(q);DEKAT.push([q,x,z,95])}
 yield;
 // ---- toko
 TOKO.forEach((_,i)=>toko(t,i));for(const z of[40-3.25,53+3.25,13.4+3.25,79.6-3.25])for(const x0 of[185.5,230.4])tembok(x0+LB*3,z,LB*6,6.5,6.6);tembok(219.7-3.25,26.7,6.5,LB,6.6);tembok(230.3+3.25,66.3,6.5,LB,6.6);
 yield;
 // ---- lampu, palem, bangku, kapal
 {let n=0;for(const x of[174.5,185.5,196.9,208.3,219.7,230.4,241.8,253.2,264.6]){for(const s of[-1,1]){const z=JB.z+s*4.55;if(n++%2){tanam('kelapa',x,z,.92+acak()*.25);halangan.push({x,z,r:.22})}else{t.isi(tabung(.06,.09,5,8),'#2c3034',{p:[x,2.5,z]});t.isi(kotak(.12,.1,1.3),'#2c3034',{p:[x,5,z-s*.5]});t.isi(kotak(.3,.07,.6),KACA,{p:[x,4.93,z-s*.95]});halangan.push({x,z,r:.14})}}}
  for(let i=0;i<(RINGAN?14:22);i++){const u=i/(RINGAN?14:22),x=170+u*122;for(const z of[-14.4,106.4]){tanam('kelapa',x,z,1+acak()*.3);halangan.push({x,z,r:.24})}}
  for(const z of[-8,4,16,28,66,78,90,102]){tanam('kelapa',171.5,z,1.05+acak()*.3);halangan.push({x:171.5,z,r:.24})}
  for(const[x,z,r]of[[210,-22.6,PI],[240,-22.6,PI],[296.6,30,PI/2],[296.6,62,PI/2],[210,115,0],[240,115,0]]){t.dalam(x,0,z,r,()=>{t.isi(kotakB(1.8,.09,.5,.02),'#a8743f',{p:[0,.46,0]});t.isi(kotakB(1.8,.5,.08,.02),'#a8743f',{p:[0,.78,-.26],r:[-.14,0,0]});for(const s of[-1,1])t.isi(kotak(.08,.46,.46),'#2c3034',{p:[s*.75,.23,0]})});for(const s of[-.45,.45])KURSI.push([x+Math.cos(r)*s,z-Math.sin(r)*s,r,.52])}
  // pagar tepi laut
  const pagar=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),r=Math.atan2(x1-x0,z1-z0),X=(x0+x1)/2,Z=(z0+z1)/2;for(const y of[.6,1.02])t.isi(kotak(.07,.07,l),'#f1eee6',{p:[X,y,Z],r:[0,r,0]});const n=Math.round(l/3.2);for(let i=0;i<=n;i++)t.isi(kotak(.1,1,.1),'#f1eee6',{p:[x0+(x1-x0)*i/n,.54,z0+(z1-z0)*i/n]})},a=KOTA.x0+.7,c=KOTA.x1-.7,e=KOTA.z0+.7,f=KOTA.z1-.7;pagar(a,e,c,e);pagar(c,e,c,f);pagar(c,f,a,f);pagar(a,f,a,JB.z+4.2);pagar(a,JB.z-4.2,a,e);
  // kapal pesiar
  for(const[x,z,r,s]of[[196,-36,.1,1],[238,-38,-.12,1.35],[152,86,1.4,1.1]])t.dalam(x,-1.5,z,r,()=>{t.isi(kotakB(12*s,1.7*s,3.6*s,.35),'#f7f6f2',{p:[0,.8*s,0]});t.isi(tabung(.02,1.82*s,4*s,4),'#f7f6f2',{p:[7.6*s,.82*s,0],r:[0,PI/4*0,-PI/2],s:[.47,1,1]});t.isi(kotak(12.02*s,.22*s,3.64*s),'#12305e',{p:[0,.75*s,0]});t.isi(kotakB(6.4*s,1.3*s,2.9*s,.2),'#ffffff',{p:[-.8*s,2.2*s,0]});t.isi(kotak(6.44*s,.55*s,2.94*s),KACA,{p:[-.8*s,2.35*s,0]});t.isi(kotakB(3.4*s,.9*s,2.3*s,.15),'#ffffff',{p:[-1.6*s,3.3*s,0]});t.isi(tabung(.04,.06,2.4*s,6),'#c9ccd1',{p:[-2*s,4.8*s,0]})})}
 yield;G.add(t.petak(TANAHLIAT,30,true,42));yield;{const m=b.jadi(bahanGedung(),false);m.receiveShadow=true;G.add(m)}g.add(G);return G};
// ---- papan nama 50 toko dalam satu gambar. Hanya kotak yang berubah yang digambar ulang
export class PapanToko{
 constructor(g){const K=5,B=10,w=this.w=IRIT?220:RINGAN?300:480,h=this.h=IRIT?55:RINGAN?75:120,c=this.c=document.createElement('canvas');c.width=w*K;c.height=h*B;this.x=c.getContext('2d');const P=[],N=[],V=[],I=[],W=5.1/2,H=.62;TOKO.forEach(([X,Z,r],i)=>{const o=P.length/3,s=Math.sin(r),q=Math.cos(r),u0=(i%K)/K,v1=1-(i/K|0)/B;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(X+q*a*W+s*.12,3.74+b*H,Z-s*a*W+q*.12);N.push(s,0,q);V.push(u0+(a>0?1/K:0),v1-(b<0?1/B:0))}I.push(o,o+1,o+2,o,o+2,o+3)});
  const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(V,2));G.setIndex(I);const t=this.t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=RINGAN?3:8;this.m=new T.Mesh(G,new T.MeshStandardMaterial({map:t,roughness:.5,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.16}));g.add(this.m);DEKAT.push([this.m,225,46.5,150]);this.K=[]}
 // nama toko, pemilik, warna. Tanpa pemilik: papan kuning "dicari pemilik"
 tulis(i,n,p,w){const k=n+'|'+p+'|'+w;if(this.K[i]===k)return;this.K[i]=k;const{w:W,h:H,x}=this,X=(i%5)*W,Y=(i/5|0)*H,ada=!!p,la=ada?w:'#ffd028',hu=ada?'#ffffff':'#12305e';x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.fillStyle=la;x.fillRect(X,Y,W,H);x.strokeStyle=ada?'#ffd028':'#12305e';x.lineWidth=H*.05;x.strokeRect(X+H*.05,Y+H*.05,W-H*.1,H-H*.1);x.fillStyle=hu;x.textAlign='center';x.textBaseline='middle';const teks=(s,y,u,b)=>{do x.font=`${b} ${u--}px "Barlow Condensed",Barlow,Arial,sans-serif`;while(u>8&&x.measureText(s).width>W*.9);x.fillText(s,X+W/2,Y+H*y)};teks(n.toUpperCase(),.40,H*.46|0,800);teks(ada?`No. ${i+1}, pemilik ${p}`:`No. ${i+1}, DICARI PEMILIK`,.77,H*.24|0,600);x.restore();clearTimeout(this.u);this.u=setTimeout(()=>this.t.needsUpdate=true,60)}
}

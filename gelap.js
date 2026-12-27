// Desa Gelap di selatan kebun sawit: rumah kumuh, bandar, pejabat curang, dan diskotik karaoke. Semuanya cerita dengan tokoh karangan.
// Paket selalu tertutup dan tidak bisa dibeli atau dipakai. Tugas pemain: kumpulkan bukti dan lapor ke pos ronda.
import {T,RINGAN,Tumpuk,TANAHLIAT,kotak,kotakB,tabung,bola,donat,DEKAT} from './alat.js?v=ba44a23f';
import {U} from './nyata.js?v=ba44a23f';
import {bahanRuko,papanNeon,sorotLampu,kabel} from './jalankota.js?v=ba44a23f';
const PI=Math.PI,acak=(b=>()=>((b=Math.imul(b^b>>>15,1|b)+0x6D2B79F5|0)>>>0)/4294967296)(913),GLOW='#ffe9ae';
export const KLUB={x:-186,z:-98,w:10,d:6.5,y0:.12,t:4.3};
export const diKlub=p=>Math.abs(p.x-KLUB.x)<KLUB.w-.1&&p.z>KLUB.z-KLUB.d&&p.z<KLUB.z+KLUB.d+.1;
export const klubKamera=(l,p)=>{let u=1;const c=(v,w,k,m)=>{if(w>m&&w>v)u=Math.min(u,Math.max(0,(m-v)/(w-v)));if(w<k&&w<v)u=Math.min(u,Math.max(0,(v-k)/(v-w)))};c(l.x-KLUB.x,p.x-KLUB.x,-9.6,9.6);c(l.z-KLUB.z,p.z-KLUB.z,-6.1,6.1);c(l.y,p.y,.3,3.9);p.x=l.x+(p.x-l.x)*u;p.y=l.y+(p.y-l.y)*u;p.z=l.z+(p.z-l.z)*u};
// tempat bukti: [nama, x, z, tulisan]
export const BUKTI=[['Foto serah terima paket',-176,-73.4,'Foto paket tertutup di gang belakang'],['Foto amplop pejabat',-164.6,-92.2,'Foto pejabat menerima amplop'],['Foto gudang rahasia',-196.4,-71.6,'Foto tumpukan peti tanpa nama di gudang']];
// klub pakai cahaya sendiri: lantai menyala, layar, dan sorot lampu
const lantaiNyala=()=>new T.ShaderMaterial({uniforms:{w:U.waktu},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform float w;void main(){vec2 p=q*vec2(9.,7.),f=fract(p),i=floor(p);float b=floor(w*2.13),h=fract(sin(dot(i+b*vec2(3.,7.),vec2(12.99,78.23)))*43758.5),k=.55+.45*exp(-3.*fract(w*2.13));vec3 c=.5+.5*cos(6.283*(h+vec3(0.,.33,.67)));float g=smoothstep(.0,.07,f.x)*smoothstep(.0,.07,f.y)*smoothstep(.0,.07,1.-f.x)*smoothstep(.0,.07,1.-f.y);gl_FragColor=vec4(c*c*g*k*(.35+.65*step(.35,h))+.015,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const layar=()=>new T.ShaderMaterial({uniforms:{w:U.waktu},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform float w;void main(){float n=24.,i=floor(q.x*n),b=fract(w*2.13),h=.18+.6*abs(sin(i*1.7+floor(w*4.26)*2.3))*(1.-.6*b),y=floor(q.y*12.)/12.,g=step(.18,fract(q.x*n))*step(.2,fract(q.y*12.));vec3 c=mix(vec3(1.,.1,.55),vec3(.1,.6,1.),q.x);gl_FragColor=vec4(c*c*g*step(y,h)*.42+vec3(.012,.006,.03),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
export const buatGelap=function*({g,papan,halangan,RUANG,KURSI,LANTAI,LAMPU}){
 const G=new T.Group,t=new Tumpuk,tembok=(x,z,w,d,h,ry=0,mn=0)=>{halangan.push({x,z,w:w/2,d:d/2,ry,rumah:1});if(h)RUANG.push({x,z,w:w/2,d:d/2,ry,y0:-1,y1:h})};
 // ---- rumah kumuh: papan kayu, seng karat, jendela ditutup papan
 const REM=[];const KY=['#7a6a55','#6b5f50','#83705a','#5f574c'],SG=['#8a5a3c','#7c6a5c','#9a6b48'];
 const gubuk=(x,z,r,w,d,i)=>{halangan.push({x,z,w:w/2,d:d/2,ry:r,rumah:1});RUANG.push({x,z,w:w/2+.55,d:d/2+.65,ry:r,y0:-1,y1:3.45});t.dalam(x,0,z,r,()=>{t.isi(kotak(w,2.7,d),KY[i%4],{p:[0,1.35,0]});const n=RINGAN?6:10;for(let k=0;k<n;k++)t.isi(kotak(w/n-.05,2.6,.05),KY[(i+k)%4],{p:[-w/2+(k+.5)*w/n,1.36,d/2+.02]});t.isi(kotak(w+.9,.08,d+1.1),SG[i%3],{p:[0,2.98,.1],r:[.09,0,0]});for(let k=0;k<n;k++)t.isi(kotak(.07,.05,d+1.1),SG[(i+1)%3],{p:[-w/2-.3+k*(w+.6)/(n-1),3.04,.1],r:[.09,0,0]});
  t.isi(kotak(.95,2.05,.09),'#3d3028',{p:[-w*.22,1.03,d/2+.05]});t.isi(kotak(1.1,.85,.07),'#1c1a18',{p:[w*.22,1.6,d/2+.04]});if(i%2)REM.push([[1.0,.75,.03],r,x,z,w*.22,1.6,d/2+.09]);for(const s of[-.16,.2])t.isi(kotak(1.4,.14,.05),'#5b4a38',{p:[w*.22,1.6+s,d/2+.1],r:[0,0,s]});t.isi(kotak(1.5,.12,.7),'#8b8478',{p:[-w*.22,.06,d/2+.4]});
  t.isi(tabung(.3,.3,.85,12),i%2?'#35566b':'#7a3a24',{p:[w/2+.45,.42,d/2-.5]});t.isi(kotakB(.8,.55,.6,.03),'#6b5236',{p:[w/2+.5,.28,-.4]})})};
 [[-164,-77.5,PI,5.6,4.6],[-172,-76.5,PI-.05,5.2,4.4],[-182.5,-78,PI+.04,6,4.6],[-191.5,-77.5,PI,5.2,4.6],[-167,-67.5,PI,5.4,4.4],[-179.5,-67,PI,6,4.4],[-188.5,-67.5,PI+.06,5.2,4.2]].forEach(([x,z,r,w,d],i)=>gubuk(x,z,r,w,d,i));
 // ---- gudang peti
 tembok(-197.8,-68.4,6.6,5,3.6);t.isi(kotak(6.6,3.4,5),'#59605f',{p:[-197.8,1.7,-68.4]});t.isi(kotak(7.2,.12,5.7),'#6c5a4c',{p:[-197.8,3.48,-68.4],r:[-.05,0,0]});for(let k=0;k<9;k++)t.isi(kotak(3.4,.27,.05),k%2?'#4b5150':'#444a49',{p:[-197.8,.2+k*.3,-70.94]});for(const[x,z,y]of[[-194.6,-72,.4],[-193.7,-71.9,.4],[-194.2,-72,1.18],[-199.4,-72,.4],[-200.3,-72,.4]]){t.isi(kotakB(.82,.76,.76,.03),'#8a6a42',{p:[x,y,z]});t.isi(kotak(.84,.09,.78),'#5b4630',{p:[x,y,z]})}for(const[x,z]of[[-194.2,-72],[-199.8,-72]])halangan.push({x,z,w:.9,d:.4,ry:0,rumah:1});
 yield;
 // ---- rumah pejabat: mencolok di tengah rumah kumuh
 {const X=-166.4,Z=-100.4;tembok(X,Z,9.6,6.6,5.6);t.isi(kotak(9.6,5.4,6.6),'#efe9dc',{p:[X,2.7,Z]});t.isi(kotakB(10.6,.35,7.6,.08),'#22262d',{p:[X,5.5,Z]});t.isi(kotak(10,.3,8.4),'#cfc8b8',{p:[X,.05,Z+.6]});for(const e of[-3.6,-1.3,1.3,3.6])t.isi(tabung(.2,.24,5,14),'#ffffff',{p:[X+e,2.6,Z+4.2]});t.isi(kotakB(9.4,.4,1.5,.06),'#ffffff',{p:[X,5.15,Z+3.9]});t.isi(kotakB(1.6,2.6,.12,.03),'#5a2f1c',{p:[X,1.4,Z+3.34]});for(const e of[-3,3])for(const y of[1.7,4]){t.isi(kotak(1.9,1.6,.08),'#5a2f1c',{p:[X+e,y,Z+3.32]});REM.push([[1.6,1.3,.04],0,X,Z,e,y,3.38]);if(e>0)for(const q of[-1,1])for(const u of[-1.6,1.6]){t.isi(kotak(.08,1.6,1.7),'#5a2f1c',{p:[X+q*4.82,y,Z+u]});REM.push([[1.4,1.3,.04],q*PI/2,X,Z,u*-q,y,4.88]);t.isi(kotak(.05,1.3,.05),'#5a2f1c',{p:[X+q*4.92,y,Z+u]});t.isi(kotak(.05,.05,1.4),'#5a2f1c',{p:[X+q*4.92,y+.1,Z+u]})}for(const k of[-.27,.27])t.isi(kotak(.05,1.3,.05),'#5a2f1c',{p:[X+e+k,y,Z+3.42]});t.isi(kotak(1.6,.05,.05),'#5a2f1c',{p:[X+e,y+.1,Z+3.42]})}for(const e of[-3.6,-1.3,1.3,3.6])halangan.push({x:X+e,z:Z+4.2,r:.26});
  const q=papan('KANTOR URUSAN BERES',4.6,.5,'#7a1e35','#ffe08a','#c9a45c');q.position.set(X,5.16,Z+4.68);G.add(q);DEKAT.push([q,X,Z,46])}
 // tong api, tiang listrik miring, jemuran
 for(const[x,z]of[[-178.4,-82.6],[-170.4,-71.6]]){t.isi(tabung(.34,.32,.9,14),'#4a3a30',{p:[x,.45,z]});REM.push([[.40,.22,.40],.4,x,z,0,.96,0]);halangan.push({x,z,r:.38});LAMPU.push([x,2.4,z])}
 for(const[x,z,r]of[[-160.5,-86.8,.05],[-174.5,-83.4,-.06],[-197.5,-82.6,.04]]){t.isi(tabung(.09,.13,6.4,8),'#4f4438',{p:[x,3.1,z],r:[0,0,r]});t.isi(kotak(1.7,.12,.12),'#4f4438',{p:[x-r*3,5.9,z]});t.isi(bola(8,6),GLOW,{p:[x+.5,5.3,z],s:.14});halangan.push({x,z,r:.2})}
 {const q=papan('DESA GELAP',2.6,.6,'#2c2a28','#d8c9a8','#6b3a2a');q.position.set(-157.4,2.1,-95.8);q.rotation.y=.95;G.add(q);for(const e of[-1,1])t.isi(tabung(.05,.07,2.5,8),'#4f4438',{p:[-157.4+Math.cos(.95)*e*1.05,1.2,-95.86-Math.sin(.95)*e*1.05],r:[0,0,e*.05]});halangan.push({x:-157.4,z:-95.8,r:.5})}
 yield;
 // ---- diskotik karaoke
 const{x:X,z:Z,w:W,d:D}=KLUB,HT='#17141d',H2='#211b2b',k=new Tumpuk,bahanK=new T.MeshStandardMaterial({vertexColors:true,roughness:.55});bahanK.onBeforeCompile=q=>{q.uniforms.w=U.waktu;q.vertexShader='varying vec3 vK;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvK=position;');q.fragmentShader='uniform float w;varying vec3 vK;\n'+q.fragmentShader.replace('#include <emissivemap_fragment>',`{float g=.5+.5*sin(w*.8+vK.x*.35);vec3 c=mix(vec3(1.25,.55,1.05),vec3(.55,.85,1.35),g);totalEmissiveRadiance+=diffuseColor.rgb*c*(.30+.14*normal.y)*(1.25-.12*vK.y);}`)};
 tembok(X,Z-D,W*2,.3,4.6);for(const s of[-1,1]){tembok(X+s*W,Z,.3,D*2,4.6);tembok(X+s*(W/2+.7),Z+D,W-1.4,.3,4.6)}RUANG.push({x:X,z:Z,w:W+.3,d:D+.3,ry:0,y0:4.3,y1:4.8});LANTAI.push([X,Z,W*2,D*2,KLUB.y0]);LANTAI.push([X,Z+D+.6,4,1.4,.09]);
 t.isi(kotak(W*2+.4,.12,D*2+.4),'#241f2c',{p:[X,.06,Z]});t.isi(kotak(4,.1,1.4),'#5a5561',{p:[X,.04,Z+D+.7]});{const b=new Tumpuk,BT='#7a4a48';b.isi(kotak(W*2+.3,4.4,.3),BT,{p:[X,2.2,Z-D]});for(const s of[-1,1]){b.isi(kotak(.3,4.4,D*2),BT,{p:[X+s*W,2.2,Z]});b.isi(kotak(W-1.3,4.4,.3),BT,{p:[X+s*(W/2+.65),2.2,Z+D]})}b.isi(kotak(2.6,1.5,.3),BT,{p:[X,3.65,Z+D]});G.add(b.jadi(bahanRuko(X-W,90)))}
 // poster dan pilar di depan
 for(const s of[-1,1]){for(const e of[3.3,6.6]){t.isi(kotak(1.7,2.4,.08),'#15131a',{p:[X+s*e,1.75,Z+D+.19]});const q=papan(s>0?(e>4?'BEBAS NARKOBA':'KARAOKE'):(e>4?'DILARANG RIBUT':'DJ KRESEK'),1.5,2.2,s>0?'#3a0f4a':'#0f2f3a',s>0?'#ff9ae8':'#7de8ff','#c9a45c');q.position.set(X+s*e,1.75,Z+D+.24);G.add(q);DEKAT.push([q,X+s*e,Z,38])}t.isi(kotakB(.5,4.6,.5,.05),'#2a222c',{p:[X+s*(W-.1),2.3,Z+D+.1]})}
 G.add(papanNeon([[X-W+1.1,5.2,Z+D+.1,0,4,3.6],[X+W-1.1,5.2,Z+D+.1,0,7,3.4],[-161.8,3.6,-96.9,0,1,2.6]]));t.isi(kotak(W*2+.9,.4,D*2+.9),'#100e14',{p:[X,4.55,Z]});t.isi(kotakB(11,1.9,.4,.06),'#100e14',{p:[X,5.6,Z+D+.1]});
 {const q=papan('DISKOTIK & KARAOKE REMANG',10.2,1.25,'#160f22','#ff5fb4','#5ad1ff');q.position.set(X,5.6,Z+D+.33);q.material=new T.MeshBasicMaterial({map:q.material.map});G.add(q)}
 // garis neon luar
 const neon=(c,L)=>{const n=new Tumpuk;for(const[s,p]of L)n.isi(kotak(...s),'#ffffff',{p});const m=n.jadi(new T.MeshBasicMaterial({color:c}),false);m.geometry.deleteAttribute('color');return m};
 {const q=new Tumpuk;for(const[s,r,x,z,a,y,c]of REM)q.isi(kotak(...s),'#ffffff',{p:[x+a*Math.cos(r)+c*Math.sin(r),y,z-a*Math.sin(r)+c*Math.cos(r)],r:[0,r,0]});const m=q.jadi(new T.MeshBasicMaterial({color:'#8f6a33'}),false);m.geometry.deleteAttribute('color');G.add(m)}
 G.add(sorotLampu([[-160,-86.8,5.25],[-174,-83.4,5.25],[-197,-82.6,5.25],[X-1.5,Z+D+1.6,4.2,1.7],[X+1.5,Z+D+1.6,4.2,1.7]]),kabel([[[-160.5,5.95,-86.8],[-174.5,5.95,-83.4],.8],[[-174.5,5.95,-83.4],[-197.5,5.95,-82.6],1.1],[[-160.5,5.75,-86.2],[-174.5,5.75,-82.8],.9],[[-174.5,5.75,-82.8],[-197.5,5.75,-82],1.3],[[-174.5,5.8,-83.4],[-172,3.2,-78],.4],[[-197.5,5.8,-82.6],[X-W,4.6,Z+D],.3],[[-160.5,5.8,-86.8],[-164,5.4,-96],.4]]));
 G.add(neon('#ff3f9f',[[[.08,3,.08],[X-1.5,1.6,Z+D+.2]],[[.08,3,.08],[X+1.5,1.6,Z+D+.2]],[[3.08,.08,.08],[X,3.1,Z+D+.2]]]),neon('#35c4ff',[[[W*2-1,.07,.07],[X,4.2,Z+D+.2]]]));
 // isi klub: hanya digambar dari dekat
 const I=new T.Group;G.add(I);DEKAT.push([I,X,Z,30]);const B=(m,x,y,z,rx=0,ry=0)=>{m.position.set(X+x,y,Z+z);m.rotation.set(rx,ry,0);I.add(m);return m};
 B(new T.Mesh(new T.PlaneGeometry(9,7),lantaiNyala()),-4,.15,.6,-PI/2);B(new T.Mesh(new T.PlaneGeometry(7.4,2.4),layar()),-4,2.6,-6.24);
 k.dalam(X,0,Z,0,()=>{
  for(let n=0;n<10;n++)for(const s of[-1,1])k.isi(kotak(.06,4.2,1.31),n%2?'#4a2f6a':'#38234f',{p:[s*9.82,2.2,-5.85+n*1.3]});for(let n=0;n<14;n++){k.isi(kotak(1.41,4.2,.06),n%2?'#4a2f6a':'#38234f',{p:[-9.1+n*1.4,2.2,-6.32]});if(Math.abs(-9.1+n*1.4)>1.9)k.isi(kotak(1.41,4.2,.06),n%2?'#4a2f6a':'#38234f',{p:[-9.1+n*1.4,2.2,6.32]})}k.isi(kotak(19.7,.02,12.7),'#2a2136',{p:[0,.125,0]});k.isi(kotak(19.7,.05,12.7),'#1c1526',{p:[0,4.3,0]});for(let n=0;n<6;n++)k.isi(kotak(.2,.18,12.6),'#38234f',{p:[-8.5+n*3.4,4.2,0]});
  // meja DJ dan pengeras suara
  k.isi(kotakB(3.4,.4,1.9,.04),H2,{p:[-4,.3,-5]});k.isi(kotakB(2.6,1,.7,.05),'#2b2438',{p:[-4,1,-4.4]});for(const s of[-.7,.7]){k.isi(tabung(.27,.27,.05,20),'#0c0c10',{p:[-4+s,1.53,-4.4]});k.isi(tabung(.07,.07,.06,10),'#ff5fb4',{p:[-4+s,1.54,-4.4]})}k.isi(kotakB(.42,.06,.4,.01),'#5ad1ff',{p:[-4,1.53,-4.4]});for(const s of[-1,1])for(const y of[.75,1.95]){k.isi(kotakB(1.1,1.15,.8,.05),'#0e0d12',{p:[-4+s*3.2,y,-5.7]});k.isi(tabung(.38,.38,.05,18),'#2c2a33',{p:[-4+s*3.2,y,-5.28],r:[PI/2,0,0]});k.isi(tabung(.15,.15,.07,12),'#0c0c10',{p:[-4+s*3.2,y,-5.26],r:[PI/2,0,0]})}
  // bar: rak botol bir, soju, dan sirup. Semua merek karangan
  k.isi(kotakB(.7,1.1,4,.05),'#4a2a3a',{p:[6.9,.67,4]});k.isi(kotakB(.95,.08,4.2,.02),'#c9a45c',{p:[6.9,1.25,4]});k.isi(kotak(.08,3,4.4),'#2b1f2a',{p:[9.78,1.7,4]});for(let e=0;e<4;e++){k.isi(kotak(.36,.05,4.2),'#c9a45c',{p:[9.6,1+e*.62,4]});for(let n=0;n<(RINGAN?10:16);n++){const z=2.1+n*3.8/(RINGAN?9:15),j=(n+e)%3,c=[['#7a4a14','#f0c23a'],['#2f9a5a','#e9f4ea'],['#7d1730','#ffd9a0']][e%2?j:(j+1)%3];k.isi(tabung(.045,.055,.27,8),c[0],{p:[9.56,1.16+e*.62,z]});k.isi(tabung(.016,.026,.13,6),c[0],{p:[9.56,1.36+e*.62,z]});k.isi(tabung(.057,.057,.1,8),c[1],{p:[9.56,1.15+e*.62,z]})}}
  for(let n=0;n<4;n++){k.isi(tabung(.2,.2,.08,14),'#c33a56',{p:[5.9,.86,2.6+n*.95]});k.isi(tabung(.035,.035,.72,8),'#c9ccd1',{p:[5.9,.48,2.6+n*.95]});k.isi(tabung(.045,.055,.27,8),n%2?'#2f9a5a':'#7a4a14',{p:[6.8,1.43,2.7+n*.95]});k.isi(tabung(.04,.032,.13,10),'#d8e6ea',{p:[6.62,1.36,2.86+n*.95]})}
  // ruang karaoke: sofa huruf U, meja botol, layar lirik
  for(const[x,z,w,d]of[[3.4,-3.3,.14,6.2],[4.7,.35,2.6,.14],[9.1,.35,1.7,.14]]){k.isi(kotak(w,1,d),'#5a2342',{p:[x,.62,z]});k.isi(kotak(w+.06,.07,d+.06),'#c9a45c',{p:[x,1.14,z]})}
  k.isi(kotakB(4.6,.46,.95,.09),'#8a2348',{p:[6.9,.36,-5.75]});k.isi(kotakB(4.6,.75,.28,.09),'#a02c55',{p:[6.9,.85,-6.2]});k.isi(kotakB(.95,.46,3.6,.09),'#8a2348',{p:[4.15,.36,-3.6]});k.isi(kotakB(.28,.75,3.6,.09),'#a02c55',{p:[3.7,.85,-3.6]});k.isi(kotakB(2.4,.08,1,.03),'#1b1820',{p:[7,.6,-3.9]});for(const s of[-1,1])k.isi(kotak(.08,.5,.8),'#c9a45c',{p:[7+s,.34,-3.9]});for(let n=0;n<5;n++){k.isi(tabung(.045,.055,.27,8),n%2?'#2f9a5a':'#7a4a14',{p:[6.1+n*.44,.78,-4.05]});k.isi(tabung(.016,.026,.13,6),n%2?'#2f9a5a':'#7a4a14',{p:[6.1+n*.44,.97,-4.05]});k.isi(tabung(.04,.032,.12,10),'#d8e6ea',{p:[6.2+n*.4,.7,-3.65]})}k.isi(tabung(.17,.13,.12,14),'#f0d9a8',{p:[7.9,.7,-3.8]});
  k.isi(kotakB(.1,1.75,2.9,.03),'#0c0c10',{p:[9.78,2,-3]});k.isi(tabung(.02,.02,1.4,6),'#c9ccd1',{p:[8.7,.8,-1.3]});k.isi(bola(8,6),'#2c2a33',{p:[8.7,1.55,-1.3],s:.06});
  // meja tinggi di tepi lantai dansa
  for(const[x,z]of[[1.8,2.4],[-8.9,3.6]]){k.isi(tabung(.42,.42,.05,20),'#c9a45c',{p:[x,1.12,z]});k.isi(tabung(.04,.04,1,8),'#c9ccd1',{p:[x,.6,z]});k.isi(tabung(.045,.055,.27,8),'#2f9a5a',{p:[x+.1,1.28,z]});k.isi(tabung(.045,.055,.27,8),'#7a4a14',{p:[x-.12,1.28,z+.1]})}});I.add(k.jadi(bahanK,false));
 for(const[x,z,w,d]of[[-4,-5,3.4,2],[-7.2,-5.7,1.2,.9],[-.8,-5.7,1.2,.9],[6.9,4,.8,4.1],[3.4,-3.3,.2,6.2],[4.7,.35,2.6,.2],[9.1,.35,1.7,.2],[7,-3.9,2.4,1]])tembok(X+x,Z+z,w,d,0);for(const[x,z]of[[1.8,2.4],[-8.9,3.6]])halangan.push({x:X+x,z:Z+z,r:.45});for(const[x,z,r]of[[5.4,-5.6,0],[8.6,-5.6,0],[4.3,-2.4,PI/2]])KURSI.push([X+x,Z+z,r,.66]);for(let n=0;n<4;n+=2)KURSI.push([X+5.9,Z+2.6+n*.95,PI/2,.96]);
 // layar lirik karaoke
 const lr=papan('KARAOKE SOSMED',2.7,1.5,'#1a1030','#ffd0ee','#ff5fb4');lr.material=new T.MeshBasicMaterial({map:lr.material.map});B(lr,9.7,2,-3,0,-PI/2);
 I.add(neon('#a24bff',[[[.06,.06,D*2-1],[X-W+.2,3.6,Z]],[[.06,.06,D*2-1],[X+W-.2,3.6,Z]]]),neon('#ff3f9f',[[[6.2,.05,.05],[X+6.7,1.2,Z+.35]],[[.05,.05,4.1],[X+6.4,1.1,Z+4]]]));
 // bola kaca dan sorot lampu
 const bk=B(new T.Mesh(new T.SphereGeometry(.42,16,10),new T.MeshStandardMaterial({color:'#dfe6ee',metalness:.9,roughness:.22,flatShading:true,emissive:'#5a5a88',emissiveIntensity:.5})),-4,3.6,.6),SR=[];{const c=new T.CylinderGeometry(.06,.85,3.5,12,1,true).translate(0,-1.75,0);['#ff3f9f','#35c4ff','#ffd028','#7dff6a','#a24bff'].slice(0,RINGAN?4:5).forEach((w,i)=>{const m=new T.Mesh(c,new T.ShaderMaterial({uniforms:{c:{value:new T.Color(w)}},vertexShader:'varying float h;varying vec3 n,v;void main(){h=-position.y/3.5;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;varying float h;varying vec3 n,v;void main(){float f=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,.34*f*f*(1.-h)*(1.-h)+.05*f*(1.-h));}',transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.renderOrder=6;SR.push(B(m,-7.6+i*1.8,4.2,.6+(i%2?1.6:-1.6)))})}
 // paket dan amplop yang berpindah tangan
 const pk=new T.Mesh(kotak(.2,.1,.14),new T.MeshStandardMaterial({color:'#2f2a26',roughness:.7})),am=new T.Mesh(kotak(.24,.02,.15),new T.MeshStandardMaterial({color:'#b98f54',roughness:.8}));G.add(pk,am);
 yield;G.add(t.petak(TANAHLIAT,24));g.add(G);
 return{G,gerak(w,p,ada){if(I.visible){bk.rotation.y=w*.7;SR.forEach((m,i)=>{m.rotation.z=.55*Math.sin(w*1.1+i*1.9);m.rotation.x=.55*Math.cos(w*.9+i*2.3)})}const y=ada&&Math.hypot(p.x+176,p.z+84)<34;pk.visible=am.visible=y;if(y){const s=(o,a,b,T0)=>{const u=(w/T0)%2,v=u<1?u:2-u,e=Math.max(0,Math.min(1,(v-.3)/.4));o.position.set(a[0]+(b[0]-a[0])*e,1.06,a[1]+(b[1]-a[1])*e)};s(pk,[-176.3,-73.4],[-175.7,-73.4],3.4);s(am,[-164.9,-92.2],[-164.3,-92.2],4.3)}}}};
// ---- tokoh. Semua dewasa dan karangan
const L=(n,w,b,c,k)=>({rambut:n,wRambut:w,baju:b,wBaju:c,...k}),ulur=k=>{k('lenganAL',-.55,0,.1);k('lenganBL',-.95);k('lenganAR',-.55,0,-.1);k('lenganBR',-.95)},gelas=k=>{k('lenganAR',-.45,0,-.05);k('lenganBR',-1.25)};
export const ORANGG=(boleh)=>{const x=(a,b)=>[KLUB.x+a,KLUB.z+b],hitam={celana:'panjang',wCelana:'#1b1d24',sepatu:'bot',wSepatu:'#15161a'},manis={celana:'mini',wCelana:'#22252e',sepatu:'bot',wSepatu:'#15161a',kulit:'#f6cfae'},K=(...L)=>L;
 const LC=[K('Selamat datang, Kak! Mau joget atau karaoke?','Lihat-lihat dulu, Mbak.','Santai saja. Ruang karaokenya sebelah kanan.'),K('Kakak suaranya bagus, nyanyi satu lagu dong!','Malu, Mbak.','Ah, di sini semua fals kok.'),K('Hati-hati ya, Kak. Di luar banyak orang aneh.','Aneh gimana, Mbak?','Suka tukar paket di gang belakang. Jangan ikut-ikutan.')];
 return[
 {n:'Mbak Vina',g:'LC',jk:'cewe',b:L('gelombang','#4a2a18','blus','#c3122f',{...manis,wCelana:'#c3122f'}),p:[...x(1.9,4.7),.2,KLUB.y0],lc:1,kata:LC},
 {n:'Mbak Sella',g:'LC',jk:'cewe',b:L('lurus','#1f1512','blus','#15151c',{...manis,wCelana:'#15151c'}),p:[...x(8.2,-1.5),-PI/2,KLUB.y0],joget:1,lc:1,kata:LC},
 {n:'Mbak Rani',g:'LC',jk:'cewe',b:L('wolf','#8a4f28','blus','#e0508f',{...manis,wCelana:'#e0508f'}),p:[...x(-5.6,1.4),.6,KLUB.y0],joget:1,lc:1,kata:LC},
 {n:'Mbak Cindy',g:'LC',jk:'cewe',b:L('bob','#b23a48','blus','#6a35c8',{...manis,wCelana:'#6a35c8'}),p:[...x(-2.4,2),-.5,KLUB.y0],joget:1,lc:1,kata:LC},
 {n:'Mbak Airin',g:'LC',jk:'cewe',b:L('kuncir','#d9a24a','blus','#0f7a5c',{...manis,wCelana:'#0f7a5c'}),p:[...x(5.3,1.7),PI*.4,KLUB.y0],pose:gelas,lc:1,kata:LC},
 {n:'Mbak Tasya',g:'LC',jk:'cewe',b:L('cepol','#1f1512','blus','#d9a520',{...manis,wCelana:'#d9a520'}),p:[...x(6.9,-5.72),0,KLUB.y0-.02],duduk:1,lc:1,kata:LC},
 {n:'Mbak Bella',g:'LC',jk:'cewe',b:L('gelombang','#8a4f28','blus','#1b6fd0',{...manis,wCelana:'#1b6fd0'}),p:[...x(-4.2,-.8),.1,KLUB.y0],joget:1,lc:1,kata:LC},
 {n:'Mbak Luna',g:'LC',jk:'cewe',b:L('lurus','#3b2a5a','blus','#f0e6ea',{...manis,wCelana:'#f0e6ea'}),p:[...x(8.3,-5.72),0,KLUB.y0-.02],duduk:1,lc:1,kata:LC},
 {n:'Mbak Nadia',g:'LC',jk:'cewe',b:L('bob','#1f1512','blus','#c3122f',{...manis,wCelana:'#15151c'}),p:[...x(5.3,3.1),PI*.42,KLUB.y0],lc:1,kata:LC},
 {n:'Mbak Keisha',g:'LC',jk:'cewe',b:L('gelombang','#d9a24a','blus','#ff9ab8',{...manis,wCelana:'#f0e6ea'}),p:[...x(5.1,5.2),PI*.55,KLUB.y0],lc:1,kata:LC},
 {n:'DJ Kresek',g:'DJ',jk:'cowo',b:L('mullet','#3b4fa8','hoodie','#22252e',hitam),p:[...x(-4,-5.25),0,.5],joget:1,kata:[K('Volume segini kurang nggak?','Kurang, DJ!','Siap, naikin lagi!')]},
 {n:'Kang Baron',g:'Tamu',jk:'cowo',b:L('klimis','#1f1512','blus','#7a1e35',hitam),p:[...x(-6.8,-1.2),.9,KLUB.y0],joget:1},
 {n:'Bang Tigor',g:'Penjaga pintu',jk:'cowo',b:{...L('cepak','#1f1512','jaket','#15161a',hitam),kulit:'#9a6440'},p:[...x(2.6,8),0,.0],kata:[K('Masuk boleh, bikin ribut jangan.','Siap, Bang.','Barang terlarang juga jangan. Yang jual di gang, bukan di sini.')]},
 {n:'Si Codet',g:'Bandar',jk:'cowo',b:{...L('ikal','#1f1512','hoodie','#22252e',hitam),kulit:'#c98d62'},p:[-176.75,-73.4,PI/2],pose:ulur,ada:boleh,kata:[K('Ngapain lihat-lihat? Pergi sana!','Cuma lewat, Bang.','Jangan sampai saya lihat kamu bawa kamera.')]},
 {n:'Si Kobra',g:'Bandar',jk:'cowo',b:{...L('mullet','#1f1512','jaket','#3d3a30',hitam),kulit:'#9a6440'},p:[-175.25,-73.4,-PI/2],pose:ulur,ada:boleh},
 {n:'Pak Beres',g:'Pejabat curang',jk:'cowo',b:L('klimis','#b9b0a4','blus','#b39b68',{celana:'chino',wCelana:'#7d6b46',sepatu:'bot',wSepatu:'#15161a'}),p:[-165.35,-92.2,PI/2],pose:ulur,ada:boleh,kata:[K('Saya pejabat. Semua urusan bisa beres.','Itu amplop apa, Pak?','Amplop… undangan. Sudah, sana pulang!')]},
 {n:'Bos Gondrong',g:'Bos bandar',jk:'cowo',b:L('mullet','#1f1512','jaket','#5a1d24',hitam),p:[-163.85,-92.2,-PI/2],pose:ulur,ada:boleh},
 {n:'Pak Setoran',g:'Pejabat curang',jk:'cowo',b:L('peci','#1f1512','blus','#b39b68',{celana:'chino',wCelana:'#7d6b46',sepatu:'bot',wSepatu:'#15161a'}),p:[-169.2,-94.4,.5],ada:boleh,pose:gelas,kata:[K('Kamu wartawan, ya?','Bukan, Pak.','Bagus. Di desa ini tidak ada apa-apa.')]},
 {n:'Mata-mata gang',g:'Pengintai',jk:'cowo',b:L('crop','#1f1512','hoodie','#3d4a3a',hitam),rute:[[-160,-84.6],[-198,-81.6]],ada:boleh},
 {n:'Mamang Seng',g:'Warga',jk:'cowo',b:{...L('cepak','#b9b0a4','kaos','#6b7a4a',{celana:'bawah',wCelana:'#7a1e35',sepatu:'sandal',wSepatu:'#22252e'}),kulit:'#9a6440'},p:[-179.6,-82,1.2],kata:[K('Dulu desa ini tenang, Nak.','Sekarang kenapa, Mang?','Sejak bandar datang, pejabatnya ikut disuap. Tolong laporkan ke pos ronda.'),K('Barang itu sudah merusak anak saya.','Turut prihatin, Mang.','Kalau lihat bukti, foto, lalu lapor. Jangan pernah coba-coba.')]}]};
// pengusaha dan pejalan kaki di kota
export const ORANGK=()=>{const jas={celana:'chino',wCelana:'#22252e',sepatu:'bot',wSepatu:'#15161a'},K=(...L)=>L,U1=[K('Selamat datang di Kota SOSMED!','Kotanya besar sekali.','Ada 50 Warung Sosmed di sini, dan yang papannya kuning masih cari pemilik.'),K('Mau buka usaha?','Mau, caranya gimana?','Datangi toko berpapan kuning, lalu tekan Lihat toko.'),K('Lokasi terbaik itu di Jalan Pengusaha.','Kenapa, Pak?','Semua orang yang turun dari jembatan lewat situ.')];
 return[
 {n:'Pak Surya',g:'Pengusaha',jk:'cowo',b:L('klimis','#1f1512','jaket','#22252e',jas),p:[176.5,41.2,-PI/2],kata:U1},
 {n:'Bu Ratna',g:'Pengusaha',jk:'cewe',b:L('bob','#1f1512','blus','#ffffff',jas),rute:[[186,41.3],[219,41.3]],kata:U1},
 {n:'Koh Alvin',g:'Pengusaha',jk:'cowo',b:L('low_taper','#1f1512','blus','#4f8fd6',jas),rute:[[232,51.7],[263,51.7]],kata:U1},
 {n:'Bu Hajah Lilis',g:'Pengusaha',jk:'cewe',b:L('hijab_pashmina','#1f1512','gamis','#7a4fd0',{...jas,wHijab:'#ece4d8'}),rute:[[232,41.3],[263,41.3]],kata:U1},
 {n:'Mas Rendi',g:'Pegawai',jk:'cowo',b:L('crop','#1f1512','blus','#ffffff',jas),rute:[[186,51.7],[219,51.7]],kata:U1},
 {n:'Mbak Dewi',g:'Pegawai',jk:'cewe',b:L('lurus','#4a2a18','blus','#d7261e',{...jas,celana:'bawah'}),rute:[[186,12.2],[219,12.2]],kata:U1},
 {n:'Pak Hendra',g:'Investor',jk:'cowo',b:L('klimis','#b9b0a4','jaket','#5a4a3a',jas),p:[274.6,50.6,-PI/2],kata:U1},
 {n:'Mbak Nita',g:'Turis',jk:'cewe',b:L('kuncir','#8a4f28','kaos','#ffd028',{celana:'pendek',wCelana:'#4f8fd6'}),rute:[[205,-19.5],[250,-19.5]],kata:U1},
 {n:'Mas Bimo',g:'Turis',jk:'cowo',b:L('ikal','#1f1512','kaos','#39b7a5',{celana:'pendek',wCelana:'#c9a878',sepatu:'sandal'}),rute:[[294,20],[294,75]],kata:U1}]};

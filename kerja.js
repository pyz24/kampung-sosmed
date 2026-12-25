// Alat kerja yang dipegang dan gerakan kerjanya: tanam, siram, panen sawit, sabit padi, senter ronda, serah pesanan.
import {T,Tumpuk,TANAHLIAT,KILAP,bola,tabung,donat,kotakB,kapsul} from './alat.js?v=b1835528';
import {bibitSawit,buatKol} from './desa.js?v=b1835528';
const PI=Math.PI,halus=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},naikTurun=(t,a,b,c,d)=>halus((t-a)/(b-a))*(1-halus((t-c)/(d-c))),buat=(f,b=TANAHLIAT)=>{const t=new Tumpuk;f(t);return t.jadi(b)},G=(...m)=>{const g=new T.Group;g.add(...m);g.visible=false;g.rotation.order='YXZ';return g};
// d: lama gerakan, j: jarak berdiri dari sasaran, x: saat hasilnya terjadi
export const GERAK={tanam:{d:2.3,j:.72,x:1.3,n:'Tanam bibit'},pupuk:{d:2.6,j:1.0,x:1.9,n:'Tebar pupuk'},siram:{d:3,j:1.12,x:2.5,n:'Siram bibit'},panen:{d:3.1,j:1.42,x:1.5,n:'Panen tandan'},kol:{d:1.9,j:.72,x:1.15,n:'Potong kol'},padi:{d:1.9,j:.72,x:1.15,n:'Sabit padi'},muat:{d:1.9,j:.85,x:1.05,n:'Muat ke gerobak'},ronda:{d:2,x:1.8,n:'Periksa sekitar'},antar:{d:1.8,j:.98,x:.9,n:'Serahkan pesanan'}};
const TANDAN=buat(t=>{t.isi(bola(12,9),'#8f2415',{s:[.2,.24,.2]});for(let j=0;j<16;j++){const b=j*2.4,h=1-j/7.5,r=.19*Math.sqrt(Math.max(.1,1-h*h*.8));t.isi(bola(7,5),j%2?'#e8541e':'#c9331a',{p:[Math.cos(b)*r,h*.2,Math.sin(b)*r],s:.075})}t.isi(tabung(.03,.045,.16,8),'#c9b46a',{p:[0,.28,0]})});
const A=new T.Vector3,B=new T.Vector3,M=new T.Matrix4,Q=new T.Quaternion,V=new T.Vector3,NOL=new T.Vector3(0,0,0),N=46;
export class Kerja{
 // bantu: alat milik buruh tani, bentuknya memakai yang sudah dibuat
 constructor(D,bantu=false){this.D=D;this.a=null;this.jatuh=[];this.bantu=bantu;this.nb=0;
  if(bantu&&Kerja.induk){this.alat={};for(const i of['tanam','siram','panen','padi','pegangkol','pupuk','ikat'])D.add(this.alat[i]=Kerja.induk.alat[i].clone())}else{
  const bibit=bibitSawit();bibit.scale.setScalar(.62);bibit.position.y=.02;
  this.alat={
   tanam:G(bibit,buat(t=>{t.isi(tabung(.115,.095,.2,16),'#22252e');t.isi(tabung(.105,.105,.02,16),'#5b3a22',{p:[0,.1,0]})})),
   siram:G(buat(t=>{t.isi(tabung(.125,.14,.23,22),'#1f8a5a',{p:[0,-.27,0]});t.isi(donat(.128,.012),'#176b46',{p:[0,-.155,0],r:[PI/2,0,0]});t.isi(donat(.14,.012),'#176b46',{p:[0,-.382,0],r:[PI/2,0,0]});t.isi(tabung(.12,.12,.01,20),'#7cc4ea',{p:[0,-.165,0]});t.isi(donat(.115,.014,PI),'#176b46',{p:[0,-.12,0],r:[0,PI/2,0]});t.isi(tabung(.02,.034,.36,12),'#1f8a5a',{p:[0,-.225,.255],r:[.95,0,0]});t.isi(tabung(.062,.026,.05,16),'#ffd028',{p:[0,-.112,.415],r:[.95,0,0]})},KILAP)),
   panen:G(buat(t=>{t.isi(tabung(.017,.02,2.1,10),'#c9a35c',{p:[0,.25,0]});for(const y of[-.6,-.1,.4,.9])t.isi(tabung(.023,.023,.025,10),'#a27c3c',{p:[0,y,0]});t.isi(tabung(.026,.026,.14,10),'#3a4254',{p:[0,1.24,0]})}),buat(t=>{for(let i=0;i<9;i++){const u=i/8,a=-.15+u*2.35;t.isi(kotakB(.012,.075,.055-u*.03,.003),'#cfd6de',{p:[0,1.3+Math.sin(a)*.17,.17-Math.cos(a)*.17],r:[-a,0,0]})}},KILAP)),
   pupuk:G(buat(t=>{t.isi(tabung(.14,.11,.2,18),'#2f7f97',{p:[0,-.16,0]});t.isi(tabung(.125,.125,.02,18),'#f2ead2',{p:[0,-.07,0]});t.isi(donat(.125,.01,PI),'#c9ccd0',{p:[0,-.06,0]})},KILAP)),
   padi:G(buat(t=>{t.isi(tabung(.016,.02,.17,10),'#8a5429');t.isi(tabung(.02,.02,.03,10),'#3a4254',{p:[0,.09,0]})}),buat(t=>{for(let i=0;i<9;i++){const u=i/8,a=u*2.7;t.isi(kotakB(.008,.05,.04-u*.024,.002),'#cfd6de',{p:[0,.1+Math.sin(a)*.12,.12-Math.cos(a)*.12],r:[-a,0,0]})}},KILAP)),
   pegangkol:G(buatKol()),
   ronda:G(buat(t=>{t.isi(tabung(.02,.02,.15,14),'#22252e',{r:[PI/2,0,0]});t.isi(tabung(.036,.022,.05,16),'#22252e',{p:[0,0,.095],r:[PI/2,0,0]});t.isi(tabung(.031,.031,.006,16),'#fff6c9',{p:[0,0,.121],r:[PI/2,0,0]})},KILAP)),
   ikat:G(buat(t=>{for(let i=0;i<14;i++){const a=i*2.4,k=.012*Math.sqrt(i);t.isi(tabung(.006,.009,.52,5),'#d9b13f',{p:[Math.cos(a)*k,0,Math.sin(a)*k],r:[Math.sin(a)*.12,0,-Math.cos(a)*.12]});t.isi(bola(7,5),'#f0cf5c',{p:[Math.cos(a)*(k+.04),.27,Math.sin(a)*(k+.04)],s:[.022,.06,.022]})}t.isi(tabung(.055,.055,.05,12),'#c0392b')}))};
  this.sinar=new T.Mesh(new T.ConeGeometry(.75,3.4,24,1,true).translate(0,-1.7,0).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#ffe9a0',transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide,fog:false,blending:T.AdditiveBlending}));this.sinar.position.z=.12;this.alat.ronda.add(this.sinar);for(const i in this.alat)D.add(this.alat[i]);if(!bantu)Kerja.induk=this}
  this.air=new T.InstancedMesh(new T.SphereGeometry(1,6,5),new T.MeshStandardMaterial({color:'#6fc6f5',roughness:.1,transparent:true,opacity:.85,emissive:'#2a7fb8',emissiveIntensity:.25}),N);this.air.visible=false;this.air.frustumCulled=false;D.add(this.air);this.basah=[];this.tandan=[];this.pose=k=>this.atur(k);
  for(let i=0;i<(bantu?1:12);i++){const m=new T.Mesh(new T.CircleGeometry(.4,24).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#2b1a0e',roughness:.35,transparent:true,opacity:.7,depthWrite:false}));m.visible=false;D.add(m);this.basah.push(m)}
  for(let i=0;i<(bantu?3:18);i++){const m=TANDAN.clone();m.visible=false;D.add(m);this.tandan.push(m)}}
 get aktif(){return !!this.a}
 hentikan(){if(!this.a&&!this.wujud)return;this.a=null;this.air.visible=false;this.wujud='';for(const i in this.alat)this.alat[i].visible=false}
 // sasaran [x,z], ke nomor lubang, hasil(): saat pekerjaannya jadi, selesai(): saat gerakannya habis
 mulai(id,s,sasaran,ke,hasil,selesai){const g=GERAK[id],q=s.root.position;let dx=q.x-sasaran[0],dz=q.z-sasaran[1],l=Math.hypot(dx,dz);if(l<.25){dx=-Math.sin(s.root.rotation.y);dz=-Math.cos(s.root.rotation.y);l=1}dx/=l;dz/=l;s.joget=s.lambai=0;s.aksi=null;const j=g.j??Math.max(l,.6);
  this.a={id,g,s,t:0,ke,hasil,selesai,ry:g.j||l>.6?Math.atan2(-dx,-dz):s.root.rotation.y,dari:[q.x,q.z],tuju:g.j?[sasaran[0]+dx*j,sasaran[1]+dz*j]:[q.x,q.z],sasaran,jadi:false};
  this.a.sisi=1;const nb=this.nb++,Y=q.y;this.a.b=this.basah[nb%this.basah.length];this.a.b.visible=false;this.a.b.position.set(sasaran[0],Y+.05+(id==='siram'?.02:0),sasaran[1]);
  if(id==='panen')for(let i=0;i<3;i++){const m=this.tandan[(nb*3+i)%this.tandan.length],b=this.a.ry+PI+[0,1.15,-1.15][i];m.visible=true;m.scale.setScalar(.92);m.rotation.set(0,b,0);m.position.set(sasaran[0]+Math.sin(b)*.42,3.35,sasaran[1]+Math.cos(b)*.42);this.jatuh.push({m,t:-(g.x+i*.28),v:0,b})}}
 bersih(){for(const m of this.tandan)m.visible=false;for(const m of this.basah)m.visible=false;this.jatuh.length=0;this.a=null;this.air.visible=false}
 // k(tulang,x,y,z): pose membawa alat, lalu pose kerja menimpanya
 atur(k){const w=this.wujud,a=this.a,L=(s,x,y,z,b,c,j=.75)=>{const m=s==='R'?1:-1;k('lenganA'+s,x,y*m,z*m);k('lenganB'+s,b,0,c*m);k('jari'+s,0,0,j*m)},jongkok=u=>{k('pahaL',-1.15*u);k('betisL',1.75*u);k('kakiL',-.6*u);k('pahaR',-.85*u);k('betisR',1.65*u);k('kakiR',-.75*u)};
  if(!w)return;const t=a?a.t:0;
  if(w==='tanam'){const u=a?naikTurun(t,.3,.95,1.55,2.1):0;for(const s of'LR')L(s,-.42-.32*u,0,.04,-1.12+.75*u,.2,.4);if(a){jongkok(u);k('perut',.42*u);k('dada',.22*u);k('kepala',.12*u);this.turun=.26*u}}
  else if(w==='siram'){const u=a?naikTurun(t,.2,.7,2.45,2.85):0;L('R',-.12-.72*u,.12,-.04,-.28-.3*u,.05,1.1);if(a){L('L',-.55*u,.35*u,.05,-.95*u-.1,.35*u);k('perut',.12*u);k('kepala',.26*u)}}
  else if(w==='pupuk'){const u=a?naikTurun(t,.15,.5,2.1,2.5):0,g=Math.sin(t*5.2);L('L',-.35-.2*u,.1,.02,-1.0,.25,.9);if(a){L('R',-.55*u-.35*u*Math.max(0,g),.35*g*u,-.25*u,-.55*u,.05,.5);k('dada',.08*u,-.22*g*u);k('kepala',.22*u)}}
  else if(w==='panen'){const u=a?naikTurun(t,.1,.65,1.95,2.5):0,g=a&&t>.7&&t<1.6?Math.sin(t*19)*.1:0;L('R',-.42-.62*u+g,.15,-.12,-1.12+.35*u,.12,1.1);if(a){L('L',-1.28*u+g,.42*u,.05,-.62*u,.3*u,1.1);k('kepala',-.3*u);k('dada',-.08*u)}}
  else if(w==='padi'){const u=a?naikTurun(t,.15,.5,1.25,1.7):0,g=a&&t>.5&&t<1.2?Math.sin((t-.5)*9):0;L('R',-.3-.55*u,.1+.35*g*u,-.08,-.75+.35*u,.1+.3*g*u,1.1);if(a){L('L',-.85*u,.3*u,.02,-.5*u,.2*u,1);jongkok(u*.62);k('perut',.5*u);k('dada',.25*u,.18*g*u);this.turun=.12*u}}
  else if(w==='muat'){if(a){const u=naikTurun(t,.1,.5,.85,1.35),v=naikTurun(t,.8,1.15,1.45,1.8);for(const s of'LR')L(s,-.55*u-.75*v,.05,.02,-.35*u-.75*v,.15,.7);jongkok(u*.7);k('perut',.62*u);k('dada',.28*u);this.turun=.12*u}}
  else if(w==='ronda'){const g=a?Math.sin(t*3.4)*.55*naikTurun(t,.1,.4,1.6,1.9):0;L('R',-.62,.05-g*.5,-.05,-.78,.05,1.1);if(a){k('dada',0,g*.5);k('kepala',0,g*.8)}}
  else if(w==='antar'&&a){const u=naikTurun(t,.15,.6,1,1.4);for(const s of'LR')L(s,-.42-.62*u,0,.04,-1.12+.85*u,.2,.4);k('perut',.12*u);k('kepala',.1*u)}}
 // w: alat yang sedang dibawa ('' kalau tidak ada). Dipanggil sesudah tokoh bergerak
 gerak(dt,wkt,s,w,tampak){const a=this.a;this.wujud=w;this.turun=0;if(w&&s.pose!==this.pose&&!s.pose)s.pose=this.pose;else if(!w&&s.pose===this.pose)s.pose=null;
  if(a){a.t+=dt;const u=halus(a.t/.35),q=s.root.position;q.x=a.dari[0]+(a.tuju[0]-a.dari[0])*u;q.z=a.dari[1]+(a.tuju[1]-a.dari[1])*u;const e=a.ry-s.root.rotation.y;s.root.rotation.y+=Math.atan2(Math.sin(e),Math.cos(e))*Math.min(1,dt*12)}
  for(const i in this.alat)this.alat[i].visible=false;const ry=s.root.rotation.y,t=a?a.t:0,g=this.alat[w];
  if(a&&w){const y=w==='tanam'?.27*naikTurun(t,.3,.95,1.55,2.1):w==='padi'?.13*naikTurun(t,.15,.5,1.25,1.7):0;s.badan.position.y-=y*Math.min(1,dt*14)}
  if(g&&tampak){s.root.updateMatrixWorld(true);const p=(sisi,v)=>{s.b['lenganB'+sisi].getWorldPosition(A);s.b['tangan'+sisi].getWorldPosition(v);return v.add(A.subVectors(v,A).normalize().multiplyScalar(.085))};p('R',B);g.position.copy(B);g.rotation.set(0,ry,0);g.visible=true;
   if(w==='tanam'){p('L',V);g.position.lerp(V,.5);g.position.y+=.04;if(a){const u=halus((t-.75)/.5);g.position.x+=(a.sasaran[0]-g.position.x)*u;g.position.z+=(a.sasaran[1]-g.position.z)*u;g.position.y+=(.12-g.position.y)*u;g.visible=!a.jadi}}
   if(w==='siram')g.rotation.x=a?.72*naikTurun(t,.35,.8,2.35,2.8):Math.sin(wkt*5)*.04;
   if(w==='tanam')g.scale.setScalar(this.kecil?.55:1);if(w==='pupuk'){p('L',g.position);g.position.y+=.02}
   if(w==='panen'){g.scale.y=1.42;const u=a?naikTurun(t,.1,.65,1.95,2.5):0;g.rotation.x=.1+.45*u;if(a&&t>.7&&t<1.6)g.position.y+=Math.sin(t*19)*.05}
   if(w==='padi'){g.rotation.x=a?1.25*naikTurun(t,.15,.45,1.25,1.7):.35;if(a&&a.jadi){const i=this.alat[a.id==='kol'?'pegangkol':'ikat'];p('L',i.position);if(a.id==='kol')i.scale.setScalar(.8);i.rotation.set(.5,ry,0);i.visible=t<1.85}}
   if(w==='ronda'){g.rotation.x=.1;g.rotation.y=ry+(a?Math.sin(t*3.4)*.4*naikTurun(t,.1,.4,1.6,1.9):0);this.sinar.material.opacity=a?.2:.12}
   // air mengalir dari corong ke bibit
   const pp=w==='pupuk',alir=a&&(w==='siram'&&t>.75&&t<2.55||pp&&t>.45&&t<2.2);if(alir&&this.air.pp!==pp){this.air.pp=pp;this.air.material.color.set(pp?'#f7efd8':'#6fc6f5');this.air.material.emissiveIntensity=pp?0:.25}this.air.visible=!!alir;if(alir){g.updateMatrixWorld(true);if(pp)p('R',A);else A.set(0,-.1,.44).applyMatrix4(g.matrixWorld);const[X,Z]=a.sasaran,y0=s.root.position.y+.14,lb=pp?6:1;for(let i=0;i<N;i++){const f=(wkt*2.1+i/N)%1,m=i*2.4,r=(.05+.1*(i%5)/4)*lb,ada=t-.75>f*.45&&2.55-t>(1-f)*.12;V.set(A.x+Math.cos(m)*.03+(X+Math.cos(m)*r-A.x)*f,A.y+(y0-A.y)*f*f+.1*f*(1-f),A.z+Math.sin(m)*.03+(Z+Math.sin(m)*r-A.z)*f);M.compose(V,Q.identity(),ada?pp?B.set(.012,.012,.012):B.set(.015,.04,.015):NOL);this.air.setMatrixAt(i,M)}this.air.instanceMatrix.needsUpdate=true;const b=a.b;if(b&&w==='siram'){b.visible=true;b.scale.setScalar(Math.max(.05,halus((t-.95)/1.3)))}}}else this.air.visible=false;
  // tandan jatuh dan memantul
  for(let i=this.jatuh.length-1;i>=0;i--){const j=this.jatuh[i];j.t+=dt;if(j.t<0)continue;j.v-=13*dt;const q=j.m.position;q.y+=j.v*dt;if(!j.diam){q.x+=Math.sin(j.b)*dt*.75;q.z+=Math.cos(j.b)*dt*.75;j.m.rotation.x+=dt*2.2}if(q.y<.2){q.y=.2;if(j.v>-1.6){this.jatuh.splice(i,1)}else{j.v*=-.32;if(j.lagi)j.diam=1;j.lagi=1}}}
  if(a){if(!a.jadi&&a.t>=a.g.x){a.jadi=true;a.hasil()}if(a.t>=a.g.d){this.a=null;this.air.visible=false;a.selesai()}}}
 buang(){this.hentikan();for(const m of[...Object.values(this.alat),...this.basah,...this.tandan,this.air])this.D.remove(m)}
 kamera(tp,tl,pt){const a=this.a,j=(pt?3.6:2.8)*(a.id==='panen'?1.25:1),x=Math.cos(a.ry)*a.sisi,z=-Math.sin(a.ry)*a.sisi,[X,Z]=a.sasaran,q=a.s.root.position,dekat=a.g.j?.5:0,mx=q.x+(X-q.x)*dekat,mz=q.z+(Z-q.z)*dekat,m=a.id==='panen'?1.4:.95;if(this.atas){tp.set(mx+x*1.5,q.y+3.3,mz+z*1.5);tl.set(mx,q.y+.8,mz);return}tp.set(mx+x*j-Math.sin(a.ry)*.9,a.id==='panen'?.95:m+.35,mz+z*j-Math.cos(a.ry)*.9);if(Z>40&&a.id==='padi'){tp.x=mx+x*j*.62;tp.z=Math.max(tp.z,Z+j*.85)}tl.set(mx,m+(pt?.02:-.02),mz);const y=q.y>.6?q.y:0;tp.y+=y;tl.y+=y}
}

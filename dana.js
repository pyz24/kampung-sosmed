// Dana Desa: kas bersama di server, papan di kantor desa, dan bangunan yang dibiayainya.
import {T,Tumpuk,TANAHLIAT,KILAP,bola,tabung,donat,kotakB,putar} from './alat.js?v=eca69b2c';
import {halangan,LAMPU,lampu} from './desa.js?v=eca69b2c';
import {JALUR,titikJalan,jarakGaris,hijauT} from './denah.js?v=eca69b2c';
const PI=Math.PI;
export const PROYEK={jalan:{n:'Perbaikan jalan',h:1500000,d:'Paku pantul kuning di garis tengah semua jalan kampung.'},lampu:{n:'Lampu jalan tambahan',h:2000000,d:'Tujuh lampu di jalan yang masih gelap.'},air:{n:'Menara air bersih',h:2500000,d:'Dibangun di barat laut alun-alun, dekat kebun sawit.',k:[-38,-30]},bermain:{n:'Taman bermain',h:3000000,d:'Perosotan dan ayunan di timur alun-alun, dekat Kafe.',k:[30.5,-17]}};
export const PAPAN=[-2.6,-46.4];
// paku pantul kuning di antara garis tengah jalan
const paku=()=>{const t=new Tumpuk;for(const j of JALUR)if(j.g&&!j.bs)for(const[x,z,r]of titikJalan(j.p,6,3.05)){if(JALUR.some(k=>k!==j&&jarakGaris(k.p,x,z)<k.w/2+1))continue;t.isi(kotakB(.11,.03,.11,.012),'#ffd028',{p:[x,.03+hijauT(x,z),z],r:[0,r,0]})}return t.jadi(TANAHLIAT,false)};
const TIANG=[[-43,-3.6,.8],[9,51.5,0],[15.6,72,3.14],[8.6,-51.4,.8],[29.4,-60.4,.8],[49.2,34.6,0],[49.2,58,0]];
const menaraAir=(X,Z)=>{const t=new Tumpuk;t.dalam(X,0,Z,.4,()=>{t.isi(kotakB(3.6,.2,3.6,.06),'#d9d3c4',{p:[0,.08,0]});for(const a of[-1,1])for(const b of[-1,1])t.isi(tabung(.09,.12,4.6,10),'#3a4254',{p:[a*1.05,2.4,b*1.05]});for(const y of[1.5,3.1])for(const a of[-1,1]){t.isi(kotakB(2.2,.09,.09,.02),'#3a4254',{p:[0,y,a*1.05]});t.isi(kotakB(.09,.09,2.2,.02),'#3a4254',{p:[a*1.05,y,0]})}t.isi(tabung(1.7,1.7,.12,28),'#d9d3c4',{p:[0,4.7,0]});t.isi(tabung(1.4,1.4,1.9,32),'#1450d2',{p:[0,5.7,0]});for(const y of[5.1,5.7,6.3])t.isi(donat(1.41,.04),'#ffffff',{p:[0,y,0],r:[PI/2,0,0]});t.isi(tabung(.12,1.55,.6,28),'#ffd028',{p:[0,6.95,0]});t.isi(tabung(.07,.07,4.6,10),'#6fb7e8',{p:[0,2.4,0]});t.isi(kotakB(1.3,.6,.7,.06),'#8fc9ec',{p:[0,.45,2.05]});t.isi(kotakB(1.1,.04,.5,.01),'#5db4e6',{p:[0,.75,2.05]});t.isi(tabung(.03,.03,.5,8),'#9aa3b0',{p:[0,1,1.75]});t.isi(tabung(.025,.025,.3,8),'#9aa3b0',{p:[0,1.22,1.88],r:[PI/2,0,0]})});return t.jadi(TANAHLIAT)};
const tamanBermain=(X,Z)=>{const t=new Tumpuk,g=new T.Group;t.dalam(X,0,Z,PI,()=>{t.isi(tabung(4.5,4.6,.08,40),'#f0d9a4',{p:[0,.03,0]});for(let i=0;i<20;i++){const a=i/20*PI*2;t.isi(tabung(.22,.22,.24,12),['#d7261e','#ffd028','#1450d2','#39b7a5'][i%4],{p:[Math.cos(a)*4.5,.12,Math.sin(a)*4.5]})}
  // perosotan
  for(const a of[-1,1])for(const b of[-1,1])t.isi(tabung(.07,.08,2.7,10),'#1450d2',{p:[-2+a*.55,1.35,-1.2+b*.55]});t.isi(kotakB(1.3,.12,1.3,.04),'#ffd028',{p:[-2,1.55,-1.2]});for(let i=0;i<5;i++)t.isi(tabung(.035,.035,1.1,8),'#ffffff',{p:[-2,.3+i*.28,-1.85-(4-i)*.09],r:[0,0,PI/2]});t.isi(tabung(.05,1.05,.7,4),'#d7261e',{p:[-2,3.05,-1.2],r:[0,PI/4,0]});const u=Math.atan2(1.4,2.2);t.isi(kotakB(.8,.07,2.7,.03),'#39b7a5',{p:[-2,.86,.48],r:[u,0,0]});for(const a of[-1,1])t.isi(kotakB(.08,.24,2.7,.03),'#ffd028',{p:[-2+a*.42,.96,.48],r:[u,0,0]});t.isi(kotakB(.8,.07,.6,.03),'#39b7a5',{p:[-2,.2,1.8]});
  // rangka ayunan
  for(const a of[-1.5,1.5])for(const b of[-1,1])t.isi(tabung(.06,.07,2.75,10),'#d7261e',{p:[1.9+a,1.3,b*.5],r:[-b*.37,0,0]});t.isi(tabung(.06,.06,3.2,10),'#d7261e',{p:[1.9,2.58,0],r:[0,0,PI/2]})});g.add(t.jadi(TANAHLIAT));
 const ay=[-.7,.7].map((a,i)=>{const s=new Tumpuk;for(const b of[-.24,.24])s.isi(tabung(.012,.012,1.9,6),'#3a4254',{p:[b,-.95,0]});s.isi(kotakB(.6,.06,.28,.02),i?'#ffd028':'#1450d2',{p:[0,-1.92,0]});const m=s.jadi(TANAHLIAT);m.position.set(X-1.9-a,2.55,Z);g.add(m);return m});g.userData.ay=ay;return g};
const rp=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
export class Dana{
 constructor(D,cahaya){Object.assign(this,{D,cahaya,d:null,jadi:{}});
  const c=this.c=document.createElement('canvas');c.width=768;c.height=448;this.peta=new T.CanvasTexture(c);this.peta.colorSpace=T.SRGBColorSpace;this.peta.anisotropy=8;const[x,z]=PAPAN,t=new Tumpuk;for(const s of[-1.35,1.35])t.isi(tabung(.07,.08,2.6,12),'#7a4a2a',{p:[x+s,1.3,z]});t.isi(kotakB(3,1.8,.1,.04),'#6b3d20',{p:[x,1.75,z]});t.isi(kotakB(3.3,.14,.5,.04),'#d8693f',{p:[x,2.72,z]});D.add(t.jadi(TANAHLIAT));const m=new T.Mesh(new T.PlaneGeometry(2.8,1.63),new T.MeshStandardMaterial({map:this.peta,roughness:.7}));m.position.set(x,1.75,z+.056);D.add(m);halangan.push({x,z,w:1.5,d:.15,ry:0});this.tulis()}
 tulis(){const x=this.c.getContext('2d'),d=this.d;x.fillStyle='#fffaf0';x.fillRect(0,0,768,448);x.fillStyle='#1450d2';x.fillRect(0,0,768,104);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='62px Anton, Impact, sans-serif';x.fillText('DANA KAMPUNG',384,56);x.fillStyle='#0e1a33';x.font=`${d&&d.saldo>=1e8?84:104}px Anton, Impact, sans-serif`;x.fillText(d?rp(d.saldo):'Rp…',384,206);x.font='700 32px "DM Sans", sans-serif';x.fillStyle='#56617a';x.fillText(d?`Total pemasukan ${rp(d.masuk)}`:'Dari hasil panen sawit',384,300);x.fillStyle='#1f7a33';x.fillText(d?.bansos&&d.bansos.sisa>0?`Bansos ${rp(d.bansos.jumlah)}, sisa ${d.bansos.sisa} orang`:`${(d?.proyek||[]).length} dari ${Object.keys(PROYEK).length} pembangunan selesai`,384,372);this.peta.needsUpdate=true}
 // d: jawaban server
 pakai(d){if(!d)return;this.d=d;this.tulis();for(const k of d.proyek||[])this.bangun(k)}
 bangun(k){if(this.jadi[k]||!PROYEK[k])return;let m;const p=PROYEK[k].k;if(k==='jalan')m=paku();
  if(k==='lampu'){const t=new Tumpuk,n=LAMPU.length;for(const l of TIANG)lampu(t,...l);m=t.jadi(TANAHLIAT);this.cahaya(LAMPU.slice(n))}
  if(k==='air'){m=menaraAir(...p);halangan.push({x:p[0],z:p[1],r:1.75})}
  if(k==='bermain'){m=tamanBermain(...p);halangan.push({x:p[0]+2,z:p[1]+1.2,r:.95},{x:p[0]-.4,z:p[1],r:.3},{x:p[0]-3.4,z:p[1],r:.3})}
  this.jadi[k]=m;this.D.add(m)}
 gerak(wkt){this.jadi.bermain?.userData.ay.forEach((m,i)=>m.rotation.x=Math.sin(wkt*1.6+i*1.3)*.22)}
}

// Belanja di Ruko Menara SOSMED: barang rinci di rak, diambil sendiri, lalu dipindai kasir lantai 1. Cara bayarnya sama dengan Warung Sosmed
import {T,RINGAN,IRIT,Tumpuk,kotak} from './alat.js?v=ce12da5c';
import {muatBenda,bentukBenda} from './boga.js?v=ce12da5c';
import {lembarT} from './jalankota.js?v=ce12da5c';
import {BARANG,BANYAK,UK,HAMPA,satu,gambarRak,bahanBarang,terang,DalamRuko} from './ruko.js?v=ce12da5c';
import {Toko} from './toko.js?v=ce12da5c';
import {X,Z,D,F,R1,R2} from './menara.js?v=ce12da5c';
const PI=Math.PI,KASIR=[-2.8,0],LAMA=[[0,1,2,3,4,5],[3,4,5,6,7,8],[12,13,14,15,16,17],[17,16,15,14,13,12],[18,19,20,21,22,23],[8,9,10,11,2,0],[6,7,4,5,1,8],[24,25,26,27,28,29]];
// satu sisi pajangan: f lantai, x tengahnya, z papan, s arah muka, w lebar, H tinggi papan, L barang dari kiri ke kanan, dz jarak tepi depan, p ada papan punggung
const SISI=[];
R1.forEach((z,i)=>{for(const s of[-1,1])SISI.push({f:0,x:0,z:z-Z,s,w:6.06,H:[0,1,2,3].map(e=>.155+e*.40),L:s>0?LAMA[i]:[...LAMA[i]].reverse(),dz:.44,p:1})});
for(let i=0;i<4;i++)SISI.push({f:0,x:-4.4+i*2.93,z:-D+.68,s:1,w:2.6,H:[0,1,2,3].map(e=>.315+e*.48),L:[[12,13,14],[15,16,17],[13,17,12],[16,14,15]][i],dz:.48,p:1});
R2.forEach((z,i)=>{if(i%2)return;for(const e of[-1,1]){const q=[[30,31,35],[32,33,30],[24,26,27],[25,28,29],[33,35,31],[31,32,30],[29,24,25],[27,28,26]][i+(e>0?1:0)];for(const s of[-1,1])SISI.push({f:1,x:e*2,z:z-Z,s,w:2.76,H:[.835],L:s>0?q:[...q].reverse(),dz:.60})}});
// titik ambil: [lantai, x, z, barang, arah muka]
const AMBIL=SISI.flatMap(q=>q.L.map((b,i)=>[q.f,q.x+(-q.w/2+(i+.5)*q.w/q.L.length)*q.s,q.z+q.s*q.dz,b,q.s]));
R2.forEach((z,i)=>{if(i%2)for(const e of[-1,1])for(const u of[-.7,.7])for(const s of[-1,1])AMBIL.push([1,e*2+u,z-Z+s*.3,34,s])});
class Pajang extends DalamRuko{
 siap(){if(this.C)return;const M=this.M=terang({vertexColors:true});this.tangan(M);const u=IRIT?512:RINGAN?704:1024;this.C=[0,1,2].map(n=>{const c=document.createElement('canvas');c.width=c.height=u;gambarRak(c,BARANG.slice(n*12,n*12+12).map((b,i)=>[n*12+i,b[1]]),this.rp);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=RINGAN?2:6;return terang({map:t})})}
 muka(r){const i=r%12,c=i%4,a=i>>2;return[this.C[r/12|0],c/4,1-(a+1)*.2,(c+1)/4,1-a*.2]}
 harga(r){const i=r%12,c=i%4,a=i>>2;return[c/4,.4-(a+1)*.13333,(c+1)/4,.4-a*.13333]}}
export class Swalayan extends Toko{
 constructor(k){super(k);this.DR=new Pajang(k.D,k.rp);this.D=BARANG.slice(0,36).map((b,i)=>[i,b[1]]);this.contoh=false;this.v=0;this.f=-1;this.t=0;this.kunciG=''}
 // meja kasir menara letaknya sama dengan meja kasir Warung Sosmed, hanya digeser
 asal(){return[X-5.55,Z-2.55,F[0]]}
 kop(){return'<h2>Ruko Menara SOSMED</h2><p>Kota SOSMED, kasir lantai 1<br>Pemilik Pak Afis</p>'}
 bayar(){if(this.kunci)return;const u=this.jumlah();if(u&&this.k.S.uang>=u)this.lunas(u)}
 teks(){const n=this.isiKR();return this.f>=0&&n?`Keranjang ${n} barang, ${this.k.rp(this.jumlah())}. Bayar di kasir lantai 1`:''}
 aksiDalam(L,p,f){const x=p.x-X,z=p.z-Z,k=this.k,n=this.isiKR();if(f===0&&Math.hypot(x-KASIR[0],z-KASIR[1])<1.7){L.push(n?[.4,`Serahkan ${n} barang ke kasir`,()=>this.serahkan()]:[.9,'Kasir',()=>k.kabar('Ambil barangnya dulu dari rak, lalu serahkan ke sini.',3000)]);return}
  let m=1.5,q=null;for(const a of AMBIL){if(a[0]!==f||(z-a[2])*a[4]<-.1)continue;const d=Math.hypot((x-a[1])*1.4,z-a[2]);if(d<m){m=d;q=a}}if(!q)return;const b=q[3],[nm,h]=BARANG[b],j=this.KR[b]||0;if(j<BANYAK)L.push([.5,`Ambil ${nm}, ${k.rp(h)}`,()=>this.ambil(b,1)]);if(j)L.push([.8,`Kembalikan ${nm} (${j})`,()=>this.ambil(b,-1)])}
 ambil(b,n){this.DR.siap();super.ambil(b,n)}
 // ---- isi rak. Yang dekat memakai bentuk rinci, yang jauh cukup kotak berwarna dengan kemasan dan label yang sama
 isiRak(B){this.DR.siap();this.G=[0,1].map(f=>{const g=new T.Group,L=[[],[],[]];g.userData={S:[],N:{}};for(const q of SISI){if(q.f!==f)continue;const t=new Tumpuk,I=[],w=q.w/q.L.length,r=q.s>0?0:PI;
    q.L.forEach((b,i)=>{const[l,h,d]=UK[BARANG[b][3]],e=Math.min(1,.335/h),M=Math.max(1,Math.min(RINGAN?3:5,Math.floor((w-.06)/(l*e+.03)))),bot=!satu(HAMPA,BARANG[b],0,0,0,0),A=L[b/12|0],xb=-q.w/2+(i+.5)*w;
     q.H.forEach((y0,n)=>{const y=F[f]+y0;A.push([X+q.x+xb*q.s,y-.03,Z+q.z+q.s*(q.dz+.014),r,Math.min(.5,w*.62),.09,...this.DR.harga(b)]);const tt=h*e<.13&&!bot?2:1;
      for(let j=0;j<M;j++)for(let v=0;v<tt;v++){const xl=xb+(j-(M-1)/2)*Math.min((w-.08)/M,l*e+.10),zl=q.dz-.05-d*e/2,x=X+q.x+xl*q.s,z=Z+q.z+q.s*zl,yy=y+v*(h*e+.004),fc=satu(HAMPA,BARANG[b],0,0,0,j+n);I.push([b,x,yy,z,r+((j*7+n*3+v)%5-2)*(fc?.02:.14),e]);
       if(fc)A.push([x+Math.sin(r)*(fc[2]*e),yy+fc[1]*e,z+Math.cos(r)*(fc[2]*e),r,fc[3]*e,fc[4]*e,...this.DR.muka(b).slice(1)]);const c=bot?.78:.97;t.isi(kotak(l*e*c,h*e*(bot?.92:.98),d*e*c),BARANG[b][4],{p:[x,yy+h*e*.49,z]})}})});
    const m=t.jadi(this.DR.M,false);g.add(m);g.userData.S.push({q,m,I});for(const a of I)g.userData.N[a[0]]=(g.userData.N[a[0]]||0)+1}
   L.forEach((a,n)=>{if(a.length)g.add(lembarT(a,this.DR.C[n]))});B.I[f].add(g);return g});
  muatBenda('barang').then(()=>{const M=bahanBarang();for(const g of this.G){const U=g.userData;U.R={};for(const b in U.N){const R=bentukBenda('b'+b);if(!R)continue;U.R[b]=R.map(({G})=>{const m=new T.InstancedMesh(G,M,U.N[b]);m.count=0;m.visible=false;m.frustumCulled=false;m.castShadow=m.receiveShadow=false;g.add(m);return m})}}this.rinci=1}).catch(()=>{})}
 gerakM(dt,p,kam,B,f,di,kasir,h){if(!this.G){if(Math.hypot(kam.x-X,Math.max(0,Math.abs(kam.z-Z)-D))<(RINGAN?34:55))this.isiRak(B);else return}
  this.f=di?f:-1;this.F=kasir?{L:[kasir]}:null;if(this.isiKR()&&!di&&!this.P){this.KR={};this.DR.keranjang({},this.D);this.k.kabar('Barang yang belum dibayar dikembalikan ke rak.',2800)}if(di)this.DR.ikut(p,h);if(this.P){if(!di)this.usaiKasir();else this.gerakKasir(dt)}
  if(!this.rinci||(this.t-=dt)>0)return;this.t=.15;const J=IRIT>1?5.4:RINGAN?6.2:11;
  this.G.forEach((g,n)=>{const U=g.userData,A=[];if(f===n)U.S.forEach((s,i)=>{const q=s.q,dz=(kam.z-Z-q.z)*q.s,dx=Math.max(0,Math.abs(kam.x-X-q.x)-q.w/2);if(Math.hypot(dx,dz)<J&&(!q.p||dz>0))A.push(i)});const k=A.join();if(k===U.k)return;U.k=k;U.S.forEach((s,i)=>s.m.visible=!A.includes(i));const C={};for(const i of A)for(const a of U.S[i].I){const R=U.R[a[0]];if(!R){U.S[i].m.visible=true;continue}const c=C[a[0]]=(C[a[0]]??-1)+1;O.position.set(a[1],a[2],a[3]);O.rotation.y=a[4];O.scale.setScalar(a[5]);O.updateMatrix();for(const m of R)m.setMatrixAt(c,O.matrix)}
   for(const b in U.R)for(const m of U.R[b]){m.count=(C[b]??-1)+1;m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}})}
}
const O=new T.Object3D;

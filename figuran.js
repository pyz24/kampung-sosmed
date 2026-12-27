// Warga figuran di kota dan desa: hanya ada saat pemain dekat, lalu dilepas lagi supaya memori HP longgar.
import {T,RINGAN,IRIT} from './alat.js?v=9d35436c';
import {Tokoh,AWAL} from './tokoh.js?v=9d35436c';
const PALING=RINGAN?[10,8,5][IRIT]:16,MASUK=RINGAN?34:52,KELUAR=RINGAN?46:68;
// daftar: {n nama, g peran, jk, b gaya baju, p:[x,z,arah,y], rute:[[x,z],..], joget, duduk, pose, kata:[[..],..], ada():boleh tampil}
const NYANYI=k=>{k('lenganAR',-.7,0,-.12);k('lenganBR',-1.75)};
export class Figuran{
 constructor(D,k,L){Object.assign(this,{D,k,t:0,u:0});this.L=L.map((q,i)=>({...q,i,x:q.p?.[0]??q.rute[0][0],z:q.p?.[1]??q.rute[0][1],o:null}));for(const q of this.L)if(q.rute){q.pj=[];let s=0;for(let i=1;i<q.rute.length;i++){const a=q.rute[i-1],b=q.rute[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);q.pj.push([s,l,a,b]);s+=l}q.jml=s}}
 lepas(q){this.D.remove(q.o.root);q.o.buang();q.o=null;q.l?.remove();q.l=null}
 // selesai menemani: kembali ke tempatnya
 pulang(q){q.ikut=null;q.aksi='';q.x=q.p[0];q.z=q.p[1];if(q.o)this.lepas(q)}
 kosongkan(){for(const q of this.L)if(q.ikut)this.pulang(q);for(const q of this.L)if(q.o)this.lepas(q)}
 gerak(dt,wkt,p,kam){this.t-=dt;if(this.t<=0){this.t=.25;const A=[];for(const q of this.L){q.d=Math.hypot(q.x-p.x,q.z-p.z);if(Math.abs((q.ikut?q.ikut.y:q.p?.[3]||0)-p.y)>2.4)q.d+=14;const y=!q.ada||q.ada();if(q.o&&(q.d>KELUAR||!y))this.lepas(q);else if(y&&q.d<(q.o?KELUAR:MASUK))A.push(q)}if(A.length){A.sort((a,b)=>(a.ikut?-99:a.d-(a.o?3:0))-(b.ikut?-99:b.d-(b.o?3:0)));A.slice(PALING).forEach(q=>q.o&&this.lepas(q));const b=A.slice(0,PALING).find(q=>!q.o);if(b){const o=b.o=new Tokoh(b.jk,{...AWAL[b.jk],...b.b});o.root.position.set(b.x,b.p?.[3]||0,b.z);o.root.rotation.y=b.p?.[2]||0;o.suara=b.jk;if(b.duduk)o.duduk=b.duduk;if(b.pose)o.pose=b.pose;this.D.add(o.root)}}}
  for(const q of this.L){if(q.rute&&(q.o||this.t===.25)){let s=(wkt*1.25+q.i*17)%(q.jml*2),b=1;if(s>q.jml){s=2*q.jml-s;b=-1}const e=q.pj.find(e=>s<=e[0]+e[1])||q.pj.at(-1),u=(s-e[0])/(e[1]||1);q.x=e[2][0]+(e[3][0]-e[2][0])*u;q.z=e[2][1]+(e[3][1]-e[2][1])*u;q.h=Math.atan2(e[3][0]-e[2][0],e[3][1]-e[2][1])+(b<0?Math.PI:0)}
   const o=q.o;if(!o)continue;const r=o.root,d=Math.hypot(p.x-r.position.x,p.z-r.position.z);let laju=0,h=q.p?.[2]||0;if(q.ikut){const w=q.ikut,a=w.x-r.position.x,b=w.z-r.position.z,l=Math.hypot(a,b);h=Math.atan2(a,b);if(l>9){r.position.set(w.x,w.y,w.z)}else if(w.d){r.position.x=w.x;r.position.z=w.z;h=w.r}else if(l>.25&&!q.aksi){const v=Math.min(l,(l>2?5:2.4)*dt);r.position.x+=a/l*v;r.position.z+=b/l*v;laju=l>2?.9:.34}else h=q.aksi==='nyanyi'?w.r+Math.PI*0:Math.atan2(p.x-r.position.x,p.z-r.position.z);r.position.y=w.y;q.x=r.position.x;q.z=r.position.z;o.duduk=w.d?1:0;o.joget=q.aksi==='joget'?4:0;o.pose=q.aksi==='nyanyi'?NYANYI:null}
   else if(this.bicara===q)h=Math.atan2(p.x-r.position.x,p.z-r.position.z);
   if(q.ikut){}else if(q.rute){if(d<1.9||this.bicara===q){h=Math.atan2(p.x-r.position.x,p.z-r.position.z)}else{const a=q.x-r.position.x,b=q.z-r.position.z,l=Math.hypot(a,b);if(l>6)r.position.set(q.x,0,q.z);else if(l>.02){const v=Math.min(l,2.1*dt);r.position.x+=a/l*v;r.position.z+=b/l*v;laju=.34}h=q.h}}
   else if(q.joget&&this.bicara!==q)o.joget=4;else o.joget=0;
   r.rotation.y+=Math.atan2(Math.sin(h-r.rotation.y),Math.cos(h-r.rotation.y))*Math.min(1,dt*6);const j=Math.hypot(kam.x-r.position.x,kam.z-r.position.z);o.jarak(j);o.gerak(dt,laju,wkt+q.i*1.7)}}
 dekat(p,m=2.3){let b=null;for(const q of this.L){if(!q.o||!q.kata)continue;const r=q.o.root.position;if(Math.abs(r.y-p.y)>1.6)continue;const d=Math.hypot(p.x-r.x,p.z-r.z);if(d<m&&(!b||d<b.d))b={d,q}}return b}
 label(taruh,p){for(const q of this.L){if(!q.o||q.sunyi)continue;const r=q.o.root.position,d=Math.hypot(p.x-r.x,p.z-r.z);if(d<9&&Math.abs(r.y-p.y)<2&&(!this.k.sekat||this.k.sekat(r)===this.k.sekat(p))){q.l??=this.k.label('fig'+this.k.id+q.i,q.n,q.g);taruh(q.l,r,r.y+(q.o.duduk?1.6:2.02))}else if(q.l)q.l.style.display='none'}}
 ngobrol(q){const K=q.kata[(q.u=(q.u||0)+1)%q.kata.length];return K.map((t,i)=>[(i+1)%2,t])}
}

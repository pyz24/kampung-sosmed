// Kerumunan: orang terdekat digambar lengkap, sisanya sosok sederhana yang digambar sekaligus. Jadi 100 orang tetap ringan.
import {T,RINGAN,Tumpuk,TANAHLIAT,bola,tabung,kapsul} from './alat.js?v=69e23bdd';
export const PENUH=RINGAN?9:22,JAUHP=RINGAN?34:55;
const M=new T.Matrix4,Q=new T.Quaternion,P=new T.Vector3,S=new T.Vector3(1,1,1),A=new T.Vector3(0,1,0),C=new T.Color,N=128;
const bentuk=f=>{const t=new Tumpuk;f(t);const m=t.jadi(TANAHLIAT,false);m.geometry.deleteAttribute('color');return m.geometry};
export class Ramai{
 constructor(D){const b=[t=>{t.isi(bola(8,6),'#fff',{p:[0,1.60,0],s:[.105,.135,.115]});for(const s of[-1,1])t.isi(bola(5,4),'#fff',{p:[s*.27,.83,.02],s:.05})},t=>{t.isi(kapsul(.15,.32),'#fff',{p:[0,1.20,0],s:[1.12,1,.76]});for(const s of[-1,1])t.isi(tabung(.055,.042,.52,6),'#fff',{p:[s*.235,1.11,0],r:[0,0,s*.13]})},t=>{for(const s of[-1,1])t.isi(tabung(.085,.06,.9,6),'#fff',{p:[s*.088,.45,0]})},t=>t.isi(bola(8,5),'#fff',{p:[0,1.655,-.022],s:[.122,.115,.13]})];
  this.m=b.map(f=>{const m=new T.InstancedMesh(bentuk(f),new T.MeshLambertMaterial(),N);m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);m.count=0;m.visible=false;m.frustumCulled=false;m.castShadow=m.receiveShadow=false;D.add(m);return m});this.t=0;this.L=[]}
 // urutkan yang terdekat dua kali sedetik, lalu tentukan siapa yang digambar lengkap
 gerak(dt,LW,p){this.t-=dt;if(this.t<=0){this.t=.5;this.L=[...LW.values()].map(w=>{const q=w.o.root.position;return[Math.hypot(q.x-p.x,q.z-p.z)-(w.penuh?2.5:0),w]}).sort((a,b)=>a[0]-b[0]);this.L.forEach(([d,w],i)=>{const y=i<PENUH&&d<JAUHP;w.urut=i;if(y&&!w.penuh){w.penuh=true;w.lepas=0;w.o.redup=false;if(!w.o.ku)w.o.dandan(w.gaya)}else if(!y&&w.penuh){w.penuh=false;w.o.redup=true;w.lepas=performance.now()}else if(!y&&w.o.ku&&w.lepas&&performance.now()-w.lepas>20000){w.lepas=0;w.o.lucuti()}})}
  let n=0,warna=false;for(const[,w]of this.L){if(w.penuh&&w.o.jadi||!w.o.root.visible||w.mb||!LW.has(w.id)||n>=N)continue;const q=w.o.root.position,g=w.gaya,j=Math.hypot(q.x-p.x,q.z-p.z);if(j>130)continue;P.set(q.x,q.y+(w.o.laju>.1?Math.abs(Math.sin(w.o.fase||0))*.04:0)-(w.o.duduk?.38:0),q.z);M.compose(P,Q.setFromAxisAngle(A,w.o.root.rotation.y),S);for(const m of this.m)m.setMatrixAt(n,M);
   if(this.m[0].userData['w'+n]!==w.tanda){this.m[0].userData['w'+n]=w.tanda;const h=/^hijab/.test(g.rambut);[g.kulit,g.wBaju,g.baju==='gamis'?g.wBaju:g.wCelana,h?g.wHijab:g.wRambut].forEach((c,i)=>this.m[i].setColorAt(n,C.set(c||'#888')));warna=true}n++}
  for(const m of this.m){m.count=n;m.visible=n>0;if(n)m.instanceMatrix.needsUpdate=true;if(warna)m.instanceColor.needsUpdate=true}}
}

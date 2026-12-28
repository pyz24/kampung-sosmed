// Rincian Desa Gelap dan Kota SOSMED: papan dan seng lapuk, genteng satu per satu, lumut, isi etalase, lis, balkon, dan perabot jalan.
// Berkasnya baru diunduh saat pemain mendekat, dan hanya yang dekat dan terlihat kamera yang digambar
// Kampung SOSMED ikut di sini: rambatan, kotak bunga, lentera, gentong, sepeda, dan pakis.
import {RINGAN,IRIT,T} from './alat.js?v=ce12da5c';
import {muatBenda,bentukBenda,BAHANB,BENING} from './boga.js?v=ce12da5c';
const D={kampung:{x:0,z:0,r:118,L:{}},gelap:{x:-190,z:-68,r:46,L:{}},kota:{x:228,z:46,r:80,L:{}}};
// n: nama bentuk, s: ukuran, w: warna tambahan
export const rinci=(d,n,x,y,z,ry=0,s=1,w=0)=>(D[d].L[n]??=[]).push([x,y,z,ry,s,w]);
const FR=new T.Frustum,BL=new T.Sphere,M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,S=new T.Vector3,C=new T.Color,K=RINGAN?IRIT>1?.36:.55:1;
// jarak gambar tiap benda dalam meter, sebelum dikali K
const JAUH={atap:95,'gubuk-a':75,'gubuk-b':75,'toko-a':42,'toko-b':42,'toko-c':42,lis:95,tandon:120,antena:90,balkon:62,ac:48,pipa:55,mejapayung:62,rumput:34,batulumut:38,'kucing-a':30,'kucing-b':30,papanmenu:40,rambatan:44,kotakbunga:34,lentera:30,tiangkayu:70,gentong:36,onthel:38,pohonpisang:60,pakis:30,batukampung:36,tong:38,bangkubatu:46,mejakopi:26,sajimeja:22,asbak:12,toples:16,termos:16},BAYANG=new Set(IRIT>1?[]:['gubuk-a','gubuk-b','atap','mejapayung','sumur','gerobaksampah','tandon','kayubakar','tiangkayu','pohonpisang','tong','onthel','gentong','bangkubatu']);
export class Detail{
 constructor(A){this.A=A;this.t=0;this.G={}}
 pasang(d){const q=D[d],g=this.G[d]=new T.Group,P=g.userData.P=[];for(const n in q.L){const B=bentukBenda(n);if(!B)continue;const L=q.L[n],m=B.map(({k,G})=>{const e=new T.InstancedMesh(G,k==='k'?BENING:BAHANB,L.length);e.frustumCulled=false;e.count=0;e.receiveShadow=true;e.castShadow=k!=='k'&&BAYANG.has(n);if(k==='k')e.renderOrder=3;if(L.some(a=>a[5])){for(let i=0;i<L.length;i++)e.setColorAt(i,C.set('#ffffff'))}g.add(e);return e}),b=B[0].G.boundingSphere;P.push({m,L,k:'?',t:b.center.y,r:b.radius+(BAYANG.has(n)?2.5:.6),j:(JAUH[n]||46)*K})}this.A.add(g)}
 gerak(p,K){if(this.t-->0)return;this.t=4;FR.setFromProjectionMatrix(M.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse));const k=K.position;for(const d in D){const q=D[d],e=Math.hypot(k.x-q.x,k.z-q.z)-q.r;if(!(d in this.G)){if(e<90){this.G[d]=null;Promise.all([muatBenda('rinci-'+d),muatBenda('rinci-kampung'),muatBenda('sajian')]).then(()=>this.pasang(d)).catch(()=>setTimeout(()=>delete this.G[d],9000))}continue}const g=this.G[d];if(!g)continue;g.visible=e<100;if(!g.visible)continue;
  for(const o of g.userData.P){let h='';o.L.forEach((a,i)=>{const j=Math.hypot(k.x-a[0],k.z-a[2]);BL.center.set(a[0],a[1]+o.t*a[4],a[2]);BL.radius=o.r*a[4];if(j<o.j&&(j<o.r+2||FR.intersectsSphere(BL)))h+=i+','});if(h===o.k)continue;o.k=h;const I=h.split(',').slice(0,-1);for(const m of o.m){m.visible=I.length>0;m.count=I.length;I.forEach((i,u)=>{const a=o.L[i];m.setMatrixAt(u,M.compose(V.set(a[0],a[1],a[2]),Q.setFromEuler(E.set(0,a[3],0)),S.setScalar(a[4])));if(m.instanceColor){C.set(a[5]||'#ffffff');m.setColorAt(u,C.multiply(C))}});m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}}}
}

// Hiasan rinci alun-alun, isi kios, dan pos ronda. Letaknya didaftar saat kampung dibangun, bentuknya menyusul dari benda/alun
import {RINGAN,T,sederhana} from './alat.js?v=eca69b2c';
import {muatBenda,bentukBenda,BAHANB,BENING} from './boga.js?v=eca69b2c';
import {TEMPAT} from './denah.js?v=eca69b2c';
const PI=Math.PI,L={},[PX,PZ]=TEMPAT.pos;
export const hias=(n,x,y,z,ry=0,s=1)=>(L[n]??=[]).push([x,y,z,ry,s]);
export const JAM=[0,-17.6],KENTONGAN=[PX-2.6,PZ+1.6];
const FR=new T.Frustum,BL=new T.Sphere,M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,S=new T.Vector3;
// yang cukup besar untuk punya bayangan sendiri
const BAYANG=new Set(['posronda','bangku','pot','jamtaman','becak','ontel','sampah']),JAUH=RINGAN?48:85;
export class Hias{
 // k: {jam()}
 constructor(D,k){Object.assign(this,{k,g:new T.Group,pos:new T.Group,B:[],ay:0});this.g.visible=this.pos.visible=false;D.add(this.g,this.pos);muatBenda('alun').then(()=>this.pasang()).catch(()=>{})}
 rakit(n,D,v=0){return bentukBenda(n).map(({k,G})=>{const m=new T.InstancedMesh(v?this.tipis(G,v):G,k==='k'?BENING:BAHANB,D.length);m.castShadow=v<2&&k!=='k'&&BAYANG.has(n);m.receiveShadow=true;if(k==='k')m.renderOrder=3;D.forEach((d,i)=>m.setMatrixAt(i,this.letak(d)));m.computeBoundingSphere();return m})}
 // tiga tingkat rincian: dekat, sedang, jauh
 tipis(G,v){const C=G.userData.tp??=[];if((G.index?.count||G.attributes.position.count)<900)return G;return C[v]??=sederhana(G,(RINGAN?[0,.030,.075]:[0,.022,.055])[v])}
 letak([x,y,z,r,s]){return M.compose(V.set(x,y,z),Q.setFromEuler(E.set(0,r,0)),S.setScalar(s))}
 // yang jauh atau di belakang kamera tidak ikut digambar
 pilah(K){FR.setFromProjectionMatrix(M.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse));const k=K.position;for(const q of this.P){let n=0,kunci='';const b1=(RINGAN?9:15)+q.r*.6,b2=(RINGAN?19:32)+q.r;q.D.forEach((d,i)=>{const j=Math.hypot(k.x-d[0],k.z-d[2]);BL.center.set(d[0],d[1]+q.t,d[2]);BL.radius=q.r;if(j<q.j&&(j<q.r+2||FR.intersectsSphere(BL))){const l=q.v[i]||0;q.v[i]=j<b1-(l>0?.8:0)?0:j<b2-(l>1?1.2:0)?1:2;kunci+=q.v[i]+'_'+i+','}});if(kunci===q.k)continue;q.k=kunci;const A=kunci.split(',').slice(0,-1);for(let v=0;v<3;v++){const I=A.filter(a=>+a[0]===v).map(a=>a.slice(2));n=I.length;for(const m of q.m[v]){m.visible=n>0;m.count=n;I.forEach((i,u)=>m.setMatrixAt(u,this.letak(q.D[i])));m.instanceMatrix.needsUpdate=true}}}}
 async pasang(){this.P=[];for(const n in L)if(bentukBenda(n)){const m=[0,1,2].map(v=>this.rakit(n,L[n],v)),b=bentukBenda(n)[0].G.boundingSphere,by=BAYANG.has(n);await new Promise(r=>setTimeout(r,0));if(n==='posronda'){this.pr=m;for(const q of m.flat())this.pos.add(q);continue}for(const q of m.flat()){this.g.add(q);q.frustumCulled=false;q.visible=false}this.P.push({m,v:[],D:L[n],k:'?',t:b.center.y,r:b.radius+(by?2.5:.6),j:JAUH*({setmeja:.42,semangka:.5,sampah:.6,ontel:.7,becak:.8}[n]||(n.startsWith('meja')||n.startsWith('rak')||n.startsWith('gerobak')||n.startsWith('kembang')||n==='pisang'?.72:n==='jamtaman'?1.4:1))})}
  // pemukul kentongan
  this.pm=this.rakit('pemukul',[[0,-.20,0,0,1]])[0];const p=this.pp=new T.Group;p.position.set(PX-1.86,2.42,PZ+1.92);p.rotation.set(.12,0,0);p.add(this.pm);this.pos.add(p);
  // jarum jam taman di empat sisi
  const H=new T.MeshStandardMaterial({color:'#1c2230',roughness:.5}),j=(w,h)=>{const g=new T.BoxGeometry(w,h,.006);g.translate(0,h/2-.02,0);return g};this.jr=[[j(.022,.15),0],[j(.014,.215),1]].map(([g,k])=>{const m=new T.InstancedMesh(g,H,4);m.frustumCulled=false;this.g.add(m);return[m,k]});this.mt=-1;
  // burung merpati di sekeliling air mancur
  const n=RINGAN?7:12;this.bd=this.rakit('merpati',Array(n).fill([0,0,0,0,1]))[0];this.sy=this.rakit('sayap',Array(n*2).fill([0,0,0,0,1]))[0];for(const m of[this.bd,this.sy]){m.frustumCulled=false;m.castShadow=!RINGAN;this.g.add(m)}
  this.B=Array.from({length:n},(_,i)=>{const a=.5+(i%3)*.12+(i/3|0)*PI/2+Math.sin(i*7)*.1,r=6.1+(i*37%10)*.11;return{x:Math.cos(a)*r,z:Math.sin(a)*r,h:i*2.1,f:i*1.7,t:0,u:-1}});this.jadi=1}
 pukul(){this.ay=1.5}
 gerak(dt,w,p,kam,K){if(!this.jadi)return;const d=Math.hypot(kam.x,kam.z),e=Math.hypot(kam.x-PX,kam.z-PZ);this.g.visible=d<JAUH+22;this.pos.visible=e<JAUH;
  if(this.pos.visible){const v=e<(RINGAN?11:17)?0:e<(RINGAN?22:36)?1:2;if(v!==this.pv){this.pv=v;this.pr?.forEach((L,i)=>L.forEach(m=>m.visible=i===v))}this.ay=Math.max(0,this.ay-dt);const t=1.5-this.ay,k=this.ay?Math.max(0,Math.sin(t*PI*4.6)):0;this.pp.position.set(PX-1.86,2.42,PZ+1.92-k*.10);this.pp.rotation.x=.12+k*.42}
  if(!this.g.visible)return;
  if((this.pt=(this.pt||0)-1)<0){this.pt=3;this.pilah(K)}
  const j=this.k.jam(),mt=Math.floor(j*60);if(mt!==this.mt){this.mt=mt;for(const[m,k]of this.jr){const a=-(k?mt%60/60:(j%12)/12)*PI*2;for(let i=0;i<4;i++){const r=i*PI/2;m.setMatrixAt(i,M.makeRotationY(r).multiply(new T.Matrix4().makeTranslation(0,3.21,.352+k*.007)).multiply(new T.Matrix4().makeRotationZ(a)).premultiply(new T.Matrix4().makeTranslation(JAM[0],0,JAM[1])))}m.instanceMatrix.needsUpdate=true}}
  if(d>45){this.bd.visible=this.sy.visible=false;return}this.bd.visible=this.sy.visible=true;
  this.B.forEach((b,i)=>{let y=.03,mk=0,sb=0;if(b.u<0){b.t-=dt;if(b.t<0){b.t=.7+(Math.sin(w*3+i*5)+1)*1.4;b.j=Math.sin(w*7.3+i*3)>.1;b.k=b.h+Math.sin(w*5+i)*1.6;const r=Math.hypot(b.x,b.z);if(r>7.4||r<5.7)b.k=Math.atan2(-b.x*(r>7?1:-1),-b.z*(r>7?1:-1))}
     b.h+=(b.k-b.h)*Math.min(1,dt*4);if(b.j){b.x+=Math.sin(b.h)*dt*.28;b.z+=Math.cos(b.h)*dt*.28;mk=Math.sin(w*13+i)*.06}else mk=Math.max(0,Math.sin(w*5+b.f))*.75;
     if(Math.hypot(p.x-b.x,p.z-b.z)<2.1){const a=Math.atan2(b.z,b.x)+(i%2?1:-1)*(1.2+(i%4)*.35),r=6.0+(i*29%12)*.10;Object.assign(b,{u:0,x0:b.x,z0:b.z,x1:Math.cos(a)*r,z1:Math.sin(a)*r,l:2.6+(i%3)*.4});b.h=Math.atan2(b.x1-b.x,b.z1-b.z)}}
   else{b.u+=dt/b.l;const u=Math.min(1,b.u),s=u*u*(3-2*u);b.x=b.x0+(b.x1-b.x0)*s;b.z=b.z0+(b.z1-b.z0)*s;y=.03+Math.sin(u*PI)*(3.6+(i%3)*.9);sb=1;mk=-.25;if(u>=1){b.u=-1;b.t=.5}}
   // model menghadap +z, sayap kiri dan kanan mengepak saat terbang dan terlipat saat di tanah
   Q.setFromEuler(E.set(mk,b.h,0,'YXZ'));M.compose(V.set(b.x,y,b.z),Q,S.setScalar(1.25));this.bd.setMatrixAt(i,M);for(const q of[0,1]){const N=this.N??=new T.Matrix4,O=this.O??=new T.Matrix4,f=sb?Math.sin(w*26+i)*.95:0;O.makeScale(q?-1:1,1,1);if(sb)N.makeRotationZ(f);else N.makeRotationFromEuler(E.set(0,1.38,-1.25,'ZYX'));N.setPosition(.036,sb?.135:.150,sb?.01:.06);O.multiply(N);this.sy.setMatrixAt(i*2+q,O.premultiply(M))}});
  this.bd.instanceMatrix.needsUpdate=this.sy.instanceMatrix.needsUpdate=true}
}
// bunyi kentongan: tok tok, tok tok tok
export const bunyiKentongan=BY=>{const c=BY.c;if(!c||c.state!=='running'||!BY.set.suara)return;for(const t of[0,.217,.435,.652,.87,1.09]){const w=c.currentTime+.10+t;for(const[f,v,d]of[[392,.55,.16],[905,.26,.07],[1620,.10,.03]]){const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f*1.05,w);o.frequency.exponentialRampToValueAtTime(f,w+.03);g.gain.setValueAtTime(.0001,w);g.gain.exponentialRampToValueAtTime(v,w+.004);g.gain.exponentialRampToValueAtTime(.0001,w+d);o.connect(g);g.connect(BY.efek);o.start(w);o.stop(w+d+.02)}}};

// Pita penunjuk arah di permukaan jalan. Bentuknya dibuat sekali tiap rute, lalu yang bergerak hanya angka di kartu gambar, jadi tidak pernah bergetar.
// Hanya dilihat pemainnya sendiri: tidak ada yang dikirim ke pemain lain.
import {T} from './alat.js?v=206fcd1a';
const MAKS=420,JARAK=1.25,lm=(a,b,u)=>a+(b-a)*u;
// sudut tajam dibulatkan, lalu titiknya diratakan jaraknya
export const luruskan=R=>{let P=[];for(const q of R)if(!P.length||Math.hypot(q[0]-P.at(-1)[0],q[1]-P.at(-1)[1])>1.6)P.push([q[0],q[1]]);const e=R.at(-1);if(P.length>1)P[P.length-1]=[e[0],e[1]];if(P.length<2)return null;
 for(let k=0;k<3;k++){const Q=[P[0]];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]];Q.push([lm(a[0],b[0],.25),lm(a[1],b[1],.25)],[lm(a[0],b[0],.75),lm(a[1],b[1],.75)])}Q.push(P.at(-1));P=Q}
 const H=[P[0]];let s=JARAK;for(let i=1;i<P.length&&H.length<MAKS;i++){const[a,b]=[P[i-1],P[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(s<=l&&H.length<MAKS){H.push([lm(a[0],b[0],s/l),lm(a[1],b[1],s/l)]);s+=JARAK}s-=l}if(H.length<MAKS)H.push(P.at(-1));return H.length>2?H:null};
class Pita{
 constructor(D){const g=this.g=new T.BufferGeometry,A=(n,k)=>{const a=new T.BufferAttribute(new Float32Array(MAKS*2*k),k);a.setUsage(T.DynamicDrawUsage);g.setAttribute(n,a);return a.array};this.p=A('position',3);this.a=A('jl',2);const I=[];for(let i=0;i<MAKS-1;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(I);
  this.m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{s:{value:0},w:{value:0},o:{value:0},L:{value:1},t:{value:1}},
   vertexShader:'attribute vec2 jl;varying vec2 v;void main(){v=jl;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float s,w,o,L,t;varying vec2 v;void main(){float d=v.x-s,a=o*smoothstep(1.4,4.2,d)*(1.-smoothstep(52.,74.,d))*smoothstep(L,L-1.6,v.x)*smoothstep(1.,.80,abs(v.y));if(a<.01)discard;
float q=(v.x+abs(v.y)*.62-w*2.6)/3.1,f=fract(q),r=fwidth(q)*1.2,c=smoothstep(.04-r,.04+r,f)*(1.-smoothstep(.34-r,.34+r,f));c*=1.-smoothstep(.25,.9,r*2.);
vec3 b=mix(vec3(.012,.16,.86),vec3(.04,.36,1.),smoothstep(.2,1.,abs(v.y)));gl_FragColor=vec4(mix(b,vec3(.86,.95,1.),c)*mix(.55,1.,t),a*mix(.74,.95,c));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));this.m.frustumCulled=false;this.m.visible=false;this.m.renderOrder=2;D.add(this.m);this.u=this.m.material.uniforms;this.H=null;this.o=0}
 isi(H,lebar,tinggi){this.H=H;const n=H.length,P=this.p,A=this.a;for(let i=0;i<n;i++){const a=H[Math.max(0,i-1)],b=H[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/l*lebar,z=-(b[0]-a[0])/l*lebar;for(const s of[0,1]){const k=i*2+s,g=s?1:-1,X=H[i][0]+x*g,Z=H[i][1]+z*g;P[k*3]=X;P[k*3+1]=tinggi(X,Z)+.06;P[k*3+2]=Z;A[k*2]=i*JARAK;A[k*2+1]=g}}
  this.g.setDrawRange(0,(n-1)*6);this.g.attributes.position.needsUpdate=this.g.attributes.jl.needsUpdate=true;this.L=(n-1)*JARAK;this.u.L.value=this.L;this.i=0;this.s=0;this.baru=true}
 // letak pemain di sepanjang pita, dicari di sekitar letak terakhir saja
 maju(x,z,dt){const H=this.H,n=H.length;let m=this.i,d=1e18;const a=this.baru?0:Math.max(0,this.i-6),b=this.baru?n-1:Math.min(n-1,this.i+26);for(let i=a;i<b;i++){const e=(H[i][0]-x)**2+(H[i][1]-z)**2;if(e<d){d=e;m=i}}const q=H[Math.min(n-1,m+1)],p=H[m],ux=q[0]-p[0],uz=q[1]-p[1],u=Math.max(-1,Math.min(1,((x-p[0])*ux+(z-p[1])*uz)/(ux*ux+uz*uz||1)));this.i=m;const t=(m+u)*JARAK;this.s=this.baru?t:this.s+(t-this.s)*Math.min(1,dt*10);this.baru=false;this.u.s.value=this.s}
}
export class GarisArah{
 constructor(D,tinggi){this.tg=tinggi;this.A=new Pita(D);this.B=new Pita(D);this.v=-1}
 // R: rute, v: nomor rute (berganti kalau rutenya dihitung ulang), p: letak pemain. Rute baru muncul sambil rute lama memudar
 gerak(dt,wkt,R,v,p,terang,lebar=.62){if(R&&v!==this.v){this.v=v;const H=luruskan(R);if(H){[this.A,this.B]=[this.B,this.A];this.A.isi(H,lebar,this.tg);this.A.o=0;this.ada=true}else this.ada=false}if(!R){this.ada=false;this.v=-1}
  for(const q of[this.A,this.B]){const t=q===this.A&&this.ada?1:0;q.o+=(t-q.o)*Math.min(1,dt*7);const y=q.o>.02&&!!q.H;q.m.visible=y;if(!y)continue;q.maju(p.x,p.z,dt);q.u.o.value=q.o;q.u.w.value=wkt%310;q.u.t.value=terang}}
}

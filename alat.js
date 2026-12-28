// Alat bantu: gabungkan banyak bentuk berwarna menjadi satu mesh supaya ringan di HP
import * as T from './three.module.min.js';
// mode ringan: otomatis di HP dan tablet, kecuali pemain memilih Bagus
let gf='auto';try{gf=localStorage.getItem('kampunggrafis2')||'auto'}catch{}
export const HP=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),RINGAN=gf==='hemat'||gf!=='bagus'&&HP;
// hemat memori kartu gambar. 0: komputer dan iPhone, 1: Android, 2: HP yang memorinya kecil atau grafisnya pernah dimatikan browser
let hm=0;try{hm=+localStorage.getItem('kampungmem')||0;/* catatan dari versi lama: grafisnya pernah mati di HP ini */if(!hm&&/gambar hilang/.test(localStorage.getItem('kampunggalat')||''))localStorage.setItem('kampungmem',hm=2)}catch{}
export const IRIT=Math.min(2,Math.max(hm,!RINGAN?0:!/Android/i.test(navigator.userAgent)?0:(navigator.deviceMemory||4)<=4?2:1));
// perkecil kanvas di tempat kalau sisi terpanjangnya lebih dari m piksel
export const kecil=(c,m)=>{const W=c.width,H=c.height,s=m/Math.max(W,H);if(s>=1)return c;const w=Math.round(W*s),h=Math.round(H*s),q=document.createElement('canvas');q.width=w;q.height=h;const x=q.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,w,h);c.width=w;c.height=h;c.getContext('2d').drawImage(q,0,0);q.width=q.height=1;return c};
// di mode ringan semua bahan memakai rumus cahaya sederhana: tanpa pantulan gambar langit, tanpa tonjolan halus
if(RINGAN){const C=T.ShaderChunk,A=C.lights_physical_pars_fragment,s=A.slice(0,A.indexOf('};')+2);
 C.lights_physical_pars_fragment=s+`
vec3 clearcoatSpecularDirect=vec3(0.),clearcoatSpecularIndirect=vec3(0.),sheenSpecularDirect=vec3(0.),sheenSpecularIndirect=vec3(0.);
void RE_Direct_Ringan(const in IncidentLight d,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 cN,const in PhysicalMaterial m,inout ReflectedLight r){float nl=saturate(dot(N,d.direction));vec3 ir=nl*d.color;r.directDiffuse+=ir*RECIPROCAL_PI*m.diffuseColor;
if(m.roughness<.5){float h=saturate(dot(N,normalize(d.direction+V)));h*=h;h*=h;h*=h;h*=h;r.directSpecular+=ir*m.specularColor*h*h*(1.-m.roughness)*1.6;}}
void RE_IndirectDiffuse_Ringan(const in vec3 ir,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 cN,const in PhysicalMaterial m,inout ReflectedLight r){r.indirectDiffuse+=ir*RECIPROCAL_PI*m.diffuseColor;}
void RE_IndirectSpecular_Ringan(const in vec3 rad,const in vec3 ir,const in vec3 cr,const in vec3 P,const in vec3 N,const in vec3 V,const in vec3 cN,const in PhysicalMaterial m,inout ReflectedLight r){
#if NUM_HEMI_LIGHTS > 0
if(m.roughness<.5){vec3 q=reflect(-V,N);float a=smoothstep(-.12,.3,dot(q,hemisphereLights[0].direction)),f=1.-saturate(dot(N,V));f*=f;r.indirectSpecular+=mix(hemisphereLights[0].groundColor*.10,hemisphereLights[0].skyColor*.42,a)*(m.specularColor+f*f*.6)*(1.-m.roughness*1.4);}
#endif
}
#define RE_Direct RE_Direct_Ringan
#define RE_IndirectDiffuse RE_IndirectDiffuse_Ringan
#define RE_IndirectSpecular RE_IndirectSpecular_Ringan
float computeSpecularOcclusion(const in float a,const in float b,const in float c){return 1.;}
`;
 C.normal_fragment_maps=C.normal_fragment_maps.replace('normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );','');C.lights_physical_fragment=C.lights_physical_fragment.replace(/vec3 dxy = [^;]+;\s*float geometryRoughness = [^;]+;/,'float geometryRoughness = 0.0;')}
// warna film: bayangan kebiruan, terang kekuningan, sedikit lebih kontras. Menempel di bahan, jadi tidak perlu menggambar layar dua kali
T.ShaderChunk.tonemapping_fragment=`#if defined( TONE_MAPPING )
gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);{vec3 q=sqrt(max(gl_FragColor.rgb,vec3(0.)));float l=dot(q,vec3(.25,.65,.10));q=mix(vec3(l),q,1.10);q+=vec3(.040,.012,-.034)*smoothstep(.34,.92,l)+vec3(-.016,.004,.026)*(1.-smoothstep(.06,.46,l));q=mix(q,q*q*(3.-2.*q),.30);q=clamp(q,0.,1.);gl_FragColor.rgb=q*q;}
#endif`;
// ringan: lampu yang padam atau jauh tidak dihitung, dan bayangan cukup sembilan contoh yang dihaluskan
// pinggir daerah bayangan memudar halus, tidak terpotong tiba-tiba
{const C=T.ShaderChunk,a='return mix( 1.0, shadow, shadowIntensity );';if(C.shadowmap_pars_fragment.includes(a))C.shadowmap_pars_fragment=C.shadowmap_pars_fragment.replace(a,'if ( frustumTest ) { vec2 tp = abs( shadowCoord.xy - 0.5 ); shadow = mix( shadow, 1.0, smoothstep( 0.42, 0.495, max( tp.x, tp.y ) ) ); }\n'+a);else console.warn('pinggir bayangan')}
// bayangan: bidang yang membelakangi matahari tidak perlu membaca peta bayangan. Di HP cukup 4 bacaan per titik, bukan 16
{const C=T.ShaderChunk,a='directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap',b='directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? getShadow( directionalShadowMap';if(C.lights_fragment_begin.includes(a))C.lights_fragment_begin=C.lights_fragment_begin.replace(a,b);else console.warn('bayangan');
 if(RINGAN){const S=C.shadowmap_pars_fragment,i=S.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),j=S.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',i);if(i>0&&j>i)C.shadowmap_pars_fragment=S.slice(0,i)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
vec2 ts=vec2(1.)/shadowMapSize,uv=shadowCoord.xy*shadowMapSize-.5,f=fract(uv);uv=(floor(uv)+.5)*ts;f=f*f*(3.-2.*f);
shadow=mix(mix(texture2DCompare(shadowMap,uv,shadowCoord.z),texture2DCompare(shadowMap,uv+vec2(ts.x,0.),shadowCoord.z),f.x),mix(texture2DCompare(shadowMap,uv+vec2(0.,ts.y),shadowCoord.z),texture2DCompare(shadowMap,uv+ts,shadowCoord.z),f.x),f.y);
`+S.slice(j);else console.warn('bayangan hp')}}
{const C=T.ShaderChunk,L=C.lights_fragment_begin,a=L.indexOf('getPointLightInfo( pointLight'),b=L.indexOf('RE_Direct(',a);if(a>0&&b>0)C.lights_fragment_begin=L.slice(0,b)+'if ( directLight.visible ) '+L.slice(b);
 const P=C.lights_pars_begin,p=P.indexOf('void getPointLightInfo'),q=P.indexOf('light.visible',p);if(p>0&&q>0){const e=P.indexOf(';',q);C.lights_pars_begin=(P.slice(0,q)+'light.visible = max( light.color.r, max( light.color.g, light.color.b ) ) > 0.002'+P.slice(e)).replace(/(void getPointLightInfo\([^)]*\) \{)/,'$1\nif(max(pointLight.color.r,max(pointLight.color.g,pointLight.color.b))<=0.002){light.color=vec3(0.);light.direction=vec3(0.,1.,0.);light.visible=false;return;}')}
 // sisi yang membelakangi matahari sudah gelap, jadi bayangannya tidak perlu dicari
 {const L=C.lights_fragment_begin,k='( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]';if(L.includes(k))C.lights_fragment_begin=L.replace(k,'( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? getShadow( directionalShadowMap[ i ]');else console.warn('bayang arah')}
 const E=C.lights_fragment_maps,r0='radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );';if(E.includes(r0))C.lights_fragment_maps=E.replace(r0,'if ( material.roughness > 0.6 ) radiance += iblIrradiance * 0.3183; else '+r0);else console.warn('pantulan');
 const S=C.shadowmap_pars_fragment,s=S.indexOf('defined( SHADOWMAP_TYPE_PCF_SOFT )'),i=S.indexOf('\n',s),j=S.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',i);if(s>0&&j>0)C.shadowmap_pars_fragment=S.slice(0,i)+(RINGAN?`
 vec2 tx=1./shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,f=fract(sp),c=(floor(sp)+.5)*tx;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,c,z),texture2DCompare(shadowMap,c+vec2(tx.x,0.),z),f.x),mix(texture2DCompare(shadowMap,c+vec2(0.,tx.y),z),texture2DCompare(shadowMap,c+tx,z),f.x),f.y);
`:`
 vec2 tx=1./shadowMapSize,sp=shadowCoord.xy*shadowMapSize,f=fract(sp),c=(floor(sp)+.5)*tx;float z=shadowCoord.z;
 shadow=((1.-f.y)*((1.-f.x)*texture2DCompare(shadowMap,c-tx,z)+texture2DCompare(shadowMap,c+vec2(0.,-tx.y),z)+f.x*texture2DCompare(shadowMap,c+vec2(tx.x,-tx.y),z))
 +(1.-f.x)*texture2DCompare(shadowMap,c+vec2(-tx.x,0.),z)+texture2DCompare(shadowMap,c,z)+f.x*texture2DCompare(shadowMap,c+vec2(tx.x,0.),z)
 +f.y*((1.-f.x)*texture2DCompare(shadowMap,c+vec2(-tx.x,tx.y),z)+texture2DCompare(shadowMap,c+vec2(0.,tx.y),z)+f.x*texture2DCompare(shadowMap,c+tx,z)))*.25;
`)+S.slice(j)}
{const C=T.ShaderChunk,a='gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );';if(C.tonemapping_fragment.includes(a))C.tonemapping_fragment=C.tonemapping_fragment.replace(a,a+'\n{vec3 q=gl_FragColor.rgb;float ql=dot(q,vec3(.3,.59,.11));q=mix(vec3(ql),q,1.11)*mix(vec3(.90,1.,1.02),vec3(1.055,1.005,.93),smoothstep(.06,.62,ql));gl_FragColor.rgb=clamp(mix(q,q*q*(3.-2.*q),.22),0.,1.);}');else console.warn('warna akhir')}
export {T};
const simpan=new Map(),G=(k,f)=>{if(!simpan.has(k))simpan.set(k,f());return simpan.get(k)};
// di mode ringan bentuk bulat memakai lebih sedikit sisi
const sg=(n,k=.75,m=8)=>RINGAN?Math.max(Math.min(n,m),Math.round(n*k)):n;
export const bola=(w=20,h=14)=>G('b'+w+h,()=>new T.SphereGeometry(1,sg(w),sg(h,.6,4)));
export const kapsul=(r,p)=>G(`k${r},${p}`,()=>new T.CapsuleGeometry(r,p,RINGAN?3:6,RINGAN?10:14));
export const tabung=(a,b,t,n=18,buka=false)=>G(`t${a},${b},${t},${n},${buka}`,()=>new T.CylinderGeometry(a,b,t,sg(n),1,buka));
export const donat=(R,r,l=Math.PI*2)=>G(`d${R},${r},${l}`,()=>new T.TorusGeometry(R,r,RINGAN?6:10,RINGAN?22:28,l));
export const kotak=(x,y,z)=>G(`x${x},${y},${z}`,()=>new T.BoxGeometry(x,y,z));
export const datar=(w,h)=>G(`p${w},${h}`,()=>new T.PlaneGeometry(w,h));
export const kotakB=(x,y,z,r=.05)=>G(`xb${x},${y},${z},${r}`,()=>{if(RINGAN&&Math.max(x,y,z)<.7)return new T.BoxGeometry(x,y,z);const a=x/2-r,b=y/2-r,s=new T.Shape();const q=Math.min(r,a,b);s.moveTo(-a,-b-0);s.lineTo(a,-b);s.lineTo(a,b);s.lineTo(-a,b);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,z-2*r),bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:RINGAN?1:3,curveSegments:RINGAN?1:4});g.translate(0,0,-(z-2*r)/2);return halus(g)});
export const putar=(t,n=24)=>G('l'+JSON.stringify(t)+n,()=>new T.LatheGeometry((t[0][1]>t[t.length-1][1]?[...t].reverse():t).map(p=>new T.Vector2(...p)),sg(n)));
function halus(g){g.computeVertexNormals();return g}
const M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,P=new T.Vector3,S=new T.Vector3,N=new T.Matrix3,V=new T.Vector3,C=new T.Color;
// mesh yang hanya tampil dari dekat: [mesh, x, z, jarak]
// jarak pandang: f pengali jarak benda kecil, k ukuran terkecil di layar yang masih digambar, b batas jauh dalam meter
export const JP={dekat:{f:.7,k:.030,b:95},sedang:{f:1,k:RINGAN?.018:.014,b:1e4},jauh:{f:1.35,k:0,b:1e4}};export const PANDANG={n:'sedang',...JP.sedang};
export const aturPandang=n=>{n=JP[n]?n:'sedang';Object.assign(PANDANG,JP[n]);PANDANG.n=n};
// GANDA: [rinci, sederhana, x, z, jarak]. Yang jauh memakai bentuk sederhana
export const GANDA=[];export const DEKAT=[];export const aturDekat=p=>{const f=PANDANG.f;for(const d of GANDA){const e=(d[2]-p.x)**2+(d[3]-p.z)**2,j=d[4]*f,k=d[0].visible?e<(j+1.5)**2:e<j*j;d[0].visible=k;d[1].visible=!k}for(const d of DEKAT)d[0].visible=(d[1]-p.x)**2+(d[2]-p.z)**2<(d[3]*f)**2};
// benda yang terlalu jauh atau terlalu kecil di layar tidak dikirim ke kartu grafis
export const pasangPandang=K=>{const P=T.Frustum.prototype,asli=P.intersectsObject,C=K.matrixWorld.elements;P.intersectsObject=function(o){const s=o.boundingSphere||o.geometry?.boundingSphere;if(s&&PANDANG.on&&PANDANG.k&&!o.isSkinnedMesh){const e=o.matrixWorld.elements,c=s.center,x=e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12]-C[12],y=e[1]*c.x+e[5]*c.y+e[9]*c.z+e[13]-C[13],z=e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14]-C[14],d=Math.sqrt(x*x+y*y+z*z),r=s.radius*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]));if(d>30&&r<60&&(r<d*PANDANG.k||d-r>PANDANG.b))return false;const g=o.geometry,t=g.userData.tk,k=g.userData.kj;if(k){const f=d-r>k[2]*PANDANG.f;g.drawRange.start=f?k[0]:0;g.drawRange.count=f?k[1]:k[0]}else if(t&&!o.isInstancedMesh){const j=(d-r)/PANDANG.f;if(PANDANG.sh){if(!PANDANG.sh.has(g))PANDANG.sh.set(g,g.drawRange.count);g.drawRange.count=t[2]}else g.drawRange.count=j>120?t[0]:j>62?t[1]:j>26?t[2]:t[3]}}else if(s&&!PANDANG.on&&o.geometry.userData.tk&&!o.isInstancedMesh)o.geometry.drawRange.count=o.geometry.userData.tk[3];return asli.call(this,o)}};
// setelah masuk ke kartu grafis, salinan di memori HP dibuang
function lepas(){this.array=new this.array.constructor(0)}
export class Tumpuk{
 constructor(){this.p=[];this.n=[];this.c=[];this.b=[];this.m=[new T.Matrix4]}
 get atas(){return this.m[this.m.length-1]}
 dalam(x,y,z,ry,f,s=1){const a=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new T.Vector3(s,s,s));this.m.push(this.atas.clone().multiply(a));f(this);this.m.pop();return this}
 // o: {p:[x,y,z], r:[rx,ry,rz], s:angka atau [x,y,z]}
 isi(g,w,o={}){const p=o.p||[0,0,0],r=o.r||[0,0,0],s=o.s===undefined?[1,1,1]:Array.isArray(o.s)?o.s:[o.s,o.s,o.s];
  M.compose(P.set(...p),Q.setFromEuler(E.set(...r)),S.set(...s)).premultiply(this.atas);N.getNormalMatrix(M);C.set(w);{g.boundingSphere||g.computeBoundingSphere();this.b.push(this.p.length,g.boundingSphere.radius*M.getMaxScaleOnAxis())}
  const a=g.attributes.position,b=g.attributes.normal,ix=g.index,n=ix?ix.count:a.count,balik=M.determinant()<0,cr=C.r,cg=C.g,cb=C.b,TP=this.p,TN=this.n,TC=this.c;
  if(a.array instanceof Float32Array&&b.array instanceof Float32Array&&!a.isInterleavedBufferAttribute&&!b.isInterleavedBufferAttribute){const e=M.elements,f=N.elements,X=a.array,Y=b.array,Z=ix?.array;let o=TP.length;for(let i=0;i<n;i++,o+=3){let k=i;if(balik){const t=i%3;k=t?i+(t===1?1:-1):i}if(Z)k=Z[k];k*=3;const x=X[k],y=X[k+1],z=X[k+2],u=Y[k],v=Y[k+1],w=Y[k+2];TP[o]=e[0]*x+e[4]*y+e[8]*z+e[12];TP[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];TP[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14];const nx=f[0]*u+f[3]*v+f[6]*w,ny=f[1]*u+f[4]*v+f[7]*w,nz=f[2]*u+f[5]*v+f[8]*w,l=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);TN[o]=nx*l;TN[o+1]=ny*l;TN[o+2]=nz*l;TC[o]=cr;TC[o+1]=cg;TC[o+2]=cb}return this}
  for(let i=0;i<n;i++){let k=i;if(balik){const t=i%3;k=i-t+[0,2,1][t]}k=ix?ix.getX(k):k;V.fromBufferAttribute(a,k).applyMatrix4(M);TP.push(V.x,V.y,V.z);V.fromBufferAttribute(b,k).applyMatrix3(N).normalize();TN.push(V.x,V.y,V.z);TC.push(cr,cg,cb)}return this}
 // pecah per petak supaya bagian kampung yang tidak terlihat tidak ikut digambar
 // Benda kecil dipisah dan hanya digambar kalau kamera dekat, jadi pemandangan jauh ringan
 petak(bahan,u=24,bayang=true,jarak=30,ox=0,oz=0){const K=new Map,q=new T.Group,B=this.b,kl=RINGAN?24:12;if(RINGAN){u*=2;jarak*=.75}let e=0;for(let i=0;i<this.p.length;i+=9){while(e+2<B.length&&B[e+2]<=i)e+=2;const kc=B[e+1]<.27,U=kc?kl:u,k=(Math.floor((this.p[i]+this.p[i+3]+this.p[i+6])/3/U)+4096)*16384+(Math.floor((this.p[i+2]+this.p[i+5]+this.p[i+8])/3/U)+4096)*2+(kc?1:0);let t=K.get(k);if(!t){K.set(k,t=[]);t.kc=kc}(t.sz??=[]).push(B.length?B[e+1]:9);t.push(i)}const SP=this.p,SN=this.n,SC=this.c;this.p=this.n=this.c=[];K.forEach(l=>{const t=new Tumpuk,q9=l.length*9,TP=t.p=new Float32Array(q9),TN=t.n=new Float32Array(q9),TC=t.c=new Float32Array(q9);let o=0;t.kc=l.kc;t.sz=l.sz;for(const i of l)for(let j=i;j<i+9;j++,o++){TP[o]=SP[j];TN[o]=SN[j];TC[o]=SC[j]}l.length=0;const m=t.jadi(bahan,bayang&&!t.kc);if(t.kc){m.geometry.computeBoundingSphere();const s=m.geometry.boundingSphere;DEKAT.push([m,s.center.x+ox,s.center.z+oz,jarak+s.radius*.6])}q.add(m)});return q}
 // titik yang sama persis dipakai bersama supaya kartu grafis menghitung jauh lebih sedikit
 jadi(bahan,bayang=true,uv){const P=this.p,NN=this.n,CC=this.c,n=P.length/3,g=new T.BufferGeometry;let h=64;while(h<n*2)h*=2;const H=new Int32Array(h).fill(-1),A=new Float32Array(n*3),N=new Int8Array(n*4),W=new Uint16Array(n*4),V=uv?new Float32Array(n*2):null,I=n>65535?new Uint32Array(n):new Uint16Array(n);let m=0;
  for(let i=0;i<n;i++){const o=i*3,a=Math.fround(P[o]),b=Math.fround(P[o+1]),c=Math.fround(P[o+2]),x=Math.round(NN[o]*127),y=Math.round(NN[o+1]*127),z=Math.round(NN[o+2]*127),r=Math.round(Math.min(1,CC[o])*65535),s=Math.round(Math.min(1,CC[o+1])*65535),t=Math.round(Math.min(1,CC[o+2])*65535),u=uv?uv[i*2]:0,v=uv?uv[i*2+1]:0;let k=Math.imul(a*4096|0,73856093)^Math.imul(b*4096|0,19349663)^Math.imul(c*4096|0,83492791)^Math.imul(x+y*257+z*65537,2654435)^r*31^s;k=(k^k>>>15)&h-1;for(;;){const j=H[k];if(j<0){H[k]=m;A[m*3]=a;A[m*3+1]=b;A[m*3+2]=c;N[m*4]=x;N[m*4+1]=y;N[m*4+2]=z;W[m*4]=r;W[m*4+1]=s;W[m*4+2]=t;W[m*4+3]=65535;if(V){V[m*2]=u;V[m*2+1]=v}I[i]=m++;break}if(A[j*3]===a&&A[j*3+1]===b&&A[j*3+2]===c&&N[j*4]===x&&N[j*4+1]===y&&N[j*4+2]===z&&W[j*4]===r&&W[j*4+1]===s&&W[j*4+2]===t&&(!V||V[j*2]===Math.fround(u)&&V[j*2+1]===Math.fround(v))){I[i]=j;break}k=k+1&h-1}}
  g.setAttribute('position',new T.BufferAttribute(A.slice(0,m*3),3));g.setAttribute('normal',new T.BufferAttribute(N.slice(0,m*4),4,true));g.setAttribute('color',new T.BufferAttribute(W.slice(0,m*4),4,true));if(V)g.setAttribute('uv',new T.BufferAttribute(V.slice(0,m*2),2));
  // segitiga diurutkan dari bagian yang besar ke yang kecil, jadi dari jauh cukup digambar bagian depannya saja
  {const B=this.b,Z=this.sz,F=n/3;if(F>300&&(Z?.length===F||B.length>8)){const kls=new Uint8Array(F),J=[0,0,0,0];let e=0;for(let i=0;i<F;i++){let r;if(Z?.length===F)r=Z[i];else{while(e+2<B.length&&B[e+2]<=i*9)e+=2;r=B[e+1]}const k=r>1.1?0:r>.5?1:r>.25?2:3;kls[i]=k;J[k]++}const mul=[0,J[0],J[0]+J[1],J[0]+J[1]+J[2]],K=I.slice();g.userData.tk=[mul[1]*3,mul[2]*3,mul[3]*3,n];for(let i=0;i<F;i++){const o=mul[kls[i]]++*3;I[o]=K[i*3];I[o+1]=K[i*3+1];I[o+2]=K[i*3+2]}}}
  g.setIndex(new T.BufferAttribute(m>65535?I:I instanceof Uint16Array?I:new Uint16Array(I),1));g.computeBoundingSphere();for(const k in g.attributes)g.attributes[k].onUpload(lepas);g.index.onUpload(lepas);const q=new T.Mesh(g,bahan);q.castShadow=bayang;q.receiveShadow=true;return q}
}
// lembaran lebar (tanah, jalan, bukit) dipotong per petak u meter. Titiknya tetap satu salinan, tapi petak di belakang kamera tidak ikut digambar
export const potong=(m,u=64)=>{const G=m.geometry,p=G.attributes.position,ix=G.index.array,Gr=G.groups.length?G.groups:[{start:0,count:ix.length,materialIndex:0}],W=new T.Group;for(const q of Gr){if(!q.count)continue;const K=new Map;for(let i=q.start;i<q.start+q.count;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2],k=Math.floor((p.getX(a)+p.getX(b)+p.getX(c))/3/u)*4096+Math.floor((p.getZ(a)+p.getZ(b)+p.getZ(c))/3/u);let L=K.get(k);if(!L)K.set(k,L=[]);L.push(a,b,c)}
  for(const L of K.values()){const g=new T.BufferGeometry;for(const k in G.attributes)g.setAttribute(k,G.attributes[k]);g.setIndex(new T.BufferAttribute(ix instanceof Uint32Array||p.count>65535?new Uint32Array(L):new Uint16Array(L),1));const A=[1e9,1e9,1e9],B=[-1e9,-1e9,-1e9];for(const i of L)for(let h=0;h<3;h++){const v=p.array[i*3+h];if(v<A[h])A[h]=v;if(v>B[h])B[h]=v}g.boundingSphere=new T.Sphere(new T.Vector3((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2),Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])/2);const s=new T.Mesh(g,Array.isArray(m.material)?m.material[q.materialIndex]:m.material);s.receiveShadow=m.receiveShadow;s.castShadow=m.castShadow;s.renderOrder=m.renderOrder;W.add(s)}}return W};
// versi sederhana benda diam: titik yang sekotak (sisi s meter), searah, dan sewarna disatukan. Dipakai dari jauh
export const sederhana=(G,s)=>{const A=G.attributes,p=A.position,n=p.count,ix=G.index?.array,m=ix?ix.length:n,N=A.normal,W=A.color,K=new Map,kk=new Int32Array(n),kv=new Int32Array(n),pv=new Map,V=[],PX=[];for(let i=0;i<n;i++){const x=Math.round(p.getX(i)/s),y=Math.round(p.getY(i)/s),z=Math.round(p.getZ(i)/s),k=(x+4096)*67108864+(y+4096)*8192+z+4096;let c=K.get(k);if(c===undefined){c=K.size;K.set(k,c);PX.push([0,0,0,0])}kk[i]=c;const q=PX[c];q[0]+=p.getX(i);q[1]+=p.getY(i);q[2]+=p.getZ(i);q[3]++;let a=0;if(N){const u=N.getX(i),v=N.getY(i),w=N.getZ(i),U=Math.abs(u),Y=Math.abs(v),Z=Math.abs(w);a=Y>=U&&Y>=Z?v>0?0:1:U>=Z?u>0?2:3:w>0?4:5}let b=0;if(W)b=Math.min(3,W.getX(i)*4|0)*16+Math.min(3,W.getY(i)*4|0)*4+Math.min(3,W.getZ(i)*4|0);const e=c*384+b*6+a;let v=pv.get(e);if(v===undefined){v=V.length;pv.set(e,v);V.push([i,c])}kv[i]=v}
 const I=[],ada=new Set,C=K.size;for(let i=0;i<m;i+=3){const a=ix?ix[i]:i,b=ix?ix[i+1]:i+1,c=ix?ix[i+2]:i+2,x=kk[a],y=kk[b],z=kk[c];if(x===y||y===z||x===z)continue;const h=Math.min(x,y,z),t=x===h?[x,y,z]:y===h?[y,z,x]:[z,x,y],k=(t[0]*C+t[1])*C+t[2];if(ada.has(k))continue;ada.add(k);I.push(kv[a],kv[b],kv[c])}
 const H=new T.BufferGeometry;for(const k in A){const a=A[k],q=a.itemSize,L=a.array,B=new L.constructor(V.length*q);if(a.isInterleavedBufferAttribute)return G;V.forEach(([i,c],v)=>{for(let h=0;h<q;h++)B[v*q+h]=L[i*q+h];if(k==='position'&&L instanceof Float32Array){const e=PX[c];for(let h=0;h<3;h++)B[v*q+h]=e[h]/e[3]}});H.setAttribute(k,new T.BufferAttribute(B,q,a.normalized))}H.setIndex(new T.BufferAttribute(V.length>65535?new Uint32Array(I):new Uint16Array(I),1));H.boundingSphere=G.boundingSphere;H.userData={...G.userData};return H};
export const TANAHLIAT=new T.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0});
export const KILAP=new T.MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.05});
// bentuk yang dipakai bersama (roda, bodi kendaraan) diberi tanda tetap supaya tidak ikut terbuang
export const tetap=L=>{for(const g of Object.values(L||{}))if(g?.isBufferGeometry)g.userData.tetap=1;else if(g&&typeof g==='object'&&!ArrayBuffer.isView(g)&&!g.isMaterial&&!g.isTexture)tetap(g);return L};
export const buang=o=>o?.traverse(m=>{if(m.isMesh&&m.geometry&&!m.geometry.userData.tetap)m.geometry.dispose()});

// kanvas gambar dikosongkan setelah masuk kartu grafis, supaya memori HP tidak penuh dan game tidak tertutup sendiri
export const lepasKanvas=t=>{t.onUpdate=()=>{t.onUpdate=null;const c=t.image;if(c?.getContext)c.width=c.height=1};return t};
// bahan yang dipakai benda biasa dan benda berulang dipisah. Kalau dicampur, program gambarnya dihitung ulang tiap kali berganti
const VR=new Map,kunciB=o=>(o.isInstancedMesh?'i':o.isSkinnedMesh?'s':'n')+(o.instanceColor?'c':'');
export const varian=(m,o)=>{const k=kunciB(o),q=VR.get(m);if(!q||q.u===k)return m;let c=q.L[k];if(!c){c=q.L[k]=m.clone();c.onBeforeCompile=m.onBeforeCompile;if(Object.hasOwn(m,'customProgramCacheKey'))c.customProgramCacheKey=m.customProgramCacheKey}return c};
export const pisahBahan=D=>{const N=new Map;D.traverse(o=>{if(!o.isMesh)return;for(const m of[].concat(o.material)){if(m.transparent&&m.side===T.DoubleSide)m.forceSinglePass=true;let q=N.get(m);if(!q)N.set(m,q={});const k=kunciB(o);q[k]=(q[k]||0)+1}});for(const[m,q]of N){const L=Object.entries(q);if(L.length>1)VR.set(m,{u:L.sort((a,b)=>b[1]-a[1])[0][0],L:{}})}D.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(m=>varian(m,o)):varian(o.material,o)})};
// gambar daun dan lain-lain datang menyusul, jadi salinannya ikut disamakan
export const samakanBahan=()=>{for(const[m,q]of VR)for(const k in q.L){const c=q.L[k];let u=false;for(const n of['map','alphaMap','normalMap','roughnessMap','emissiveMap'])if(m[n]!==undefined&&m[n]!==c[n]){c[n]=m[n];u=true}c.visible=m.visible;c.opacity=m.opacity;if(m.color)c.color.copy(m.color);if(m.emissive){c.emissive.copy(m.emissive);c.emissiveIntensity=m.emissiveIntensity}if(m.roughness!==undefined)c.roughness=m.roughness;if(u)c.needsUpdate=true}};

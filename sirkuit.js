// Sirkuit SOSMED: bentuk lintasannya dijiplak dari gambar, 14 tikungan. Letaknya di luar peta kampung, didatangi lewat gerbang.
import {T,RINGAN,Tumpuk,TANAHLIAT,KILAP,tabung,kotakB,bola} from './alat.js?v=0e497493';
import {papan,halangan} from './desa.js?v=0e497493';
import {SIRKUIT,LUARP} from './denah.js?v=0e497493';
import {tanahNyata,BTANAM,pohonJ} from './nyata.js?v=0e497493';
const PI=Math.PI,SK=.5;export const kePeta=(x,y)=>[SIRKUIT.x+(x-231)*SK,SIRKUIT.z+(y-262)*SK];
// garis tengah lintasan dalam sepersepuluh piksel gambar, dimulai dari garis start, searah panah
const TT=[3140,4910,2980,4910,2820,4910,2660,4910,2500,4910,2341,4910,2181,4910,2021,4910,1861,4910,1701,4910,1541,4910,1381,4910,1221,4910,1061,4910,901,4910,741,4910,581,4910,421,4910,262,4896,134,4811,194,4675,324,4582,460,4497,600,4421,751,4367,908,4342,1068,4328,1227,4320,1387,4320,1547,4320,1707,4320,1867,4320,2027,4317,2178,4271,2260,4140,2227,3987,2112,3878,1967,3811,1818,3753,1673,3687,1567,3570,1517,3418,1481,3262,1445,3106,1408,2951,1372,2795,1336,2639,1299,2483,1263,2328,1226,2172,1192,2016,1173,1857,1165,1697,1161,1538,1119,1384,1007,1272,874,1184,741,1096,608,1007,483,907,405,770,404,612,480,472,610,381,766,351,926,359,1084,379,1243,399,1402,418,1560,438,1716,473,1821,586,1880,734,1997,842,2128,933,2260,1025,2394,1110,2550,1137,2699,1083,2837,1002,2982,935,3126,940,3242,1050,3321,1188,3396,1330,3471,1471,3563,1601,3690,1697,3835,1764,3986,1818,4138,1867,4287,1925,4411,2024,4477,2168,4491,2327,4489,2487,4481,2647,4478,2806,4470,2966,4465,3126,4460,3286,4452,3445,4449,3605,4441,3765,4421,3923,4302,4014,4144,3993,3987,3961,3829,3940,3669,3928,3510,3926,3351,3944,3226,4037,3205,4192,3306,4308,3463,4334,3623,4332,3782,4330,3942,4326,4102,4331,4245,4398,4326,4533,4324,4691,4241,4824,4099,4894,3940,4910,3780,4910,3620,4910,3460,4910,3300,4910];
// tribun: [x, y, panjang, lebar, sudut, 1 = merah], juga dari gambar yang sama
const TB=[[425.0,545.0,24.0,12.0,0,0],[396.5,545.0,27.0,12.0,0,0],[364.0,545.0,30.0,12.0,0,0],[395.5,520.0,23.0,10.0,0,0],[231.0,520.5,72.0,11.0,0,0],[97.5,519.5,37.0,9.0,0,0],[52.5,520.0,41.0,10.0,0,0],[423.5,519.5,25.0,11.0,0,0],[339.5,519.5,23.0,11.0,0,0],[310.5,519.0,21.0,10.0,0,0],[283.5,520.0,23.0,12.0,0,0],[143.5,519.5,31.0,11.0,0,0],[459.0,483.5,27,11,65,0],[467.0,450.5,25.0,12.0,90,0],[473.5,306.0,42.0,13.0,90,0],[178.6,20.1,41.4,12.3,177,0],[121.9,13.0,24.8,12.4,173,0],[181.5,4.1,40.2,12.5,173,0],[367.5,519.5,23.0,11.0,0,1]];
// ---- garis tengah tiap sekitar 2 meter: x, z, arah hadap h, kelengkungan k (positif = belok kiri), jarak s dari garis start
export const G=(()=>{const n=TT.length/2,A=i=>{i=((i%n)+n)%n;return kePeta(TT[i*2]/10,TT[i*2+1]/10)},H=[];for(let i=0;i<n;i++){const[a,b,c,d]=[A(i-1),A(i),A(i+1),A(i+2)];for(let j=0;j<16;j++){const t=j/16,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);H.push([f(0),f(1)])}}
 const D=[0];for(let i=1;i<=H.length;i++){const a=H[i-1],b=H[i%H.length];D.push(D[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=D[H.length],m=Math.round(L/2),R=[];let j=0;for(let i=0;i<m;i++){const s=i*L/m;while(D[j+1]<s)j++;const u=(s-D[j])/(D[j+1]-D[j]),a=H[j],b=H[(j+1)%H.length];R.push({x:a[0]+(b[0]-a[0])*u,z:a[1]+(b[1]-a[1])*u,s})}
 const sd=v=>Math.atan2(Math.sin(v),Math.cos(v));R.forEach((q,i)=>{const a=R[(i+m-1)%m],b=R[(i+1)%m];q.h=Math.atan2(b.x-a.x,b.z-a.z)});R.forEach((q,i)=>{const w=3;q.k0=sd(R[(i+w)%m].h-R[(i+m-w)%m].h)/(w*2*L/m)});R.forEach((q,i)=>{let k=0;for(let d=-3;d<=3;d++)k+=R[(i+d+m)%m].k0;q.k=k/7});return R})();
export const N=G.length,PL=G[N-1].s+2,LB=5,TEPI=8.1,LAP=3,ST=PL/N;
const mod=(a,n)=>((a%n)+n)%n;
// titik di jarak s, digeser o meter ke kiri arah jalan
export const diS=(s,o=0)=>{const u=mod(s,PL)/ST,i=Math.floor(u)%N,f=u-Math.floor(u),a=G[i],b=G[(i+1)%N],h=a.h+Math.atan2(Math.sin(b.h-a.h),Math.cos(b.h-a.h))*f;return[a.x+(b.x-a.x)*f+Math.cos(h)*o,a.z+(b.z-a.z)*f-Math.sin(h)*o,h]};
// titik lintasan terdekat di sekitar nomor i. Pencariannya sengaja sempit, jadi tidak bisa meloncat ke bagian lintasan lain
export const dekatS=(x,z,i,w=14)=>{let b=i,d=1e9;for(let j=-w;j<=w;j++){const q=G[mod(i+j,N)],e=(q.x-x)**2+(q.z-z)**2;if(e<d){d=e;b=mod(i+j,N)}}const q=G[b],u=(x-q.x)*Math.sin(q.h)+(z-q.z)*Math.cos(q.h),o=(x-q.x)*Math.cos(q.h)-(z-q.z)*Math.sin(q.h);return{i:b,s:q.s+u,o}};
export const TIKUNG=(()=>{// nomor tikungan 1 sampai 14: puncak kelengkungan, diurutkan dari garis start
 const A=[[8,480],[222,414],[166,368],[116,150],[42,70],[182,50],[186,72],[250,112],[306,90],[356,160],[447,205],[436,398],[322,414],[432,462]].map(([x,y])=>{const[a,b]=kePeta(x,y);let m=0,d=1e9;G.forEach((q,i)=>{const e=Math.hypot(q.x-a,q.z-b);if(e<d){d=e;m=i}});return m});return A})();
export const PADOK={x0:0,z0:0,x1:0,z1:0};{const a=kePeta(118,446),b=kePeta(402,479);Object.assign(PADOK,{x0:a[0],z0:a[1],x1:b[0],z1:b[1]})}
export const LOKET=kePeta(178,458),PULANGS=kePeta(134,462),PODIUM=kePeta(156,452),DATANG=kePeta(158,466);
export class Sirkuit{
 constructor(D){this.D=D;this.g=null}
 bangun(){if(this.g)return;const g=this.g=new T.Group,t=new Tumpuk,P=[],C=[],I=[],c=new T.Color,B='#1450d2';
  // pita sepanjang lintasan dari geseran a ke b. y tinggi tiap sisi, w warna per potong, f boleh memilih potongan
  const pita=(a,b,ya,yb,w,f)=>{let l=-1;for(let i=0;i<=N;i++){const j=i%N,q=G[j],y=!f||f(j);if(!y){l=-1;continue}const col=typeof w==='function'?w(j):w;c.set(col);const cx=Math.cos(q.h),sz=-Math.sin(q.h),A=typeof a==='function'?a(j):a,Bb=typeof b==='function'?b(j):b,n=P.length/3;P.push(q.x+cx*A,ya,q.z+sz*A,q.x+cx*Bb,yb,q.z+sz*Bb);C.push(c.r,c.g,c.b,c.r,c.g,c.b);if(l>=0)I.push(l,n,l+1,l+1,n,n+1);
    // warna belang butuh titik sendiri di tiap potong
    if(typeof w==='function'){const e=G[(j+1)%N],dx=Math.cos(e.h),dz=-Math.sin(e.h);const A2=typeof a==='function'?a((j+1)%N):a,B2=typeof b==='function'?b((j+1)%N):b;P.push(e.x+dx*A2,ya,e.z+dz*A2,e.x+dx*B2,yb,e.z+dz*B2);C.push(c.r,c.g,c.b,c.r,c.g,c.b);I.push(n,n+2,n+1,n+1,n+2,n+3);l=-1}else l=n}};
  const tajam=j=>{let m=0;for(let d=-5;d<=5;d++){const k=G[mod(j+d,N)].k;if(Math.abs(k)>Math.abs(m))m=k}return m};
  pita(TEPI+.6,-TEPI-.6,-.075,-.075,'#77706a');// bahu jalan
  pita(LB+.1,-LB-.1,-.035,-.035,'#494d54');
  // jejak ban di jalur cepat
  this.gr=garisBalap();pita(j=>this.gr[j]+1.25,j=>this.gr[j]-1.25,-.022,-.022,'#3d4147');
  for(const s of[1,-1]){pita(s*LB,s*(LB-.16),-.008,-.008,'#f4f2ea');pita(s>0?LB+1.15:-LB-.05,s>0?LB+.05:-LB-1.15,-.004,-.004,j=>(j>>1)%2?'#d7261e':'#f4f2ea',j=>{const k=tajam(j);return Math.abs(k)>.022})}
  // kotak start dan garis start kotak-kotak
  const kt=(s,o,w,p,col)=>{const[x,z,h]=diS(s,o);c.set(col);const n=P.length/3;for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){P.push(x+Math.cos(h)*a*w/2+Math.sin(h)*b*p/2,0,z-Math.sin(h)*a*w/2+Math.cos(h)*b*p/2);C.push(c.r,c.g,c.b)}I.push(n,n+2,n+1,n+1,n+2,n+3)};
  for(let i=0;i<20;i++)for(let j=0;j<3;j++)kt(j*.5-.5,(i-9.5)*.5,.5,.5,(i+j)%2?'#15171c':'#ffffff');
  for(let i=0;i<8;i++){const[s,o]=kotakStart(i);kt(s+2.5,o,2.4,.14,'#ffffff');for(const q of[-1.2,1.2])kt(s+1.7,o+q,.14,1.7,'#ffffff')}
  // pagar pembatas dan tumpukan ban di sisi luar tikungan
  for(const s of[1,-1]){const a=s*(TEPI+.55),b=s*(TEPI+.85),w=j=>(j>>2)%2?'#e9e9e7':'#c9ced6';pita(s>0?a:a,a,s>0?.86:-.05,s>0?-.05:.86,w);pita(s>0?b:a,s>0?a:b,.86,.86,w);pita(b,b,s>0?-.05:.86,s>0?.86:-.05,w);
   const luar=j=>{const k=tajam(j);return Math.abs(k)>.04&&k*s<0},d=s*(TEPI+.12),e=s*(TEPI+.54),wb=j=>j%2?'#22252e':(j>>1)%2?'#d7261e':'#f4f2ea';pita(d,d,s>0?.74:-.05,s>0?-.05:.74,wb,luar);pita(s>0?e:d,s>0?d:e,.74,.74,wb,luar)}
  const G0=new T.BufferGeometry;G0.setAttribute('position',new T.Float32BufferAttribute(P,3));G0.setAttribute('color',new T.Float32BufferAttribute(C,3));G0.setIndex(I);G0.computeVertexNormals();const jl=new T.Mesh(G0,tanahNyata(new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide})));jl.receiveShadow=true;g.add(jl);
  // rumput dan perbukitan keliling
  const tn=new Tumpuk;tn.isi(new T.CircleGeometry(290,64).rotateX(-PI/2),'#6f9a4a',{p:[SIRKUIT.x,-.13,SIRKUIT.z]});for(let i=0;i<34;i++){const a=i/34*PI*2,r=212+(i*37%23),h=17+(i*53%17);tn.isi(bola(14,8),i%2?'#5f8a42':'#688f49',{p:[SIRKUIT.x+Math.cos(a)*r,-4,SIRKUIT.z+Math.sin(a)*r],s:[34,h,30]})}const tm=new T.Mesh(tn.jadi(TANAHLIAT).geometry,jl.material);tm.receiveShadow=true;g.add(tm);
  // pelataran padok, gedung pit, dan podium
  const Q=(x,y)=>kePeta(x,y),pd=[(PADOK.x0+PADOK.x1)/2,(PADOK.z0+PADOK.z1)/2],pw=PADOK.x1-PADOK.x0+2,pp=PADOK.z1-PADOK.z0+2,pl=new Tumpuk;pl.isi(new T.PlaneGeometry(pw,pp).rotateX(-PI/2),'#b9b3a6',{p:[pd[0],-.05,pd[1]]});const pm=new T.Mesh(pl.jadi(TANAHLIAT).geometry,jl.material);pm.receiveShadow=true;g.add(pm);
  const[gx,gz]=Q(261,461),GW=54,GD=6.4;t.isi(kotakB(GW,6.4,GD,.06),'#f3f1ea',{p:[gx,3.2,gz]});t.isi(kotakB(GW+2,.4,GD+3,.08),B,{p:[gx,6.6,gz]});t.isi(kotakB(GW+2.2,.12,GD+3.2,.04),'#ffd028',{p:[gx,6.35,gz]});halangan.push({x:gx,z:gz,w:GW/2,d:GD/2,ry:0});
  const kc=new Tumpuk;for(let i=0;i<9;i++){const x=gx-GW/2+3+i*6;for(const s of[-1,1]){t.isi(kotakB(4.6,2.7,.10,.03),i%2?'#d7261e':B,{p:[x,1.45,gz+s*(GD/2+.02)]});for(let j=0;j<5;j++)t.isi(kotakB(4.4,.05,.05,.01),'#ffffff',{p:[x,.5+j*.5,gz+s*(GD/2+.08)]});kc.isi(kotakB(5.2,1.8,.08,.02),'#24374a',{p:[x,4.7,gz+s*(GD/2+.03)]})}}
  // loket pendaftaran
  {const[x,z]=LOKET;t.isi(kotakB(3.2,1,.8,.05),B,{p:[x,.5,z]});t.isi(kotakB(3.4,.08,1,.03),'#f3f1ea',{p:[x,1.03,z]});for(const a of[-1.7,1.7])for(const b of[-1.5,.4])t.isi(tabung(.05,.05,2.7,10),'#dfe3ea',{p:[x+a,1.35,z+b]});t.isi(kotakB(4,.12,2.7,.04),'#ffd028',{p:[x,2.74,z-.55]});halangan.push({x,z,w:1.7,d:.5,ry:0})}
  {const[x,z]=PODIUM;for(const[d,h,w]of[[0,.75,'#ffd028'],[-1.5,.5,'#dfe3ea'],[1.5,.32,'#c98a4f']]){t.isi(kotakB(1.45,h,1.4,.03),w,{p:[x+d,h/2,z]})}t.isi(kotakB(5.2,2.6,.12,.03),B,{p:[x,1.9,z-1.1]});for(const s of[-2.4,2.4])t.isi(tabung(.06,.06,3.2,10),'#dfe3ea',{p:[x+s,1.6,z-1.15]});halangan.push({x,z:z-.3,w:2.4,d:1.05,ry:0,t:.3})}
  // tribun: undakan, atap, dan penonton
  const org=[];for(const[x,y,w,h,a,m]of TB){const[X,Z]=Q(x,y),W=w*SK,H=Math.max(5,h*SK),mt=tengahDekat(X,Z);let r=a*PI/180;if(Math.sin(r)*(mt.x-X)+Math.cos(r)*(mt.z-Z)<0)r+=PI;const s=Math.sin(r),k=Math.cos(r),n=5,E=(lx,lz)=>[X+lx*k+lz*s,Z-lx*s+lz*k];for(let i=0;i<n;i++){const[px,pz]=E(0,H/2-(i+.5)*H/n);t.isi(kotakB(W,.55+i*.55,H/n,.03),i%2?'#c9ced6':'#dfe3ea',{p:[px,(.55+i*.55)/2,pz],r:[0,r,0]});const mk=Math.floor(W/.78);for(let j=0;j<mk;j++){if((j*7+i*13+x|0)%5<1)continue;const[u,v]=E(-W/2+(j+.5)*W/mk,H/2-(i+.55)*H/n);org.push([u,.55+i*.55,v,r,m])}}
   const[ax,az]=E(0,-.3);t.isi(kotakB(W+.6,.18,H+1.2,.05),m?'#d7261e':B,{p:[ax,5.6,az],r:[.06,r,0]});for(const q of[-W/2+.2,W/2-.2]){const[u,v]=E(q,-H/2+.1);t.isi(tabung(.09,.11,5.6,8),'#8d9096',{p:[u,2.8,v]})}}
  const RG=RINGAN?.62:1,OR=org.filter((_,i)=>(i*61%100)/100<RG),ot=new Tumpuk;ot.isi(kotakB(.42,.62,.28,.08),'#ffffff',{p:[0,.36,0]});ot.isi(bola(8,6),'#8a5a3c',{p:[0,.83,0],s:.145});ot.isi(bola(7,5),'#17120f',{p:[0,.90,-.02],s:.15});const og=ot.jadi(TANAHLIAT).geometry,om=new T.InstancedMesh(og,TANAHLIAT,OR.length),M=new T.Matrix4,Y=new T.Quaternion,U=new T.Vector3(0,1,0),S1=new T.Vector3(1,1,1),WR=['#d7261e','#1647b8','#ffd028','#ffffff','#1f8a4c','#22252e','#ff8fb0','#f0641e'];OR.forEach(([x,y,z,r],i)=>{om.setMatrixAt(i,M.compose(new T.Vector3(x,y,z),Y.setFromAxisAngle(U,r+(i%7-3)*.09),S1));om.setColorAt(i,c.set(WR[i*5%8]))});om.computeBoundingSphere();g.add(om);
  // gapura start dengan lima lampu
  {const[x,z,h]=diS(0);for(const s of[-1,1])t.isi(kotakB(.5,7,.5,.05),'#dfe3ea',{p:[x+Math.cos(h)*s*(TEPI+1.3),3.5,z-Math.sin(h)*s*(TEPI+1.3)],r:[0,h,0]});t.isi(kotakB(TEPI*2+3.4,1.7,.7,.06),B,{p:[x,6.6,z],r:[0,h,0]});for(const s of[-1,1]){const q=papan('SIRKUIT SOSMED',9,1.3,B,'#ffffff','#ffd028');q.position.set(x+Math.sin(h)*s*.38,6.6,z+Math.cos(h)*s*.38);q.rotation.y=h+(s<0?PI:0);g.add(q)}
   this.lampu=[0,1,2,3,4].map(i=>{const m=new T.Mesh(bola(12,8),new T.MeshBasicMaterial({color:'#2a0f0f'}));const o=(2-i)*.8;m.scale.setScalar(.27);m.position.set(x+Math.cos(h)*o-Math.sin(h)*.45,5.4,z-Math.sin(h)*o-Math.cos(h)*.45);g.add(m);return m});t.isi(kotakB(4.4,.8,.3,.06),'#15171c',{p:[x-Math.sin(h)*.24,5.4,z-Math.cos(h)*.24],r:[0,h,0]})}
  // papan nomor tikungan di sisi luar
  const luarT=i=>{const k=G[i].k;return k>0?-1:1};TIKUNG.forEach((i,n)=>{const o=luarT(i)*(TEPI+1.7),[x,z]=diS(G[mod(i-6,N)].s,o),q=papan(String(n+1),1.1,1.1,'#ffd028','#15171c','#15171c');q.position.set(x,1.7,z);q.rotation.y=G[mod(i-6,N)].h+PI;g.add(q);t.isi(tabung(.05,.05,1.7,8),'#8d9096',{p:[x,.6,z]})});
  const PP=(s,w,h,x,y,z,r=0,b='#ffffff',cl=B)=>{const q=papan(s,w,h,b,cl,'#ffd028');q.position.set(x,y,z);q.rotation.y=r;g.add(q)};PP('DAFTAR BALAP',3.4,.6,LOKET[0],3.1,LOKET[1]+.85);PP('PODIUM',3,.6,PODIUM[0],3.0,PODIUM[1]-1.0,0,B,'#ffffff');PP('PIT',4,1,gx,7.5,gz+3.4,0,B,'#ffffff');
  const kaca=kc.jadi(KILAP);g.add(kaca);const m=t.jadi(TANAHLIAT);m.castShadow=m.receiveShadow=true;g.add(m);
  // pohon di dalam dan luar sirkuit, tidak pernah di atas lintasan
  const TR=[],kosong=(x,z)=>{for(let i=0;i<N;i+=2)if(Math.hypot(G[i].x-x,G[i].z-z)<TEPI+5)return false;if(x>PADOK.x0-4&&x<PADOK.x1+4&&z>PADOK.z0-5&&z<PADOK.z1+5)return false;for(const[a,b,w,h]of TB){const[X,Z]=Q(a,b);if(Math.hypot(X-x,Z-z)<Math.max(w,h)*SK*.6+5)return false}return true};for(let i=0,s=7;i<900&&TR.length<(RINGAN?110:190);i++){s=(s*16807)%2147483647;const a=s/2147483647;s=(s*16807)%2147483647;const b=s/2147483647,x=SIRKUIT.x-150+a*300,z=SIRKUIT.z-155+b*310;if(kosong(x,z))TR.push([x,z,1+(i*13%9)/11])}
  const ph=new T.InstancedMesh(pohonJ(),[TANAHLIAT,BTANAM.pohon[1]],TR.length);TR.forEach(([x,z,s],i)=>ph.setMatrixAt(i,M.compose(new T.Vector3(x,-.1,z),Y.setFromAxisAngle(U,i),new T.Vector3(s*1.15,s*1.25,s*1.15))));ph.computeBoundingSphere();ph.receiveShadow=true;g.add(ph);
  g.updateMatrixWorld(true);g.visible=false;this.D.add(g)}
 tampil(y){if(y)this.bangun();if(this.g)this.g.visible=y}
 // n lampu merah menyala, -1 = hijau semua
 nyala(n){if(this.ln===n||!this.lampu)return;this.ln=n;this.lampu.forEach((m,i)=>m.material.color.set(n<0?'#28ff5a':i<n?'#ff2418':'#2a0f0f'))}
}
const tengahDekat=(x,z)=>{let b=G[0],d=1e9;for(const q of G){const e=(q.x-x)**2+(q.z-z)**2;if(e<d){d=e;b=q}}return b};
export const kotakStart=i=>[-7-i*5.2,i%2?-2.3:2.3];
// jalur cepat: garis yang memotong tikungan dari luar ke dalam, dihitung dengan menghaluskan garis sampai sependek dan selurus mungkin
let GB=null;export const garisBalap=()=>{if(GB)return GB;const o=new Float64Array(N),b=LB-1.5;for(let r=0;r<420;r++)for(let i=0;i<N;i++){const p=(j)=>{const m=mod(j,N),q=G[m];return[q.x+Math.cos(q.h)*o[m],q.z-Math.sin(q.h)*o[m]]},a=p(i-2),c=p(i+2),q=G[i],mx=(a[0]+c[0])/2-q.x,mz=(a[1]+c[1])/2-q.z,t=mx*Math.cos(q.h)-mz*Math.sin(q.h);o[i]=Math.max(-b,Math.min(b,o[i]+(t-o[i])*.9))}return GB=o};
// batas gerak: pembalap tetap di antara dua pagar, pejalan kaki tetap di padok
export const pasangBatas=f=>{LUARP.f=p=>{const i=f();if(i===null||i===undefined){p.x=Math.max(PADOK.x0,Math.min(PADOK.x1,p.x));p.z=Math.max(PADOK.z0,Math.min(PADOK.z1,p.z));return}const q=dekatS(p.x,p.z,i,10),b=TEPI-.5;if(Math.abs(q.o)>b){const e=(Math.abs(q.o)-b)*Math.sign(q.o),h=G[q.i].h;p.x-=Math.cos(h)*e;p.z+=Math.sin(h)*e}}};

// Jalan aspal: permukaan sendiri di atas tanah, jadi butiran, retakan, tambalan, dan bekas ban tetap tajam dari dekat.
// Garis putih, zebra, dan tepi beton berupa bentuk sungguhan, bukan gambar buram. Semua digambar dua kali jalan saja
import {T,RINGAN,potong} from './alat.js?v=ce12da5c';
import {JALUR,jarakGaris,hijauT,pantai,tepiJalan,titikJalan} from './denah.js?v=ce12da5c';
import {aspalNyata,catJalan} from './nyata.js?v=ce12da5c';
const titik=(P,d=1)=>{const L=[];let s=0;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,e]=P[i],l=Math.hypot(c-a,e-b),n=Math.max(1,Math.round(l/d));for(let k=0;k<n;k++)L.push([a+(c-a)*k/n,b+(e-b)*k/n,s+l*k/n]);s+=l}L.push([...P.at(-1),s]);return L};
// garis tepi seluruh jalan kampung sebagai lingkaran-lingkaran tertutup, ditambah segitiga aspalnya. Dihitung sekali
let TP;export const bidangJalan=()=>{if(TP)return TP;const S=RINGAN?1.5:1.25,N=JALUR.filter(j=>!j.bs),f=(x,z)=>tepiJalan(x,z,false),K=(i,k)=>(i+2000)*5000+k+2000,sel=new Set,nil=new Map;
 for(const j of N){const R=Math.ceil((j.w/2+2.2)/S);for(const[x,z]of[...titikJalan(j.p,S),j.p.at(-1)]){const a=Math.floor(x/S),b=Math.floor(z/S);for(let i=-R;i<=R;i++)for(let k=-R;k<=R;k++)sel.add(K(a+i,b+k))}}
 const V=[],nilai=(i,k)=>{const q=K(i,k);let v=nil.get(q);if(!v)nil.set(q,v={d:f(i*S,k*S)||-1e-6,x:i*S,z:k*S,q,n:-1});return v},sudut=v=>v.n<0?(v.n=V.push([v.x,v.z,v.d])-1):v.n,gr=(x,z)=>{const e=.05,a=f(x+e,z)-f(x-e,z),b=f(x,z+e)-f(x,z-e),l=Math.hypot(a,b)||1;return[a/l,b/l]},T3=[],sisi=new Map,next=new Map,
 potongan=(a,b)=>{const q=a.q<b.q?a.q+'_'+b.q:b.q+'_'+a.q;let n=sisi.get(q);if(n===undefined){const u=a.d/(a.d-b.d);let x=a.x+(b.x-a.x)*u,z=a.z+(b.z-a.z)*u,g;for(let k=0;k<3;k++){g=gr(x,z);const d=Math.max(-.5,Math.min(.5,f(x,z)));x-=g[0]*d;z-=g[1]*d}n=V.push([x,z,0])-1;sisi.set(q,n)}return n},
 tiga=(a,b,c)=>{const P=[a,b,c],m=P.filter(v=>v.d<0).length;if(!m)return;if(m===3){T3.push(sudut(a),sudut(b),sudut(c));return}for(let r=0;r<3;r++){const[p,q,s]=[P[r],P[(r+1)%3],P[(r+2)%3]];if(m===1&&p.d<0){const e=potongan(p,q),g=potongan(p,s);T3.push(sudut(p),e,g);next.set(e,g);return}if(m===2&&p.d>=0){const e=potongan(p,q),g=potongan(p,s);T3.push(e,sudut(q),sudut(s),e,sudut(s),g);next.set(g,e);return}}};
 for(const q of sel){const i=Math.floor(q/5000)-2000,k=q%5000-2000,a=nilai(i,k),b=nilai(i,k+1),c=nilai(i+1,k+1),d=nilai(i+1,k);tiga(a,b,c);tiga(a,c,d)}
 // rangkai jadi lingkaran, lalu buang titik yang tidak perlu di bagian lurus
 const L=[];while(next.size){const a=next.keys().next().value,R=[];let p=a;while(next.has(p)){R.push(V[p]);const n=next.get(p);next.delete(p);p=n}if(R.length<8)continue;const Q=[];let l=null;for(const[x,z]of R){const g=gr(x,z);if(l){const d=Math.hypot(x-l[0],z-l[1]);if(d<.35||d<4&&g[0]*l[2]+g[1]*l[3]>.9975)continue}Q.push(l=[x,z,g[0],g[1]])}Q.push(Q[0]);
  // tikungan ditambah titik supaya lengkungnya halus
  const H=[Q[0]],belah=(a,b,n)=>{const c=a[2]*b[2]+a[3]*b[3],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(n<3&&c<.993&&d>.3){let x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,g;for(let k=0;k<2;k++){g=gr(x,z);const e=Math.max(-.3,Math.min(.3,f(x,z)));x-=g[0]*e;z-=g[1]*e}g=gr(x,z);const m=[x,z,g[0],g[1]];belah(a,m,n+1);belah(m,b,n+1)}else H.push(b)};for(let i=1;i<Q.length;i++)belah(Q[i-1],Q[i],0);L.push(H)}
 return TP={V,T3,L}};
export const buatAspal=(IR,ZEBRA)=>{const O=()=>({p:[],j:[],i:[]}),D0=O(),DT=O(),DB=O(),C=O(),titikD=(o,x,y,z,j)=>{o.p.push(x,y+hijauT(x,z),z);o.j.push(...j);return o.p.length/3-1},segi=(o,a,b,c,d)=>o.i.push(a,b,c,b,d,c),dalam=(x,z)=>x>IR.x0+.5&&x<IR.x1-.5&&z>IR.z0+.5&&z<IR.z1-.5&&pantai(x,z)<-2.5;
 // ---- kampung: satu hamparan aspal, lalu batu tepi, garis putih, dan beton mengikuti pinggirnya tanpa putus
 {const{V,T3,L}=bidangJalan(),U=JALUR.filter(j=>j.u&&!j.bs),B9=JALUR.filter(j=>j.bs),polos=JALUR.filter(j=>!j.g),dk=(A,x,z,r)=>A.some(j=>jarakGaris(j.p,x,z)<j.w/2+r),ada=(x,z)=>pantai(x,z)<-2.5||dk(U,x,z,.6),id=V.map(([x,z,d])=>ada(x,z)?titikD(D0,x,.016,z,[Math.min(9,-d),0,0,0]):-1);
  for(let i=0;i<T3.length;i+=3){const a=id[T3[i]],b=id[T3[i+1]],c=id[T3[i+2]];if(a>=0&&b>=0&&c>=0)D0.i.push(a,b,c)}
  for(const Q of L){let s=0,l=null;for(const[x,z,a,b]of Q){if(l)s+=Math.hypot(x-l.x,z-l.z);const q={x,z,a,b,s,ok:ada(x,z)&&!dk(B9,x,z,.05),g:!dk(polos,x,z,.4)},t=(o,y,D,j)=>titikD(D,x+a*o,y,z+b*o,j);
   if(q.ok){q.b=[t(-.60,.0205,DT,[.60,s,2,0]),t(.01,.0205,DT,[0,s,2,0])];q.k=[[0,.0205],[.03,.055],[.27,.055],[.31,0]].map(([o,y])=>t(o,y,DT,[o,s,-1,0]));if(q.g)q.c=[t(-.80,.024,C,[0,s]),t(-.71,.024,C,[1,s])]}
   if(l&&l.ok&&q.ok){segi(DT,l.b[0],l.b[1],q.b[0],q.b[1]);for(let e=0;e<3;e++)segi(DT,l.k[e],l.k[e+1],q.k[e],q.k[e+1]);if(l.g&&q.g)segi(C,l.c[0],l.c[1],q.c[0],q.c[1])}l=q}}}
 JALUR.forEach((J,n)=>{const D=DB,K9=!J.bs;const L=titik(J.p,1.6),h=J.w/2,N=L.length,tutup=Math.hypot(L[0][0]-L[N-1][0],L[0][1]-L[N-1][1])<.1,Y=.010+(J.g?.006:0)+(n===1?.003:0)+n*.0003,lain=(x,z,r)=>JALUR.some((k,m)=>m!==n&&jarakGaris(k.p,x,z)<k.w/2+r);let S=null;
  const T0=L.map(([x,z,s],i)=>{const a=L[i?i-1:tutup?N-2:0],b=L[i<N-1?i+1:tutup?1:N-1],e=b[0]-a[0],f=b[1]-a[1],l=Math.hypot(e,f)||1,nx=-f/l,nz=e/l;return{x,z,s,nx,nz,ada:J.u||dalam(x,z),bk:[-1,1].map(q=>lain(x+nx*h*q,z+nz*h*q,.30)),tg:K9?JALUR.some((k,m)=>{if(m===n)return false;const d=jarakGaris(k.p,x,z);return d<k.w/2+1&&!(m>n&&d<.4)}):lain(x,z,.1),zb:ZEBRA.some(q=>Math.hypot(q[0]-x,q[1]-z)<2.3)}});
  const di=(q,o,y,G,c)=>titikD(G,q.x+q.nx*o,y,q.z+q.nz*o,c);
  if(!K9)for(let i=1;i<N;i++){const a=T0[i-1],b=T0[i];if(!a.ada||!b.ada)continue;
   {const v=[a,b].flatMap(q=>[di(q,-h,Y,D,[-h,q.s,h,n]),di(q,0,Y+.012,D,[0,q.s,h,n]),di(q,h,Y,D,[h,q.s,h,n])]);segi(D,v[0],v[1],v[3],v[4]);segi(D,v[1],v[2],v[4],v[5])}
   [-1,1].forEach((q,k)=>{if(a.bk[k]||b.bk[k])return;
    // tepi beton: sisi miring lalu bagian atas. angka ketiga negatif menandai beton
    const v=[a,b].flatMap(t=>[di(t,q*h,Y,D,[0,t.s,-1,n]),di(t,q*(h+.03),.052,D,[.03,t.s,-1,n]),di(t,q*(h+.27),.052,D,[.27,t.s,-1,n]),di(t,q*(h+.31),.0,D,[.31,t.s,-1,n])]);for(let e=0;e<3;e++)q>0?segi(D,v[e],v[e+1],v[e+4],v[e+5]):segi(D,v[e+1],v[e],v[e+5],v[e+4]);
    if(J.g&&!a.zb&&!b.zb){const u=h-.26,w=.045,c=[a,b].flatMap(t=>[di(t,q*u-w,Y+.007,C,[0,t.s]),di(t,q*u+w,Y+.007,C,[1,t.s])]);segi(C,c[0],c[1],c[2],c[3])}})}
  // garis putus di tengah, 1,5 m tiap 3 m
  if(J.g){const pada=s=>{let i=1;while(i<N-1&&L[i][2]<s)i++;const a=T0[i-1],b=T0[i],u=(s-a.s)/(b.s-a.s||1);return{x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,nx:a.nx,nz:a.nz,s,ada:a.ada&&b.ada,x0:a.tg||b.tg||a.zb||b.zb}};for(let s=.8;s+1.5<L[N-1][2];s+=3){const Q=[0,.75,1.5].map(e=>pada(s+e));if(Q.some(q=>!q.ada||q.x0))continue;const y9=K9?.024:Y+.018,v=Q.flatMap(q=>[di(q,-.065,y9,C,[0,q.s]),di(q,.065,y9,C,[1,q.s])]);segi(C,v[0],v[1],v[2],v[3]);segi(C,v[2],v[3],v[4],v[5])}}});
 for(const[a,b,v]of ZEBRA)for(let i=-4;i<=4;i++){const q=i*.70,w=.21,l=1.45,Q=v?[[a-l,b+q-w],[a-l,b+q+w],[a+l,b+q-w],[a+l,b+q+w]]:[[a+q+w,b-l],[a+q-w,b-l],[a+q+w,b+l],[a+q-w,b+l]],c=Q.map(([x,z],k)=>titikD(C,x,.026,z,[k%2,k>1?2.9:0]));segi(C,...c)}
 const jadi=(o,k,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('aJ',new T.Float32BufferAttribute(o.j,k));g.setIndex(o.i);g.computeVertexNormals();g.computeBoundingSphere();const s=new T.Mesh(g,m);s.receiveShadow=true;return potong(s,90)},G=new T.Group;{const b=jadi(DB,4,aspalNyata(1));b.traverse(m=>m.renderOrder=1);const c=jadi(C,2,catJalan());c.traverse(m=>m.renderOrder=2);const mt=aspalNyata();mt.polygonOffsetFactor=-2;mt.polygonOffsetUnits=-6;const tp=jadi(DT,4,mt);G.add(jadi(D0,4,aspalNyata()),tp,b,c)}return G};

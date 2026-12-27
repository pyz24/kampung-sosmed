// Jalan aspal: permukaan sendiri di atas tanah, jadi butiran, retakan, tambalan, dan bekas ban tetap tajam dari dekat.
// Garis putih, zebra, dan tepi beton berupa bentuk sungguhan, bukan gambar buram. Semua digambar dua kali jalan saja
import {T,RINGAN,potong} from './alat.js?v=6b1fd34e';
import {JALUR,jarakGaris,hijauT,pantai} from './denah.js?v=6b1fd34e';
import {aspalNyata,catJalan} from './nyata.js?v=6b1fd34e';
const titik=(P,d=1)=>{const L=[];let s=0;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,e]=P[i],l=Math.hypot(c-a,e-b),n=Math.max(1,Math.round(l/d));for(let k=0;k<n;k++)L.push([a+(c-a)*k/n,b+(e-b)*k/n,s+l*k/n]);s+=l}L.push([...P.at(-1),s]);return L};
export const buatAspal=(IR,ZEBRA)=>{const D0={p:[],j:[],i:[]},DB={p:[],j:[],i:[]},C={p:[],j:[],i:[]},titikD=(o,x,y,z,j)=>{o.p.push(x,y+hijauT(x,z),z);o.j.push(...j);return o.p.length/3-1},segi=(o,a,b,c,d)=>o.i.push(a,b,c,b,d,c),dalam=(x,z)=>x>IR.x0+.5&&x<IR.x1-.5&&z>IR.z0+.5&&z<IR.z1-.5&&pantai(x,z)<-2.5;
 JALUR.forEach((J,n)=>{const D=J.bs?DB:D0;const L=titik(J.p,1.6),h=J.w/2,N=L.length,tutup=Math.hypot(L[0][0]-L[N-1][0],L[0][1]-L[N-1][1])<.1,Y=.010+(J.g?.006:0)+(n===1?.003:0)+n*.0003,lain=(x,z,r)=>JALUR.some((k,m)=>m!==n&&jarakGaris(k.p,x,z)<k.w/2+r);let S=null;
  const T0=L.map(([x,z,s],i)=>{const a=L[i?i-1:tutup?N-2:0],b=L[i<N-1?i+1:tutup?1:N-1],e=b[0]-a[0],f=b[1]-a[1],l=Math.hypot(e,f)||1,nx=-f/l,nz=e/l;return{x,z,s,nx,nz,ada:J.u||dalam(x,z),bk:[-1,1].map(q=>lain(x+nx*h*q,z+nz*h*q,.30)),tg:lain(x,z,.1),zb:ZEBRA.some(q=>Math.hypot(q[0]-x,q[1]-z)<2.3)}});
  const di=(q,o,y,G,c)=>titikD(G,q.x+q.nx*o,y,q.z+q.nz*o,c);
  for(let i=1;i<N;i++){const a=T0[i-1],b=T0[i];if(!a.ada||!b.ada)continue;
   {const v=[a,b].flatMap(q=>[di(q,-h,Y,D,[-h,q.s,h,n]),di(q,0,Y+.012,D,[0,q.s,h,n]),di(q,h,Y,D,[h,q.s,h,n])]);segi(D,v[0],v[1],v[3],v[4]);segi(D,v[1],v[2],v[4],v[5])}
   [-1,1].forEach((q,k)=>{if(a.bk[k]||b.bk[k])return;
    // tepi beton: sisi miring lalu bagian atas. angka ketiga negatif menandai beton
    const v=[a,b].flatMap(t=>[di(t,q*h,Y,D,[0,t.s,-1,n]),di(t,q*(h+.03),.052,D,[.03,t.s,-1,n]),di(t,q*(h+.27),.052,D,[.27,t.s,-1,n]),di(t,q*(h+.31),.0,D,[.31,t.s,-1,n])]);for(let e=0;e<3;e++)q>0?segi(D,v[e],v[e+1],v[e+4],v[e+5]):segi(D,v[e+1],v[e],v[e+5],v[e+4]);
    if(J.g&&!a.zb&&!b.zb){const u=h-.26,w=.045,c=[a,b].flatMap(t=>[di(t,q*u-w,Y+.007,C,[0,t.s]),di(t,q*u+w,Y+.007,C,[1,t.s])]);segi(C,c[0],c[1],c[2],c[3])}})}
  // garis putus di tengah, 1,5 m tiap 3 m
  if(J.g){const pada=s=>{let i=1;while(i<N-1&&L[i][2]<s)i++;const a=T0[i-1],b=T0[i],u=(s-a.s)/(b.s-a.s||1);return{x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,nx:a.nx,nz:a.nz,s,ada:a.ada&&b.ada,x0:a.tg||b.tg||a.zb||b.zb}};for(let s=.8;s+1.5<L[N-1][2];s+=3){const Q=[0,.75,1.5].map(e=>pada(s+e));if(Q.some(q=>!q.ada||q.x0))continue;const v=Q.flatMap(q=>[di(q,-.065,Y+.018,C,[0,q.s]),di(q,.065,Y+.018,C,[1,q.s])]);segi(C,v[0],v[1],v[2],v[3]);segi(C,v[2],v[3],v[4],v[5])}}});
 for(const[a,b,v]of ZEBRA)for(let i=-3;i<=3;i++){const q=i*.72,w=.21,l=1.45,Q=v?[[a-l,b+q-w],[a-l,b+q+w],[a+l,b+q-w],[a+l,b+q+w]]:[[a+q+w,b-l],[a+q-w,b-l],[a+q+w,b+l],[a+q-w,b+l]],c=Q.map(([x,z],k)=>titikD(C,x,.044,z,[k%2,k>1?2.9:0]));segi(C,...c)}
 const jadi=(o,k,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(o.p,3));g.setAttribute('aJ',new T.Float32BufferAttribute(o.j,k));g.setIndex(o.i);g.computeVertexNormals();g.computeBoundingSphere();const s=new T.Mesh(g,m);s.receiveShadow=true;return potong(s,90)},G=new T.Group;{const b=jadi(DB,4,aspalNyata(1));b.traverse(m=>m.renderOrder=1);const c=jadi(C,2,catJalan());c.traverse(m=>m.renderOrder=2);G.add(jadi(D0,4,aspalNyata()),b,c)}return G};

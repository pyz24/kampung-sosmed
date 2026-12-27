// Fisika tabrakan kendaraan balap, tanpa pustaka tambahan. Tiap kendaraan diwakili beberapa lingkaran sepanjang badannya.
// Benda: {x,z,h arah hadap, v laju maju, kx,kz dorongan samping, w putaran, m berat, L jarak lingkaran, r jari-jari}
export const badan=(q,motor)=>Object.assign(q,{kx:0,kz:0,w:0,m:motor?.45:1,I:motor?.32:1.5,L:motor?[-.62,.62]:[-1.32,0,1.32],r:motor?.44:.93,mt:motor?1:0});
const jepit=(v,a)=>v>a?a:v<-a?-a:v;
// dorongan (jx,jz) di titik (rx,rz) dari pusat: yang searah hadap menambah laju, sisanya menggeser badan ke samping, dan sebagian memutar
export const dorong=(b,jx,jz,rx,rz)=>{const s=Math.sin(b.h),c=Math.cos(b.h),ax=jx/b.m,az=jz/b.m,l=ax*s+az*c;b.v+=l;b.kx+=ax-l*s;b.kz+=az-l*c;const k=Math.hypot(b.kx,b.kz);if(k>9){b.kx*=9/k;b.kz*=9/k}b.w=jepit(b.w+(rz*jx-rx*jz)/b.I*.55,2.6)};
// cengkeraman ban mengembalikan kendaraan ke jalurnya. hasil: pergeseran yang harus ditambahkan
export const redam=(b,dt)=>{b.x+=b.kx*dt;b.z+=b.kz*dt;b.h+=b.w*dt;const f=Math.exp(-dt*3.1);b.kx*=f;b.kz*=f;b.w*=Math.exp(-dt*3.6)};
// satu pasang kendaraan. ka/kb: 1 kalau benda itu boleh digerakkan di HP ini. Hasil: kuat benturan, 0 kalau tidak kena
export const HB={x:0,z:0,k:0};
export const bentur=(a,b,ka=1,kb=1)=>{const dx=a.x-b.x,dz=a.z-b.z;if(dx*dx+dz*dz>25)return 0;const sa=Math.sin(a.h),ca=Math.cos(a.h),sb=Math.sin(b.h),cb=Math.cos(b.h),R=a.r+b.r;let m=0,nx=0,nz=0,px=0,pz=0;
 for(const i of a.L)for(const j of b.L){let ux=dx+sa*i-sb*j,uz=dz+ca*i-cb*j;const d=Math.hypot(ux,uz),t=R-d;if(t>m){m=t;if(d<1e-4){ux=ca;uz=-sa}else{ux/=d;uz/=d}nx=ux;nz=uz;px=b.x+sb*j+ux*b.r;pz=b.z+cb*j+uz*b.r}}
 if(!m)return 0;const ia=ka/a.m,ib=kb/b.m,bagi=ia+ib||1,p=Math.min(m,.5);
 // pemain lain digerakkan HP-nya sendiri: di sini kita hanya mundur setengah, setengahnya lagi dia yang mundur
 if(ka){const g=p*(kb?ia/bagi:.55);a.x+=nx*g;a.z+=nz*g}if(kb){const g=p*(ka?ib/bagi:.55);b.x-=nx*g;b.z-=nz*g}
 const ax=px-a.x,az=pz-a.z,bx=px-b.x,bz=pz-b.z,vx=(sa*a.v+a.kx+a.w*az)-(sb*b.v+b.kx+b.w*bz),vz=(ca*a.v+a.kz-a.w*ax)-(cb*b.v+b.kz-b.w*bx),vn=vx*nx+vz*nz;HB.x=px;HB.z=pz;if(vn>=0)return .001;
 const J=-1.32*vn/(1/a.m+1/b.m),tx=vx-vn*nx,tz=vz-vn*nz,tl=Math.hypot(tx,tz),g=tl>.01?Math.min(.18*J,tl*.35/(1/a.m+1/b.m))/tl:0,jx=nx*J-tx*g,jz=nz*J-tz*g;if(ka)dorong(a,jx,jz,ax,az);if(kb)dorong(b,-jx,-jz,bx,bz);return HB.k=-vn};
// pagar: q titik lintasan terdekat {h}, o jarak dari garis tengah, B batas. Memantul, melambat, lalu diluruskan searah pagar
export const pagar=(b,o,hj,B)=>{const e=b.h-hj,uj=b.L[b.L.length-1],t=Math.abs(uj*Math.sin(e))+b.r*.95,lebih=Math.abs(o)+t-B;if(lebih<=0)return 0;const s=Math.sign(o),ox=Math.cos(hj)*s,oz=-Math.sin(hj)*s;b.x-=ox*Math.min(lebih,.6);b.z-=oz*Math.min(lebih,.6);const sh=Math.sin(b.h),ch=Math.cos(b.h),vo=(sh*b.v+b.kx)*ox+(ch*b.v+b.kz)*oz;if(vo<=.15)return .001;
 const j=vo*1.3,f=sh*ox+ch*oz;b.kx-=ox*j*(1-Math.abs(f)*.45);b.kz-=oz*j*(1-Math.abs(f)*.45);b.v-=Math.sign(b.v)*Math.min(Math.abs(b.v),vo*(.28+Math.abs(f)*.85));let a=Math.atan2(Math.sin(e),Math.cos(e));if(Math.abs(a)>Math.PI/2)a-=Math.sign(a)*Math.PI;b.w=jepit(b.w-a*Math.min(3.2,vo*.55),2.4);HB.x=b.x+ox*t;HB.z=b.z+oz*t;return HB.k=vo};

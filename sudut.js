// Sudut-sudut Kampung SOSMED: rambatan di tembok, kotak bunga, lentera, gentong, sepeda, pakis di tepi jalan, dan meja kopi.
import {RINGAN,IRIT} from './alat.js?v=98b72c00';
import {TEMPAT,JALUR,SETAPAK,KIOS,titikJalan,jarakJalan,jarakSetapak} from './denah.js?v=98b72c00';
import {rinci} from './detail.js?v=98b72c00';
const PI=Math.PI,K='kampung',acak=(b=>()=>((b=Math.imul(b^b>>>15,1|b)+0x6D2B79F5|0)>>>0)/4294967296)(2207);
export const sudutKampung=({halangan,KURSI,berumput})=>{
 const kosong=(x,z,m)=>berumput(x,z)>.5&&jarakJalan(x,z)>m*.6&&jarakSetapak(x,z)>.5&&!halangan.some(h=>h.r?Math.hypot(h.x-x,h.z-z)<h.r+m:h.w&&Math.abs((x-h.x)*Math.cos(h.ry||0)-(z-h.z)*Math.sin(h.ry||0))<h.w+m&&Math.abs((x-h.x)*Math.sin(h.ry||0)+(z-h.z)*Math.cos(h.ry||0))<h.d+m);
 const taruh=(n,x,z,r=0,s=1,R=0)=>{rinci(K,n,x,0,z,r,s);if(R)halangan.push({x,z,r:R})};
 // balai desa
 {const[X,Z]=TEMPAT.kantor,z=Z-1;for(const u of[-6.2,-3.9,3.9,6.2])rinci(K,'kotakbunga',X+u,1.17,z+4.0,0,1.35);for(const s of[-1,1]){for(const v of[-3.6,-.9])rinci(K,'rambatan',X+s*8.08,.02,z+v,s*PI/2,1.15);rinci(K,'rambatan',X+s*7.75,.38,z+3.94,0,1.05);taruh('gentong',X+s*8.7,z+5.2,s,1,.5);for(const u of[1.75,4.6])rinci(K,'lentera',X+s*u,2.75,z+6.45,0,1.3)}}
 // mushola
 {const[X,Z]=TEMPAT.mushola;for(const u of[-5.2,-1.75,1.75,5.2])rinci(K,'lentera',X+u,3.0,Z+7.18,0,1.3);for(const v of[-4.0,.1,4.0])rinci(K,'rambatan',X+5.72,.45,Z+v,PI/2,.9);for(const u of[-4,0,4])rinci(K,'rambatan',X+u,.05,Z-4.94-(u?0:1.15),PI,1.1);taruh('onthel',X-4.6,Z+10.2,.3,1);taruh('onthel',X-3.4,Z+10.4,.2,1)}
 // kafe dan resto, menghadap ke barat
 for(const i of['kafe','resto']){const[x,z]=TEMPAT[i],r=-PI/2,D=(u,v)=>[x+u*Math.cos(r)+v*Math.sin(r),z-u*Math.sin(r)+v*Math.cos(r)],T9=(n,u,v,y,q,e=1)=>{const[a,b]=D(u,v);rinci(K,n,a,y,b,r+q,e)};for(const s of[-1,1]){T9('rambatan',s*4.24,-1.2,.1,s*PI/2,1.2);T9('rambatan',s*4.24,-4.6,.1,s*PI/2,1.2);T9('lentera',s*1.14,.63,2.15,0,1.4);T9('kotakbunga',s*2.6,.70,.74,0,1.9);const[a,b]=D(s*4.7,1.3);taruh(s>0?'gentong':'tong',a,b,r,.9,.45)}}
 // pos ronda dan kios: kopi, gorengan, kartu domino
 {const[x,z]=TEMPAT.pos;for(const[a,b,r]of[[-3.6,2.6,.3]])if(kosong(x+a,z+b,.6)){taruh('mejakopi',x+a,z+b,r,1,.55);for(const s of[-1,1])KURSI.push([x+a+s*1.1*Math.cos(r),z+b-s*1.1*Math.sin(r),Math.atan2(-s*Math.cos(r),s*Math.sin(r)),.42])}}
 KIOS.forEach(([x,z,r],i)=>{const D=(u,v)=>[x+u*Math.cos(r)+v*Math.sin(r),z-u*Math.sin(r)+v*Math.cos(r)];for(const s of[-1,1])rinci(K,'lentera',...((a)=>[a[0],2.45,a[1]])(D(s*2.18,1.21)),r,1.15);const[a,b]=D(i%2?-2.9:2.8,-1.3);if(!halangan.some(h=>h.r&&Math.hypot(h.x-a,h.z-b)<h.r+.5))taruh(i%2?'tong':'gentong',a,b,r+i,.9,.5)});
 // tepi jalan: tiang lentera kayu, pakis, batu berlumut, pohon pisang
 for(const[i,s,o]of[[0,26,14],[2,16,3],[13,22,2],[14,19,17],[4,20,30]]){titikJalan(JALUR[i].p,s,o).forEach(([x,z,r],n)=>{const e=n%2?-1:1,q=JALUR[i].w/2+1.5,X=x+Math.cos(r)*e*q,Z=z-Math.sin(r)*e*q;if(X<-93||!kosong(X,Z,.4))return;taruh('tiangkayu',X,Z,Math.atan2(Z-z,x-X),1,.16)})}
 {const n=IRIT>1?2:RINGAN?1.5:1;JALUR.forEach((j,i)=>{if(j.u)return;titikJalan(j.p,2.6*n,1).forEach(([x,z,r])=>{for(const e of[-1,1]){const q=j.w/2+1.35+acak()*2.4,X=x+Math.cos(r)*e*q,Z=z-Math.sin(r)*e*q,p=acak();if(p>.62||!kosong(X,Z,.35))continue;taruh(p<.40?'pakis':'batukampung',X,Z,acak()*6.3,p<.40?.8+acak()*.7:.6+acak()*.6)}})});
  SETAPAK.forEach(P=>titikJalan(P,3.4*n,1).forEach(([x,z,r],k)=>{const e=k%2?1:-1,X=x+Math.cos(r)*e*1.7,Z=z-Math.sin(r)*e*1.7;if(kosong(X,Z,.3))taruh(k%3?'pakis':'batukampung',X,Z,acak()*6.3,.7+acak()*.6)}));
  for(let i=0,k=0;i<400&&k<26;i++){const j=JALUR[[0,13,14,2][i%4]],L=j.p[Math.floor(acak()*j.p.length)],X=L[0]+(acak()-.5)*26,Z=L[1]+(acak()-.5)*26;if(jarakJalan(X,Z)<3||X<-91||!kosong(X,Z,1.2))continue;k++;taruh('pohonpisang',X,Z,acak()*6.3,1+acak()*.5,.22)}}
 // bangku batu menghadap jalan
 for(const[i,s,o]of[[13,31,20],[14,27,34],[0,48,58]])titikJalan(JALUR[i].p,s,o).forEach(([x,z,r],n)=>{const e=n%2?1:-1,q=JALUR[i].w/2+1.7,X=x+Math.cos(r)*e*q,Z=z-Math.sin(r)*e*q;if(X<-93||!kosong(X,Z,.9))return;const h=Math.atan2(x-X,z-Z);taruh('bangkubatu',X,Z,h);halangan.push({x:X,z:Z,w:.78,d:.22,ry:h,t:.5});for(const u of[-.4,.4])KURSI.push([X+u*Math.cos(h),Z-u*Math.sin(h),h,.5])})};

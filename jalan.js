// Nama jalan: papan hijau di tiap simpang, tulisan saat masuk jalan baru, dan alamat rumah.
import * as T from './three.module.min.js?v=17e10480';import {Tumpuk,tabung,bola} from './alat.js?v=17e10480';import {JALUR,jarakGaris} from './denah.js?v=17e10480';
const PI=Math.PI;
// alamat rumah: nomor jalan di JALUR, nomor rumah (sama dengan nomor di sertifikat)
export const ALAMAT={vila:[7,1],rumah1:[7,2],rumah2:[7,3],rumah3:[6,4],rumah5:[6,5],rumah6:[7,6]};
export const alamat=id=>{const a=ALAMAT[id];return a?`${JALUR[a[0]].n} No. ${a[1]}, ${JALUR[a[0]].b}`:''};
export const namaJalan=i=>JALUR[i].b?`${JALUR[i].n}, ${JALUR[i].b}`:JALUR[i].n;
// papan: x, z, lalu [nomor jalan, arah hadap]
export const PAPAN=[[49.5,3.6,[[4,PI/2],[3,0]]],[49.5,19.6,[[4,PI/2],[6,0]]],[49.6,42.9,[[4,PI/2],[7,0]]],[87.5,3.6,[[5,PI/2],[3,0]]],[87.5,26.4,[[5,PI/2],[6,0]]],[87.5,42.9,[[5,PI/2],[7,0]]],[39.6,3.8,[[3,0],[1,PI/4]]],[4.4,-39.6,[[2,PI/2],[1,-PI/4]]],[-39.4,3.2,[[0,-PI/4],[1,PI/4]]],[16.4,56.6,[[0,PI*.42]]],[38.6,-67.4,[[2,.52]]]];
export const papanJalan=(blok)=>{const g=new T.Group,n=JALUR.length,c=document.createElement('canvas');c.width=1024;c.height=n*128;const x=c.getContext('2d');JALUR.forEach((j,i)=>{const y=i*128;x.fillStyle='#0c6a3c';x.fillRect(0,y,1024,128);x.strokeStyle='#fff';x.lineWidth=7;x.strokeRect(10,y+10,1004,108);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';let u=j.b?56:66;const s=j.n.toUpperCase();do{x.font=`700 ${u}px "Barlow Condensed",Barlow,Arial,sans-serif`;u-=2}while(x.measureText(s).width>930);x.fillText(s,512,y+(j.b?48:66));if(j.b){x.font='600 36px "Barlow Condensed",Barlow,Arial,sans-serif';x.fillText(j.b.toUpperCase(),512,y+96)}});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const P=[],U=[],N=[],I=[],W=1.75,H=W/8*1.18;
 const S=new Tumpuk;for(const[X,Z,L]of PAPAN){S.isi(tabung(.035,.045,2.95,8),'#8d959c',{p:[X,1.475,Z]});S.isi(bola(8,6),'#8d959c',{p:[X,2.97,Z],s:.055});blok?.(X,Z);L.forEach(([i,r],k)=>{const y=2.72-k*(H+.05),a=Math.cos(r),b=-Math.sin(r),v0=1-(i+1)/n,v1=1-i/n;for(const s of[1,-1]){const o=P.length/3,nx=Math.sin(r)*s,nz=Math.cos(r)*s;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(X+a*u*W/2*s+nx*.05,y+v*H/2,Z+b*u*W/2*s+nz*.05);N.push(nx,0,nz);U.push(u<0?0:1,v<0?v0:v1)}I.push(o,o+1,o+2,o,o+2,o+3)}})}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);const m=new T.Mesh(G,new T.MeshStandardMaterial({map:t,roughness:.5,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.12}));g.add(m,S.jadi());return g};
// jalan yang sedang dilalui. Tulisan muncul kalau sudah benar-benar masuk, bukan cuma menyeberang
export class NamaJalan{constructor(e){this.e=e;this.i=-1;this.c=-1;this.t=0;this.q=0}
 di(p){let b=-1,d=1e9;JALUR.forEach((j,i)=>{const s=jarakGaris(j.p,p.x,p.z)-j.w/2;if(s<1.1&&s<d-(i===this.i?0:.6)){d=s;b=i}});return b}
 gerak(dt,p,on){this.q-=dt;if(this.q>0)return;this.q=.25;if(!on){this.e.hidden=true;return}const i=this.di(p);if(i!==this.c){this.c=i;this.t=0}else this.t+=.25;if(i<0){if(this.t>6)this.i=-1}else if(i!==this.i&&this.t>=.75){this.i=i;const j=JALUR[i];this.e.textContent='';const a=document.createElement('b');a.textContent=j.n;this.e.append(a);if(j.b)this.e.append(' '+j.b);this.e.hidden=false;this.e.classList.remove('usai');this.sisa=3.2}
  if(this.sisa>0&&(this.sisa-=.25)<=0){this.e.classList.add('usai');setTimeout(()=>{if(!(this.sisa>0))this.e.hidden=true},400)}}}

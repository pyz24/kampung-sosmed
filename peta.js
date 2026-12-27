// Penunjuk jalan: rute lewat jalan kampung, peta kecil di layar, dan garis rute di Peta HP.
import {KOTA,JALUR,SETAPAK,titikJalan,garisPantai,SUNGAI} from './denah.js?v=5dbb385d';
let N=null,E=null;const jr=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const siap=()=>{if(N)return;N=[];E=[];const tb=(P,m,w)=>{const L=titikJalan(P,4).map(q=>[q[0],q[1]]),e=P[P.length-1];if(!L.length||jr(L[L.length-1],e)>.5)L.push([e[0],e[1]]);const a=N.length;L.forEach((q,i)=>{N.push([q[0],q[1],w]);E.push([]);if(i){const d=jr(q,L[i-1])*m;E[a+i].push([a+i-1,d]);E[a+i-1].push([a+i,d])}})};
 for(const j of JALUR)tb(j.p,1,j.w);for(const s of SETAPAK)tb(s,1.5,1.9);
 // persimpangan: titik dari jalan lain yang menempel
 for(let i=0;i<N.length;i++)for(let k=i+2;k<N.length;k++){const d=jr(N[i],N[k]);if(d<4.6&&!E[i].some(e=>e[0]===k)){E[i].push([k,d+.5]);E[k].push([i,d+.5])}}};
// potong jalan di luar aspal hanya kalau tidak ada bangunan atau pagar yang menghalangi. H: daftar halangan, air(x,z): true kalau air
let H=[],air=()=>false;export const aturHalangan=(h,f)=>{H=h;air=f};
const buntu=(a,b)=>{const L=jr(a,b),n=Math.ceil(L/.8);if(n<2)return 0;const x0=Math.min(a[0],b[0]),x1=Math.max(a[0],b[0]),z0=Math.min(a[1],b[1]),z1=Math.max(a[1],b[1]),D=[];for(const h of H){if(h.r?h.r<.6:h.w<.6&&h.d<.6)continue;if(h.t!==undefined&&h.t<.45||h.y0>1.5)continue;const m=h.r||Math.hypot(h.w,h.d);if(h.x+m<x0||h.x-m>x1||h.z+m<z0||h.z-m>z1)continue;D.push(h)}
 for(let i=2;i<n-1;i++){const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;if(air(x,z))return 90;for(const h of D){const u=x-h.x,v=z-h.z;if(h.r){if(u*u+v*v<h.r*h.r)return 70;continue}const c=Math.cos(h.ry||0),s=Math.sin(h.ry||0);if(Math.abs(u*c-v*s)<h.w+.35&&Math.abs(u*s+v*c)<h.d+.35)return 70}}return 0};
// daftar titik dari a ke b menyusuri jalan
export const rute=(a,b)=>{siap();const L=jr(a,b);if(L<14&&!buntu(a,b))return[a,b];const D=new Float64Array(N.length).fill(1e9),P=new Int32Array(N.length).fill(-1),S=new Uint8Array(N.length);for(let i=0;i<N.length;i++){const d=jr(N[i],a);if(d<34)D[i]=d*2.5+(d>3?buntu(a,N[i]):0)}if(!D.some(d=>d<1e9)){let m=0;for(let i=1;i<N.length;i++)if(jr(N[i],a)<jr(N[m],a))m=i;D[m]=jr(N[m],a)*2.5}
 let akhir=-1,baik=L*2.5+buntu(a,b);for(;;){let i=-1,m=1e9;for(let k=0;k<N.length;k++)if(!S[k]&&D[k]<m){m=D[k];i=k}if(i<0||m>=baik)break;S[i]=1;let s=m+jr(N[i],b)*2.5;if(s<baik)s+=buntu(N[i],b);if(s<baik){baik=s;akhir=i}for(const[k,d]of E[i])if(m+d<D[k]){D[k]=m+d;P[k]=i}}
 if(akhir<0)return[a,b];const R=[b];for(let i=akhir;i>=0;i=P[i])R.push([N[i][0],N[i][1]]);R.push(a);R.reverse();return R};
export const garisSvg=(R,akhir)=>{if(!R)return'';const d=R.map(([x,z],i)=>(i?'L':'M')+x.toFixed(1)+' '+z.toFixed(1)).join('');return`<path d="${d}" stroke="#fff" stroke-width="5.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="#1450d2" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${akhir[0]}" cy="${akhir[1]}" r="4.6" fill="#d7261e" stroke="#fff" stroke-width="1.6"/>`};
export class Pemandu{
 // k: {pos(), arah(), ketuk()}
 constructor(k){this.k=k;this.R=null;this.t=0;this.v=0;const e=this.e=document.createElement('button');e.id='nav';e.hidden=true;e.setAttribute('aria-label','Buka peta');e.innerHTML='<canvas width="228" height="228"></canvas><b></b>';e.onclick=()=>k.ketuk();document.body.append(e);this.c=e.firstChild.getContext('2d');this.b=e.lastChild}
 // t: tujuan [x,z] atau null
 gerak(dt,t,y=true){if(!t){if(!this.e.hidden)this.e.hidden=true;this.R=this.tj=null;return}if(this.e.hidden===y)this.e.hidden=!y;if(!y)return;this.t-=dt;if(this.t>0)return;this.t=.16;const p=this.k.pos(),a=[p.x,p.z],n=performance.now();
  // rute dihitung ulang kalau tujuannya pindah atau pemain keluar jalur
  let R=this.R;if(R){let m=0,d=1e9;for(let i=0;i<R.length-1;i++){const[x,z]=R[i],u=R[i+1][0]-x,v=R[i+1][1]-z,s=Math.max(0,Math.min(1,((a[0]-x)*u+(a[1]-z)*v)/(u*u+v*v||1))),e=Math.hypot(a[0]-x-u*s,a[1]-z-v*s);if(e<d-.01){d=e;m=i}}if(d>9)R=null;else if(m)R.splice(0,m)}
  if(!R||!this.tj||jr(this.tj,t)>.5&&(jr(this.tj,t)>6||jr(a,t)<30)&&n-this.th>1800){R=rute(a,t);this.tj=[...t];this.th=n;this.v++;this.P=R.map(q=>[...q])}this.R=R;this.lukis(a,this.k.arah(),t)}
 // titik sejauh s meter di sepanjang rute
 sejauh(a,s){const R=this.R;let q=a;for(let i=1;i<R.length;i++){const d=jr(q,R[i]);if(d>=s&&d>0)return[q[0]+(R[i][0]-q[0])*s/d,q[1]+(R[i][1]-q[1])*s/d];s-=d;q=R[i]}return R[R.length-1]}
 kata(a){const R=this.R;let J=jr(a,R[1]||a);for(let i=2;i<R.length;i++)J+=jr(R[i-1],R[i]);this.sisa=J;const m=v=>`${Math.max(5,Math.round(v/5)*5)} m`;if(J<16)return'Sudah dekat';for(let s=4;s<Math.min(J-8,60);s+=4){const p=this.sejauh(a,s-4),q=this.sejauh(a,s),r=this.sejauh(a,s+8),h=Math.atan2(q[0]-p[0],q[1]-p[1]),g=Math.atan2(r[0]-q[0],r[1]-q[1]),b=Math.atan2(Math.sin(g-h),Math.cos(g-h));if(Math.abs(b)>.55)return(b>0?'Belok kiri ':'Belok kanan ')+(s<9?'sekarang':m(s))}return'Lurus '+m(J)}
 lukis(a,h,t){const c=this.c,W=228,k=2.15,L=(P,w,s)=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineWidth=w;c.strokeStyle=s;c.stroke()};c.setTransform(1,0,0,1,0,0);c.fillStyle='#7f9c57';c.fillRect(0,0,W,W);c.lineJoin=c.lineCap='round';c.translate(W/2,W*.62);c.rotate(h-Math.PI);c.scale(k,k);c.translate(-a[0],-a[1]);
  c.beginPath();for(let z=-104;z<=128;z+=8)c.lineTo(garisPantai(z),z);c.lineTo(380,128);c.lineTo(380,-106);c.fillStyle='#3b8aa6';c.fill();if(a[0]>40){c.fillStyle='#c9c4b6';c.fillRect(KOTA.x0,KOTA.z0,KOTA.x1-KOTA.x0,KOTA.z1-KOTA.z0)}L(SUNGAI,6,'#3b8aa6');for(const s of SETAPAK)L(s,1.9,'#d9cba6');for(const j of JALUR)L(j.p,j.w+1,'#f4ecd8');L(this.R,5.4,'#ffffff');L(this.R,3.6,'#1450d2');c.beginPath();c.arc(t[0],t[1],4,0,7);c.fillStyle='#d7261e';c.fill();c.lineWidth=1.5;c.strokeStyle='#fff';c.stroke();
  // tujuan di luar peta kecil: titik merah di pinggirnya
  const X=(t[0]-a[0])*k,Z=(t[1]-a[1])*k,o=h-Math.PI,x=X*Math.cos(o)-Z*Math.sin(o)+W/2,y=X*Math.sin(o)+Z*Math.cos(o)+W*.62;c.setTransform(1,0,0,1,0,0);if(x<8||y<8||x>W-8||y>W-8){c.beginPath();c.arc(Math.max(14,Math.min(W-14,x)),Math.max(14,Math.min(W-14,y)),9,0,7);c.fillStyle='#d7261e';c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke()}
  c.translate(W/2,W*.62);c.beginPath();c.moveTo(0,-17);c.lineTo(13,14);c.lineTo(0,7);c.lineTo(-13,14);c.closePath();c.fillStyle='#ffd028';c.fill();c.lineWidth=3.5;c.strokeStyle='#0e1a33';c.stroke();const s=this.kata(a);if(this.b.textContent!==s)this.b.textContent=s}
}

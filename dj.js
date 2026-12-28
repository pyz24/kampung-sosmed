// Musik DJ buat room karaoke: remix jedag-jedug dari lagu bawaan game di lagu.js.
// Semua suaranya dihitung di HP saat dipilih, tanpa berkas yang diunduh dan tanpa potongan lagu orang
import {BAWAAN} from './lagu.js?v=ce12da5c';
const SR=32000,PI2=Math.PI*2,hz=m=>440*2**((m-69)/12);
// nada dasar dan akor tiap kunci
const AK={C:[36,60,64,67],G:[31,59,62,67],Am:[33,60,64,69],F:[29,60,65,69],Dm:[38,62,65,69],Em:[28,59,64,67],D:[38,62,66,69],E:[28,59,64,68]};
// l: lagu asal, t: tempo, k: satu ketuk lagu asal jadi berapa ketuk di sini
export const DJ=[{l:2,n:'DJ Goyang Kampung',t:138,k:1},{l:1,n:'DJ Janji di Alun-alun',t:130,k:1},{l:0,n:'DJ Senja di Rooftop',t:144,k:2},{l:3,n:'DJ Pulang ke Rumah',t:132,k:2}];
const buat=(d,f)=>{const n=SR*d|0,o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=f(i/SR,i,n);return o},acak=()=>Math.random()*2-1;
// gelombang gergaji yang sudutnya dihaluskan supaya tidak berdesis
const gergaji=(f,p=Math.random())=>{const s=f/SR;return()=>{p+=s;if(p>=1)p-=1;let v=2*p-1;if(p<s){const t=p/s;v-=t+t-t*t-1}else if(p>1-s){const t=(p-1)/s;v-=t*t+t+t+1}return v}};
const sapu=(a,b,k,d,g)=>{let p=0;return buat(d,t=>{p+=PI2*(b+(a-b)*Math.exp(-t*k))/SR;return Math.tanh(Math.sin(p)*g)*Math.min(1,t*1200)*Math.min(1,(d-t)/(d*.55))})};
const desis=(d,k,h)=>{let p=0;return buat(d,t=>{const r=acak(),v=r-p*h;p=r;return v*Math.exp(-t*k)})};
const tepuk=()=>{let a=0,b=0;return buat(.24,t=>{const r=acak();a+=.42*(r-a);b+=.14*(a-b);const e=t<.03?.5+.5*Math.exp(-(t%.010)*260):Math.exp(-(t-.03)*19);return(a-b)*e*2.4})};
const bas=(m,d)=>{const f=hz(m);let p=0;return buat(d,t=>{p+=PI2*f*(1+1.1*Math.exp(-t*38))/SR;const s=Math.sin(p);return(Math.tanh(s*2.6+.35*Math.sin(2*p))*.8+.16*Math.sin(3*p))*Math.min(1,t*500)*Math.min(1,(d-t)/.05)})};
const timah=(m,d)=>{const f=hz(m),G=[.9925,1,1.0078].map(q=>gergaji(f*q)),H=gergaji(f*2.003);let y=0,z=0;return buat(d+.09,t=>{const a=.17+.38*Math.exp(-t*7),v=G[0]()+G[1]()+G[2]()+.5*H();y+=a*(v-y);z+=a*(y-z);return z*.42*Math.min(1,t*260)*Math.min(1,(d+.09-t)/.08)})};
const petik=(m,d)=>{const f=hz(m),a=gergaji(f),b=gergaji(f*1.005);let y=0;return buat(d,t=>{y+=(.05+.45*Math.exp(-t*15))*(a()+b()-y);return y*.55*Math.exp(-t*6.5)*Math.min(1,t*500)*Math.min(1,(d-t)/.03)})};
const tikam=(M,d)=>{const G=M.flatMap(m=>[gergaji(hz(m)*.996),gergaji(hz(m)*1.005)]);let y=0;return buat(d,t=>{let v=0;for(const g of G)v+=g();y+=(.12+.3*Math.exp(-t*12))*(v-y);return y*.17*Math.min(1,t*400)*Math.min(1,(d-t)/.05)})};
// di pekerja terpisah tidak perlu berhenti-berhenti; di halaman game beri jeda supaya gambarnya tetap jalan
const PEKERJA=typeof WorkerGlobalScope!=='undefined',tunda=()=>PEKERJA?null:new Promise(r=>setTimeout(r,0));
export const gubahDJ=async D=>{const L=BAWAAN[D.l],B=60/D.t,ul=4*D.k,ba=[...L.bait.map((c,i)=>[c,i]),...L.bait.map((c,i)=>[c,i])],lem=D.k===2?1:2,
 // tiap bagian: [jenis, urutan akor, melodi]. Satu akor lagu lambat jadi dua birama
 A=(D.k===2?L.bait.map((c,i)=>[c,i]):ba),R=Array.from({length:lem},()=>L.reff.map((c,i)=>[c,i])).flat(),BG=[['awal',A],['naik',A],['drop',R],['tenang',A],['naik',A],['drop',R],['tutup',A]],
 N=BG.reduce((s,b)=>s+b[1].length*ul,0)+4,n=Math.ceil((N*B+1)*SR),mu=new Float32Array(n),dr=new Float32Array(n),K=[],C=new Map,S=(k,f)=>{let v=C.get(k);if(!v)C.set(k,v=f());return v},
 tm=(o,a,q,g)=>{const i=q*B*SR|0,m=Math.min(a.length,n-i);for(let k=0;k<m;k++)o[i+k]+=a[k]*g},
 kik=sapu(230,49,34,.30,1.9),jdg=sapu(330,62,24,.22,2.4),klp=tepuk(),hat=desis(.05,85,.95),buka=desis(.17,20,.95),sim=desis(1.6,2.6,.8),tak=sapu(520,330,40,.09,1.2),tung=sapu(260,190,16,.15,1.3),
 tendang=(q,g=1)=>{tm(dr,kik,q,.80*g);K.push(q)};let q0=0;
 for(const[j,U]of BG){const pj=U.length*ul,akhir=q0+pj;if(j==='drop'||j==='tenang'||j==='tutup')tm(dr,sim,q0,j==='drop'?.30:.16);
  for(let u=0;u<U.length;u++){await tunda();const[c,x]=U[u],a=AK[c],ak=a.slice(1),qu=q0+u*ul;
   for(let r=0;r<D.k;r++){const q=qu+r*4,bi=u*D.k+r,sisa=(akhir-q)/4,kotakan=bi%16>=8;
    if(j==='drop'){
     // delapan birama jedag-jedug, lalu delapan birama goyang
     const P=kotakan?[0,1,2,3]:bi%2?[0,.75,1.5,2.5,3.25]:[0,.75,1.5,2.5];for(const e of P)tendang(q+e);
     if(!kotakan)for(const e of bi%2?[2,3.5]:[2,3,3.5])tm(dr,jdg,q+e,.42);
     for(const e of[1,3])tm(dr,klp,q+e,.55);
     for(const[e,d,o]of kotakan?[[.5,.42,0],[1.5,.42,0],[2.5,.42,12],[3.5,.42,0]]:[[0,.62,0],[.75,.62,0],[1.5,.85,0],[2.5,.62,12],[3.25,.62,0]])tm(mu,S('b'+(a[0]+o)+d,()=>bas(a[0]+o,d*B)),q+e,.38);
     for(let e=0;e<8;e++)tm(dr,e%2?buka:hat,q+e/2,e%2?.16:.12);
     if(kotakan)for(const[e,s,g]of[[0,tung,.3],[.75,tak,.22],[1.25,tak,.2],[1.5,tung,.32],[2.25,tak,.2],[2.75,tung,.3],[3.25,tak,.22],[3.5,tung,.34]])tm(dr,s,q+e,g);
     for(const e of kotakan?[.5,1.5,2.5,3.5]:[.75,1.5,2.5])tm(mu,S('t'+c,()=>tikam(ak,.40*B)),q+e,.42);
     if(bi%8===7)for(const e of[3,3.25,3.5,3.75])tm(dr,klp,q+e,.34+e*.05)}
    else{const g=j==='tutup'?.24:.30;[0,1,2,3,2,1,2,3].forEach((e,i)=>tm(mu,S('p'+(ak[e%3]+(e===3?12:0)),()=>petik(ak[e%3]+(e===3?12:0),.5)),q+i/2,i%4?g*.75:g));
     tm(mu,S('a'+c,()=>tikam(ak,3.9*B)),q,.10);
     if(j==='naik'||j==='tutup'){for(const e of[0,1,2,3])if(sisa>1||j==='tutup')tendang(q+e,.8);for(let e=0;e<4;e++)tm(dr,buka,q+e+.5,.12);for(const e of[.5,1.5,2.5,3.5])if(sisa>1)tm(mu,S('b'+a[0]+'.42',()=>bas(a[0],.42*B)),q+e,.36)}
     // gulungan tepuk makin rapat menjelang drop
     if(j==='naik'&&sisa<=4){const s=sisa>2?1:sisa>1?.5:.25,w=1-sisa/4;for(let e=0;e<(sisa>1?4:3.5);e+=s)tm(dr,klp,q+e,.22+.26*(w+e/16))}}}}
  // melodi: reff di drop, bait di bagian lain
  const F=j==='drop'?L.r:L.b,pm=(j==='drop'?L.reff:L.bait).length*ul,hal=j==='drop'||j==='naik';for(let e=q0;e<akhir;e+=pm)for(const[q,m,d]of F){const w=Math.min(d*D.k*B*.92,1.6);if(e+q*D.k>=akhir-(j==='naik'?1:0))continue;if(hal)tm(mu,S('l'+m+w,()=>timah(m,w)),e+q*D.k,j==='drop'?.72:.40);else tm(mu,S('q'+m,()=>petik(m,.9)),e+q*D.k,j==='tutup'?.5:.62)}
  // angin naik sebelum drop
  if(j==='naik'){const d=8*B;let p=0;tm(mu,buat(d,t=>{const w=t/d,r=acak(),v=r-p*(.98-.5*w);p=r;return v*w*w}),akhir-8,.22);let f=0;tm(mu,buat(d-B*.5,t=>{const w=t/d;f+=PI2*(220+900*w*w)/SR;return Math.sin(f)*w*w}),akhir-8,.10)}
  q0=akhir}
 tm(mu,S('t'+L.reff.at(-1),()=>tikam(AK[L.reff.at(-1)].slice(1),.4*B)),q0,.6);tendang(q0);tm(dr,sim,q0,.3);
 await tunda();
 // gema tiga perempat ketuk, lalu musik mengecil sebentar tiap kali kick masuk
 {const d=.75*B*SR|0;for(let i=d;i<n;i++)mu[i]+=mu[i-d]*.24}await tunda();
 {const w=.30*SR|0,E=new Float32Array(w);for(let i=0;i<w;i++)E[i]=.22+.78*(i/w)**1.4;K.sort((a,b)=>a-b);K.forEach((q,x)=>{const i=q*B*SR|0,m=Math.min(w,n-i,x+1<K.length?((K[x+1]-q)*B*SR|0):w);for(let k=0;k<m;k++)mu[i+k]*=E[k]})}await tunda();
 const W=new DataView(new ArrayBuffer(44+n*2)),tx=(p,s)=>[...s].forEach((c,i)=>W.setUint8(p+i,c.charCodeAt(0)));tx(0,'RIFF');W.setUint32(4,36+n*2,true);tx(8,'WAVEfmt ');W.setUint32(16,16,true);W.setUint16(20,1,true);W.setUint16(22,1,true);W.setUint32(24,SR,true);W.setUint32(28,SR*2,true);W.setUint16(32,2,true);W.setUint16(34,16,true);tx(36,'data');W.setUint32(40,n*2,true);
 const P=new Int16Array(W.buffer,44);for(let i=0;i<n;i++)P[i]=Math.tanh((mu[i]+dr[i])*1.05)*29000;return new Blob([W.buffer],{type:'audio/wav'})};
// dihitung di pekerja terpisah; kalau HP tidak mendukungnya, dihitung di halaman game
const lewatPekerja=i=>new Promise((y,x)=>{const w=new Worker(import.meta.url,{type:'module'}),beres=(f,v)=>{clearTimeout(t);w.terminate();f(v)},t=setTimeout(()=>beres(x,Error('lama')),20000);w.onmessage=e=>beres(y,e.data);w.onerror=()=>beres(x,Error('pekerja'));w.postMessage(i)});
if(PEKERJA)globalThis.onmessage=async e=>globalThis.postMessage(await gubahDJ(DJ[e.data]));
// dua remix terakhir disimpan supaya mengulang lagu tidak menunggu lagi
const S0=new Map;export const siapkanDJ=i=>{let p=S0.get(i);if(!p){p=(async()=>{try{return await lewatPekerja(i)}catch{return gubahDJ(DJ[i])}})();p.catch(()=>S0.delete(i));S0.set(i,p);if(S0.size>2)S0.delete(S0.keys().next().value)}return p};

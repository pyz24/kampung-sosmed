// Denah kampung: letak semua tempat, jalan, garis pantai, sungai, dan bentuk tanahnya. x ke timur, z ke selatan, alun-alun di titik nol.
const PI=Math.PI,hal=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
export const IR={x0:-98,x1:128,z0:-102,z1:108};// daerah yang tanahnya digambar rinci
// ---- garis lengkung halus dari titik-titik, satu titik tiap jarak d
export const haluskan=(P,d=1)=>{const q=(a,b,c,e,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-e)*t*t+(3*b-a-3*c+e)*t*t*t),L=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||[2*P[0][0]-P[1][0],2*P[0][1]-P[1][1]],b=P[i],c=P[i+1],e=P[i+2]||[2*c[0]-b[0],2*c[1]-b[1]],n=Math.max(2,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/d));for(let k=0;k<n;k++)L.push([q(a[0],b[0],c[0],e[0],k/n),q(a[1],b[1],c[1],e[1],k/n)])}L.push(P[P.length-1]);return L};
export const jarakGaris=(L,x,z)=>{let d=1e18;for(let i=1,p=L[0];i<L.length;i++){const q=L[i],a=x-p[0],b=z-p[1],e=q[0]-p[0],f=q[1]-p[1];let u=(a*e+b*f)/(e*e+f*f||1);u=u<0?0:u>1?1:u;const g=a-e*u,h=b-f*u,s=g*g+h*h;if(s<d)d=s;p=q}return Math.sqrt(d)};
// batas luar garis, supaya jalan yang jauh tidak perlu dihitung titik demi titik
const BTS=new WeakMap,diLuar=(L,x,z)=>{let k=BTS.get(L);if(!k){k=[1e9,1e9,-1e9,-1e9];for(const[a,b]of L){k[0]=Math.min(k[0],a);k[1]=Math.min(k[1],b);k[2]=Math.max(k[2],a);k[3]=Math.max(k[3],b)}BTS.set(L,k)}const a=Math.max(k[0]-x,0,x-k[2]),b=Math.max(k[1]-z,0,z-k[3]);return Math.sqrt(a*a+b*b)};
// ---- pantai di timur dan sungai besar yang bermuara ke laut
const PT=[[-320,70],[-120,80],[-100,84],[-80,87],[-60,92],[-40,98],[-25,105],[-15,110],[-8,106],[-2,101],[8,101],[22,105],[40,110],[60,115],[72,117.5],[90,120],[120,124],[320,150]];
export const garisPantai=z=>{let i=0;while(i<PT.length-2&&z>PT[i+1][0])i++;const[a,p]=PT[i],[b,q]=PT[i+1];return p+(q-p)*Math.max(0,Math.min(1,(z-a)/(b-a)))};
export const SUNGAI=haluskan([[66,-150],[69,-118],[71,-100],[73,-82],[75,-66],[70,-50],[67.5,-37],[69,-25],[77,-15],[89,-9.5],[106,-7.5],[124,-7]],6);
const lebarS=x=>2.7+3*hal(80,108,x),dS=(x,z)=>x<58||z>4?-99:lebarS(x)-jarakGaris(SUNGAI,x,z),dL=(x,z)=>(x-garisPantai(z))*.95;
export const dLaut=dL,dSungai=dS,pantai=(x,z)=>Math.max(dL(x,z),dS(x,z));
export const JEMBATAN={x:67.6,z:-38,w:5.2,d:1.35,t:.34};
const diJembatan=(x,z)=>Math.abs(x-JEMBATAN.x)<JEMBATAN.w&&Math.abs(z-JEMBATAN.z)<JEMBATAN.d;
// dorong titik supaya tetap di darat, m meter dari garis air, dan tidak masuk hutan di tepi peta
// kantor tes SIM: tempat tersendiri yang tidak ada di peta. Didatangi lewat pendaftaran driver di HP
export const UJIAN={x:189,z:-188,w:36,d:33},diUjian=(x,z,m=4)=>Math.abs(x-UJIAN.x)<UJIAN.w+m&&Math.abs(z-UJIAN.z)<UJIAN.d+m;
// sirkuit balap: juga di luar peta. LUARP.f diisi oleh sirkuit.js dan menjaga orang tetap di lintasan atau di padok
// bagian dalam 50 ruko: tiap toko punya petak sendiri jauh di luar peta. RUKOP.i nomor toko yang sedang dimasuki, RUKOP.f diisi ruko.js
export const RUKOP={i:-1,f:null},petakRuko=i=>[252+(i%10)*14,-300+(i/10|0)*14],diRuko=(x,z)=>x>240&&z<-235;
export const SIRKUIT={x:-272,z:270},LUARP={f:null},diSirkuit=(x,z)=>x<-140&&z>130;
// ---- kota pantai: pulau di laut timur, disambung jembatan dari ujung Jalan Anggrek
export const KOTA={x0:163,x1:300,z0:-26,z1:119},JB={x0:104,x1:165,z:46.5,w:3.5};
export const diKota=(x,z,m=0)=>x>KOTA.x0+m&&x<KOTA.x1-m&&z>KOTA.z0+m&&z<KOTA.z1-m,diJembatanKota=(x,z)=>x>JB.x0&&x<JB.x1+3&&Math.abs(z-JB.z)<JB.w+.4;
export const air=(x,z)=>diRuko(x,z)?-60:x>JB.x0&&(diKota(x,z)||diJembatanKota(x,z))?-20:pantai(x,z);
const tahanKota=p=>{const J=[Math.max(JB.x0,Math.min(JB.x1+3,p.x)),Math.max(JB.z-JB.w,Math.min(JB.z+JB.w,p.z))],K=[Math.max(KOTA.x0+1.6,Math.min(KOTA.x1-1.6,p.x)),Math.max(KOTA.z0+1.6,Math.min(KOTA.z1-1.6,p.z))],a=Math.hypot(J[0]-p.x,J[1]-p.z),b=Math.hypot(K[0]-p.x,K[1]-p.z);if(Math.min(a,b)>9&&p.x<150)return false;const q=a<b?J:K;p.x=q[0];p.z=q[1];return true};
export const tahanPantai=(p,m=4)=>{if(diRuko(p.x,p.z)){if(RUKOP.i>=0)RUKOP.f?.(p);return}if(p.x>JB.x0&&dL(p.x,p.z)+m>0&&tahanKota(p))return;if(diSirkuit(p.x,p.z)){LUARP.f?.(p);return}if(diUjian(p.x,p.z,9)){p.x=Math.max(UJIAN.x-UJIAN.w,Math.min(UJIAN.x+UJIAN.w,p.x));p.z=Math.max(UJIAN.z-UJIAN.d,Math.min(UJIAN.z+UJIAN.d,p.z));return}if(p.x<-93)return tahanKebun(p);p.z=Math.max(-97,p.z);if(p.z>102){const q=dekatJejak(p.x,p.z);if(q.d<=q.r)return;if(p.z-102<q.d-q.r)p.z=102;else{const k=q.r/q.d;p.x=q.x+(p.x-q.x)*k;p.z=q.z+(p.z-q.z)*k;return}}if(diJembatan(p.x,p.z)){if(pantai(p.x,p.z)>-2)p.z=Math.max(JEMBATAN.z-.95,Math.min(JEMBATAN.z+.95,p.z));return}for(let i=0;i<4;i++){const s=dS(p.x,p.z)>dL(p.x,p.z),f=s?dS:dL,d=f(p.x,p.z)+(s?1.1:m);if(d<=0){if(dL(p.x,p.z)+m<=0&&dS(p.x,p.z)+1.1<=0)return;continue}const e=.05,gx=(f(p.x+e,p.z)-f(p.x-e,p.z))/(2*e),gz=(f(p.x,p.z+e)-f(p.x,p.z-e))/(2*e),l=Math.hypot(gx,gz)||1;p.x-=gx/l*d;p.z-=gz/l*d}};
// ---- jalan. p = titik, w = lebar aspal, g = garis tengah
const bulatkan=(P,r=6)=>{const L=[];P.forEach((b,i)=>{const a=P[(i+P.length-1)%P.length],c=P[(i+1)%P.length],u=v=>{const l=Math.hypot(v[0]-b[0],v[1]-b[1]);return[b[0]+(v[0]-b[0])/l*r,b[1]+(v[1]-b[1])/l*r]},A=u(a),B=u(c);for(let k=0;k<=8;k++){const t=k/8;L.push([(1-t)*(1-t)*A[0]+2*t*(1-t)*b[0]+t*t*B[0],(1-t)*(1-t)*A[1]+2*t*(1-t)*b[1]+t*t*B[1]])}});L.push(L[0]);return L};
const J=35.5;
export const JALUR=[
 {n:'Jalan Raya SOSMED',p:[...haluskan([[-150,-111],[-147,-101.5],[-133,-93],[-112,-77.5],[-88,-53],[-62,-26.5],[-J,0]],2),[-J,0],...haluskan([[-J+5,5],[-20,J-20],[-6,J-6],[.8,35.4],[6.8,43.4],[11.4,54],[12.8,66],[8.6,79],[-3,91],[-16,95.6]],2)],w:7.4,g:1},
 {n:'Jalan Alun-Alun',p:bulatkan([[-J,0],[0,-J],[J,0],[0,J]]),w:7,g:1},
 {n:'Jalan Mushola',p:haluskan([[0,-J],[3.5,-43],[14,-52.5],[26,-61.5],[35,-68.2],[39.4,-71.2]],2),w:6.2,g:1},
 {n:'Jalan Perumahan',p:[[J-1,0],[91,0]],w:6.8,g:1},{n:'Jalan Melati',b:'Blok A',p:[[46.4,0],...haluskan([[46.4,44],[46.4,58],[44.6,64.5],[39,68.6],[30,69.4],[20,70],[11.6,70.4]],2)],w:6,g:1},{n:'Jalan Kenanga',b:'Blok B',p:[[91,0],[91,46.5]],w:6,g:1},{n:'Jalan Mawar',b:'Blok C',p:[[47,23],[90,23]],w:6,g:1},{n:'Jalan Anggrek',b:'Blok D',p:[[47,46.5],[106,46.5]],w:6.6,g:1},
 // kota pantai. u: selalu digambar aspalnya walau di luar daratan kampung
 {n:'Jembatan SOSMED',p:[[106,46.5],[168,46.5]],w:6.8,g:1,u:1},{bs:1,n:'Jalan Pengusaha',b:'Kota SOSMED',p:[[168,46.5],[270,46.5]],w:7,g:1,u:1},{bs:1,n:'Jalan Lingkar Kota',b:'Kota SOSMED',p:bulatkan([[180,8],[270,8],[270,85],[180,85]],9),w:5.4,g:1,u:1},{bs:1,n:'Jalan Niaga',b:'Kota SOSMED',p:[[225,8],[225,85]],w:5,g:1,u:1},
 {n:'Jalan Pejabat',b:'Desa Los Gelap',p:haluskan([[-197,-85.5],[-205,-84.2],[-209.3,-79],[-209.6,-66],[-209.4,-51],[-205.5,-45.2],[-196,-44.2],[-180,-44.2],[-161,-44.2]],2),w:5.2,g:1,u:1},
 // penyambung jalan yang tadinya buntu
 {n:'Jalan Sawah',p:haluskan([[-13,94.2],[-24,97],[-45,98.2],[-68,97],[-82,91],[-89,79],[-89.7,62],[-89.7,22],[-88.5,2],[-84,-16],[-77,-29],[-69,-35]],2),w:5.8,g:1},{n:'Jalan Kafe',p:haluskan([[32,-66.6],[40,-64.2],[50,-63.4],[56,-59.6],[58,-52],[58,-20],[57.6,0]],2),w:5.8,g:1},{n:'Jalan Tembus',b:'Desa Los Gelap',p:haluskan([[-161.5,-44.2],[-156,-45.4],[-153.4,-52],[-153.4,-84],[-152,-96.5]],2),w:5,g:1,u:1},
 // desa di selatan kebun sawit
 {n:'Gang Gelap',p:haluskan([[-146.3,-100.4],[-153,-95.5],[-161,-90],[-173,-86.5],[-197,-85.5]],2),w:4.2,u:1}];
const GG=JALUR[JALUR.length-1].p;
export const DESAG={x0:-226,z0:-107,x1:-150.2,z1:-28},diGelap=(x,z,m=0)=>x>DESAG.x0+m&&x<DESAG.x1-m&&z>DESAG.z0+m&&z<DESAG.z1-m;
// jalan setapak
export const SETAPAK=[haluskan([[-54.6,-20],[-57.2,-29],[-57.4,-42],[-57.4,-56]],2),haluskan([[30,-66],[24,-75],[13,-84],[9,-93],[12,-104]],2),haluskan([[52,-45],[58,-40],[62,-38]],2),haluskan([[73,-38],[78,-38]],2),haluskan([[-42,-10],[-52,2],[-62,14],[-67.3,22]],2),[[-67.3,20],[-67.3,64]],[[-86,62.8],[-46,62.8]],haluskan([[-46,62.8],[-40,58],[-33,52]],2),haluskan([[33,71.6],[30.6,73.4],[27.6,76.4],[25.5,80],[27.5,87],[33,92],[35,99],[36,110]],2)];
// jarak ke tepi jalan (negatif di dalam aspal). Semua jalan dihitung sebagai satu bidang, sudut simpangnya membulat
const SIKU=3.4,dekatGaris=(L,x,z)=>{let d=1e18,X=0,Z=0;for(let i=1,p=L[0];i<L.length;i++){const q=L[i],a=x-p[0],b=z-p[1],e=q[0]-p[0],f=q[1]-p[1];let u=(a*e+b*f)/(e*e+f*f||1);u=u<0?0:u>1?1:u;const g=a-e*u,h=b-f*u,s=g*g+h*h;if(s<d){d=s;X=g;Z=h}p=q}d=Math.sqrt(d);return[d,X/(d||1),Z/(d||1)]};
export const tepiJalan=(x,z,kota=true)=>{let d=99;const K=[];for(const j of JALUR){if(!kota&&j.bs)continue;const h=j.w/2;if(diLuar(j.p,x,z)-h>=Math.max(d<99?d:0,SIKU)&&d<99)continue;const q=dekatGaris(j.p,x,z);q[0]-=h;if(q[0]<d)d=q[0];if(q[0]<SIKU)K.push(q)}for(let i=1;i<K.length;i++)for(let k=0;k<i;k++){const a=K[i],b=K[k],r=SIKU*Math.min(1,(1-a[1]*b[1]-a[2]*b[2])*1.4);if(a[0]<r&&b[0]<r)d=Math.min(d,r-Math.hypot(r-a[0],r-b[0]))}return d};
export const jarakJalan=(x,z)=>tepiJalan(x,z),jarakSetapak=(x,z)=>{let d=99;for(const L of SETAPAK)if(diLuar(L,x,z)-.95<d)d=Math.min(d,jarakGaris(L,x,z)-.95);return d};
// titik tiap jarak s di sepanjang jalan: [x, z, arah]
export const titikJalan=(P,s,o=0)=>{const L=[];let u=o;for(let i=1;i<P.length;i++){const[a,b]=P[i-1],l=Math.hypot(P[i][0]-a,P[i][1]-b),e=(P[i][0]-a)/l,f=(P[i][1]-b)/l;while(u<l){L.push([a+e*u,b+f*u,Math.atan2(e,f)]);u+=s}u-=l}return L};
// ---- bagian lama yang diputar setengah lingkaran lalu dipindah: titik baru = c dikurangi titik lama
export const PUTAR={vila:[43.4,86.5],bukit:[-73,27]};
export const putar=(k,x,z)=>[PUTAR[k][0]-x,PUTAR[k][1]-z];
// jalankan f di titik lama, lalu semua yang ditambahkannya dipindah ke titik baru. A: {halangan,...}
export const pindahkan=(k,A,f)=>{const n={};for(const i in A)n[i]=A[i].length;const r=f();const[cx,cz]=PUTAR[k];for(const i in A)for(let j=n[i];j<A[i].length;j++){const q=A[i][j];if(i==='LAMPU'){q[0]=cx-q[0];q[2]=cz-q[2]}else if(i==='KURSI'){q[0]=cx-q[0];q[1]=cz-q[1];q[2]+=PI}else if(i==='LANTAI'){q[0]=cx-q[0];q[1]=cz-q[1]}else if(i==='TANAM'){q[1]=cx-q[1];q[2]=cz-q[2];q[4]=(q[4]||0)+PI}else if(i==='DEKAT'){q[1]=cx-q[1];q[2]=cz-q[2]}else{q.x=cx-q.x;q.z=cz-q.z;if(i==='TELEVISI'||i==='DAPUR')q.ry+=PI}}return r};
// ---- bukit hijau
export const HIJAU={x:28,z:84.5,r:13.6,h:6.4};
export const hijauT=(x,z)=>{const d=Math.hypot(x-HIJAU.x,(z-HIJAU.z)*.95)/HIJAU.r;if(d>=1)return 0;return HIJAU.h*hal(1,0,d)*(1+.10*Math.sin(x*.55)*Math.cos(z*.47))};
// ---- kios di alun-alun: empat di sisi barat laut, empat di timur laut. Titik lokal: z ke arah pembeli
const KU=[-11.4,-4.0,3.4,10.8];
export const KIOS=[...KU.map(u=>[-13.4+u*.7071,-13.4-u*.7071,PI/4]),...KU.map(u=>[13.4-u*.7071,-13.4-u*.7071,-PI/4]).reverse()];
export const diKios=(k,x,z)=>{const[X,Z,r]=KIOS[k],c=Math.cos(r),s=Math.sin(r);return[X+x*c+z*s,Z-x*s+z*c]};
export const KIOSKU={angkringan:1,warung:2,alun:5};// tempat makan di kios nomor berapa
// ---- letak tempat
export const TEMPAT={gapura:[12.9,63],taman:[0,0],kantor:[-15,-60.5],balai:[-33,-59],mushola:[48,-81],warung:KIOS[2].slice(0,2),angkringan:KIOS[1].slice(0,2),alun:KIOS[5].slice(0,2),kafe:[47,-40],resto:[47,-53],rumah1:[58,33.4],rumah2:[77,32],rumah3:[58,11.4],rumah5:[77.5,11],rumah6:[57.5,60.6],pos:[42.2,8.6],showroom:[-22.5,33],motor:[-12.6,42.9],bukit:[-46,80],sawit:[-141.3,-134.3],vila:[92.8,65.5],sawah:[-67.3,31],bunga:[-62,-64.5],jagung:[-67.5,53],usaha:[34,37],hijau:[28,84.5]};
export const RUMAH_ARAH={rumah1:0,rumah2:0,rumah3:0,rumah5:0,rumah6:PI};
export const LAHAN={kafe:[34,24,PI/2],showroom:[34,37,PI/2],angkringan:[34,50,PI/2]};
export const LADANG=[[-86,24,-69.4,38],[-65.2,24,-50,38],[-84,46,-51,60.8]],TITIKJAGUNG=[-80,-76,-72,-63,-59,-55].map(x=>[x,61]);
export const KEBUNBUNGA=[-75,-72.4,-49,-57.2];// petak bunga: x0, z0, x1, z1
export const MENARA=[83,-38];
// poligon berpaving dan lahan khusus
const kotakP=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],miring=(cx,cz,a,b,c,d,r)=>kotakP(a,b,c,d).map(([x,z])=>[cx+x*Math.cos(r)+z*Math.sin(r),cz-x*Math.sin(r)+z*Math.cos(r)]);
export const PAVING=[kotakP(-41,-67.5,1.5,-43.5),[[-6,-44],[3,-44],[5,-39],[2,-35],[-2,-35]],kotakP(38,-90,62,-70),kotakP(29,-60,54.5,-33.5),miring(-22.5,33,-9,-8.9,22.5,18,-PI/4),miring(-22.5,33,21,-9,26,18,-PI/4),kotakP(54.5,16,61.5,21),kotakP(74,16,81,21)];
export const CADANGAN=[[41.6,14.5],[41.6,60.5],[22.5,60.5],[17.6,49],[15.6,38]];
export const dalam=(P,x,z)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[c,d]=P[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)k=!k}return k};
// ---- kebun sawit di luar kampung, jauh di barat laut, dicapai lewat terusan Jalan Utama
export const KEBUN={x0:-240,z0:-210,x1:-95.5,z1:-12,A:[-186,-182,-114,-112]};
export const diSawit=(x,z,m=0)=>x>KEBUN.A[0]+m&&x<KEBUN.A[2]-m&&z>KEBUN.A[1]+m&&z<KEBUN.A[3]-m;
const JK=JALUR[0].p.filter(q=>q[0]<-84);
const dekatL=(JK,x,z)=>{let b=null;for(let i=1;i<JK.length;i++){const[a,c]=JK[i-1],e=JK[i][0]-a,f=JK[i][1]-c,u=Math.max(0,Math.min(1,((x-a)*e+(z-c)*f)/(e*e+f*f||1))),X=a+e*u,Z=c+f*u,d=Math.hypot(x-X,z-Z);if(!b||d<b.d)b={d,x:X,z:Z}}return b},dekatJK=(x,z)=>dekatL(JK,x,z),dekatG=(x,z)=>dekatL(GG,x,z);
// jarak ke tanah datar kebun dan jalannya: nol atau minus berarti datar
export const jarakKebun=(x,z)=>{const[a,b,c,e]=KEBUN.A;return Math.min(Math.hypot(Math.max(a-x,x-c,0),Math.max(b-z,z-e,0))-4,dekatJK(x,z).d-7.5,Math.hypot(Math.max(DESAG.x0-x,x-DESAG.x1,0),Math.max(DESAG.z0-z,z-DESAG.z1,0))-2.5,x<-140&&z>-112?dekatG(x,z).d-6.5:99)};
const LK=4.9,tahanKebun=p=>{if(diSawit(p.x,p.z)||diGelap(p.x,p.z,1.2))return;const q=dekatJK(p.x,p.z);if(q.d<=LK)return;const g=dekatG(p.x,p.z);if(g.d<=3.6)return;const[a,b,c,e]=KEBUN.A,k=LK/q.d,l=3.6/g.d,P=[[g.x+(p.x-g.x)*l,g.z+(p.z-g.z)*l],[Math.max(DESAG.x0+1.2,Math.min(DESAG.x1-1.2,p.x)),Math.max(DESAG.z0+1.2,Math.min(DESAG.z1-1.2,p.z))],[q.x+(p.x-q.x)*k,q.z+(p.z-q.z)*k],[Math.max(a,Math.min(c,p.x)),Math.max(b,Math.min(e,p.z))],[-93,Math.max(-97,Math.min(102,p.z))]];let m=1e9,h;for(const v of P){const d=Math.hypot(v[0]-p.x,v[1]-p.z);if(d<m){m=d;h=v}}p.x=h[0];p.z=h[1]};
export const diAlun=(x,z,m=0)=>Math.abs(x)+Math.abs(z)<30.2+m;
// ---- pemetaan jarak pantai untuk gambar laut
export const PETALAUT={x0:40,z0:-150,w:130,d:300,n:256};
JALUR[1].d=JALUR[1].p.slice(0,-1);
// showroom menghadap Jalan Utama
export const ARAHSR=PI*.75,diShowroom=(i,x,z)=>{const c=Math.cos(ARAHSR),s=Math.sin(ARAHSR);return[TEMPAT[i][0]+x*c+z*s,TEMPAT[i][1]-x*s+z*c]};
// sawah berundak melengkung: pusat, jari-jari, jumlah undakan
export const UNDAK=[[-72.6,3,11.4,14.5,6],[-76.4,82,7.6,8.6,5],[-28,70.5,10,7,4],[-10.5,78.5,8,7,4]];
export const tepiUndak=(U,i,a)=>{const[cx,cz,rx,rz,n]=U,s=(1-i/n)*(1+.10*Math.sin(2*a+cx)+.07*Math.sin(3*a+cz)+.04*Math.sin(5*a+cx*.3));return[cx+Math.cos(a)*rx*s,cz+Math.sin(a)*rz*s]};
export const diUndak=(x,z,m=0)=>UNDAK.some(U=>Math.hypot((x-U[0])/(U[2]*1.16+m),(z-U[1])/(U[3]*1.16+m))<1);
// ---- jalur pendakian: dari kaki bukit hijau, naik turun, sampai puncak
export const DAKI={x0:-10,z0:105,x1:98,z1:207};
export const JEJAK=haluskan([[35,97],[36,108],[33,116],[24.5,121],[17,126],[18.5,134],[29,137.5],[43,135.5],[56,138.5],[67,146],[63.5,154.5],[53,154],[42,152],[33,157.5],[31.5,166.5],[37.5,173],[45,172]],1);
const dkJ=(x,z)=>{let k=0,m=1e9;JEJAK.forEach((q,i)=>{const d=(q[0]-x)**2+(q[1]-z)**2;if(d<m){m=d;k=i}});return k};
// [urutan titik, letak, jari-jari pelataran, arah pandang yang dibersihkan dari pohon]
export const POSDAKI=[[17,126,4.2,[[0,-1,34]]],[67,146,4.4,[[1,0,34]]],[45,172,5.4,[[0,-1,60],[0,1,40]]]].map(([x,z,r,b])=>[dkJ(x,z),[x,z],r,b]);
export const JEMBATANDAKI=[dkJ(31,137.3),dkJ(41,135.9)];
export const dekatJejak=(x,z)=>{let m=1e9,k=0;for(let i=0;i<JEJAK.length;i+=4){const q=JEJAK[i],d=(q[0]-x)*(q[0]-x)+(q[1]-z)*(q[1]-z);if(d<m){m=d;k=i}}let b=null;for(let i=Math.max(1,k-4);i<=Math.min(JEJAK.length-1,k+5);i++){const[a,c]=JEJAK[i-1],e=JEJAK[i][0]-a,f=JEJAK[i][1]-c,u=Math.max(0,Math.min(1,((x-a)*e+(z-c)*f)/(e*e+f*f||1))),X=a+e*u,Z=c+f*u,d=Math.hypot(x-X,z-Z);if(!b||d<b.d)b={d,x:X,z:Z,i:i-1,u}}b.r=b.i>=JEMBATANDAKI[0]&&b.i<JEMBATANDAKI[1]?.62:2.2;for(const[,p,r]of POSDAKI){const d=Math.hypot(b.x-p[0],b.z-p[1]);if(d<r)b.r=Math.max(b.r,Math.min(r,2.2+(r-d)*.75))}return b};

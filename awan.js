// Progres main ikut akun Google: uang, hati, rumah, kendaraan, usaha, dan karakter sama di semua perangkat.
// Disimpan di data akun pemain sendiri, jadi pemain lain tidak bisa membacanya.
const KS='kampung3d',KA='kampungawan',LOKAL=['foto','online','jam','pos','kd','bunyi','kenyang'];
const baca=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},tulis=(k,v)=>{try{v?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k)}catch{}};
const urut=x=>Array.isArray(x)?x.map(urut):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,urut(x[k])])):x;// server mengacak urutan isi, jadi selalu diurutkan sebelum dibandingkan
const isi=S=>Object.fromEntries(Object.keys(S).filter(k=>!LOKAL.includes(k)&&S[k]!==undefined).sort().map(k=>[k,urut(S[k])])),teks=S=>JSON.stringify(isi(S)),kunci=c=>[c.m?1:0,c.j,c.w].join();
// dua perangkat sama-sama punya kemajuan: tidak ada barang yang hilang
export const gabung=(A,L)=>{const N={...A},besar=k=>Math.max(+A[k]||0,+L[k]||0);for(const k of['uang','like','tunai'])N[k]=besar(k);for(const k of['rumah','usaha'])N[k]={...L[k],...A[k]};const mb=[...(A.mobil||[])],sisa=mb.map(kunci);for(const c of L.mobil||[]){const i=sisa.indexOf(kunci(c));if(i<0)mb.push(c);else sisa.splice(i,1)}N.mobil=mb;if(!A.parkir&&L.parkir){const c=L.mobil?.[L.parkir.i],i=c?mb.findIndex(q=>kunci(q)===kunci(c)):-1;N.parkir=i<0?null:{...L.parkir,i}}if(!Object.keys(A.izin||{}).length&&Object.keys(L.izin||{}).length){N.izin=L.izin;N.wid=L.wid}return N};
// L: simpanan di perangkat ini, m: catatan sinkron terakhir, id: akun, aw: simpanan di akun. Hasil null = simpanan perangkat dipakai apa adanya
export const selaras=(L,m,id,aw)=>{const lain=m&&m.id!==id;if(!aw)return lain?{ganti:1,S:{}}:null;if(lain||!L?.mulai)return{ganti:1,S:aw.d};if(m){if(m.v===aw.v)return null;if(teks(L)===m.c)return{ganti:1,S:aw.d}}return{S:gabung(aw.d,L)}};
const ambil=async a=>{const u=await a.minta('/auth/v1/user',{headers:{Authorization:'Bearer '+await a.token()}}),k=u.user_metadata?.kampung;return{id:u.id,aw:k&&k.d&&k.d.gaya&&k.v?k:null}};
const lokal=(L,S,ganti)=>{const o={};for(const k of LOKAL)if(L?.[k]!==undefined&&!(ganti&&(k==='foto'||k==='pos')))o[k]=L[k];return{...o,...S}};
// sebelum kampung dibuka
export const tarik=async(a,st={})=>{if(!a?.login)return;const{id,aw}=await ambil(a);if(st.batal)return;const L=baca(KS)||{},m=baca(KA),h=selaras(L,m,id,aw);if(h)tulis(KS,lokal(L,h.S,m&&m.id!==id));if(aw)tulis(KA,{id,v:aw.v,c:teks(aw.d)});else tulis(KA,null)};
// selama bermain. k: {S:()=>S, siap:()=>bool, terap:N=>void}
export class Awan{constructor(a,k){this.a=a;this.k=k;this.cek=0}
 mulai(){if(this.t)return;this.t=setInterval(()=>this.jalan(),12000);document.addEventListener('visibilitychange',()=>{if(document.hidden)this.jalan(1);else{this.cek=0;this.jalan()}});this.jalan()}
 async jalan(akhir){const k=this.k;if(!k.S().mulai)return;k.simpan();if(this.sibuk||!this.a.login)return;const m=baca(KA),beda=!m||teks(k.S())!==m.c;if(!beda&&Date.now()-this.cek<60000||!akhir&&document.hidden)return;this.sibuk=true;try{const{id,aw}=await ambil(this.a);this.cek=Date.now();const h=selaras(k.S(),m,id,aw);if(h){if(!k.siap())return;if(teks(h.S)!==teks(k.S()))k.terap(h.S);if(aw)tulis(KA,{id,v:aw.v,c:teks(aw.d)});if(h.ganti)return}
   k.simpan();const d=isi(k.S()),c=JSON.stringify(d);if(aw&&c===teks(aw.d)){tulis(KA,{id,v:aw.v,c});return}if(c.length>7000){console.warn('simpanan terlalu besar');return}const v=Date.now();await this.a.minta('/auth/v1/user',{method:'PUT',keepalive:true,body:JSON.stringify({data:{kampung:{v,d}}}),headers:{Authorization:'Bearer '+await this.a.token()}});tulis(KA,{id,v,c})}catch(e){console.warn('awan',e.status||'',e.message)}finally{this.sibuk=false}}
 hapus(){return this.a.token().then(t=>this.a.minta('/auth/v1/user',{method:'PUT',body:JSON.stringify({data:{kampung:null}}),headers:{Authorization:'Bearer '+t}}))}
}

// Riwayat unggahan (disimpan di perangkat ini saja) dan tombol bagikan ke aplikasi sosmed.
// 'foto' berisi keterangan dan gambar kecil, 'besar' berisi foto 4K yang baru dibaca saat mau dibagikan.
const MAKS=40,NAMA='kampungfoto',buka=()=>new Promise((y,n)=>{const r=indexedDB.open(NAMA,2);r.onupgradeneeded=()=>{for(const k of['foto','besar'])if(!r.result.objectStoreNames.contains(k))r.result.createObjectStore(k,{keyPath:'id'})};r.onsuccess=()=>y(r.result);r.onerror=r.onblocked=()=>n(r.error)}),
 kerja=async(m,k,f)=>{const d=await buka();try{return await new Promise((y,n)=>{const t=d.transaction(k,m),r=f(...k.map(i=>t.objectStore(i)));t.oncomplete=()=>y(r?.result);t.onerror=t.onabort=()=>n(t.error)})}finally{d.close()}};
export class Riwayat{
 constructor(){this.L=null;this.B=new Map}
 // lama: foto dari versi sebelumnya, dipindahkan sekali
 async muat(lama=[]){if(this.L)return this.L;let L=[];try{L=await kerja('readonly',['foto'],s=>s.getAll())||[]}catch{}this.L=L.sort((a,b)=>b.id-a.id);for(const[i,f]of lama.entries())await this.simpan({id:1000-i,t:0,u:f.u,d:f.d,l:f.l});return this.L}
 async simpan(f,b){this.L=[f,...(this.L||[])].sort((a,b)=>b.id-a.id);const buang=this.L.splice(MAKS);if(b)this.ingat(f.id,b);let ok=true;try{await kerja('readwrite',['foto'],s=>{s.put(f);for(const q of buang)s.delete(q.id)})}catch{ok=false}
  try{await kerja('readwrite',['besar'],s=>{for(const q of buang)s.delete(q.id);if(b)s.put({id:f.id,b})})}catch{}return ok}
 ingat(id,b){this.B.clear();this.B.set(id,b)}
 // foto ukuran penuh. Foto lama hanya punya ukuran sebelumnya
 async besar(id){if(this.B.has(id))return this.B.get(id);let b=null;try{b=(await kerja('readonly',['besar'],s=>s.get(id)))?.b}catch{}if(b){this.ingat(id,b);return b}const f=this.L?.find(f=>f.id===id);return f?f.full||f.u:null}
 async hapus(id){this.L=(this.L||[]).filter(f=>f.id!==id);this.B.delete(id);try{await kerja('readwrite',['foto','besar'],(s,t)=>{s.delete(id);t.delete(id)})}catch{}}
}
export const APP={instagram:'Instagram',facebook:'Facebook',threads:'Threads',tiktok:'TikTok',whatsapp:'WhatsApp'};
export const tombolBagikan=id=>`<div class="bg">${Object.entries(APP).map(([k,n])=>`<button data-bg="${k}" data-bi="${id}">${n}</button>`).join('')}</div>`;
const T=d=>`Aku lagi di ${d} Kampung SOSMED. Main bareng, yuk!`,U='https://kampung-sosmed.noorpyz.cv/';
const berkas=foto=>{if(typeof foto!=='string')return new File([foto],'kampung-sosmed.jpg',{type:'image/jpeg'});const b=atob(foto.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new File([a],'kampung-sosmed.jpg',{type:'image/jpeg'})},
 unduh=file=>{const l=document.createElement('a');l.href=URL.createObjectURL(file);l.download=file.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),6e4)},bisa=file=>matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]});
// Di HP lewat menu bagikan, karena dari situ foto bisa masuk ke galeri ("Simpan Gambar")
export const simpanFoto=async foto=>{const file=berkas(foto);if(bisa(file)){try{await navigator.share({files:[file]});return ''}catch(e){if(e.name==='AbortError')return ''}}unduh(file);return 'Fotonya tersimpan di unduhan'};
// Situs web tidak bisa mengunggah langsung ke akun orang. Di HP, fotonya diserahkan lewat menu bagikan milik HP. Mengembalikan kalimat untuk pemain.
export const bagikan=async(app,foto,tempat)=>{const n=APP[app],file=berkas(foto),teks=T(tempat);
 if(bisa(file)){const isi=app==='instagram'||app==='tiktok'?{files:[file]}:{files:[file],text:teks+' '+U};try{await navigator.share(isi);return ''}catch(e){return e.name==='AbortError'?'':'Menu bagikan tidak terbuka. Coba lagi.'}}
 const e=encodeURIComponent,link={whatsapp:'https://wa.me/?text='+e(teks+' '+U),facebook:'https://www.facebook.com/sharer/sharer.php?u='+e(U),threads:'https://www.threads.net/intent/post?text='+e(teks+' '+U),instagram:'https://www.instagram.com/',tiktok:'https://www.tiktok.com/upload'}[app];unduh(file);window.open(link,'_blank','noopener');return `Fotonya tersimpan. Lampirkan di ${n}.`};

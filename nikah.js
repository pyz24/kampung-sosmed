// Pernikahan antar warga yang sudah berteman. Lamaran dan jawabannya dikirim lewat chat pribadi, jadi pengirimnya pasti teman yang asli.
// Hanya untuk dua akun yang di profilnya berumur 18 tahun ke atas.
const TAG=[['[LAMARAN DITERIMA]','ya'],['[LAMARAN DITOLAK]','tidak'],['[PERNIKAHAN SELESAI]','selesai'],['[LAMARAN]','lamar']],tag=t=>TAG.find(q=>String(t??'').includes(q[0]))?.[1]||'';
const KATA={lamar:'Maukah kamu menikah denganku di Kampung SOSMED? [LAMARAN]',ya:'Iya, aku mau! [LAMARAN DITERIMA]',tidak:'Maaf, aku belum bisa. [LAMARAN DITOLAK]',selesai:'Pernikahan kita di Kampung SOSMED selesai. [PERNIKAHAN SELESAI]'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const HATI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C-3 11 5 1.500 12 7.500c7-6 15 3.500 0 13z"/></svg>';
export class Nikah{
 // k: {S, rpc, login, masuk, profil, simpan, hud, panel, tutup, mulaiPanel, kabar, nama(p), hai, colek(nama), acara(q), undangan(n)}
 constructor(k){this.k=k;this.lihat=new Map;this.antre=[]}
 get pas(){return this.k.S().nikah||null}
 async sidik(a,b){const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('kampung|nikah|'+[a,b].sort().join('|')));return[...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,12)}
 async aku(){const p=(await this.k.rpc('profil',{}))?.[0];if(p)this.kode=p.kode;return p}
 async orang(kode){return(await this.k.rpc('profil',{p_kode:kode}))?.[0]}
 // alasan tidak boleh, atau kosong
 cek(a,p){if(!a||!p)return 'Profilnya belum bisa dibuka. Coba lagi nanti.';if(!a.umur)return 'Isi umurmu dulu di HP, menu Profil.';if(a.umur<18)return 'Fitur menikah hanya untuk warga berumur 18 tahun ke atas.';if(p.hubungan!=='teman')return 'Kalian harus berteman dulu.';if(!p.umur)return `${this.k.nama(p)} belum mengisi umur di profilnya.`;if(p.umur<18)return 'Fitur menikah hanya untuk warga berumur 18 tahun ke atas.';if(p.jk===a.jk)return `Pernikahan di balai ini untuk karakter cowok dan cewek. Karaktermu dan ${this.k.nama(p)} sama.`;return ''}
 pesan(j,t,b=''){this.k.panel(`<h2>${j}</h2><p>${t}</p><div class="bw">${b}<button class="b${b?' w':''}" data-a="tutup">Tutup</button></div>`)}
 async buka(){const k=this.k,S=k.S();k.mulaiPanel();if(!k.login())return this.pesan('Balai nikah','Kamu bisa menikah dengan warga yang sudah jadi temanmu. Masuk dulu supaya kami tahu siapa temanmu.','<button class="b" data-nk="masuk">Masuk dengan Google</button>');
  if(S.nikah){const q=S.nikah;return k.panel(`<h2>Pernikahanmu</h2><p>Kamu menikah dengan <b>${esc(q.n)}</b> sejak ${new Date(q.t).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}.</p><p>Yang sudah terbuka: pelukan, tidur bareng di kasur, dan lencana hati di atas namamu.</p><div class="bw"><a class="b" href="${k.undangan(q.n)}">Buat undangan</a><button class="b w" data-a="tutup">Tutup</button></div><button class="b w" data-nk="pisah" style="width:100%;margin-top:8px;color:#b3201a">Akhiri pernikahan</button>`)}
  k.panel('<h2>Balai nikah</h2><p>Memuat daftar temanmu…</p>');let a,L;try{a=await this.aku();L=await k.rpc('teman_daftar')||[]}catch{return this.pesan('Balai nikah','Daftar teman belum bisa dibuka. Coba lagi nanti.')}
  if(!a?.umur)return this.pesan('Balai nikah','Isi dulu umurmu di profil. Fitur menikah hanya untuk warga berumur 18 tahun ke atas.','<button class="b" data-nk="profil">Isi profil</button>');if(a.umur<18)return this.pesan('Balai nikah','Fitur menikah hanya untuk warga berumur 18 tahun ke atas.');
  if(!L.length)return this.pesan('Balai nikah','Kamu belum punya teman di kampung. Tambah teman dulu, lalu kembali ke sini.','<button class="b" data-nk="warga">Cari teman</button>');
  const l=S.lamar,tunggu=l&&Date.now()-l.t<7*864e5;k.panel(`<h2>Mau menikah dengan siapa?</h2><p>${tunggu?`Lamaranmu ke <b>${esc(l.n)}</b> sedang menunggu jawaban.`:'Pilih satu temanmu. Dia akan dapat lamaranmu di chat pribadi dan bebas menjawab iya atau tidak.'}</p><div class="nkl">${L.map(w=>`<button data-nk="pilih" data-kd="${esc(w.kode)}"><b>${esc(k.nama(w))}</b><small>${w.online?'Sedang main':'Tidak sedang main'}</small></button>`).join('')}</div><div class="bw"><button class="b w" data-a="tutup">Nanti dulu</button></div>`)}
 async klik(b){const j=b.dataset.nk;if(!j)return false;const k=this.k,S=k.S(),kd=b.dataset.kd;
  if(j==='masuk'){k.simpan();k.masuk()}if(j==='profil'||j==='warga')k.halaman(j);
  if(j==='pilih'){b.disabled=true;let a,p;try{[a,p]=await Promise.all([this.aku(),this.orang(kd)])}catch{}const s=this.cek(a,p);if(s){this.pesan('Belum bisa',esc(s));return true}k.panel(`<h2>Lamar ${esc(k.nama(p))}?</h2><p>Lamaran dikirim ke chat pribadinya. Kalau dia menerima, akad langsung berlangsung di balai nikah.</p><div class="bw"><button class="b" data-nk="lamar" data-kd="${esc(kd)}" data-nm="${esc(k.nama(p))}">Kirim lamaran</button><button class="b w" data-a="tutup">Nanti dulu</button></div>`)}
  if(j==='lamar'){b.disabled=true;if(await this.kirim(kd,'lamar')){S.lamar={k:kd,n:b.dataset.nm,t:Date.now()};k.simpan();k.colek();this.pesan('Lamaran terkirim',`Tunggu jawaban <b>${esc(b.dataset.nm)}</b> ya. Kamu boleh lanjut main, nanti dikabari.`)}else this.pesan('Belum terkirim','Coba lagi sebentar.')}
  if(j==='terima'){b.disabled=true;let a,p;try{[a,p]=await Promise.all([this.aku(),this.orang(kd)])}catch{}const s=S.nikah?'Kamu sudah menikah.':this.cek(a,p);if(s){this.pesan('Belum bisa',esc(s));return true}if(await this.kirim(kd,'ya')){k.colek();await this.resmi(p,a)}else this.pesan('Belum terkirim','Jawabanmu belum terkirim. Coba lagi dari chat pribadinya.')}
  if(j==='tolak'){k.tutup();if(await this.kirim(kd,'tidak'))k.colek()}
  if(j==='pisah')k.panel(`<h2>Akhiri pernikahan?</h2><p>${esc(S.nikah?.n||'')} akan dikabari. Lencana hati dan pelukan terkunci lagi untuk kalian berdua.</p><div class="bw"><button class="b" data-nk="pisahya">Ya, akhiri</button><button class="b w" data-a="tutup">Batal</button></div>`);
  if(j==='pisahya'&&S.nikah){const q=S.nikah;b.disabled=true;await this.kirim(q.k,'selesai');this.lepas();k.colek();this.pesan('Selesai',`Pernikahanmu dengan ${esc(q.n)} sudah diakhiri.`)}
  return true}
 async kirim(kode,j){try{const no=+await this.k.rpc('pesan_kirim',{p_kode:kode,p_isi:KATA[j]});if(no)this.tandai(kode,no);return true}catch{return false}}
 tandai(kode,no){const S=this.k.S(),B=S.nkb??={};if(!(B[kode]>=no)){B[kode]=no;const K=Object.keys(B);if(K.length>20)delete B[K[0]];this.k.simpan()}}
 lepas(){const S=this.k.S();S.nikah=null;S.lamar=null;this.k.simpan();this.k.hai();this.k.hud()}
 async resmi(p,a,diam){const S=this.k.S();a??=await this.aku();S.nikah={k:p.kode,n:this.k.nama(p),jk:p.jk,t:Date.now(),s:await this.sidik(a.kode,p.kode)};S.lamar=null;S.tahap=5;this.k.simpan();this.k.hai();this.k.hud();if(!diam)this.k.acara(S.nikah)}
 // dipanggil tiap daftar teman diperbarui
 async periksa(L){const S=this.k.S();if(this.sibuk)return;this.sibuk=true;try{if(S.nikah&&L.length<200&&!L.some(w=>w.kode===S.nikah.k)){const n=S.nikah.n;this.lepas();this.k.kabar(`Kamu dan ${n} sudah tidak berteman, jadi pernikahannya selesai.`,4200)}
   for(const w of L){if(!w.waktu||this.lihat.get(w.kode)===w.waktu)continue;const t=tag(w.akhir);if(!t&&!(S.lamar?.k===w.kode&&+w.belum)){this.lihat.set(w.kode,w.waktu);continue}const B=await this.k.rpc('pesan_baca',{p_kode:w.kode,p_sesudah:0})||[];this.lihat.set(w.kode,w.waktu);await this.tangani(w.kode,this.k.nama(w),B.map(p=>({no:+p.id,saya:p.saya,teks:p.isi,jam:Date.parse(p.waktu)||0})))}}catch(e){console.warn('nikah',e.message)}finally{this.sibuk=false}}
 async tangani(kode,nama,M){const S=this.k.S(),q=M.filter(m=>tag(m.teks)).pop();if(!q||S.nkb?.[kode]>=q.no)return;const t=tag(q.teks);this.tandai(kode,q.no);
  if(t==='lamar'){if(q.saya){if(!S.nikah&&!S.lamar)S.lamar={k:kode,n:nama,t:q.jam||Date.now()}}else if(S.nikah)await this.kirim(kode,'tidak');else if(!q.jam||Date.now()-q.jam<7*864e5)this.antre.push({kode,nama})}
  if(t==='ya'){if(S.nikah){if(S.nikah.k!==kode&&!q.saya)await this.kirim(kode,'tidak');return}if(!q.saya&&S.lamar?.k!==kode)return;const[a,p]=await Promise.all([this.aku(),this.orang(kode)]);if(!this.cek(a,p))await this.resmi(p,a,q.saya)}
  if(t==='tidak'&&!q.saya){if(S.nikah?.k===kode)this.lepas();else if(S.lamar?.k===kode){S.lamar=null;this.k.simpan()}else return;this.k.kabar(`${nama} belum bisa menerima lamaranmu.`,3800)}
  if(t==='selesai'&&S.nikah?.k===kode){this.lepas();if(!q.saya)this.k.kabar(`${nama} mengakhiri pernikahan kalian.`,4200)}}
 // lamaran yang masuk ditanyakan saat pemain sedang bebas
 tanya(){const q=this.antre.shift();if(!q)return;if(this.k.S().nikah)return;this.k.mulaiPanel();this.k.panel(`<div class="nkh besar">${HATI}</div><h2>${esc(q.nama)} melamarmu!</h2><p>Mau menikah dengan ${esc(q.nama)} di Kampung SOSMED?</p><div class="bw"><button class="b" data-nk="terima" data-kd="${esc(q.kode)}">Iya, aku mau</button><button class="b w" data-nk="tolak" data-kd="${esc(q.kode)}">Belum dulu</button></div>`)}
}

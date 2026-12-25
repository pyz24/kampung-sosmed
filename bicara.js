// Suara orang: memakai pembaca teks bawaan HP dalam bahasa Indonesia. Tidak ada yang direkam atau dikirim.
// l: laki-laki, p: nada, pl: nada kalau HP punya suara laki-laki, r: kecepatan, n: pilihan suara kalau ada beberapa
const NADA={cowo:{l:1,p:.7,pl:1.02,r:1.07,n:0},bapak:{l:1,p:.5,pl:.72,r:.93,n:1},cewe:{l:0,p:1.28,r:1.07,n:0},ibu:{l:0,p:.98,r:.94,n:1},anak:{l:0,p:1.85,r:1.14,n:0}};
// suara tokoh: dari panggilannya (Pak, Bu, Dik), atau dari jenis kelaminnya
export const suaraNama=(n,jk)=>/^(Pak|Mang|Ustaz|Mbah|Bang) ?/.test(n||'')?'bapak':/^(Bu|Teh) ?/.test(n||'')?'ibu':/^Dik ?/.test(n||'')?'anak':jk||'cowo';
export class Bicara{
 constructor(boleh){this.boleh=boleh;this.s=window.speechSynthesis;this.V=[];this.VA=[];if(!this.s)return;const m=()=>{const L=this.s.getVoices();this.V=L.filter(v=>/^(id|in)([-_]|$)/i.test(v.lang));this.VA=L.filter(v=>/^ar([-_]|$)/i.test(v.lang))};m();this.s.addEventListener?.('voiceschanged',m);
  // iPhone baru mau bicara setelah layar disentuh sekali
  const b=()=>{removeEventListener('click',b,true);try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;this.s.speak(u)}catch{}m()};addEventListener('click',b,true);document.addEventListener('visibilitychange',()=>document.hidden&&this.diam())}
 get bisa(){return !!this.s&&this.V.length>0}
 // j: cowo, cewe, bapak, ibu, atau anak. Beda nada dan kecepatan, dan memakai suara laki-laki atau perempuan kalau HP punya keduanya
 ucap(t,j='cowo',sela=true){if(!this.bisa||!this.boleh()||document.hidden)return;try{if(sela&&(this.s.speaking||this.s.pending))this.s.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/[^\p{L}\p{N}\s.,!?%-]/gu,' ').slice(0,160)),q=NADA[j]||NADA.cowo,L=this.V.filter(v=>/\bmale|laki|pria|andika|ardi/i.test(v.name)&&!/female/i.test(v.name)),P=this.V.filter(v=>/female|perempuan|wanita|damayanti|gadis/i.test(v.name)),A=q.l?L:P,B=A.length?A:this.V;u.voice=B[q.n%B.length];u.lang='id-ID';u.pitch=q.l&&L.length?q.pl:q.p;u.rate=q.r;u.volume=1;this.u=u;setTimeout(()=>{try{this.s.speak(u)}catch{}},sela?30:0)}catch{}}
 diam(){this.da=false;try{this.s?.cancel()}catch{}}
 // bacaan Arab dengan suara Arab bawaan HP. Kalau tidak ada, dibaca dari tulisan latinnya dengan suara Indonesia. Hasil: true kalau bisa
 arab(a,l){const V=this.VA.find(v=>/majed|maged|male|hamed|naayf/i.test(v.name)&&!/female/i.test(v.name))||this.VA[0],w=V||this.V[0];if(!this.s||!w||document.hidden)return false;try{this.s.cancel();const u=new SpeechSynthesisUtterance(V?a:l);u.voice=w;u.lang=w.lang;u.rate=V?.78:.85;u.pitch=1;u.volume=1;this.da=true;this.u=u;u.onend=u.onerror=()=>{if(this.u===u)this.da=false};setTimeout(()=>{try{this.s.speak(u)}catch{this.da=false}},60);return true}catch{this.da=false;return false}}
}
// lama ucapan kira-kira, untuk mengatur jeda adegan
export const lama=t=>Math.max(1.3,.55+String(t).length*.062);
// harga dibaca enak: 1,5 juta rupiah
export const sebut=h=>h>=1e6?`${String(Math.round(h/1e4)/100).replace('.',',')} juta rupiah`:`${Math.round(h/1e3)} ribu rupiah`;

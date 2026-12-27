// Siaran karaoke: suara MP3 yang sedang diputar dialirkan ke teman di room yang sama lewat server, tidak disimpan di mana pun.
// Satu paket tiap detik, 32 kHz mono, dipadatkan 4 bit. Paket yang hilang hanya membuat jeda sebentar
import {padat,urai} from './suara.js?v=eca69b2c';
const HZ=32000,JEDA=1.6,KODE=`registerProcessor('siar',class extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/${HZ};this.p=0;this.l=0;this.b=new Float32Array(${HZ});this.k=0}
process([I]){const a=I[0],b=I[1]||a;if(!a)return true;for(let i=0;i<a.length;i++){const v=(a[i]+b[i])/2;while(this.p<1){this.b[this.k++]=this.l+(v-this.l)*this.p;this.p+=this.r;if(this.k===${HZ}){this.port.postMessage(this.b,[this.b.buffer]);this.b=new Float32Array(${HZ});this.k=0}}this.p-=1;this.l=v}return true}})`;
export class Siaran{
 // ---- yang memutar: ambil suaranya langsung dari simpul lagu
 async mulai(c,dari,kirim){this.henti();const no=this.no=(this.no||0)+1;try{if(!this.modul){const u=URL.createObjectURL(new Blob([KODE],{type:'text/javascript'}));this.modul=c.audioWorklet.addModule(u).finally(()=>URL.revokeObjectURL(u))}await this.modul}catch(e){this.modul=null;console.warn('siaran',e.message);return false}if(no!==this.no)return false;
  const f=c.createBiquadFilter(),n=new window.AudioWorkletNode(c,'siar',{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:'explicit'}),g=c.createGain(),st={p:0,i:0};f.type='lowpass';f.frequency.value=14000;g.gain.value=0;dari.connect(f);f.connect(n);n.connect(g);g.connect(c.destination);n.port.onmessage=e=>{if(this.s?.n===n)kirim(padat(e.data,st))};this.s={dari,f,n,g};return true}
 henti(){this.no=(this.no||0)+1;const s=this.s;this.s=null;if(!s)return;try{s.dari.disconnect(s.f)}catch{}for(const q of[s.f,s.n,s.g])q.disconnect()}
 // ---- yang mendengar: tiap paket disambung rapat ke paket sebelumnya
 dengar(t,c,ke){if(!c||c.state!=='running')return;let f;try{f=urai(t)}catch{return}const n=c.currentTime;let d=this.d;if(!d||d.nx<n+.03||d.nx>n+6){this.usai();const g=c.createGain();g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.85,n+JEDA+.25);g.connect(ke);d=this.d={g,nx:Math.ceil((n+JEDA)*c.sampleRate)/c.sampleRate,p:0,l:f[0],S:new Set}}
  const r=HZ/c.sampleRate,o=new Float32Array(Math.ceil(f.length/r)+2);let k=0,p=d.p,l=d.l;for(let i=0;i<f.length;i++){const v=f[i];while(p<1){o[k++]=l+(v-l)*p;p+=r}p-=1;l=v}d.p=p;d.l=l;const b=c.createBuffer(1,k,c.sampleRate);b.copyToChannel(o.subarray(0,k),0);const s=c.createBufferSource();s.buffer=b;s.connect(d.g);d.S.add(s);s.onended=()=>d.S.delete(s);s.start(d.nx);d.nx+=k/c.sampleRate;d.n=(d.n||0)+1}
 usai(){const d=this.d;this.d=null;if(!d)return;for(const s of d.S)try{s.stop()}catch{}d.g.disconnect()}
}

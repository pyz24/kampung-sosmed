// Suara antar teman. Utamanya sambungan langsung (WebRTC). Kalau jaringan memblokirnya, suara dipadatkan lalu lewat server ruang.
// Hanya jalan di ruang teman yang memakai kode, mic mati sampai pemain menyalakannya.
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}]},HZ=16000,NF=2560,TUNGGU=9000;
// ---- pemadat suara 4 bit (IMA ADPCM), tiap potongan berdiri sendiri supaya aman kalau ada yang hilang
const LK=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],IX=[-1,-1,-1,-1,2,4,6,8],jp=(v,a,b)=>v<a?a:v>b?b:v;
const maju=(s,n)=>{const l=LK[s.i];let d=l>>3;if(n&4)d+=l;if(n&2)d+=l>>1;if(n&1)d+=l>>2;s.p=jp(s.p+(n&8?-d:d),-32768,32767);s.i=jp(s.i+IX[n&7],0,88);return s.p};
export const padat=(f,s0)=>{const s=s0||{p:0,i:0},b=new Uint8Array(3+f.length/2);b[0]=s.p&255;b[1]=s.p>>8&255;b[2]=s.i;for(let k=0;k<f.length;k++){const v=jp(f[k]*32767|0,-32768,32767),l=LK[s.i];let d=v-s.p,n=0;if(d<0){n=8;d=-d}if(d>=l){n|=4;d-=l}if(d>=l>>1){n|=2;d-=l>>1}if(d>=l>>2)n|=1;maju(s,n);b[3+(k>>1)]|=k&1?n<<4:n}let t='';for(let k=0;k<b.length;k+=1024)t+=String.fromCharCode(...b.subarray(k,k+1024));return btoa(t)};
export const urai=t=>{const b=Uint8Array.from(atob(t),c=>c.charCodeAt(0)),s={p:(b[0]|b[1]<<8)<<16>>16,i:jp(b[2],0,88)},f=new Float32Array((b.length-3)*2);for(let k=0;k<f.length;k++)f[k]=maju(s,k&1?b[3+(k>>1)]>>4:b[3+(k>>1)]&15)/32768;return f};
export class Suara{
 // k: {kirim(ke,o), ubah(), warga():Map, id}. ikut = mic sudah dinyalakan, bisu = mic dimatikan sementara
 constructor(k){this.k=k;this.p=new Map;this.ikut=false;this.bisu=false;for(const n of['pointerdown','touchend','keydown'])addEventListener(n,()=>this.bangun(),{passive:true,capture:true})}
 // sebagian browser menahan suara sampai layar disentuh
 bangun(){if(!this.ikut)return;if(this.c?.state!=='running')this.c?.resume().catch(()=>{});for(const c of this.p.values())if(c.el.srcObject&&c.el.paused)c.el.play().catch(()=>{})}
 // izin mic bisa menggantung kalau dialognya tertutup sendiri, jadi ada batas waktunya dan tombolnya selalu bisa ditekan lagi
 async ambilMic(){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error('tidak ada'),{name:'NotSupportedError'});const no=this.mn=(this.mn||0)+1;let t;window.micNyala=true;try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch{}try{const p=navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});p.then(s=>{if(no!==this.mn||this.lewatT===no)s.getTracks().forEach(t=>t.stop())},()=>{});return await Promise.race([p,new Promise((_,x)=>{t=setTimeout(()=>{this.lewatT=no;x(Object.assign(new Error('lama'),{name:'TimeoutError'}))},15000)})])}finally{clearTimeout(t)}}
 // telepon masuk atau aplikasi lain bisa mengambil mic: tandai mati supaya tombolnya menyalakan ulang
 pasangArus(s){this.arus=s;for(const t of s.getAudioTracks())t.onended=()=>{if(this.arus!==s||!this.ikut)return;this.bisu=true;this.k.kirim('',{a:'mic',m:0});this.k.ubah()}}
 get putusMic(){return !this.arus||this.arus.getAudioTracks().every(t=>t.readyState==='ended')}
 async masuk(){if(this.ikut)return;if(this.minta&&Date.now()-this.minta<1200)return;this.minta=Date.now();this.k.ubah();try{const A=window.AudioContext||window.webkitAudioContext;if(A&&!this.c)this.c=new A;this.c?.resume?.().catch(()=>{});const s=await this.ambilMic();if(this.ikut){s.getTracks().forEach(t=>t.stop());return}this.pasangArus(s);this.ikut=true;this.bisu=false;this.k.kirim('',{a:'siap',m:1,f:1});clearInterval(this.jam);this.jam=setInterval(()=>this.detak(),2500)}finally{this.minta=0;this.k.ubah()}}
 keluar(){if(!this.ikut)return;this.k.kirim('',{a:'pergi'});clearInterval(this.jam);for(const id of[...this.p.keys()])this.putus(id);this.lepasRekam();this.mn=(this.mn||0)+1;this.arus?.getTracks().forEach(t=>t.stop());this.arus=null;this.ikut=false;window.micNyala=false;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}this.k.ubah()}
 async saklar(){if(this.bisu&&this.putusMic){if(this.minta&&Date.now()-this.minta<1200)return;this.minta=Date.now();this.k.ubah();try{const s=await this.ambilMic(),t=s.getAudioTracks()[0];if(!this.ikut){s.getTracks().forEach(t=>t.stop());return}this.lepasRekam();this.pasangArus(s);for(const c of this.p.values())for(const q of c.pc?.getSenders?.()||[])if(!q.track||q.track.kind==='audio')q.replaceTrack(t).catch(()=>{});this.c?.resume?.().catch(()=>{})}finally{this.minta=0;this.k.ubah()}}this.bisu=!this.bisu;this.arus?.getAudioTracks().forEach(t=>t.enabled=!this.bisu);this.k.kirim('',{a:'mic',m:this.bisu?0:1});this.k.ubah()}
 putus(id){const c=this.p.get(id);if(!c)return;this.p.delete(id);try{c.pc?.close()}catch{}c.el.srcObject=null;c.el.remove();this.k.ubah()}
 // langsung | server | menyambung
 jalur(id){const c=this.p.get(id);return!c?'':c.server?'server':c.s==='connected'?'langsung':'menyambung'}
 // tiap 2,5 detik: panggil yang belum tersambung, pindah ke jalur server kalau sambungan langsung macet
 detak(){const n=Date.now(),R=this.k.warga?.();for(const[id,c]of this.p)if(!c.server&&c.s!=='connected'&&n-c.sejak>TUNGGU)this.lewatServer(id,1);if(R&&n-(this.ps||0)>4500){this.ps=n;let j=0;for(const id of R.keys())if(!this.p.has(id)&&j++<7)this.k.kirim(id,{a:'siap',m:this.bisu?0:1})}const perlu=[...this.p.values()].some(c=>c.server);if(perlu)this.rekam();else this.lepasRekam()}
 lewatServer(id,kabari){let c=this.p.get(id);if(!c){c={el:document.createElement('audio'),m:1,antre:[]};this.p.set(id,c)}if(c.server)return;c.server=1;try{c.pc?.close()}catch{}c.pc=null;c.el.srcObject=null;if(kabari)this.k.kirim(id,{a:'server',m:this.bisu?0:1});this.rekam();this.k.ubah()}
 buat(id,m){this.putus(id);const el=document.createElement('audio');el.autoplay=true;el.setAttribute('playsinline','');document.body.append(el);const c={el,m,antre:[],sejak:Date.now()};this.p.set(id,c);let pc;try{pc=c.pc=new RTCPeerConnection(ICE)}catch{this.lewatServer(id,1);return c}this.arus.getTracks().forEach(t=>pc.addTrack(t,this.arus));
  pc.ontrack=e=>{el.srcObject=e.streams[0]||new MediaStream([e.track]);el.play().catch(()=>{})};pc.onicecandidate=e=>{if(e.candidate)this.k.kirim(id,{a:'ice',d:e.candidate.toJSON()})};
  pc.onconnectionstatechange=()=>{if(this.p.get(id)!==c||c.server)return;c.s=pc.connectionState;if(c.s==='connected')this.bangun();else if(c.s==='disconnected')c.sejak=Date.now()-TUNGGU+4000;else if(c.s==='failed')this.lewatServer(id,1);this.k.ubah()};return c}
 async tawar(id,m){const c=this.buat(id,m);if(c.server)return;await c.pc.setLocalDescription(await c.pc.createOffer());this.k.kirim(id,{a:'tawar',m:this.bisu?0:1,d:c.pc.localDescription.sdp})}
 async terima(id,d){if(!this.ikut)return;const m=d.m?1:0;let c=this.p.get(id);
  if(d.a==='pergi')return this.putus(id);if(d.a==='mic'){if(c){c.m=m;this.k.ubah()}return}
  if(this.p.size>=7&&!c)return;
  if(d.a==='server'){if(c)c.m=m;return this.lewatServer(id)}
  if(d.a==='r'){if(!c?.server)this.lewatServer(id,1);if(typeof d.d==='string'&&d.d.length<4000)this.putar(this.p.get(id),d.d);return}
  // 'siap' yang bukan baru masuk berarti temannya kehilangan sambungan kita
  if(d.a==='siap'){if(c){c.m=m;if(!d.f&&c.server){this.k.kirim(id,{a:'server',m:this.bisu?0:1});return}if(!d.f&&Date.now()-c.sejak<4000)return}await this.ulangi(id,m);return}
  if(d.a==='juga'){if(this.k.id>id&&!c?.server&&(!c||Date.now()-c.sejak>4000))await this.tawar(id,m);return}
  if(d.a==='tawar'&&typeof d.d==='string'){c=this.buat(id,m);if(c.server)return;await c.pc.setRemoteDescription({type:'offer',sdp:d.d});await this.kuras(c);await c.pc.setLocalDescription(await c.pc.createAnswer());this.k.kirim(id,{a:'jawab',m:this.bisu?0:1,d:c.pc.localDescription.sdp})}
  if(d.a==='jawab'&&c?.pc&&typeof d.d==='string'){c.m=m;await c.pc.setRemoteDescription({type:'answer',sdp:d.d});await this.kuras(c)}
  if(d.a==='ice'&&c?.pc&&d.d){if(c.pc.remoteDescription)await c.pc.addIceCandidate(d.d).catch(()=>{});else c.antre.push(d.d)}}
 // yang nomornya lebih besar menawarkan sambungan, yang lain minta ditawari
 async ulangi(id,m){this.putus(id);if(this.k.id>id)await this.tawar(id,m);else this.k.kirim(id,{a:'juga',m:this.bisu?0:1})}
 async kuras(c){for(const d of c.antre.splice(0))await c.pc.addIceCandidate(d).catch(()=>{})}
 // ---- jalur server: rekam 16 kHz, kirim hanya saat ada yang bicara
 rekam(){if(this.rk||!this.c||!this.arus)return;const a=this.c,s=a.createMediaStreamSource(this.arus),q=a.createScriptProcessor(4096,1,1),n=a.createGain(),r=a.sampleRate/HZ;n.gain.value=0;let sisa=new Float32Array(0),pos=0,isi=new Float32Array(NF),k=0,diam=99,st={p:0,i:0};this.rk={s,q,n};
  q.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0),b=new Float32Array(sisa.length+x.length);b.set(sisa);b.set(x,sisa.length);while(pos+r<b.length){let v=0,c=0;for(let j=pos|0;j<pos+r;j++){v+=b[j]||0;c++}isi[k++]=v/c;pos+=r;if(k===NF){k=0;let e=0;for(const v of isi)e+=v*v;diam=Math.sqrt(e/NF)>.0045?0:diam+1;if(!this.bisu&&diam<4)this.k.kirim('',{a:'r',d:padat(isi,st)});else st={p:0,i:0}}}const d=pos|0;sisa=b.slice(d);pos-=d};s.connect(q);q.connect(n);n.connect(a.destination)}
 lepasRekam(){if(!this.rk)return;for(const n of[this.rk.s,this.rk.q,this.rk.n])try{n.disconnect()}catch{}this.rk.q.onaudioprocess=null;this.rk=null}
 putar(c,t){const a=this.c;if(!a||!c)return;let f;try{f=urai(t)}catch{return}const b=a.createBuffer(1,f.length,HZ);b.copyToChannel(f,0);const s=a.createBufferSource();s.buffer=b;s.connect(a.destination);const n=a.currentTime;if(!c.nx||c.nx<n+.02||c.nx>n+1.2)c.nx=n+.22;s.start(c.nx);c.nx+=b.duration;c.dengar=(c.dengar||0)+1}
}

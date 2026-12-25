// Mic publik: ngobrol dengan siapa pun yang dekat. Makin jauh makin pelan, lewat 20 meter tidak terdengar.
// Hanya menyambung ke pemain yang sama-sama menyalakan mic. Suara langsung antar perangkat, tidak lewat dan tidak disimpan di server.
const ICE={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}]},SAMBUNG=20,LEPAS=28,BANYAK=6,TUNGGU=10000;
export const keras=d=>d<=3?1:d>=SAMBUNG?0:Math.pow(1-(d-3)/(SAMBUNG-3),1.6);
export class MicPublik{
 // k: {id, kirim(o), warga():Map, jarak(w):meter, arah?(w):-1..1, mic(), lepas(), konteks():AudioContext, ubah()}
 constructor(k){this.k=k;this.p=new Map;this.nyala=this.bisu=false;this.tutup=new Set;this.coba=new Map;document.addEventListener('visibilitychange',()=>this.pasang())}
 get tanda(){return !this.nyala?0:this.bisu?2:1}
 pasang(){this.arus?.getAudioTracks().forEach(t=>t.enabled=this.nyala&&!this.bisu&&!document.hidden)}
 kabari(){this.k.kirim({t:'mp',m:this.tanda});this.k.ubah()}
 async masuk(){if(this.nyala||this.minta)return;this.minta=1;this.k.ubah();try{const c=this.c=this.k.konteks();c?.resume?.().catch(()=>{});const s=await this.k.mic();this.arus=s;for(const t of s.getAudioTracks())t.onended=()=>{if(this.arus===s&&this.nyala)this.keluar()};this.nyala=true;this.bisu=false;this.pasang();clearInterval(this.jam);this.jam=setInterval(()=>this.jaga(),300)}finally{this.minta=0;this.kabari()}}
 keluar(){if(!this.nyala)return;this.nyala=false;clearInterval(this.jam);for(const id of[...this.p.keys()])this.putus(id);this.arus?.getTracks().forEach(t=>t.stop());this.arus=null;this.k.lepas();this.kabari()}
 saklar(){if(!this.nyala)return;this.bisu=!this.bisu;this.pasang();this.kabari()}
 bisukan(id){if(this.tutup.has(id))this.tutup.delete(id);else{this.tutup.add(id);this.putus(id)}}
 putus(id){const q=this.p.get(id);if(!q)return;this.p.delete(id);try{q.pc.close()}catch{}for(const n of[q.s,q.g,q.pn])try{n?.disconnect()}catch{}q.el.srcObject=null;q.el.remove()}
 // yang terdekat didahulukan, paling banyak enam orang supaya HP tetap ringan
 dekat(){const L=[];for(const w of this.k.warga().values())if(w.mp){const d=this.k.jarak(w);if(d<LEPAS)L.push([d,w])}return L.sort((a,b)=>a[0]-b[0])}
 jaga(){if(!this.nyala)return;if(this.c&&this.c.state!=='running')this.c.resume?.().catch(()=>{});const L=this.dekat(),A=new Map(L.map(([d,w])=>[w.id,d])),n=performance.now();
  for(const[id,q]of this.p){const d=A.get(id);if(d===undefined||this.tutup.has(id)||q.pc.connectionState!=='connected'&&n-q.sejak>TUNGGU){this.putus(id);continue}if(q.g){const t=this.c.currentTime;q.g.gain.setTargetAtTime(keras(d),t,.15);if(q.pn)q.pn.pan.setTargetAtTime((this.k.arah?.(this.k.warga().get(id))||0)*.7,t,.15)}}
  for(const[d,w]of L){if(this.p.size>=BANYAK)break;if(d>SAMBUNG||this.p.has(w.id)||this.tutup.has(w.id)||!(this.k.id>w.id)||n-(this.coba.get(w.id)??-1e9)<4000)continue;this.coba.set(w.id,n);this.tawar(w.id).catch(e=>{console.warn('mic',e.message);this.putus(w.id)})}}
 buat(id){this.putus(id);const pc=new RTCPeerConnection(ICE),el=document.createElement('audio'),q={pc,el,sejak:performance.now()};el.muted=true;el.autoplay=true;el.setAttribute('playsinline','');document.body.append(el);this.p.set(id,q);this.arus.getTracks().forEach(t=>pc.addTrack(t,this.arus));
  // volume diatur lewat WebAudio karena iPhone mengabaikan volume elemen audio
  pc.ontrack=e=>{if(this.p.get(id)!==q||q.s)return;const s=e.streams[0]||new MediaStream([e.track]),c=this.c;el.srcObject=s;el.play().catch(()=>{});q.s=c.createMediaStreamSource(s);q.g=c.createGain();q.g.gain.value=0;q.pn=c.createStereoPanner?.();q.s.connect(q.g);if(q.pn){q.g.connect(q.pn);q.pn.connect(c.destination)}else q.g.connect(c.destination)};
  pc.onconnectionstatechange=()=>{if(this.p.get(id)!==q)return;const s=pc.connectionState;if(s==='failed'||s==='closed')this.putus(id);else if(s==='disconnected')q.sejak=performance.now()-TUNGGU+4000};return q}
 // alamat sambungan dikumpulkan dulu lalu dikirim sekali, supaya pesan ke server sedikit
 lengkap(pc){return new Promise(y=>{if(pc.iceGatheringState==='complete')return y();const t=setTimeout(y,1500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);y()}})})}
 async tawar(id){const q=this.buat(id);await q.pc.setLocalDescription(await q.pc.createOffer());await this.lengkap(q.pc);if(this.p.get(id)===q)this.k.kirim({t:'vd',ke:id,a:'tawar',d:q.pc.localDescription.sdp})}
 async terima(w,d){if(!this.nyala||this.tutup.has(w.id))return;try{if(d.a==='tawar'){if(this.k.jarak(w)>LEPAS+7||this.p.size>=BANYAK+2&&!this.p.has(w.id))return;const q=this.buat(w.id);await q.pc.setRemoteDescription({type:'offer',sdp:d.d});await q.pc.setLocalDescription(await q.pc.createAnswer());await this.lengkap(q.pc);if(this.p.get(w.id)===q)this.k.kirim({t:'vd',ke:w.id,a:'jawab',d:q.pc.localDescription.sdp})}else{const q=this.p.get(w.id);if(q?.pc.signalingState==='have-local-offer')await q.pc.setRemoteDescription({type:'answer',sdp:d.d})}}catch(e){console.warn('mic',e.message);this.putus(w.id)}}
}

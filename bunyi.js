// Musik latar, suara alam, dan efek. Semua dibuat langsung di browser, lagunya karangan sendiri. Tidak ada berkas suara yang diunduh.
const AC=window.AudioContext||window.webkitAudioContext,acak=Math.random,PI=Math.PI;
const nada=n=>440*2**((n-69)/12);
export class Bunyi{
 // rekaman pendek: dimuat sekali, lalu diputar ulang
 async muat(...L){if(!this.c)return;this.R??={};for(const n of L)if(!this.R[n]){this.R[n]=1;try{const d=await(await fetch(`suara/${n}.mp3`+new URL(import.meta.url).search)).arrayBuffer();this.R[n]=await new Promise((y,t)=>this.c.decodeAudioData(d,y,t))}catch{delete this.R[n]}}}
 rekaman(n,v){const q=this.R?.[n];if(!q||q===1){this.muat(n).then(()=>this.R?.[n]&&this.rekaman(n,v));return}const c=this.c,s=c.createBufferSource(),g=c.createGain();s.buffer=q;g.gain.value=v*this.kv;s.connect(g);g.connect(this.efek);s.start();return{s,g}}
 // rekaman panjang yang mengikuti tokohnya dan berhenti saat gayanya berhenti
 ikuti(n,o,keras){if(!this.c||!this.set.suara)return;const a=o.aksi,X={o,a,keras};(this.PJ??=[]).push(X);const main=()=>{if(o.aksi!==a)return;const q=this.R?.[n];if(!q||q===1)return;const c=this.c,s=c.createBufferSource(),g=c.createGain();s.buffer=q;g.gain.value=0;s.connect(g);g.connect(this.efek);s.start(0,Math.min(q.duration-.1,a.t));X.s=s;X.g=g};this.R?.[n]&&this.R[n]!==1?main():this.muat(n).then(main)}
 // suara mulut tiruan: gelombang gergaji lewat dua saringan huruf hidup
 mulut(f,f2,d,v,o={}){const c=this.c,t=c.currentTime+(o.tunda||0),s=c.createOscillator(),g=c.createGain();s.type='sawtooth';s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*this.kv*1.35,t+(o.naik||.02));g.gain.exponentialRampToValueAtTime(.0001,t+d);for(const[a,q,w]of o.h||[[750,7,1],[1250,8,.6],[2600,8,.2]]){const F=c.createBiquadFilter(),k=c.createGain();F.type='bandpass';F.frequency.value=a;F.Q.value=q;k.gain.value=w;s.connect(F);F.connect(k);k.connect(g)}g.connect(this.efek);s.start(t);s.stop(t+d+.05)}
 constructor(set){this.kv=1;this.set={musik:1,suara:1,bicara:1,ngaji:1,...set};this.t={}}
 // dipanggil dari ketukan pertama, karena HP melarang suara sebelum layar disentuh
 nyala(){if(!AC)return;if(!this.c)try{this.pasang()}catch{return}if(this.c.state!=='running'&&!document.hidden)this.c.resume?.().catch(()=>{})}
 pasang(){const c=this.c=window.konteksSuara||new AC,g=v=>{const q=c.createGain();q.gain.value=v;return q},K=c.createDynamicsCompressor();K.threshold.value=-16;K.ratio.value=4;K.connect(c.destination);this.induk=g(.9);this.induk.connect(K);this.musik=g(0);this.efek=g(1);this.alam=g(1);
  const n=c.sampleRate*2,b=this.desis=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=acak()*2-1;
  // gema ruang
  const L=c.sampleRate*2.2|0,ir=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const q=ir.getChannelData(k);let s=0;for(let i=0;i<L;i++){s+=((acak()*2-1)-s)*.45;q[i]=s*(1-i/L)**3.2}}const R=this.gema=c.createConvolver();R.buffer=ir;const rg=g(.55);R.connect(rg);rg.connect(this.musik);
  for(const k of[this.musik,this.efek,this.alam])k.connect(this.induk);
  const putar=(tipe,f,q)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;const F=c.createBiquadFilter();F.type=tipe;F.frequency.value=f;F.Q.value=q;const G=g(0);s.connect(F);F.connect(G);G.connect(this.alam);s.start(0,acak());return{G,F,s}};
  this.air=putar('bandpass',2100,.5);this.gemericik=putar('highpass',5200,.4);this.ombak=putar('lowpass',520,.3);this.angin=putar('bandpass',340,.7);this.gulir=putar('lowpass',420,.4);this.goreng=putar('highpass',3400,.3);
  // mesin kendaraan
  const M=this.mesin={G:g(0),F:c.createBiquadFilter(),o:[]};M.F.type='lowpass';M.F.frequency.value=300;M.F.Q.value=1.1;M.G.connect(this.efek);M.F.connect(M.G);for(const[t,k,v]of[['sawtooth',1,.5],['square',.5,.35],['triangle',2.01,.25]]){const o=c.createOscillator(),q=g(v);o.type=t;o.frequency.value=40*k;o.connect(q);q.connect(M.F);o.start();M.o.push([o,k])}
  setTimeout(()=>this.muat('hidup','kaget'),2500);this.bar=c.currentTime+.4;this.nb=0;this.atur()}
 atur(o){Object.assign(this.set,o||{});if(!this.c)return;const t=this.c.currentTime;this.musik.gain.setTargetAtTime(this.set.musik?.5*(this.lagu?0:this.redup||this.dk?.on?.12:1):0,t,.4);this.efek.gain.setTargetAtTime(this.set.suara?(this.redup?.35:1):0,t,.1);this.alam.gain.setTargetAtTime(this.set.suara?1*(this.redup?.10:1):0,t,.4)}
 diam(y){if(!this.c)return;y?this.c.suspend?.().catch(()=>{}):this.c.resume?.().catch(()=>{})}
 // satu nada dengan selubung. tipe gelombang, frekuensi awal ke akhir, lama, keras
 bip(f,f2,d,v,o={}){const c=this.c,t=(o.t??c.currentTime)+(o.tunda||0),s=c.createOscillator(),g=c.createGain();s.type=o.tipe||'sine';s.frequency.setValueAtTime(Math.max(20,f),t);if(f2!==f)s.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*this.kv,t+(o.naik||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);let k=g;if(o.saring){k=c.createBiquadFilter();k.type='lowpass';k.frequency.value=o.saring;g.connect(k)}k.connect(o.ke||this.efek);if(o.gema){const q=c.createGain();q.gain.value=o.gema;k.connect(q);q.connect(this.gema)}s.start(t);s.stop(t+d+.05)}
 // semburan desis yang disaring: langkah, air, gesekan
 sss(tipe,f,f2,d,v,o={}){const c=this.c,t=(o.t??c.currentTime)+(o.tunda||0),s=c.createBufferSource();s.buffer=this.desis;const F=c.createBiquadFilter(),g=c.createGain();F.type=tipe;F.Q.value=o.q||.8;F.frequency.setValueAtTime(f,t);if(f2!==f)F.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*this.kv,t+(o.naik||.005));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(F);F.connect(g);g.connect(o.ke||this.efek);s.start(t,acak()*1.5,d+.1)}
 main(n,k=1){if(!this.c||this.c.state!=='running'||!this.set.suara)return;const w=this.c.currentTime;if(w-(this.t[n]||-9)<.045)return;this.t[n]=w;const kv0=this.kv;if(n!=='langkah'&&n!=='ayam')this.kv=k;try{this.efekkan(n,k)}finally{this.kv=kv0}}
 efekkan(n,k){const w=this.c.currentTime,b=(...a)=>this.bip(...a),s=(...a)=>this.sss(...a),r=1+(acak()-.5)*.16;
  switch(n){
   case'langkah':{const a=k;// 0 tanah, 1 batu, 2 kayu, 3 air
    if(a===3){s('bandpass',900*r,1700,.24,.16);b(260*r,520,.12,.03)}else if(a===2){b(150*r,80,.09,.12);s('lowpass',900,400,.06,.08)}else if(a===1){s('bandpass',1500*r,700,.055,.11,{q:1.2});b(170*r,95,.05,.05)}else{s('lowpass',900*r,340,.10,.13);s('highpass',4200,3000,.05,.018,{tunda:.02})}break}
   case'ular':s('highpass',5200,4200,.9,.20,{naik:.12,q:.6});s('bandpass',7000,6200,.7,.10,{tunda:.15});break;
   case'lompat':b(230,420,.16,.06,{tipe:'triangle'});s('bandpass',500,1200,.14,.05);break;
   case'darat':b(130*r,55,.14,.20);s('lowpass',700,240,.12,.14);break;
   case'pintu':for(let i=0;i<5;i++)b((210+i*26)*r,(240+i*30)*r,.09,.018,{tipe:'sawtooth',tunda:.05+i*.075+acak()*.02,saring:900});s('bandpass',2400,1500,.03,.14);b(420,300,.035,.07,{tipe:'square',saring:1600});break;
   case'tutup':b(120,58,.20,.34);s('lowpass',800,240,.13,.24);s('bandpass',2600,2000,.03,.10,{tunda:.05});break;
   case'cangkul':b(110*r,60,.12,.22);s('lowpass',1500,420,.20,.20);for(let i=0;i<5;i++)s('bandpass',1800+acak()*900,900,.05,.05,{tunda:.10+acak()*.2});break;
   case'tanam':b(105,62,.14,.22);s('lowpass',1100,320,.26,.18);s('highpass',3200,2200,.30,.05,{tunda:.12});break;
   case'siram':s('bandpass',3000,2200,1.5,.13,{naik:.2,q:.5});for(let i=0;i<14;i++)b(500+acak()*900,900+acak()*900,.05,.018,{tunda:.1+i*.1+acak()*.05});break;
   case'potong':s('highpass',2600,6500,.15,.17,{q:1.2});s('bandpass',1300,700,.13,.12,{tunda:.11});break;
   case'jatuh':b(95,40,.26,.40);s('lowpass',900,200,.30,.26);break;
   case'uang':for(const[i,f]of[1318,1760,2637].entries())b(f,f,.36,.075,{tunda:i*.07,tipe:'triangle',gema:.2});break;
   case'sukses':for(const[i,m]of[72,76,79,84].entries())b(nada(m),nada(m),.5,.09,{tunda:i*.09,tipe:'triangle',gema:.4});break;
   case'klik':b(880,1240,.05,.05,{tipe:'triangle'});break;
   case'tutuphp':b(980,620,.07,.045,{tipe:'triangle'});break;
   case'foto':s('highpass',3500,2500,.04,.20);s('highpass',3000,2000,.05,.16,{tunda:.085});break;
   case'kunyah':for(let i=0;i<3;i++)s('bandpass',900*r,500,.07,.09,{tunda:i*.17,q:1.4});break;
   case'teguk':for(let i=0;i<2;i++)b(210,430,.11,.10,{tunda:i*.24});break;
   case'pindai':b(1480,1480,.75,.085);break;
   case'ting':b(2093,2093,1.1,.10,{gema:.3});b(3136,3136,.8,.05);break;
   case'pukul':s('bandpass',700,2400,.12,.12);b(170,60,.13,.26,{tunda:.10});s('lowpass',1600,400,.08,.20,{tunda:.10});break;
   case'hidup':this.rekaman('hidup',1);break;
   case'kaget':this.rekaman('kaget',1.1);break;
   case'ketawa':{const f=175+acak()*50;for(let i=0;i<12;i++){const q=i/12;this.mulut(f*(1.5-q*.45)*(i%6?1:1.12),f*(1.2-q*.4),.13,.20*(1-q*.45),{tunda:.10+i*.205});s('highpass',2600,1800,.05,.03,{tunda:.07+i*.205})}break}
   case'nangis':{const f=300+acak()*50;for(let i=0;i<4;i++){this.mulut(f*1.25,f*.78,.52,.15,{tunda:.08+i*.70,naik:.09,h:[[380,6,1],[900,7,.5],[2500,8,.12]]});s('bandpass',1700,3000,.14,.05,{tunda:.60+i*.70,naik:.08})}break}
   case'hormat':for(let i=0;i<9;i++)s('highpass',1900,1500,.05,.05+i*.012,{tunda:i*.055});for(const[t,m,d]of[[.52,67,.16],[.70,67,.10],[.82,72,.62]]){b(nada(m),nada(m),d,.10,{tipe:'sawtooth',saring:2100,tunda:t,naik:.025});b(nada(m-5),nada(m-5),d,.06,{tipe:'sawtooth',saring:1700,tunda:t,naik:.025})}break;
   case'joget':for(let i=0;i<16;i++){const t=i*.30;b(150,48,.17,i%2?.0001:.34,{tunda:t});s('highpass',7000,6000,.05,.07,{tunda:t+.15});if(i%4===2)s('bandpass',1800,1200,.12,.17,{tunda:t});const m=[60,60,63,65,67,65,63,60][i%8];b(nada(m),nada(m),.16,.06,{tipe:'square',saring:1500,tunda:t+(i%3?0:.15)});b(nada(m-24),nada(m-24),.20,.13,{tipe:'triangle',tunda:t})}break;
   case'dadah':b(784,784,.20,.09,{tipe:'triangle',gema:.3});b(988,988,.20,.09,{tipe:'triangle',tunda:.16,gema:.3});b(1319,1319,.45,.10,{tipe:'triangle',tunda:.32,gema:.3});break;
   case'salaman':s('lowpass',1100,500,.09,.18);s('bandpass',1500,1200,.05,.10,{tunda:.03});for(let i=0;i<4;i++)s('lowpass',700,350,.10,.06,{tunda:.35+i*.24});break;
   case'aduh':this.mulut(330,190,.30,.26);b(120,60,.10,.16);break;
   case'tangkap':s('bandpass',600,1900,.16,.11);s('lowpass',900,400,.08,.12,{tunda:.24});break;
   case'tepuk':for(let i=0;i<7;i++)s('bandpass',1500+acak()*500,1100,.06,.20,{tunda:i*.33,q:1});break;
   case'duduk':s('lowpass',700,260,.18,.12);b(140,85,.10,.07);break;
   case'cebur':s('lowpass',2600,380,.75,.42);s('bandpass',1300,3200,.5,.18,{tunda:.06});for(let i=0;i<9;i++)b(260+acak()*300,700+acak()*700,.08,.05,{tunda:.15+acak()*.6});break;
   case'starter':for(let i=0;i<4;i++)b(70,95,.10,.16,{tipe:'sawtooth',saring:700,tunda:i*.10});break;
   case'rem':s('bandpass',2600,1500,.42,.16);b(1900,1300,.34,.05,{tipe:'sawtooth',saring:2600});break;
   case'nos':s('highpass',900,5200,.55,.20);s('lowpass',1700,240,1.5,.26,{tunda:.05});b(90,210,1.1,.12,{tipe:'sawtooth',saring:900,naik:.12});break;
   case'bentur':b(150*r,42,.20,.46);s('lowpass',1500*r,260,.16,.44);s('bandpass',3100*r,1300,.10,.20,{q:1.6});for(let i=0;i<3;i++)s('bandpass',2200+acak()*2600,1800,.05,.07,{tunda:.05+i*.06+acak()*.04,q:2.4});break;
   case'atap':b(150,210,2.2,.10,{tipe:'sawtooth',saring:600,naik:.2});break;
   case'peluk':s('lowpass',700,400,.5,.10);break;
   case'klakson':b(392,392,.42,.12,{tipe:'square',saring:1500});b(494,494,.42,.12,{tipe:'square',saring:1500});break;
   case'pintumobil':b(105,52,.17,.34);s('lowpass',1300,300,.12,.26);break;
   case'ayam':for(const[t,a,e,d]of[[0,560,820,.16],[.19,820,760,.12],[.34,760,1120,.22],[.58,1100,560,.62]])b(a,e,d,.05*k,{tipe:'sawtooth',saring:2400,tunda:t,naik:.03,ke:this.alam});break;
   case'kucing':b(620,900,.22,.05,{tipe:'sawtooth',saring:1700,naik:.05});b(900,520,.32,.05,{tipe:'sawtooth',saring:1500,tunda:.2,naik:.03});break}}
 // dipanggil tiap gambar. q: {malam, air, laut, dalam, laju, kendaraan('', 'mobil', 'motor'), goreng, jam, basah}
 // musik diskotik: dibuat langsung, 128 ketukan per menit. v keras, dalam: di dalam ruangan (di luar terdengar redam)
 disko(v,dalam){const c=this.c;if(!c||c.state!=='running')return;if(!this.dk){if(v<.01)return;const G=c.createGain(),F=c.createBiquadFilter();G.gain.value=0;F.type='lowpass';F.frequency.value=220;G.connect(F);F.connect(this.efek);this.dk={G,F,t:0,n:0}}const d=this.dk,t=c.currentTime;d.G.gain.setTargetAtTime(this.set.suara?v*.62:0,t,.25);d.F.frequency.setTargetAtTime(dalam?11000:240,t,.12);const on=v>.01;if(on!==!!d.on){d.on=on;this.atur()}if(!on||!this.set.suara)return;if(d.t<t)d.t=t+.05;const kv=this.kv;this.kv=1;while(d.t<t+.35){const T=d.t,n=d.n++,b=n%16,X={t:T,ke:d.G},k=[45,45,41,43][(n>>5)%4],A=[0,3,7,12,10,7,3,7];if(b%4===0)this.bip(155,42,.26,.85,X);if(b%4===2)this.sss('highpass',8200,7000,.07,.22,X);if(b===4||b===12)this.sss('bandpass',1700,1300,.15,.42,X);if(b%4!==0)this.bip(nada(k-12),nada(k-12),.11,.34,{...X,tipe:'sawtooth',saring:520});if((n>>6)%2&&b%2===0||b%8===3)this.bip(nada(k+24+A[(n>>1)%8]),nada(k+24+A[(n>>1)%8]),.15,.13,{...X,tipe:'square',saring:2600});if(b===0&&(n>>4)%2===0)for(const h of[0,3,7])this.bip(nada(k+12+h),nada(k+12+h),.9,.09,{...X,tipe:'sawtooth',saring:1300,naik:.03});d.t+=60/128/4}this.kv=kv}
 gerak(dt,q){const c=this.c;if(!c||c.state!=='running')return;const t=c.currentTime,ke=(p,v,k=.25)=>p.setTargetAtTime(v,t,k),L=q.dalam?.28:1;
  ke(this.air.G.gain,.16*q.air*L);ke(this.gemericik.G.gain,.045*q.air*L);ke(this.ombak.G.gain,.30*q.laut*(.55+.45*Math.sin(t*.52))*L,.5);ke(this.angin.G.gain,(.020+.014*Math.sin(t*.21))*L,.6);ke(this.goreng.G.gain,q.goreng?.075:0,.08);
  if(this.PJ?.length)this.PJ=this.PJ.filter(x=>{const y=x.o.aksi===x.a;if(x.g)ke(x.g.gain,y?x.keras(x.o):0,.08);if(!y&&x.s)x.s.stop(t+.4);return y});
  const M=this.mesin,v=Math.abs(q.laju);if(q.kendaraan){const mt=q.kendaraan==='motor',gigi=v<5?0:v<10?1:2,u=gigi===0?v/5:gigi===1?(v-5)/5:(v-10)/10,f=(mt?52:31)*(1+.85*Math.min(1.2,u)+(v>.4?.25:0)+gigi*.12);for(const[o,k]of M.o)ke(o.frequency,f*k*(1+.012*Math.sin(t*37)),.07);ke(M.F.frequency,(mt?420:230)+v*(mt?75:42),.1);ke(M.G.gain,(mt?.085:.10)+Math.min(.09,v*.007),.1);ke(this.gulir.G.gain,mt?0:Math.min(.12,v*.008),.2)}else{ke(M.G.gain,0,.12);ke(this.gulir.G.gain,0,.15)}
  this.w=(this.w||0)+dt;if(this.set.suara&&this.w>(this.wb||0)){this.wb=this.w+(q.malam>.5?.55+acak()*.5:1.1+acak()*4.2);q.malam>.5?this.jangkrik(L):this.burung(L,q.jam)}
  if(this.set.musik)while(this.bar<t+1.2)this.birama(q.malam);else this.bar=t+.3}
 burung(L,jam){const p=acak(),v=(.012+acak()*.022)*L,o=(t)=>({tunda:t,ke:this.alam,naik:.012});if(jam<7.5&&acak()<.07)return this.main('ayam',.5*L);
  if(p<.4){const f=2500+acak()*1400,n=2+(acak()*4|0);for(let i=0;i<n;i++)this.bip(f*(1+acak()*.1),f*1.35,.09,v,o(i*.15))}else if(p<.75){const f=3200+acak()*900;for(let i=0;i<7;i++)this.bip(f,f*(i%2?.86:1.12),.05,v*.8,o(i*.062))}else{const f=1250+acak()*300;this.bip(f,f*.8,.26,v*1.2,o(0));this.bip(f*.84,f*.8,.36,v*1.2,o(.36))}}
 jangkrik(L){const f=4100+acak()*500,v=(.007+acak()*.007)*L,n=3+(acak()*3|0);for(let i=0;i<n;i++)this.bip(f,f*.99,.045,v,{tunda:i*.058,ke:this.alam});if(acak()<.10)for(let i=0;i<2;i++)this.bip(150,115,.18,.045*L,{tipe:'sawtooth',saring:520,tunda:i*.26,ke:this.alam})}
 petik(m,t,v,d=1.5){const f=nada(m),o={t,ke:this.musik,gema:.5};this.bip(f,f,d,v,{...o,tipe:'sine'});this.bip(f*3.01,f*3.01,d*.22,v*.22,o);this.bip(f*5.4,f*5.4,.07,v*.10,o)}
 // satu birama: iringan lembut, bas, ketukan pelan, dan petikan nada
 birama(malam){const t=this.bar,B=60/(malam>.5?70:80),n=this.nb++,A=[[60,64,67,71],[57,60,64,67],[65,69,72,76],[67,71,74,77],[64,67,71,74],[57,60,64,67],[62,65,69,72],[67,71,74,77]],k=A[n%8],bag=(n>>3)%4;this.bar=t+B*4;const ny=bag!==3;
  for(const[i,m]of k.entries()){const f=nada(m-(i===0?0:0)),c=this.c,s=c.createOscillator(),s2=c.createOscillator(),g=c.createGain(),F=c.createBiquadFilter();s.type='triangle';s2.type='sine';s.frequency.value=f;s2.frequency.value=f*1.004;F.type='lowpass';F.frequency.value=900;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.032,t+B*.9);g.gain.setValueAtTime(.032,t+B*3);g.gain.linearRampToValueAtTime(.0001,t+B*4.5);s.connect(F);s2.connect(F);F.connect(g);g.connect(this.musik);g.connect(this.gema);s.start(t);s2.start(t);s.stop(t+B*4.6);s2.stop(t+B*4.6)}
  const bas=k[0]-24;for(const[u,m,v]of[[0,bas,.15],[1.5,bas,.07],[2,bas+7,.11],[3.5,bas+12,.05]])this.bip(nada(m),nada(m),B*1.3,v,{t:t+u*B,ke:this.musik,tipe:'triangle',saring:420,naik:.012});
  if(ny&&malam<.5)for(let i=0;i<8;i++){this.sss('highpass',6500,6000,.045,i%2?.020:.010,{t:t+i*B/2+(i%2?B*.05:0),ke:this.musik});if(i===2||i===6)this.sss('bandpass',1700,1200,.09,.030,{t:t+i*B/2,ke:this.musik,q:1.4});if(i===0||i===5)this.bip(115,48,.16,.13,{t:t+i*B/2,ke:this.musik})}
  const G=[[0,72],[.5,74],[1,76],[2,79],[3,76],[3.5,74]],H=[[0,79],[1,81],[1.5,79],[2,76],[3,74]],I=[[.5,72],[1,69],[1.5,72],[2,74],[3,67]],J=[[0,74],[1,76],[2,74],[2.5,71],[3,67]],P=[[G,J,I,H],[H,G,J,I],[I,H,G,J],[[],[[1,84],[2,79]],[],[[0,76],[2,72]]]][bag][n%4];
  for(const[u,m]of P){const L=k.map(q=>q%12),x=[0,2,4,7,9];let z=m;if(u%2===0&&!L.includes(z%12))z=[z-1,z+1,z-2,z+2].find(q=>L.includes(((q%12)+12)%12))??z;else if(!x.includes(z%12)&&!L.includes(z%12))z-=1;this.petik(z,t+u*B+acak()*.012,.085+acak()*.03);if(malam<.5&&bag===2&&u%1===0)this.petik(z-12,t+(u+.25)*B,.04,.8)}
  if(n%8===7)this.bip(nada(48),nada(48),4,.10,{t:t+B*3,ke:this.musik,gema:.8,tipe:'sine'})}
}

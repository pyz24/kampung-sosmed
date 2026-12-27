// Memasak bertahap: bahan masuk satu per satu ke wajan, penggorengan, panci, atau panggangan, sesuai masakannya
import {T,tabung,bola} from './alat.js?v=b829a26c';
import {benda,bentukBenda,adaBenda,BAHANB} from './boga.js?v=b829a26c';
const PI=Math.PI,hal=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},acak=(i,s)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
// c cara masak. L tahap: [tulisan, bobot waktu, ...[bahan, jumlah]]. ubah: bahan yang berganti warna saat dituangi kecap
const TAHAP={
 'Nasi goreng':{c:'tumis',L:[['Menumis bawang dan cabai',1,['x-bawang',8],['x-bawangputih',5],['x-cabai',7]],['Telur masuk, diorak-arik',1,['x-orak',6]],['Nasi, sosis, dan polong masuk',1.15,['x-nasi',24],['x-sosis',6],['x-polong',5]],['Menuang kecap manis',1.35,'kecap'],['Menabur daun bawang',.8,['x-daun',9]]],ubah:['x-nasi','x-nasicokelat']},
 'Mi goreng':{c:'tumis',L:[['Menumis bawang dan cabai',1,['x-bawang',8],['x-bawangputih',5],['x-cabai',6]],['Ayam dan telur masuk',1,['x-ayam',6],['x-orak',4]],['Mi dan sawi masuk',1.15,['x-mi',19],['x-sawi',5]],['Menuang kecap manis',1.35,'kecap'],['Menabur daun bawang',.8,['x-daun',8]]],ubah:['x-mi','x-micokelat']},
 'Spageti':{c:'tumis',L:[['Menumis bawang putih',1,['x-bawangputih',8],['x-bawang',5]],['Bola daging masuk',1,['x-bakso',6]],['Spageti masuk',1.3,['x-mi',19]],['Diaduk dengan saus tomat',1.2,'saus'],['Ditaburi kemangi',.7,['x-daun',6]]],ubah:['x-mi','x-micokelat']},
 'Tumis kangkung':{c:'tumis',L:[['Menumis bawang putih',1,['x-bawangputih',9],['x-bawang',6]],['Cabai masuk',.8,['x-cabai',9]],['Kangkung masuk',1.5,['x-kangkung',24]],['Dioseng sampai layu',1.4]]},
 'Telur dadar':{c:'dadar',s:'Telur dadar',L:[['Minyak dipanaskan',.7],['Menuang adonan telur',1.3],['Pinggirnya mulai kering',1],['Dibalik',.8],['Matang merata',.8]]},
 'Ayam goreng':{c:'goreng',L:[['Minyak dipanaskan',.6],['Ayam berbumbu masuk',1,['x-paha',4]],['Digoreng sampai renyah',1.8],['Ditiriskan',.6]]},
 'Tahu aci':{c:'goreng',L:[['Minyak dipanaskan',.6],['Tahu aci masuk',1,['x-tahu',7]],['Digoreng sampai kuning',1.8],['Ditiriskan',.6]]},
 'Nasi lengko':{c:'goreng',L:[['Minyak dipanaskan',.6],['Tahu dan tempe digoreng',1,['x-tahu',7]],['Nasi dan sambal kacang disiapkan',1.6],['Diberi kecap dan kucai',.7]]},
 'Mendoan':{c:'goreng',L:[['Minyak dipanaskan',.6],['Tempe berbalut adonan masuk',1,['x-mendoan',3]],['Digoreng setengah matang',1.5],['Ditiriskan',.6]]},
 'Gorengan':{c:'goreng',L:[['Minyak dipanaskan',.6],['Bakwan dan tahu isi masuk',1,['x-bakwan',4],['x-tahu',3]],['Digoreng sampai renyah',1.8],['Ditiriskan',.6]]},
 'Pisang goreng':{c:'goreng',L:[['Minyak dipanaskan',.6],['Pisang berbalut tepung masuk',1,['x-pisang',5]],['Digoreng sampai garing',1.8],['Ditiriskan',.6]]},
 'Sate kambing':{c:'bakar',b:'x-sate',L:[['Arang ditiup sampai membara',.8],['Sate ditata di panggangan',1],['Dikipas dan dibolak-balik',2],['Dioles bumbu',.8]]},
 'Sate usus':{c:'bakar',b:'x-sateusus',L:[['Arang membara',.7],['Sate ditata',1],['Dikipas dan dibolak-balik',2],['Dioles kecap',.8]]},
 'Sate telur puyuh':{c:'bakar',b:'x-satepuyuh',L:[['Arang membara',.7],['Sate ditata',1],['Dikipas dan dibolak-balik',2],['Dioles kecap',.8]]},
 'Sosis bakar':{c:'bakar',b:'x-sosisbakar',L:[['Arang membara',.7],['Sosis ditata',1],['Dikipas dan dibolak-balik',2],['Dioles saus',.8]]},
 'Bakso':{c:'rebus',k:'#c99a55',L:[['Kuah kaldu mendidih',.8],['Bakso masuk',1.1,['x-bakso',11]],['Mi dan sawi masuk',1.1,['x-mi',4],['x-sawi',4]],['Ditaburi daun bawang',.8,['x-daun',9]]]},
 'Sauto Tegal':{c:'rebus',k:'#b97b2c',L:[['Kuah kaldu mendidih',.8],['Ayam masuk',1.1,['x-ayam',9]],['Tauco dan bawang masuk',1,['x-bawang',8],['x-cabai',5]],['Ditaburi daun bawang',.8,['x-daun',9]]]},
 'Sop ayam':{c:'rebus',k:'#dcb968',L:[['Air mendidih',.8],['Ayam masuk',1,['x-ayam',7]],['Wortel dan kentang masuk',1.1,['x-wortel',8],['x-kentang',6]],['Direbus sampai empuk',1.1],['Ditaburi seledri',.7,['x-daun',8]]]},
 'Mi rebus':{c:'rebus',k:'#c58a3a',L:[['Air mendidih',.8],['Mi masuk',1.1,['x-mi',9]],['Telur masuk',.9,['x-orak',4]],['Sawi dan cabai masuk',1,['x-sawi',5],['x-cabai',6]],['Ditaburi daun bawang',.7,['x-daun',7]]]}};
export const adaTahap=n=>!!TAHAP[n]&&adaBenda('wajan'),caraMasak=n=>TAHAP[n]?.c;
const KUAH=new Map,kuah=(w,o=1)=>{const k=w+o;if(!KUAH.has(k))KUAH.set(k,new T.MeshStandardMaterial({color:w,roughness:.08,transparent:o<1,opacity:o,envMapIntensity:1.5}));return KUAH.get(k)},BUIH=new T.MeshStandardMaterial({color:'#fff4d2',roughness:.15,transparent:true,opacity:.62,depthWrite:false});
const M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,V=new T.Vector3,S=new T.Vector3,W=new T.Color,cekung=r=>.016+.080*Math.pow(r/.165,2.3);
export class Tumis{
 constructor(nama,lama,{gagang=0}={}){const d=this.d=TAHAP[nama],g=this.g=new T.Group;this.lama=lama;this.I=[];this.c=d.c;const jm=d.L.reduce((s,t)=>s+t[1],0);let u=0;this.B=d.L.map(t=>{const a=u;u+=t[1]/jm*lama*.94;return a});
  const al=this.alat=new T.Group;g.add(al);const isi=this.isi=new T.Group;al.add(isi);
  if(d.c==='bakar'){al.add(benda('panggangan'));this.kp=benda('kipas');this.kp.scale.setScalar(.95);g.add(this.kp)}else{const w=benda(d.c==='rebus'?'panci':'wajan');w.rotation.y=gagang;al.add(w);this.w=w}
  if(d.c==='goreng'||d.c==='dadar'){const m=new T.Mesh(tabung(1,1,.002,36),kuah(d.c==='goreng'?'#d99a1e':'#e0b03a',d.c==='goreng'?.80:.45));m.scale.set(d.c==='goreng'?.143:.070,1,d.c==='goreng'?.143:.070);m.position.y=d.c==='goreng'?.063:.0195;m.renderOrder=2;al.add(m);this.minyak=m}
  if(d.c==='rebus'){const m=new T.Mesh(tabung(1,1,.002,36),kuah(d.k));m.scale.set(.128,1,.128);m.position.y=.118;al.add(m);this.kuah=m}
  if(d.c==='goreng'||d.c==='rebus'){this.N=46;const m=this.buih=new T.InstancedMesh(bola(8,6),BUIH,this.N);m.frustumCulled=false;m.renderOrder=3;al.add(m)}
  if(d.c==='dadar'){this.dd=benda(d.s);this.dd.visible=false;isi.add(this.dd)}
  d.L.forEach((t,s)=>t.slice(2).forEach(b=>{if(!Array.isArray(b)){this.tu={s,w:b};return}this.tambah(b[0],b[1],s);if(d.ubah?.[0]===b[0])this.tambah(d.ubah[1],b[1],s,1)}));if(d.b)this.tambah(d.b,5,1);
  if(this.tu){const kc=this.tu.w==='kecap';if(kc){this.bt=benda('botolkecap');this.bt.visible=false;g.add(this.bt)}this.al=new T.Mesh(tabung(.0042,.0026,1,8),kuah(kc?'#1c0c06':'#a8230f'));this.al.visible=false;g.add(this.al)}
  this.sd=benda('sudip');if(d.c==='bakar')this.sd.visible=false;g.add(this.sd)}
 tambah(n,j,s,ganti){const o=this.I.reduce((a,b)=>a+(b.ganti?0:b.j),0);for(const{G}of bentukBenda(n)){const m=new T.InstancedMesh(G,BAHANB,j);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;this.isi.add(m);this.I.push({m,n,j,s,o:ganti?this.I.findLast(x=>x.n===this.d.ubah[0]).o:o,ganti})}}
 tahap(t){let i=0;while(i<this.B.length-1&&t>=this.B[i+1])i++;return i}
 get tulisan(){return this.d.L[this.ti??0][0]}
 gerak(t,w){const d=this.d,c=d.c,ti=this.ti=this.tahap(t),B=this.B,akhir=this.lama*.94,tp=c==='tumis'?1:0,wn=this.tu?hal((t-B[this.tu.s]-.35)/((B[this.tu.s+1]??akhir)-B[this.tu.s]-.3)):0,aduk=t*1.25,lm=c==='tumis'?Math.max(0,Math.sin(t*3.05)):0;
  // wajan diayun
  if(c==='tumis'){this.alat.position.set(0,lm*.016,Math.sin(t*3.05+.7)*.014);this.alat.rotation.x=lm*.10}
  for(const q of this.I){const t0=B[q.s];for(let i=0;i<q.j;i++){const k=q.o+i,e=(t-t0-i*.055)/.55,h=hal(e),r1=acak(k,1),r2=acak(k,2),r3=acak(k,3);let s=e<=0?0:Math.min(1,.4+e);
    if(c==='bakar'){const m=(i-2)*.082,bk=Math.floor(Math.max(0,t-B[2])*.9+i*.31),pb=Math.max(0,t-B[2])*.9+i*.31-bk,pt=t>B[2]?(bk+hal((pb-.62)/.38))*PI:0;V.set(m,.139+(1-h)*.25+Math.sin(hal((pb-.62)/.38)*PI)*(t>B[2]?.022:0),.022);E.set(0,PI/2,0);Q.setFromEuler(E);Q.multiply(new T.Quaternion().setFromAxisAngle(S.set(1,0,0),pt));S.setScalar(s*1.05);M.compose(V,Q,S);q.m.setMatrixAt(i,M);const a=.62+.38*(1-hal((t-B[2])/(akhir-B[2]))),z=W.setRGB(a*1.15,a*1.12,a*1.1);q.m.setColorAt(i,z);continue}
    if(c==='goreng'||c==='rebus'){const R=c==='goreng'?.100:.098,an=k*2.39996+t*(c==='rebus'?.35:.16),l=R*Math.sqrt((k+.55)/Math.max(6,this.I.reduce((a,b)=>Math.max(a,b.o+b.j),0))),y=(c==='goreng'?.064:.119)+Math.sin(t*4.3+k*1.7)*.0028*(e>1?1:0),an2=c==='goreng'?hal((t-B[2]-.5-r1*.6)/.45):0,ang=c==='goreng'&&ti>=d.L.length-1?hal((t-B[d.L.length-1])/.6)*.05:0;V.set(Math.cos(an)*l,y+(1-h)*.27+Math.sin(an2*PI)*.045+ang,Math.sin(an)*l);E.set(an2*PI+(c==='rebus'?.35*Math.sin(t*1.1+k):.06*Math.sin(t*3+k)),r2*6+t*.12,c==='rebus'?.3*Math.cos(t*.9+k):0);S.setScalar(s*(c==='goreng'?1:1.02));M.compose(V,Q.setFromEuler(E),S);q.m.setMatrixAt(i,M);if(c==='goreng'){const m=hal((t-t0)/(akhir-t0)),p=1.30-.30*m;q.m.setColorAt(i,W.setRGB(p,1.34-.34*m,1.45-.45*m))}continue}
    // tumis: menumpuk di cekungan wajan, berputar pelan, dan terlempar saat wajan diayun
    const an=k*2.39996+aduk*(.7+.5*r1),l=.012+.098*Math.sqrt(r2)*(.86+.14*Math.sin(t*1.7+k)),lp=e>1?Math.max(0,Math.sin(t*3.05-.35+r3*.5))*(.035+.065*r1)*(1-l*3):0,dl=.006+.020*r3*(1-l*6);V.set(Math.cos(an)*l,cekung(l)+dl+(1-h)*.30+lp,Math.sin(an)*l);E.set(r1*6+lp*46,an,r3*6+lp*30);if(q.n==='x-nasi'||q.n==='x-nasicokelat'||q.n==='x-mi'||q.n==='x-micokelat')s*=1.3;const f=hal((wn-r3*.45)/.5);if(q.ganti)s*=f;else if(d.ubah?.[0]===q.n)s*=1-f;if(q.n==='x-kangkung'){const y=1-.32*hal((t-B[3])/1.6);s*=y*1.05}S.setScalar(Math.max(1e-4,s));M.compose(V,Q.setFromEuler(E),S);q.m.setMatrixAt(i,M)}q.m.instanceMatrix.needsUpdate=true;if(q.m.instanceColor)q.m.instanceColor.needsUpdate=true}
  // gelembung di minyak dan kuah
  if(this.buih){const g=c==='goreng',ny=g?hal((t-(B[1]??0)-.3)/.5)*(1-.5*hal((t-B[d.L.length-1])/.8)):1;for(let i=0;i<this.N;i++){const f=(t*(1.1+acak(i,4))+acak(i,5))%1,n=Math.floor(t*(1.1+acak(i,4))+acak(i,5)),a=acak(i+n*7,6)*7,r=(g?.132:.118)*Math.sqrt(acak(i+n*7,7));V.set(Math.cos(a)*r,(g?.0645:.1195)+f*.002,Math.sin(a)*r);S.setScalar(Math.max(1e-4,(.0022+.0062*acak(i,8))*Math.sin(f*PI)*ny));S.y*=.7;M.compose(V,Q.identity(),S);this.buih.setMatrixAt(i,M)}this.buih.instanceMatrix.needsUpdate=true}
  if(this.dd){const a=hal((t-B[1]-.2)/((B[2]-B[1])*.85)),b=hal((t-B[3])/.7);this.dd.visible=a>0;this.dd.scale.set(.15+1.10*a,.3+.7*a,.15+1.10*a);this.dd.position.y=.021+Math.sin(b*PI)*.17;this.dd.rotation.set(b*PI*2,t*.15,0)}
  // tuang kecap atau saus
  if(this.tu){const a=B[this.tu.s],b=B[this.tu.s+1]??akhir,u=(t-a)/(b-a),on=u>.0&&u<.96,tg=u>.20&&u<.80;if(this.bt){this.bt.visible=on;const m=hal(u/.2)*(1-hal((u-.8)/.16));this.bt.position.set(.205-.03*m,.20+.13*m,.02+.03*Math.sin(t*2.2)*m);this.bt.rotation.set(0,PI/2,0);this.bt.rotation.set(0,0,2.05*m)}this.al.visible=tg;if(tg){const x=(this.bt?-.02:.03)+Math.sin(t*2.2)*.025,z=.02+.03*Math.sin(t*2.2);this.al.position.set(x,.175,z);this.al.scale.set(1,.27,1)}}
  // sudip mengaduk, atau capitan membalik gorengan
  if(this.sd.visible){const g=t*(c==='tumis'?4.6:c==='rebus'?1.9:1.3),l=c==='rebus'?.060:.055,y=c==='tumis'?.030:c==='rebus'?.050:c==='dadar'?.040:.052;this.sd.position.set(Math.cos(g)*l,y+lm*.012,Math.sin(g)*l+.012);this.sd.rotation.set(-.42+Math.sin(g)*.12,0,-.20+Math.cos(g)*.14)}
  if(this.kp){const g=Math.sin(t*11)*.38;this.kp.position.set(.30,.10,.02);this.kp.rotation.set(0,PI/2+.25,g*.0);this.kp.rotation.z=.25+g}}
 bersih(){this.g.removeFromParent();for(const q of this.I)q.m.dispose();this.buih?.dispose()}
}

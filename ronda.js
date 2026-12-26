// Orang ronda di pos: dua orang duduk lesehan sambil ngopi, satu lagi berkeliling Blok A kalau malam.
import {tabung,bola,T} from './alat.js?v=b4e06409';
import {Tokoh} from './tokoh.js?v=b4e06409';
import {TEMPAT} from './denah.js?v=b4e06409';
const PI=Math.PI,[X,Z]=TEMPAT.pos,LT=.83,SR={celana:'bawah',sepatu:'sandal',wSepatu:'#22252e'};
// letak di pos: [x, z, arah hadap]
const ORANG=[['Pak Darto',[X+.15,Z-1.05],-PI/2+.55,{kulit:'#c98d62',rambut:'peci',wRambut:'#1f1512',baju:'jaket',wBaju:'#22252e',...SR,wCelana:'#7a1e35'}],['Mas Joko',[X+.55,Z+1.15],-PI/2-.55,{rambut:'cepak',baju:'kemeja',wBaju:'#d7261e',...SR,wCelana:'#2b3552'}],['Kang Udin',[X-3.1,Z+2.5],-PI/2,{kulit:'#e9b48a',rambut:'peci',wRambut:'#3b4fa8',baju:'jaket',wBaju:'#39b7a5',celana:'chino',wCelana:'#22252e',sepatu:'sandal',wSepatu:'#8a5429'}]];
const JALAN=[[X-3.1,Z+2.5],[X-3.1,3.55],[86,3.55],[X-3.1,3.55]];
const KATA={malam:[['Monggo, mampir dulu. Kopinya masih panas.','Aman, Pak?','Aman. Kang Udin lagi keliling Blok A.'],['Eh, belum tidur?','Belum, lagi jalan-jalan malam.','Hati-hati ya, lewat jalan yang terang saja.'],['Malam. Mau ikut ronda?','Boleh, Pak!','Nah, tekan Kerja ronda di sebelah sini.']],siang:[['Siang. Istirahat dulu di sini, adem.','Makasih, Pak.','Nanti malam kita ronda lagi jam enam.'],['Eh, dari mana?','Habis keliling kampung, Pak.','Bagus. Kalau ada apa-apa, lapor ke pos ya.']]};
export class Ronda{
 // k: {adegan, label, jam()}
 constructor(D,k){Object.assign(this,{D,k,L:null,i:0,u:0})}
 malam(){const h=this.k.jam();return h>=18||h<5}
 gerak(dt,wkt,p,kam){const d=Math.hypot(p.x-X,p.z-Z);if(!this.L){if(d>44||this.bt)return;this.bt=1;const L=[];const buat=()=>{const i=L.length,[n,[x,z],r,g]=ORANG[i],o=new Tokoh('cowo',g);o.root.position.set(x,i<2?LT-.42:0,z);o.root.rotation.y=r;o.duduk=i<2?3:0;o.suara=i?'cowo':'bapak';this.D.add(o.root);const l=this.k.label('ronda'+i,n,'Ronda');L.push({n,o,l,i});if(L.length<3)setTimeout(buat,150);else{const s=new T.Mesh(tabung(.022,.03,.2,8),new T.MeshStandardMaterial({color:'#2c3034'}));s.rotation.x=PI/2;s.position.set(0,-.1,.06);const q=new T.Mesh(bola(8,6),new T.MeshBasicMaterial({color:'#fff3c4'}));q.scale.setScalar(.028);q.position.y=.1;s.add(q);L[2].o.b.tanganR.add(s);this.L=L}};buat();return}
  const ml=this.malam();for(const q of this.L){const o=q.o,r=o.root,j=Math.hypot(kam.x-r.position.x,kam.z-r.position.z);r.visible=j<60;let laju=0;
   if(q.i===2){let t=JALAN[0];if(ml){t=JALAN[this.i];if(Math.hypot(t[0]-r.position.x,t[1]-r.position.z)<.3)this.i=(this.i+1)%4;t=JALAN[this.i]}const ex=t[0]-r.position.x,ez=t[1]-r.position.z,l=Math.hypot(ex,ez),dp=Math.hypot(p.x-r.position.x,p.z-r.position.z);let h=-PI/2;if(dp<2.2)h=Math.atan2(p.x-r.position.x,p.z-r.position.z);else if(l>.25){const v=1.35*dt;if(l>70&&!ml){r.position.set(t[0],0,t[1])}else{r.position.x+=ex/l*v;r.position.z+=ez/l*v}laju=.34;h=Math.atan2(ex,ez)}r.rotation.y+=Math.atan2(Math.sin(h-r.rotation.y),Math.cos(h-r.rotation.y))*Math.min(1,dt*6);o.pose=ml?k=>{k('lenganAR',-.45,0,-.05);k('lenganBR',-.75)}:null}
   else{const a=Math.atan2(p.x-r.position.x,p.z-r.position.z)-r.rotation.y,b=Math.atan2(Math.sin(a),Math.cos(a));o.tatap=Math.hypot(p.x-r.position.x,p.z-r.position.z)<5&&Math.abs(b)<1.4?b*.8:null}
   if(!r.visible)continue;o.jarak(j);o.gerak(dt,laju,wkt+q.i*3)}}
 label(taruh,p){for(const q of this.L||[]){const r=q.o.root;if(r.visible&&Math.hypot(p.x-r.position.x,p.z-r.position.z)<16)taruh(q.l,r.position,r.position.y+(q.i<2?1.45:2.02));else q.l.style.display='none'}}
 // orang terdekat yang bisa diajak ngobrol
 dekat(p){let b=null;for(const q of this.L||[]){const r=q.o.root.position,d=Math.hypot(p.x-r.x,p.z-r.z);if(d<(q.i<2?4.9:2.2)&&(!b||d<b.d))b={d,q}}return b}
 ngobrol(q){const K=KATA[this.malam()?'malam':'siang'],[a,b,c]=K[(this.u++)%K.length];return[[1,a,q.i===2?'lambai':''],[0,b],[1,c]]}
}

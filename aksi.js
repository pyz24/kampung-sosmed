// Aksi dan gaya tubuh. Urutan daftar ini dikirim ke pemain lain sebagai nomor, jadi tambah yang baru di akhir saja.
export const AKSI=[
 {id:'tangkap',n:'Tangkap',d:.95},{id:'pukul',n:'Pukul',d:.42},{id:'salaman',n:'Salaman',d:2.1},
 {id:'ketawa',n:'Ketawa',d:3,kata:'Wkwkwkwk!',gaya:1},{id:'hidup',n:'Hidup Jokowi',d:2.8,kata:'Hidup Jokowi!',gaya:1},{id:'tepuk',n:'Tepuk tangan',d:2.4,kata:'Prok prok prok!',gaya:1},{id:'hormat',n:'Hormat',d:2.2,kata:'Siap!',gaya:1},{id:'kaget',n:'Kaget',d:1.9,kata:'Ehh kaget!',gaya:1},{id:'nangis',n:'Nangis',d:3,kata:'Huhuhu…',gaya:1},
 {id:'kena',d:.8,kata:'Aduh!'},{id:'bacot',n:'Bacot',d:21.3,kata:'Bla bla bla bla…',gaya:1},{id:'peluk',d:3.6}];
export const nomor=id=>AKSI.findIndex(a=>a.id===id);
export const mulaiAksi=(o,id)=>{const a=AKSI[nomor(id)];o.joget=o.lambai=0;if(id==='pukul')o.kiri=!o.kiri;o.aksi={id,t:0,d:a.d};mulaiAksi.bunyi?.(o,id)};
const halus=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},S=Math.sin;
// k(tulang,x,y,z) menimpa pose dasar. Mengembalikan seberapa badan turun.
export function poseAksi(o,k,dt){const a=o.aksi;a.t+=dt;if(a.t>=a.d){o.aksi=null;return 0}const t=a.t,berdiri=!o.duduk,ce=o.jk==='cewe',
  L=(s,x,y,z,b,c,j=.4)=>{const m=s==='R'?1:-1;k('lenganA'+s,x,y*m,z*m);k('lenganB'+s,b,0,c*m);k('jari'+s,0,0,j*m)};
 if(a.id==='pukul'){const u=halus(t/.13)*(1-halus((t-.2)/.2)),h=o.kiri?'L':'R',g=o.kiri?'R':'L',m=o.kiri?-1:1;L(g,-.55,.1,.1,-1.95,.35,1.3);L(h,-.55-.95*u,.1+.12*u,.1,-1.95+1.85*u,.35-.3*u,1.3);k('dada',.05,.42*u*m,0);k('pinggul',.04,.2*u*m,0);return 0}
 if(a.id==='tangkap'){const u=halus(t/.3)*(1-halus((t-.65)/.28)),r=halus((t-.28)/.14);for(const s of['L','R'])L(s,-1.0,-.45+.75*r,-.55+.55*r,-.35-.35*r,.1+.2*r,.2+.5*r);if(berdiri){k('pahaL',-1.0*u);k('betisL',1.5*u);k('kakiL',-.5*u);k('pahaR',-.75*u);k('betisR',1.45*u);k('kakiR',-.55*u)}k('perut',.38*u);k('dada',.22*u);k('kepala',-.3*u);return berdiri?.22*u:0}
 if(a.id==='salaman'){const u=t>.35&&t<1.75?S((t-.35)*13)*.1:0;L('R',(ce?-1.12:-.86)+u,ce?.78:.42,.08,(ce?-.12:-.38)-u,.15,.5);k('perut',.08);k('kepala',.1);return 0}
 if(a.id==='peluk'){const u=halus(t/.45)*(1-halus((t-3.1)/.45)),g=S(t*2.2)*.03,P=ce?[[-1.2,.70,-.30,-.62,.34],[-.80,.74,-.36,-.55,.26]]:[[-1.16,.76,-.13,-.61,.65],[-.92,.66,-.12,-.34,.64]];['R','L'].forEach((s,i)=>{const q=P[i];L(s,q[0]*u,q[1]*u,q[2]*u,q[3]*u+g*(i?-1:1),q[4]*u,.5)});k('perut',.07*u);k('dada',.06*u+g*.4);k('leher',.10*u,(ce?.25:-.25)*u);k('kepala',.10*u,(ce?.35:-.35)*u,(ce?.22:-.22)*u);return 0}
 if(a.id==='ketawa'){const j=S(t*17),u=halus(t/.25)*(1-halus((t-2.7)/.3));L('L',-.2,.45,.02,-1.45,.75);L('R',-.3+.25*Math.max(0,S(t*8.5)),.4,-.1,-1.25,.6);k('perut',(.2+.22*S(t*2.1)+j*.035)*u);k('dada',(-.12+j*.06)*u);k('leher',-.1*u);k('kepala',(-.32+j*.07)*u,.12*S(t*3),0);return .012*(1+j)*u}
 if(a.id==='hidup'){const p=.5+.5*S(t*7.5);L('R',-2.55-.35*p,.05,-.12,-.75+.7*p,.05,1.35);L('L',.28,0,-.5,-1.55,1.0);k('dada',-.12);k('kepala',-.16);return .02*(1-p)}
 if(a.id==='tepuk'){const p=.5+.5*S(t*19);for(const s of['L','R'])L(s,-.62,.12+.32*p,-.12*(1-p),-1.18,.3+.22*p,.1);k('kepala',.06,.08*S(t*3));return 0}
 if(a.id==='hormat'){L('R',-1.32,-.2,-.92,-2.3,.55,.05);L('L',0,0,-.02,-.02,0,.2);k('dada',-.1);k('kepala',-.04,0,0);return 0}
 if(a.id==='kaget'){const u=halus(t/.09)*(1-halus((t-1.35)/.45)),g=S(t*38)*.05*Math.max(0,1-t/.7),l=Math.max(0,S(Math.min(1,t/.30)*Math.PI));for(const s of['L','R'])L(s,-1.55*u,.10*u,-.62*u+g,-2.05*u,.30*u,.2);k('perut',-.16*u);k('dada',-.24*u+g);k('leher',-.10*u);k('kepala',-.20*u,.28*S(t*3)*u*(t>.7?1:0));if(berdiri){k('pahaL',-.55*l-.10*u,0,.10*u);k('betisL',.85*l+.12*u);k('pahaR',-.55*l+.16*u,0,-.10*u);k('betisR',.85*l+.10*u)}return-.20*l}
 if(a.id==='bacot'){const u=halus(t/.3)*(1-halus((t-20.8)/.5)),q=S(t*7.3),r=S(t*5.1+1),v=S(t*.9)>0?1:.45,w=S(t*.7+2)>.1?1:.35;L('R',(-.62+.30*q*v)*u,(.20+.25*r)*u,-.12*u,(-1.25+.38*q*v)*u,.15*u,-.1);L('L',(-.50+.26*r*w)*u,(.18+.22*q)*u,-.10*u,(-1.15+.36*r*w)*u,.15*u,-.1);k('dada',.05*u,.13*S(t*1.7)*u);k('leher',.05*u);k('kepala',(.03+.07*S(t*9.1))*u,.24*S(t*1.3)*u,.07*S(t*2.3)*u);return 0}
 if(a.id==='nangis'){const j=S(t*15);for(const s of['L','R'])L(s,-1.22,.38,.12,-2.12+j*.06,.38,.7);k('perut',.16);k('dada',.12+j*.035);k('leher',.12);k('kepala',.26+j*.03,.1*S(t*4));return .01*(1+j)}
 if(a.id==='kena'){const u=halus(t/.09)*(1-halus((t-.3)/.45));L('L',-.5*u,0,-.7*u,-.7*u,0);L('R',-.5*u,0,-.7*u,-.7*u,0);k('perut',-.24*u);k('dada',-.2*u,.2*u);k('kepala',-.26*u,.3*u);if(berdiri){k('pahaR',.3*u);k('betisR',.25*u);k('pahaL',-.2*u)}return 0}
 return 0}
// tombol Tangkap, Pukul, Salaman berdiri sendiri; laci hanya untuk gaya
const IK={duduk:'<path d="M7 4v9h9M7 13l-1 7M16 13v7M11 13V9"/><circle cx="11" cy="5.500" r="1.900"/>',rebahan:'<path d="M3 7v12M3 16h18v3M21 16v-2a3 3 0 0 0-3-3H9v5"/><circle cx="6" cy="12.500" r="1.700"/>',tangkap:'<path d="M7 12V6.500a1.500 1.500 0 0 1 3 0V11M10 10.500V4.500a1.500 1.500 0 0 1 3 0v6M13 10.500V5.500a1.500 1.500 0 0 1 3 0V12M16 9.500a1.500 1.500 0 0 1 3 0V15c0 4-2.500 6.500-6.500 6.500-3 0-4.700-1.200-6-3.500L4 13.500c-.8-1.500 1.200-2.700 2.300-1.300L7 13"/>',
 pukul:'<path d="M6 10.500V8a2 2 0 0 1 4 0 2 2 0 0 1 4 0 2 2 0 0 1 4 0v5.500c0 3-1.800 5-5 5h-2c-3 0-5-2-5-5v-1.200a1.800 1.800 0 0 1 1.800-1.800H13M10 8v2.300M14 8v2.500M8.500 18.300V21h7v-2.900"/>',
 salaman:'<path d="M2.500 7l4-1 4.500 1.500M21.500 7l-4-1-5 1-3.500 3.500c1 1.200 2.500 1.200 3.700.2l1.300-1L19 14M2.500 15l2.500.5 5 4c.8.6 1.700.4 2.200-.3 1 .5 1.900.2 2.300-.7 1 .3 1.900-.2 2.100-1.100 1 .1 2.200-.9 2.200-2.200l2.700-.7"/>',
 gaya:'<circle cx="12" cy="12" r="9"/><path d="M8 13.500c.7 2.200 2.200 3.300 4 3.300s3.300-1.100 4-3.300zM8.500 9.500h.01M15.500 9.500h.01"/>'};
export class Laci{
 constructor(pilih,tambahan){this.T={};const t=(id,n)=>{const b=document.createElement('button');b.id='ak-'+id;b.className='bl akb';b.hidden=true;b.setAttribute('aria-label',n);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IK[id]}</svg><span>${n}</span>`;document.body.append(b);return this.T[id]=b};
  for(const a of AKSI)if(a.n&&!a.gaya)t(a.id,a.n).addEventListener('click',v=>{pilih(a.id);v.currentTarget.blur()});for(const[i,n]of[['duduk','Duduk'],['rebahan','Rebahan']])t(i,n).addEventListener('click',v=>{pilih(i);v.currentTarget.blur()});const b=this.b=t('gaya','Gaya');b.setAttribute('aria-expanded','false');
  const e=this.e=document.createElement('div');e.id='tr';e.hidden=true;e.innerHTML=`<div>${AKSI.filter(a=>a.gaya).map(a=>`<button data-ak="${a.id}">${a.n}</button>`).join('')}${tambahan.map(([i,n])=>`<button data-ak="${i}">${n}</button>`).join('')}</div>`;document.body.append(e);
  b.addEventListener('click',()=>{this.buka(e.hidden);b.blur()});e.addEventListener('click',v=>{const q=v.target.closest('button');if(q){this.buka(false);pilih(q.dataset.ak)}})}
 buka(y){this.e.hidden=!y;this.b.setAttribute('aria-expanded',y);document.body.classList.toggle('laci',y)}
 tampil(y){for(const i in this.T)this.T[i].hidden=!y;if(!y&&!this.e.hidden)this.buka(false)}
 // tombol yang butuh sasaran hanya muncul kalau sasarannya dekat
 dekat(hewan,orang){this.T.tangkap.classList.toggle('jauh',!hewan);this.T.pukul.classList.toggle('jauh',!orang);this.T.salaman.classList.toggle('jauh',!orang)}
 posisi(p){for(const[i,n,k]of[['duduk','Duduk',1],['rebahan','Rebahan',2]]){const b=this.T[i],t=p===k?'Berdiri':n;b.lastChild.textContent=t;b.setAttribute('aria-label',t);b.classList.toggle('isi',p===k)}}
 kunci(y){const b=this.e.querySelector('[data-ak=peluk]');b?.classList.toggle('knc',y);b?.setAttribute('aria-label',y?'Peluk, terbuka setelah menikah':'Peluk')}
 tulis(t){const b=this.T.tangkap,q=b.lastChild;if(q.textContent!==t){q.textContent=t;b.setAttribute('aria-label',t);b.classList.toggle('isi',t!=='Tangkap')}}
}

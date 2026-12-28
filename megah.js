// Lantai 2 karaoke yang megah: marmer, panel damask, bingkai emas, tirai beludru, dan lampu kristal.
// Tidak memakai lampu sungguhan. Cahaya lampu kristal, pantulan lantai, dan bayangan sudut dihitung langsung di bahannya, jadi tetap ringan di HP
import {T,Tumpuk,kotak,tabung} from './alat.js?v=ce12da5c';
import {U} from './nyata.js?v=ce12da5c';
import {muatBenda,bentukBenda} from './boga.js?v=ce12da5c';
const PI=Math.PI,E='#c99a3e',KR='#eee2cc',KR2='#e2d3b8';
export const TINGGI=4.7;
// JENIS 0: benda rinci, 1: susunan kotak, 2: lantai marmer dan karpet, 3: kain damask
const buat=(jenis,A,anak)=>new T.ShaderMaterial({vertexColors:true,side:jenis?T.FrontSide:T.DoubleSide,defines:anak?{JENIS:jenis,ANAK:1}:{JENIS:jenis},uniforms:A,vertexShader:`attribute vec4 sifat;varying vec3 P,N,V,C;varying vec3 F;uniform vec3 O;
void main(){vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
p=modelMatrix*p;P=p.xyz-O;N=mat3(modelMatrix)*n;V=cameraPosition-p.xyz;C=color.rgb;F=sifat.xyz;
#if JENIS==0
C*=C;
#endif
#ifdef USE_INSTANCING_COLOR
C*=instanceColor;
#endif
gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 P,N,V,C,F;uniform float w,L;uniform vec3 TW[4],TK[4],OR[3];
// bayangan lembut: orang dianggap tabung, sofa dan meja kotak
float hal(vec3 a,vec3 l){float b=1.;vec3 d=l-a;for(int i=0;i<3;i++){vec3 o=OR[i];if(abs(o.y-a.y)>3.5)continue;float q=dot(d.xz,d.xz),t=clamp(dot(o.xz-a.xz,d.xz)/q,0.,1.);if(t<.02)continue;float y=a.y+d.y*t-o.y,e=length(a.xz+d.xz*t-o.xz),k=.05+.16*t;b*=1.-.9*(1.-smoothstep(.17-k*.4,.20+k,e))*smoothstep(1.78+k,1.68-k,y)*step(-.2,y);}return b;}
float kotakB(vec3 a,vec3 l,vec3 c,vec3 h){vec3 d=l-a,m=1./(d+vec3(1e-4)),n=m*(a-c),k=abs(m)*h,p=-n-k,q=-n+k;float A=max(max(p.x,p.y),p.z),B=min(min(q.x,q.y),q.z);return 1.-.85*smoothstep(0.,.10,min(B,1.)-max(A,.015));}
const float RW=4.925;
float acak(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float derau(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(acak(i),acak(i+vec2(1.,0.)),f.x),mix(acak(i+vec2(0.,1.)),acak(i+1.),f.x),f.y);}
float garis(float d,float t){float a=fwidth(d)+.0005;return 1.-smoothstep(t-a,t+a,abs(d));}
vec3 marmer(vec2 p,vec3 a,vec3 b){float k=derau(p*1.7)+.5*derau(p*4.1+7.);float u=1.-smoothstep(.0,.10,abs(sin(p.x*2.1+p.y*1.3+k*4.6)));float h=1.-smoothstep(.0,.05,abs(sin(p.x*-3.7+p.y*2.9+k*6.)));return mix(a,b,u*.42+h*.22)*(.93+.10*k);}
void main(){vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.),v=normalize(V),al=C;float kas=F.x,lo=F.y,ny=F.z*255.;
int r=int(clamp(floor((P.x+9.85)/RW),0.,3.));float dl=step(P.z,3.1)*step(-.3,P.y),cx=-9.85+(float(r)+.5)*RW;vec3 tw=TW[r],tk=TK[r];float ao=1.,cer=0.;
#if JENIS==1
kas=.42;lo=step(C.b*5.,C.r)*step(.45*C.r,C.g);if(lo>.5)kas=.25;
#endif
#if JENIS==3
{kas=.8;lo=0.;float u=abs(n.x)>.5?P.z:P.x;vec2 q=vec2(u/.40,P.y/.56);q.x+=.5*mod(floor(q.y),2.);q=fract(q)-.5;q.y*=1.35;float a=atan(q.x,q.y),d=length(q),s=.23+.10*cos(a*4.)+.05*cos(a*8.);float k=max(1.-smoothstep(-.02,.02,d-s),garis(d-.44,.018));k-=.7*garis(d-s*.55,.02);al=C*(.62+.62*k)+vec3(.05,.035,.015)*k;cer=.12*k;}
#endif
#if JENIS==2
{kas=.08;lo=0.;vec2 p=P.xz;al=marmer(p,vec3(.80,.735,.63),vec3(.44,.33,.22));vec2 q=vec2(p.x+p.y,p.x-p.y)/1.55,f=abs(fract(q)-.5);float g=max(garis(.5-f.x,.006),garis(.5-f.y,.006));al=mix(al,vec3(.42,.26,.08),g*.7);float bk=step(.90,f.x+f.y);al=mix(al,marmer(p*2.,vec3(.05,.03,.03),vec3(.3,.2,.12)),bk);
float tp=dl>.5?min(2.4-abs(p.x-cx),min(p.y+4.55,3.05-p.y)):1.;if(dl>.5){al=mix(al,marmer(p*1.6,vec3(.085,.045,.035),vec3(.36,.24,.15)),1.-smoothstep(.30,.31,tp));al=mix(al,vec3(.62,.38,.10),garis(tp-.34,.016));}
vec2 kc=dl>.5?vec2(cx,.15):vec2(0.,4.12),kh=dl>.5?vec2(1.36,2.35):vec2(9.6,.62);vec2 e=kh-abs(p-kc);float m=min(e.x,e.y);if(m>0.){vec3 b=dl>.5?tk:vec3(.36,.018,.03);vec2 c=fract((p-kc)/.42+.5)-.5;float d=length(c),a=atan(c.x,c.y),k=1.-smoothstep(-.02,.02,d-(.22+.12*cos(a*4.)));al=b*(.55+.35*k)*(.9+.2*acak(floor(p*90.)));al=mix(al,vec3(.55,.34,.10),max(garis(m-.13,.018),garis(m-.20,.007)));kas=.9;}
if(dl>.5){ao*=.42+.58*smoothstep(-.02,.30,max(abs(abs(p.x-cx)-1.93)-.44,abs(p.y-.1)-2.02));ao*=.55+.45*smoothstep(-.12,.34,length(max(abs(p-vec2(cx,.2))-vec2(.34,.84),0.)));ao*=.6+.4*smoothstep(0.,.55,2.42-abs(p.x-cx))*smoothstep(0.,.5,p.y+4.6);}else ao*=.6+.4*smoothstep(0.,.5,6.3-p.y);}
#else
ao*=.62+.38*smoothstep(0.,.5,P.y+(P.y<-.3?6.:0.));ao*=.80+.20*smoothstep(0.,.35,4.72-P.y);
#endif
if(ny>30.){gl_FragColor=vec4(C*(.95+.10*sin(w*9.+P.x*40.)),1.);}else{
vec3 lw=vec3(1.,.80,.56),R=reflect(-v,n),te=vec3(0.),sp=vec3(0.);float nv=max(dot(n,v),0.),pk=mix(220.,7.,sqrt(clamp(kas,0.,1.)));
vec3 LP[3],LC[3];LP[0]=vec3(-5.6,3.45,4.7);LP[1]=vec3(.7,3.45,4.7);LP[2]=vec3(6.6,3.45,4.7);
const vec3 MR=vec3(1.,.035,.09),BR=vec3(.05,.20,1.);LC[0]=MR*1.5;LC[1]=BR*1.9;LC[2]=MR*1.5;
if(dl>.5){float g=w*.55+float(r)*1.7,u=1.+L*.35*sin(w*13.4);LP[0]=vec3(cx-1.95,3.7,-2.9+.8*sin(g));LP[1]=vec3(cx+1.95,3.7,1.7+.8*cos(g*.8));LP[2]=vec3(cx,3.3,-.75);LC[0]=MR*3.*u;LC[1]=BR*3.6*(2.-u);LC[2]=vec3(1.,.55,.25)*.20;}
for(int i=0;i<3;i++){vec3 d=LP[i]-P;float j=dot(d,d);d*=inversesqrt(j);float a=1./(1.+j*.17),b=1.;
if(P.y>-.3&&i<2){b=hal(P+n*.02,LP[i]);
#if JENIS!=0
if(dl>.5&&P.y<1.2){for(int s=-1;s<2;s+=2)b*=kotakB(P+n*.02,LP[i],vec3(cx+float(s)*2.02,.5,.1),vec3(.33,.5,2.0));b*=kotakB(P+n*.02,LP[i],vec3(cx,.49,.2),vec3(.43,.04,.92));}
#endif
}
te+=LC[i]*a*b*max(0.,dot(n,d)*.75+.25);sp+=LC[i]*a*b*pow(max(0.,dot(R,d)),pk);}
vec3 lk=vec3(.022,.014,.034)*(.8+.2*n.y)+te*(dl>.5?.62:.40)*mix(1.,.30,smoothstep(-.1,-1.6,P.y));
float at=exp(-max(0.,4.5-P.y)*1.6);lk+=(dl>.5?tw:vec3(.8,.08,.25))*at*.13;if(dl>.5)lk+=tw*exp(-max(0.,P.z+4.3)*1.1)*(.05+L*.16*(.6+.4*sin(w*13.4)));
#ifdef ANAK
{/* LED di bawah bibir tiap anak tangga, menyinari pijakan dan tegakannya */float q=(-1.9-P.x)/.36,y=(P.y+4.5)/.25,k=0.,j=0.;if(n.y>.5&&P.y<.05){k=exp(-(1.-fract(q))*3.6);j=floor(q)+1.;}else if(n.x>.5){float e=fract(y-.02);k=exp(-(1.-e)*2.6)*1.15;j=floor(y-.02);}else if(abs(n.z)>.5&&q>-1.2&&q<18.5){float e=P.y+4.5-q*.25;k=.5*exp(-abs(e-.2)*6.)*step(-.1,e);j=floor(q);}lk+=mix(MR*1.6,BR*2.2,mod(j,2.))*k*1.5*step(P.z,6.32);}
#endif
vec3 ev=mix(vec3(.03,.02,.035),vec3(.20,.13,.12),smoothstep(-.35,.95,R.y))+MR*.55*smoothstep(-.1,.9,-R.x+R.z*.4)+BR*.65*smoothstep(-.1,.9,R.x-R.z*.4)+lw*.22*smoothstep(.72,1.,sin(R.x*7.+P.y*1.3)*sin(R.z*8.+P.x*.9));
#if JENIS==2
{float t=(4.6-P.y)/max(R.y,.05);vec2 q=P.xz+R.xz*t;float k=0.;vec3 z=vec3(0.);for(int i=0;i<3;i++){vec2 d=q-LP[i].xz;z+=LC[i]*exp(-dot(d,d)*1.3);}ev=vec3(.02,.014,.025)+z*1.1;k+=0.;if(dl>.5)ev+=tw*.9*exp(-abs(2.3-abs(q.x-cx))*5.);}
#endif
float fr=.05+.75*pow(1.-nv,4.);vec3 gk=al*lk+ev*fr*(1.-kas)*ao+sp*(1.-kas)*.55,lg=al*(ev*.95+te*.3+vec3(.10,.07,.045))+al*sp*1.6;vec3 h=mix(gk,lg,lo)*mix(1.,ao,.85);
#if JENIS==0
if(lo<.5&&kas<.06&&C.b>.22&&C.b>C.r*.95){h=vec3(.85,.93,1.)*ev*.8+sp*3.+(MR+BR)*.35*step(.80,acak(floor(P.xz*60.)+floor(w*3.)));}
#endif
h=(h+al*cer)*1.05;h/=1.+.42*max(h.r,max(h.g,h.b));gl_FragColor=vec4(h,1.);}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const halo=()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,220,160,.75)');g.addColorStop(.25,'rgba(255,196,120,.26)');g.addColorStop(1,'rgba(255,180,90,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.16})};
export const buatIstana=({X,Z,LT2,RW,Z0,Z1,NW,TANGGA:tg,tengah})=>{
 const lin=(a,k=1)=>a.map(c=>{const q=new T.Color(c);return new T.Vector3(q.r*k,q.g*k,q.b*k)}),KN=['#7d1030','#12406e','#4a1f7a','#7a4a0c'];
 const A={O:{value:new T.Vector3(X,LT2,Z)},w:U.waktu,L:{value:0},OR:{value:[0,1,2].map(()=>new T.Vector3(0,-99,0))},TW:{value:lin(NW)},TK:{value:lin(KN,.9)}},MB=buat(0,A),MT=buat(1,A),ML=buat(2,A),MD=buat(3,A),HL=halo(),MA=buat(1,A,1),MAD=buat(3,A,1);
 const RG=[0,1,2,3].map(()=>new T.Group),FR=[0,1,2,3].map(()=>new T.Group),LB=new T.Group,TG=new T.Group,xe=tg.x0-tg.n*tg.l,zd=tg.z-tg.w/2,TT=TINGGI;
 const K=(k,w,h,d,c,x,y,z,r)=>k.isi(kotak(w,h,d),c,{p:[X+x,LT2+y,Z+z],r});
 // bidang dinding: papan bawah, rel emas, panel damask berbingkai. ar: 'x' membentang di x, 'z' di z. a,b: awal akhir, t: letak, m: arah muka
 const dinding=(k,m,ar,a,b,t,mk,kain,n,y0=0,y1=TT)=>{const f=(w,h,d,c,u,y,o,q=k)=>ar==='x'?K(q,w,h,d,c,u,y,t+mk*o):K(q,d,h,w,c,t+mk*o,y,u),L=b-a,p=L/n,mid=(a+b)/2;
  f(L,y1-y0,.02,KR,mid,(y0+y1)/2,.01);if(y0<=0){f(L,.16,.05,KR2,mid,.08,.025);f(L,.03,.06,E,mid,.175,.03);f(L,.07,.07,KR2,mid,1.02,.035);f(L,.025,.08,E,mid,1.065,.04)}
  for(let i=0;i<n;i++){const u=a+(i+.5)*p,w=p-.34,bk=(yy,h,ww,q=.028)=>{for(const s of[-1,1]){f(ww+q,q,.035,E,u,yy+s*h/2,.03);f(q,h,.035,E,u+s*ww/2,yy,.03)}};if(y0<=0)bk(.60,.56,w,.018);const v0=y0<=0?1.28:y0+.2,v1=y1-.55;f(w,v1-v0,.02,kain,u,(v0+v1)/2,.025,m);bk((v0+v1)/2,v1-v0,w)}
 };
 // profil plafon: lis bertingkat dan garis emas keliling, balok kotak-kotak
 const plafon=(k,a,b,c,d,nx,nz)=>{const mx=(a+b)/2,mz=(c+d)/2,W=b-a,D=d-c;K(k,W,.04,D,'#f4ead8',mx,TT+.02,mz);for(const[q,h,y,w]of[[.30,.10,TT-.05,KR],[.20,.12,TT-.16,KR2],[.215,.022,TT-.23,E],[.31,.02,TT-.105,E]]){for(const s of[c+q/2,d-q/2])K(k,W,h,q,w,mx,y,s);for(const s of[a+q/2,b-q/2])K(k,q,h,D,w,s,y,mz)}
  for(let i=1;i<nx;i++){const x=a+W*i/nx;K(k,.16,.12,D,KR2,x,TT-.06,mz);K(k,.05,.014,D,E,x,TT-.126,mz)}for(let i=1;i<nz;i++){const z=c+D*i/nz;K(k,W,.12,.16,KR2,mx,TT-.061,z);K(k,W,.014,.05,E,mx,TT-.127,z)}};
 const roset=(k,x,z)=>{k.isi(tabung(.62,.70,.10,28),KR,{p:[X+x,LT2+TT-.13,Z+z]});k.isi(tabung(.50,.56,.04,28),E,{p:[X+x,LT2+TT-.19,Z+z]});k.isi(tabung(.38,.42,.05,24),KR2,{p:[X+x,LT2+TT-.21,Z+z]})};
 const jadi=(g,k,m)=>{if(k.p.length)g.add(k.jadi(m,false))},cahaya=(g,x,y,z,s)=>{const h=new T.Sprite(HL);h.position.set(X+x,LT2+y,Z+z);h.scale.setScalar(s);h.renderOrder=7;g.add(h)};
 // ---- lantai: satu bahan untuk semua, lubang tangga dibiarkan
 const lantai=(g,a,b,c,d)=>{const q=new T.PlaneGeometry(b-a,d-c).rotateX(-PI/2);q.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(12).fill(1),3));const m=new T.Mesh(q,ML);m.position.set(X+(a+b)/2,LT2+.012,Z+(c+d)/2);g.add(m)};
 for(let r=0;r<4;r++)lantai(RG[r],tengah(r)-RW/2,tengah(r)+RW/2,Z0,Z1);
 const LS=new T.Group;lantai(LS,-9.85,9.85,Z1,zd);lantai(LS,-9.85,xe,zd,6.35);lantai(LS,tg.x0,9.85,zd,6.35);
 // ---- room
 for(let r=0;r<4;r++){const c=tengah(r),g=RG[r],k=new Tumpuk,m=new Tumpuk,a=c-RW/2+.06,b=c+RW/2-.06;
  dinding(k,m,'z',Z0,Z1,a,1,KN[r],4);dinding(k,m,'z',Z0,Z1,b,-1,KN[r],4);dinding(k,m,'x',a,b,Z0,1,KN[r],3);plafon(k,a,b,Z0,Z1,3,4);roset(k,c,-.75);
  // panggung kecil: marmer hitam bertepi emas
  K(k,3.6,.12,1.35,'#1a1216',c,.06,Z0+.70);K(k,3.62,.02,1.37,E,c,.105,Z0+.70);K(k,3.5,.012,1.25,'#5a0f1c',c,.122,Z0+.69);
  jadi(g,k,MT);jadi(g,m,MD);cahaya(g,c,TT-1.35,-.75,2.6);
  // dinding depan dilihat dari lorong
  const f=FR[r],q=new Tumpuk,e=new Tumpuk,sw=(RW-1.7)/2;for(const s of[-1,1]){const u=c+s*(.85+sw/2);K(q,sw,TT,.14,KR,u,TT/2,Z1);dinding(q,e,'x',Math.min(c+s*1.08,c+s*(RW/2-.2)),Math.max(c+s*1.08,c+s*(RW/2-.2)),Z1+.07,1,'#6e1224',1)}K(q,1.7,TT-2.76,.14,KR,c,(TT+2.76)/2,Z1);for(const s of[-1,1])dinding(q,e,'x',Math.min(c+s*.98,c+s*(RW/2-.06)),Math.max(c+s*.98,c+s*(RW/2-.06)),Z1-.07,-1,KN[r],1);K(q,1.9,.03,.03,E,c,4.06,Z1+.08);K(q,1.9,.03,.03,E,c,3.36,Z1+.08);
  jadi(f,q,MT);jadi(f,e,MD)}
 // ---- lorong
 {const k=new Tumpuk,m=new Tumpuk;dinding(k,m,'x',-9.8,9.8,6.33,-1,'#6e1224',10);for(const s of[-1,1])dinding(k,m,'z',Z1,6.3,s*9.82,-s,'#6e1224',2);plafon(k,-9.82,9.82,Z1+.07,6.32,8,2);for(const x of[-5.6,.7,6.6]){roset(k,x,4.7);cahaya(LB,x,TT-1.25,4.7,2.2)}
  // pagar lubang tangga
  for(const[x,z,w,d]of[[(xe+tg.x0)/2,zd,tg.x0-xe,.07],[tg.x0+.04,tg.z,.07,tg.w]]){K(k,w,.06,d,E,x,.99,z);K(k,w+.03,.05,d+.04,KR2,x,.03,z)}
  // tepi lantai di lubang tangga
  K(k,tg.x0-xe,.34,.04,KR2,(xe+tg.x0)/2,-.17,zd);K(k,tg.x0-xe,.025,.05,E,(xe+tg.x0)/2,-.30,zd);
  jadi(LS,k,MT);jadi(LS,m,MD)}
 // ---- tangga marmer berkarpet merah, tertutup sampai lantai
 {const k=new Tumpuk,m=new Tumpuk,n=tg.n,h0=.12-LT2,rs=-h0/n;for(let i=0;i<n;i++){const y=h0+(i+1)*rs,x=tg.x0-(i+.5)*tg.l,h=y-h0;K(k,tg.l+.004,h,tg.w,i%2?'#e6d8bf':'#eadfc9',x,h0+h/2-.002,tg.z);K(k,.035,.03,tg.w,E,x+tg.l/2+.012,y-.018,tg.z);K(k,tg.l+.02,.014,.92,'#7d0a18',x+.012,y+.004,tg.z);K(k,.012,rs,.92,'#5e0712',x+tg.l/2+.012,y-rs/2,tg.z)}
  const Lp=n*tg.l,a=Math.atan2(-h0,Lp),hy=Math.hypot(Lp,h0);K(k,hy,.06,.075,E,tg.x0-Lp/2,h0/2+1.02,zd+.05,[0,0,-a]);K(k,hy,.16,.05,KR2,tg.x0-Lp/2,h0/2+.04,zd+.0,[0,0,-a]);K(k,hy,.05,.06,E,tg.x0-Lp/2,h0/2+1.02,6.24,[0,0,-a]);
  dinding(k,m,'x',-9.8,-1.45,6.30,-1,'#6e1224',4,h0,-.02);dinding(k,m,'z',zd,6.3,-9.80,1,'#6e1224',1,h0,-.02);
  jadi(TG,k,MA);jadi(TG,m,MAD);
  // batang LED: merah dan biru bergantian
  for(const e of[0,1]){const q=new Tumpuk;for(let i=e;i<n;i+=2)q.isi(kotak(.022,.022,tg.w-.06),'#ffffff',{p:[X+tg.x0-i*tg.l+.004,LT2+h0+(i+1)*rs-.045,Z+tg.z]});const u=q.jadi(new T.MeshBasicMaterial({color:e?'#2f6bff':'#ff2244'}),false);u.geometry.deleteAttribute('color');TG.add(u)}}
 // ---- benda rinci, diunduh saat pemain sudah dekat
 const DN=[[],[],[],[]],M=new T.Matrix4,Q=new T.Quaternion,EU=new T.Euler,V=new T.Vector3,S=new T.Vector3;
 const taruh=(g,n,L,w)=>{for(const{G}of bentukBenda(n)||[]){let m;if(L.length===1&&!w){const[x,y,z,ry=0,s=1]=L[0];m=new T.Mesh(G,MB);m.position.set(X+x,LT2+y,Z+z);m.rotation.y=ry;m.scale.setScalar(s)}else{m=new T.InstancedMesh(G,MB,L.length);L.forEach(([x,y,z,ry=0,s=1,sx=s],i)=>{m.setMatrixAt(i,M.compose(V.set(X+x,LT2+y,Z+z),Q.setFromEuler(EU.set(0,ry,0)),S.set(sx,s,s)));if(w)m.setColorAt(i,new T.Color(w))});m.computeBoundingSphere()}g.add(m)}};
 const HD=[];let mulai=0;const muat=()=>{if(mulai)return;mulai=1;muatBenda('rinci-klub').then(()=>{
  for(let r=0;r<4;r++){const c=tengah(r),g=RG[r],sf=[-1,1].map(s=>[c+s*(RW/2-.55),.012,.1,-s*PI/2]);taruh(g,'sofa',sf,['#a5163c','#1a5c9c','#6a30a8','#a86a14'][r]);taruh(g,'sofaemas',sf);taruh(g,'meja',[[c,.012,.2]]);taruh(g,'kandelir',[[c,TT-.22,-.75,0,1.15]]);
   const tr=[-1,1].map(s=>[c+s*2.02,.012,Z0+.20,0,1,.74*-s]);taruh(g,'tirai',tr.map(q=>[...q.slice(0,5),Math.abs(q[5])]),['#8a1030','#164a86','#55248c','#8a5510'][r]);taruh(g,'tiraiemas',tr.map(q=>[...q.slice(0,5),Math.abs(q[5])]));taruh(g,'bingkai',[[c,2.25,Z0+.13]]);taruh(g,'toa',[-1,1].map(s=>[c+s*2.0,.012,Z0+.66,-s*.25]));taruh(g,'tiangmik',[[c+.75,.12,Z0+1.10]]);
   taruh(g,'lampudinding',[-1,1].flatMap(s=>[-2.675,1.175].map(z=>[c+s*(RW/2-.09),2.35,z,-s*PI/2,1.25])));
   const f=FR[r];taruh(f,'gawang',[[c,0,Z1+.10],[c,0,Z1-.10,PI]]);taruh(f,'lampudinding',[-1,1].map(s=>[c+s*1.66,2.35,Z1+.11,0,1.25]));
   for(const s of[-1,1]){const o=new T.Group;o.position.set(X+c+s*.85,LT2+.012,Z+Z1);o.userData.s=s;for(const{G}of bentukBenda('daun')||[]){const m=new T.Mesh(G,MB);m.rotation.y=s>0?PI:0;o.add(m)}f.add(o);DN[r].push(o)}}
  HD.forEach(f=>f(bentukBenda('daun')||[],MB));
  taruh(LB,'pilar',[-9.55,-RW,0,RW,9.55].map(x=>[x,.012,Z1+.20]));taruh(LB,'kandelir',[-5.6,.7,6.6].map(x=>[x,TT-.22,4.7]));taruh(LB,'sofa',[[2.6,.012,5.86,PI]],'#8a1226');taruh(LB,'sofaemas',[[2.6,.012,5.86,PI]]);taruh(LB,'pot',[[.05,.012,5.92],[5.15,.012,5.92]]);taruh(LB,'piano',[[8.55,.012,5.42,-PI/2]]);taruh(LB,'bingkai',[[2.6,2.62,6.27,PI,.88]]);taruh(LB,'lampudinding',[-7.84,-3.92,0,5.88].map(x=>[x,2.35,6.27,PI,1.2]));
  const pg=[];for(let x=xe+.12;x<tg.x0;x+=.24)pg.push([x,.05,zd]);for(let z=zd+.2;z<6.3;z+=.24)pg.push([tg.x0+.04,.05,z]);taruh(LB,'pagar',pg);
  const pt=[];for(let i=0;i<tg.n;i++)pt.push([tg.x0-(i+.5)*tg.l,.12-LT2+(i+1)*(LT2-.12)/tg.n,zd+.05,0,1.06,1]);taruh(TG,'pagar',pt)}).catch(()=>setTimeout(()=>mulai=0,9000))};
 return{HD,RG,FR,LB,LS,TG,DN,A,muat,HL}};

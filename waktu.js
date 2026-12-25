import {lamaGerak,surahUntuk} from './bacaan.js?v=c4db60d8';
// Jadwal sholat dihitung dari letak matahari (subuh 20 derajat, isya 18 derajat, ashar satu bayangan, ditambah dua menit), dan urutan gerakan tiap sholat.
const DR=Math.PI/180,KOTA={420:[-6.87,109.13,7,'Tegal'],480:[-5.15,119.43,8,'Makassar'],540:[-2.53,140.72,9,'Jayapura']};
export const SHOLAT=[['Subuh',2],['Dzuhur',4],['Ashar',4],['Maghrib',3],['Isya',4],['Dhuha',2],['Jumat',2]];
// hasil: jam setempat [subuh, dzuhur, ashar, maghrib, isya] dan terbit
export const jadwal=(th,bl,tg,zona=420)=>{const[lt,bj,tz,kota]=KOTA[zona]||KOTA[420],hari=j=>{const D=Date.UTC(th,bl-1,tg)/864e5-10957.5+(j-tz)/24,g=(357.529+.98560028*D)%360*DR,q=280.459+.98564736*D,L=(q+1.915*Math.sin(g)+.020*Math.sin(2*g))*DR,e=(23.439-.00000036*D)*DR,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/DR/15,dk=Math.asin(Math.sin(e)*Math.sin(L));let eq=((q/15-ra)%24+24)%24;if(eq>12)eq-=24;return{dk,z:12+tz-bj/15-eq}},sudut=(j,h,s)=>{const{dk,z}=hari(j),c=(Math.sin(h*DR)-Math.sin(lt*DR)*Math.sin(dk))/(Math.cos(lt*DR)*Math.cos(dk));return z+s*Math.acos(Math.max(-1,Math.min(1,c)))/DR/15},t=2/60,{dk}=hari(15),as=Math.atan(1/(1+Math.tan(Math.abs(lt*DR-dk))))/DR;
 return{kota,terbit:sudut(6,-.833,-1),jam:[sudut(5,-20,-1)+t+.017,hari(12).z+t+.03,sudut(15,as,1)+t+.017,sudut(18,-.833,1)+t+.033,sudut(19,-18,1)+t+.025]}};
export const teksJam=h=>{const m=Math.floor(h*60+1e-6);return String((m/60|0)%24).padStart(2,'0')+'.'+String(m%60).padStart(2,'0')};
// waktu sekarang: n nomor sholat (-1 di luar waktu), lewat dalam detik, dan sholat berikutnya
export const waktuKini=(J,h)=>{const w=J.jam;let n=-1,m=0;if(h>=w[4]){n=4;m=w[4]}else if(h<w[0]){n=4;m=w[4]-24}else if(h<J.terbit){n=0;m=w[0]}else if(h>=w[3]){n=3;m=w[3]}else if(h>=w[2]){n=2;m=w[2]}else if(h>=w[1]){n=1;m=w[1]}const i=w.findIndex(q=>q>h);return{n,lewat:(h-m)*3600,dhuha:n<0&&h>J.terbit+.3&&h<w[1]-.2,lanjut:i<0?0:i,jamLanjut:w[i<0?0:i]}};
const NM={takbir:'Takbir',ihram:'Takbiratul ihram',berdiri:'Berdiri',sedekap:'Berdiri',ruku:'Rukuk',itidal:'Iktidal',sujud:'Sujud',duduk:'Duduk di antara dua sujud',tahiyat:'Tahiyat awal',akhir:'Tahiyat akhir',kanan:'Salam ke kanan',kiri:'Salam ke kiri'};
// urutan gerakan: [gerak, lama, rakaat, nama, surah]. mulai = rakaat yang sudah selesai (untuk makmum yang terlambat), b = pilihan surah. Berdirinya selama bacaannya
const SS=new Map;export const susun=(total,mulai=0,b=0)=>{const ku=total+'_'+mulai+'_'+b;if(SS.has(ku))return SS.get(ku);const L=[],a=(g,d,r,n=NM[g],s)=>L.push([g,d,r,n,s]),b1=(g,r,n,s)=>a(g,lamaGerak(g,r,s),r,n,s);if(!mulai)b1('ihram',1);for(let r=mulai+1;r<=total;r++){b1('sedekap',r,NM.sedekap,surahUntuk(b,r));b1('takbir',r);b1('ruku',r);b1('bangkit',r,NM.itidal);b1('itidal',r);b1('sujud',r);b1('duduk',r);b1('sujud',r,'Sujud kedua');if(r===2&&total>2){b1('tahiyat',r);b1('takbir',r)}if(r===total){b1('akhir',r);b1('kanan',r);b1('kiri',r)}}if(SS.size>200)SS.clear();SS.set(ku,L);return L};
export const lama=L=>L.reduce((a,q)=>a+q[1],0);
export const cariGerak=(L,e)=>{if(e<0)return null;for(const q of L){if(e<q[1])return[...q,e];e-=q[1]}return null};// ditambah detik ke berapa di gerakan itu
// rakaat yang terlewat kalau baru bergabung pada detik e: dihitung ikut selama imam belum selesai rukuk
export const terlewat=(L,e)=>{let t=0,h=0;for(const q of L){t+=q[1];if(q[0]==='ruku'&&t<=e)h=q[2]}return h};

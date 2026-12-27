// Lagu siap putar di karaoke. Semuanya dibagikan gratis oleh labelnya di Internet Archive dengan lisensi Creative Commons NonKomersial.
// Syaratnya: nama artis dan lisensi ditampilkan, dan tidak dipakai untuk kegiatan berbayar atau iklan
const A='https://archive.org/',SA='https://creativecommons.org/licenses/by-nc-sa/3.0/';
export const LAGU=[
 {a:'Barakatak',r:'Bergoyang Again',l:'Yes No Wave Music',i:'yesno094',s:'https://creativecommons.org/licenses/by-nc/4.0/',L:[['Bandung Bergoyang Lagi','01 Bandung Bergoyang Lagi'],['Musiknya Asyik','03 Musiknya Asyik'],['Maju Maju Maju','05 Maju Maju Maju']]},
 {a:'The Upstairs',r:'Ku Nobatkan Jadi Fantasi',l:'Yes No Wave Music',i:'yesno16',s:SA,L:[['Ku Nobatkan Jadi Fantasi','01_-_Ku_Nobatkan_Jadi_Fantasi_vbr'],['Dansa Akhir Pekan','02_-_Dansa_Akhir_Pekan_2008_vbr'],['Alexander Graham Bell','03_-_Alexander_Graham_Bell_vbr'],['Televisi','04_-_Televisi_vbr']]},
 {a:'Silampukau',r:'Sementara Ini',l:'SUB/SIDE',i:'subside007',s:SA,L:[['Cinta Itu','02 Cinta Itu'],['Sampai Jumpa','04 Sampai Jumpa'],['Hei','03 Hei'],['Pagi','01 Pagi']]},
 {a:'White Shoes & The Couples Company',r:'Senja Menggila',l:'Yes No Wave Music',i:'yesno031',s:SA,L:[['Senja Menggila','01-SenjaMenggila'],['Bersandar','03-Bersandar']]},
 {a:'Frau',r:'Starlit Carousel',l:'Yes No Wave Music',i:'yesno-042',s:SA,L:[['Mesin Penenun Hujan','02-MesinPenenunHujan'],['Salahku, Sahabatku','03-SalahkuSahabatku']]},
 {a:'Bangkutaman',r:'IX',l:'Yes No Wave Music',i:'yesno038',s:SA,L:[['Ode Buat Kota','12-OdeBuatKota'],['Kabut','03-Kabut'],['She Burns the Disco','06-SheBurnsTheDisco']]}];
export const alamat=(g,k)=>`${A}download/${g.i}/${encodeURIComponent(g.L[k][1])}.mp3`,asal=g=>A+'details/'+g.i;

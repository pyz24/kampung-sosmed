// Adzan, langkah wudhu, wirid, dan doa sesudah sholat. Adzan: rekaman Mishary Rashid Alafasy dari koleksi github.com/Kiwifu/adhan-mp3.
// Zikir: rekaman mNamaz. Ayat Kursi dan doa dari Al-Qur'an: qari Mishary Rashid Alafasy (QuranHub/quran-audio-hafs-alafasy).
import {QURAN} from './quran.js?v=4bd76400';import {SENDI,IBADAH} from './pose.js?v=4bd76400';
// [arab, latin, detik, rekaman, nama]
const TB=['اَللهُ أَكْبَرُ، اَللهُ أَكْبَرُ','Allāhu akbar, Allāhu akbar'],S1=['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ','Asyhadu allā ilāha illallāh'],S2=['أَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللهِ','Asyhadu anna Muḥammadar rasūlullāh'],H1=['حَيَّ عَلَى الصَّلَاةِ','Ḥayya ‘alaṣ-ṣalāh'],H2=['حَيَّ عَلَى الْفَلَاحِ','Ḥayya ‘alal-falāḥ'],KN=['اَلصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ','Aṣ-ṣalātu khairum minan-naum'],LA=['لَا إِلٰهَ إِلَّا اللهُ','Lā ilāha illallāh'];
const rangkai=(n,L,D)=>L.map(([a,l],i)=>[a,l,D[i],`${n}-${i+1}`,'']);
export const ADZAN=[rangkai('adzan',[TB,TB,S1,S1,S2,S2,H1,H1,H2,H2,TB,LA],[18.7,20,22.4,19.5,20.5,23.9,18.1,19.7,11.9,20.4,21,18.4]),rangkai('subuh',[TB,TB,S1,S1,S2,S2,H1,H1,H2,H2,KN,KN,TB,LA],[20.4,19.5,23.5,17.6,21.6,20.6,18.7,20.4,19.7,16.1,16.3,18.2,14.4,15.5])];
export const lamaAdzan=n=>ADZAN[n===0?1:0].reduce((a,q)=>a+q[2]+.35,0);
// tanpa rekaman: dibacakan suara Arab bawaan HP. c: ejaan sederhana untuk HP yang cuma punya suara Indonesia
const teks=(a,l,d,c)=>[a,l,d,0,'',c],BIS=[...QURAN[1][2][0],1,''];
// [nama, pose, paling cepat (detik), bacaan, kena air]
export const WUDHU=[
 ['Baca basmalah','berdiri',1.5,[BIS],0],
 ['Basuh telapak tangan, 3 kali','telapak',5.5,null,1],
 ['Berkumur, 3 kali','mulut',5,null,1],
 ['Bersihkan hidung, 3 kali','mulut',5,null,1],
 ['Niat, lalu basuh muka, 3 kali','muka',7,[teks('نَوَيْتُ الْوُضُوْءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالَى','Nawaitul-wuḍū’a liraf‘il-ḥadaṡil-aṣgari farḍal lillāhi ta‘ālā',8,'nawaitul wudhu a, lirof il hadatsil ashghori, fardhol lillaahi ta aalaa')],1],
 ['Basuh tangan kanan sampai siku, 3 kali','sikuR',5.5,null,1],
 ['Basuh tangan kiri sampai siku, 3 kali','sikuL',5.5,null,1],
 ['Usap sebagian kepala','kepala',4.5,null,0],
 ['Usap kedua telinga','telinga',4.5,null,0],
 ['Basuh kaki kanan sampai mata kaki, 3 kali','kakiR',5.5,null,1],
 ['Basuh kaki kiri sampai mata kaki, 3 kali','kakiL',5.5,null,1],
 ['Doa sesudah wudhu','doa',2,[teks('أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ','Asyhadu allā ilāha illallāhu waḥdahū lā syarīka lah, wa asyhadu anna Muḥammadan ‘abduhū wa rasūluh',11,'asyhadu al laa ilaaha illallooh, wahdahu laa syariikalah, wa asyhadu anna muhammadan, abduhu wa rosuuluh'),teks('اَللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ','Allāhummaj‘alnī minat-tawwābīna waj‘alnī minal-mutaṭahhirīn',9,'alloohummaj alnii minat tawwaabiin, waj alnii minal mutathohhiriin')],0]];
const z=(f,a,l,d,n='')=>[a,l,d,'zikir-'+f,n],kali=(q,n)=>Array.from({length:n},()=>q);
// [nama, bacaan, berapa kali]
export const WIRID=[
 ['Istighfar',[z('estagfirullah-3x','أَسْتَغْفِرُ اللهَ','Astagfirullāh (3 kali)',10.6)]],
 ['Doa keselamatan',[z('allahumme-ente-sselam','اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ','Allāhumma antas-salām wa minkas-salām tabārakta yā żal-jalāli wal-ikrām',10.8)]],
 ['Ayat Kursi',[['اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ەۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ','Allāhu lā ilāha illā huw, al-ḥayyul-qayyūm …',52,'002255','Al-Baqarah ayat 255']]],
 ['Tasbih',kali(z('subhanallah','سُبْحَانَ اللهِ','Subḥānallāh',2.4),33),33],
 ['Tahmid',kali(z('elhamdulillah','اَلْحَمْدُ لِلّٰهِ','Alḥamdulillāh',2.3),33),33],
 ['Takbir',kali(z('allahu-ekber','اَللهُ أَكْبَرُ','Allāhu akbar',1.7),33),33],
 ['Tahlil',[z('lailaheillallah','لَا إِلٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ','Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai’in qadīr',12.8)]]];
export const DOA=[
 ['Pembuka doa',[[...QURAN[1][2][1],2,'']]],
 ['Mohon dibantu beribadah',[z('allahumme-einni-ala-zikrike','اَللّٰهُمَّ أَعِنِّيْ عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ','Allāhumma a‘innī ‘alā żikrika wa syukrika wa ḥusni ‘ibādatik',7)]],
 ['Mohon ampun untuk diri dan orang tua',[['رَبَّنَا اغْفِرْ لِيْ وَلِوَالِدَيَّ وَلِلْمُؤْمِنِيْنَ يَوْمَ يَقُوْمُ الْحِسَابُ','Rabbanagfir lī wa liwālidayya wa lil-mu’minīna yauma yaqūmul-ḥisāb',12.2,'014041','Ibrahim ayat 41']]],
 ['Mohon keteguhan hati',[['رَبَّنَا لَا تُزِغْ قُلُوْبَنَا بَعْدَ اِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَّدُنْكَ رَحْمَةًۚ اِنَّكَ اَنْتَ الْوَهَّابُ','Rabbanā lā tuzig qulūbanā ba‘da iż hadaitanā wa hab lanā mil ladunka raḥmah, innaka antal-wahhāb',17.4,'003008','Ali ‘Imran ayat 8']]],
 ['Penutup doa',[['سُبْحٰنَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُوْنَۚ','Subḥāna rabbika rabbil-‘izzati ‘ammā yaṣifūn',8,'037180','As-Saffat ayat 180'],['وَسَلٰمٌ عَلَى الْمُرْسَلِيْنَۚ','Wa salāmun ‘alal-mursalīn',5.4,'037181','As-Saffat ayat 181'],['وَالْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ','Wal-ḥamdu lillāhi rabbil-‘ālamīn',7.1,'037182','As-Saffat ayat 182'],['اٰمِيْنَ','Āmīn',2.2,'aamiin','']]]];
// pose dari hitungan sendi. Tangan digosokkan sedikit saat membasuh
export const poseIbadah=(k,n,jk,t,badan=true)=>{const P=IBADAH[jk][n];if(!P)return;const g=/doa|adzan/.test(n)?0:Math.sin(t*5.2)*.07;SENDI.forEach((s,i)=>{if(!badan&&i<11)return;const a=P[i];k(s,a[0]+(/lenganB/.test(s)?(s.endsWith('L')?g:-g):0),a[1],a[2])})};

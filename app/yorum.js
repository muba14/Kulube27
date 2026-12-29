"use strict";
/* Maç sonu stüdyosu. Yorumcuların hepsi uydurma kişilerdir. */
var YORUM=(function(){
var EK={nur:{n:'Nurhan Ersöz',r:'Taktik analisti',s:'#e9b48c',h:'#3a2418',t:'kisa',g:1,c:'#2f6fa8'},cev:{n:'Cevat Taşkın',r:'Eski stoper, sözünü sakınmaz',s:'#d99f76',h:'#8d9390',t:'kel',b:1,c:'#7a1f2d'},tar:{n:'Tarık Güçlüer',r:'Eski golcü',s:'#c98a5e',h:'#1c1512',t:'dalga',c:'#2b6b4a'}};
var MS={ENG:['Colin Hartwell','Londra muhabiri','#f0c4a4','#b5612c'],ESP:['Íñigo Valdemar','Madrid muhabiri','#d7a07a','#1f1712'],ITA:['Renzo Calaforte','Roma muhabiri','#dba880','#4a3426'],GER:['Dieter Hallbrück','Berlin muhabiri','#f1c9ac','#c9a24f'],FRA:['Luc Montferrand','Paris muhabiri','#b98258','#17110e'],POR:['Rui Valadares','Lizbon muhabiri','#cf9669','#2b1d15'],NED:['Joost van Elderen','Amsterdam muhabiri','#f2cdb2','#d2a24a'],BEL:['Wim Casteele','Brüksel muhabiri','#efc6a6','#7a5230'],KSA:['Faisal Al Rimal','Riyad muhabiri','#b87f55','#120d0a']};
function kadro(cc){var k={nur:EK.nur,cev:EK.cev,tar:EK.tar},m=MS[cc];if(m)k.cev={n:m[0],r:m[1],s:m[2],h:m[3],t:'kisa',b:1,c:'#5a3b7a'};return k;}
function yuz(k,w){var a='<svg width="'+w+'" height="'+w+'" viewBox="0 0 80 80" aria-hidden="true"><path d="M8 80Q10 58 30 55H50Q70 58 72 80Z" fill="'+k.c+'"/><path d="M32 54L40 68L48 54L44 50H36Z" fill="#f4f6ef"/><path d="M38 60H42L44 78H36Z" fill="'+k.h+'"/><rect x="34" y="44" width="12" height="13" rx="5" fill="'+k.s+'"/><ellipse cx="40" cy="32" rx="15" ry="18" fill="'+k.s+'"/><ellipse cx="25.5" cy="33" rx="3" ry="4.500" fill="'+k.s+'"/><ellipse cx="54.5" cy="33" rx="3" ry="4.500" fill="'+k.s+'"/>';
 a+=k.t==='kel'?'<path d="M25 30Q24 22 28 18Q25 24 27 32ZM55 30Q56 22 52 18Q55 24 53 32Z" fill="'+k.h+'"/>':k.t==='dalga'?'<path d="M24 30Q20 12 34 11Q42 5 50 11Q60 14 56 30Q54 22 48 21Q38 24 30 20Q26 24 24 30Z" fill="'+k.h+'"/>':'<path d="M24.5 29Q23 12 40 12Q57 12 55.5 29Q53 21 46 20H34Q27 21 24.500 29Z" fill="'+k.h+'"/>';
 a+='<path d="M30 28.5H36M44 28.500H50" stroke="'+k.h+'" stroke-width="1.8" stroke-linecap="round"/><circle cx="33.5" cy="32.5" r="1.7" fill="#1b1512"/><circle cx="46.5" cy="32.5" r="1.7" fill="#1b1512"/><path d="M40 33L38.500 38H41" stroke="rgba(80,40,20,.5)" stroke-width="1.2" fill="none"/><path class="agz" d="M35.500 42.500Q40 45.500 44.500 42.500" stroke="#7a3326" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
 if(k.b)a+='<path d="M26 36Q28 51 40 51Q52 51 54 36Q52 42 46 41Q40 38.500 34 41Q28 42 26 36Z" fill="'+k.h+'" opacity=".78"/><path d="M36 44Q40 46 44 44" stroke="#c98f7c" stroke-width="1.700" fill="none" stroke-linecap="round"/>';
 if(k.g)a+='<g fill="rgba(255,255,255,.18)" stroke="#1b1512" stroke-width="1.400"><circle cx="33.5" cy="32.5" r="5.200"/><circle cx="46.5" cy="32.5" r="5.200"/><path d="M38.700 32H41.300"/></g>';
 return a+'</svg>';}
/* şablonlar: [kişi, tür(M maç, O oyuncu, H hoca), koşul, metin] */
var L=[
['cev','M',function(x){return x.tur===1&&x.fin;},function(x){return'Final oynanmaz, kazanılır! '+x.b+' kupayı kaptı götürdü. Bu akşam o şehirde kimse uyumaz.';}],
['cev','M',function(x){return x.tur===0&&x.fin;},function(x){return'Finali kaybetmek en acısıdır, bilirim. İkinciyi kimse hatırlamaz, '+x.b+' bunu çok konuşacak.';}],
['cev','M',function(x){return x.tur===1&&x.pen;},function(x){return'Penaltılarda futbol değil sinir konuşur. '+x.b+' oyuncuları buz gibiydi, turu aldılar.';}],
['cev','M',function(x){return x.tur===0&&x.pen;},function(x){return'Penaltıyla elendiler. Şans demeyin bana, iş oraya kalmadan bitirecektiniz.';}],
['nur','M',function(x){return x.tur===1&&!x.fin&&x.res<1;},function(x){return'Bu akşamki skora takılmayın, iki maçın toplamında '+x.b+' daha dengeli taraftı ve turu geçti.';}],
['nur','M',function(x){return x.tur===0&&!x.fin&&x.res>0&&!x.pen;},function(x){return x.b+' bu maçta istediğini yaptı ama tur ilk maçta kaybedilmişti. İki maçlı eşleşme böyle bir şey.';}],
['nur','M',function(x){return x.res===1&&x.xf>.8;},function(x){return'Skor '+x.sk+' ama oyun daha da net. Gol beklentisi '+x.xa+' karşısında '+x.xb+'. '+x.b+' bu galibiyeti hak etti.';}],
['nur','M',function(x){return x.res===1&&x.xf<-.3;},function(x){return'Rakamlar galibiyeti anlatmıyor. Gol beklentisinde '+x.r+' öndeydi, '+x.b+' ise bulduğu az pozisyonu gole çevirdi. Bu her hafta olmaz.';}],
['nur','M',function(x){return x.res===0&&x.xf>.5;},function(x){return x.b+' daha çok üretti, '+x.s1+' şut çekti ama kaybetti. Sorun oyunda değil, son vuruşta.';}],
['nur','M',function(x){return x.res===0&&x.xf<=.5;},function(x){return'Kaleye '+x.s1+' şuta karşı '+x.s2+' şut. '+x.r+' orta sahayı aldı, maç orada bitti.';}],
['nur','M',function(x){return x.res===.5;},function(x){return'Topa sahip olma yüzde '+x.tp+', gol beklentisi '+x.xa+' karşısında '+x.xb+'. Beraberlik '+(Math.abs(x.xf)<.5?'adil bir sonuç.':x.xf>0?x.b+' için iki puan kaybı.':x.b+' için kazanılmış bir puan.');}],
['nur','M',function(x){return x.tp>=60;},function(x){return'Topun yüzde '+x.tp+' kadarı '+x.b+' ayağındaydı. '+(x.so<4?'Fakat kaleyi bulan sadece '+x.so+' şut var, bu sahiplik kısır kaldı.':(x.res===1?'Üstelik '+x.so+' isabetli şutla bunu pozisyona da çevirdiler.':x.so+' isabetli şut da var ama skor tabelası bunları saymıyor.'));}],
['nur','M',function(x){return x.tp<=40&&x.res===1;},function(x){return'Topu rakibe bırakıp kazandılar. Sahiplik yüzde '+x.tp+', isabetli şut '+x.so+'. Plan belliydi ve işledi.';}],
['nur','M',function(x){return x.kir2>0;},function(x){return x.r+' '+x.kir2+' kişi eksik kalınca alanlar açıldı. Verileri okurken bunu unutmayalım.';}],
['nur','M',function(x){return x.kir1>0;},function(x){return'Kırmızı karttan sonra dengeler değişti. '+x.b+' o dakikadan sonra başka bir maç oynadı.';}],
['cev','M',function(x){return x.der&&x.res===1;},function(x){return x.der+' böyle kazanılır! İkili mücadele, yürek, kavga. Eve gidin rahat uyuyun.';}],
['cev','M',function(x){return x.der&&x.res===0;},function(x){return'Derbi kaybedilir ama böyle kaybedilmez. '+x.b+' formasının ağırlığını taşıyan kaç kişi vardı sahada?';}],
['cev','M',function(x){return x.fark>=3;},function(x){return'Maç değil antrenman izledik. '+x.r+' savunması bilet alıp tribünden baksaydı fark etmezdi.';}],
['cev','M',function(x){return x.fark<=-3;},function(x){return'Rezalet! '+x.sk+' ne demek? Benim oynadığım yıllarda soyunma odasına giremezdik.';}],
['cev','M',function(x){return x.res===1&&x.yed===0;},function(x){return'Gol yememek sanattır kardeşim. Savunma bugün takır takır çalıştı, alkış onlara.';}],
['cev','M',function(x){return x.res===1&&x.yed>=2;},function(x){return'Kazandınız, tamam. Ama '+x.yed+' gol yediniz. Bu savunmayla büyük maçta canınız yanar.';}],
['cev','M',function(x){return x.res===.5&&x.guc>4;},function(x){return'Bu rakibe puan bırakılır mı? Kadro farkı ortada. Ayıp denen bir şey var.';}],
['cev','M',function(x){return x.res===.5&&x.guc<-4;},function(x){return'Kendinden güçlü takıma karşı dişini gösterdi. Bir puan altın değerinde.';}],
['cev','M',function(x){return x.res===0&&x.guc>4;},function(x){return'Kâğıt üstünde kolay maç yok! '+x.r+' daha çok koştu, daha çok istedi, aldı götürdü.';}],
['cev','M',function(x){return x.res===0;},function(x){return'İkili mücadelelerin yarısını kaybedersen skoru da kaybedersin. Bu kadar basit.';}],
['cev','M',function(x){return x.res===1;},function(x){return'Güzel oynadın, çirkin oynadın, geç bunları. Üç puan cepte mi, cepte.';}],
['cev','M',function(x){return x.res===.5;},function(x){return'Orta karar bir maç. İki takım da birbirinden korktu, seyirci üşüdü.';}],
['tar','O',function(x){return x.el&&x.el.g>=3;},function(x){return x.eln+' üç kere havalandırdı fileleri! O topu eve götürür, vitrine koyar. Muazzam!';}],
['tar','O',function(x){return x.el&&x.el.g===2&&ENG.LINE[x.el.s]<3;},function(x){return x.eln+' forvet bile değil, iki gol attı! Forvetler kusura bakmasın ama bu akşam ders izlediler.';}],
['tar','O',function(x){return x.el&&x.el.g===2;},function(x){return x.eln+' iki golle geceyi aldı. Golcü dediğin yarım pozisyondan gol çıkarır, izledik.';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.el.a>0;},function(x){return'Bir gol, bir asist. '+x.eln+' bugün takımın motoruydu, ben böyle oyuncuya bayılırım.';}],
['tar','O',function(x){return x.el&&x.el.a>=2;},function(x){return x.eln+' iki gol attırdı. Asist yapanı kimse konuşmaz ama ben konuşurum: adam servis yaptı!';}],
['tar','O',function(x){return x.el&&x.el.s==='KL';},function(x){return'Maçın adamı kaleci! '+x.eln+' olmasa skor bambaşka yazılırdı.';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.res===0;},function(x){return x.eln+' golünü attı ama yüzü gülmedi. Golcü bilir, kaybedilen maçta atılan golün tadı yoktur.';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.res===0&&x.at===1&&x.fark<=-2;},function(x){return'Takım dağılırken '+x.eln+' tek başına savaştı. Bu geceden bir tek onun golü kaldı.';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.res===1;},function(x){return x.eln+' attı, takım kazandı. Forvetin hafta sonu bundan güzel geçmez!';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.fark===1;},function(x){return'Tek farklı maçta '+x.eln+' golü altın gibi. İşte bu golün parasını veriyorsunuz o çocuğa.';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.res===.5;},function(x){return x.eln+' olmasa bugün o bir puan da yoktu. Vuruşu tertemizdi.';}],
['tar','O',function(x){return x.el&&x.el.r>=8;},function(x){return x.eln+' bugün başka bir seviyedeydi. Dokunduğu top iş yaptı, izlemesi keyifti.';}],
['tar','O',function(x){return x.el&&x.el.g===1&&x.res>0;},function(x){return x.eln+' golünü attı, sahada pırıl pırıldı. Morali yerinde, daha da atar.';}],
['tar','O',function(x){return x.el&&x.res===0;},function(x){return'Kötü gecede kafası dik kalan bir isim vardı: '+x.eln+'. Diğerleri ona baksın.';}],
['tar','O',function(x){return x.el&&x.res===1;},function(x){return x.eln+' için ayrı bir alkış. Koştu, bastı, oynattı. Tribün bunları görür.';}],
['tar','O',function(x){return x.el;},function(x){return'Benim gözüm '+x.eln+' üstündeydi. Gösterişsiz ama maçın en doğru oynayan ismi.';}],
['tar','O',function(x){return x.ko&&x.ko.r<5.2;},function(x){return x.kon+' bugün kayıptı. Olur, ben de böyle günler yaşadım. Yarın kafayı kaldırıp çalışacak.';}],
['tar','O',function(x){return x.kac;},function(x){return'Penaltı kaçınca o ayak ağırlaşır, bilirim. Sahip çıksınlar çocuğa, bir sonrakini o atsın.';}],
['tar','O',function(x){return x.at===0;},function(x){return'Santrfora top gelmiyor ki! Ceza sahasında kaç kere buluştular? Forvetin suçu yok.';}],
['tar','O',function(x){return x.gec;},function(x){return x.gec+'. dakikada gelen o gol var ya, futbolu bunun için seviyoruz işte!';}],
['cev','H',function(x){return x.res===1&&x.guc<-4;},function(x){return x.h+' bugün rakibinden daha iyi hocaydı. Kendinden güçlü takımı yendi, hakkını verelim.';}],
['cev','H',function(x){return x.res===1&&x.guc>6;},function(x){return x.h+' için kolay geceydi. Bu kadroyla kazanmak görev, marifet değil. Asıl sınav büyük maçta.';}],
['cev','H',function(x){return x.res===0&&x.guc>4;},function(x){return x.h+' bu yenilginin hesabını verecek. Bu kadroyla kaybedersen önce aynaya bakarsın.';}],
['cev','H',function(x){return x.res===0&&x.bc<30;},function(x){return'Açık konuşayım, '+x.h+' için ip inceldi. Yönetim sabırlı gözüküyor ama o sabır biter.';}],
['cev','H',function(x){return x.res===0&&x.deg===0;},function(x){return'Kaybediyorsun ve kulübede oturan kimseyi oyuna sokmuyorsun! '+x.h+' neyi bekledi, ben anlamadım.';}],
['cev','H',function(x){return x.ser>=4;},function(x){return'Son beş maçta '+x.ser+' galibiyet. '+x.h+' bu takıma karakter kattı, lafım yok.';}],
['cev','H',function(x){return x.mag>=3;},function(x){return'Son beş maçta '+x.mag+' mağlubiyet. '+x.h+' soyunma odasını kaybetmesin, tehlike çanları çalıyor.';}],
['cev','H',function(x){return x.res===1;},function(x){return x.h+' takımını iyi hazırlamış. Sahada ne yapacağını bilen on bir adam gördüm.';}],
['cev','H',function(x){return x.res===0;},function(x){return x.h+' kenarda çok sakin kaldı. Takım düşerken hoca ayağa kalkar, bağırır, dokunur.';}],
['cev','H',function(x){return x.res===.5;},function(x){return x.h+' riski sevmedi, beraberliğe razı oldu. Seyirci razı mı, orası ayrı.';}],
['nur','H',function(x){return x.men>=3&&x.res===1;},function(x){return x.diz+' dizilişi ve ofansif anlayış karşılığını verdi. '+x.h+' öne çıkmaktan çekinmedi.';}],
['nur','H',function(x){return x.men>=3&&x.yed>=2;},function(x){return x.h+' hücumu düşünürken arkayı unuttu. Bu kadar ofansif oynayınca '+x.yed+' gol yemek sürpriz değil.';}],
['nur','H',function(x){return x.men<=1&&x.res>0;},function(x){return x.h+' savunma ağırlıklı planla rakibi durdurdu. Göze hoş gelmeyebilir ama disiplinliydi.';}],
['nur','H',function(x){return x.men<=1&&x.res===0;},function(x){return'Defansif plan sonuç vermedi. '+x.h+' geriye düşünce anlayışı değiştirmekte geç kaldı.';}],
['nur','H',function(x){return x.pr>=2&&x.en<62;},function(x){return'Yüksek pres takımı yordu, son bölümde enerji ortalaması yüzde '+x.en+' seviyesine düştü. '+x.h+' rotasyonu düşünmeli.';}],
['nur','H',function(x){return x.yg;},function(x){return'Yedekten giren '+x.yg+' gol attı. '+x.h+' için puan hanesine yazılacak bir hamle.';}],
['nur','H',function(x){return x.deg>=4;},function(x){return x.deg+' değişiklik yaptı, kulübeyi iyi kullandı. '+x.h+' oyunu okumaya çalışan bir hoca.';}],
['nur','H',function(x){return x.don;},function(x){return'Geriden gelip çevirmek tesadüf olmaz. '+x.h+' maç içinde doğru ayarı buldu.';}],
['nur','H',function(x){return x.res===0;},function(x){return x.diz+' bugün orta sahada eksik kaldı. '+x.h+' bir sonraki maçta orayı kalabalıklaştırmalı.';}],
['nur','H',function(){return true;},function(x){return x.h+' '+x.diz+' ile sahaya çıktı, plan sade ve anlaşılırdı. Üstüne koyacak yeri var.';}],
['tar','H',function(x){return x.res===1;},function(x){return'Oyuncular '+x.h+' için koşuyor, bu tribünden bile belli. Bir takımda önce o olacak.';}],
['tar','H',function(x){return x.res===0;},function(x){return'Ben '+x.h+' yerinde olsam soyunma odasında bağırmam. Omuzlarına dokunur, haftaya bakarız derim.';}],
['tar','H',function(){return true;},function(x){return x.h+' forvetlere biraz daha özgürlük versin. Golcü zincire vurulmaz!';}],
['nur','M',function(x){return x.res===1&&x.fark===1;},function(x){return'Tek farklı galibiyetlerde ayrıntı konuşur. '+x.b+' '+x.s1+' şutundan '+x.so+' tanesini kaleye buldurdu, fark orada.';}],
['nur','M',function(x){return x.res===1&&x.fark>=2;},function(x){return'İki takım arasındaki mesafe sahaya yansıdı. Gol beklentisi '+x.xa+' karşısında '+x.xb+', skor da bunun üstüne kuruldu.';}],
['nur','M',function(x){return x.res===1;},function(x){return x.b+' savunmadan çıkarken acele etmedi, doğru anda hızlandı. '+x.s1+' şutun çoğu bu geçişlerden geldi.';}],
['nur','M',function(x){return x.res===0;},function(x){return'Gol beklentisi '+x.xa+', yani '+x.b+' ceza sahasına yeterince giremedi. Yenilginin adresi burası.';}],
['nur','M',function(x){return x.res===0&&x.fark===-1;},function(x){return'Maç bir pozisyonla döndü. '+x.r+' kendi pozisyonunu gole çevirdi, '+x.b+' çeviremedi.';}],
['nur','M',function(x){return x.res===0&&x.fark<=-2;},function(x){return x.b+' savunma hattı ile orta saha arasında büyük boşluk bıraktı. '+x.r+' o boşlukta '+x.s2+' şut buldu.';}],
['nur','M',function(x){return x.res===.5;},function(x){return'Şutlar '+x.s1+' ve '+x.s2+'. İki takım da rakibini okumuş, kilidi açacak fikir ise çıkmadı.';}],
['cev','M',function(x){return x.res===1&&x.fark===1;},function(x){return'Son düdüğe kadar tırnak yedirttiler. Ama olsun, zor maç kazanan takım büyük takımdır.';}],
['cev','M',function(x){return x.res===1;},function(x){return'Forma ıslandı mı, ıslandı. '+x.b+' bugün hakkıyla kazandı, fazla kurcalamayalım.';}],
['cev','M',function(x){return x.res===1&&x.fark>=2;},function(x){return x.r+' daha tünelden çıkarken kaybetmişti. Göz göze geldiler ve bitti.';}],
['cev','M',function(x){return x.res===0;},function(x){return'Bahane istemiyorum. Hakem, zemin, rüzgâr, hepsi hikâye. '+x.r+' daha iyiydi, nokta.';}],
['cev','M',function(x){return x.res===0&&x.yed>=2;},function(x){return x.yed+' gol yiyen savunmaya ben ne diyeyim? Adam adama bak kardeşim, topa değil.';}],
['cev','M',function(x){return x.res===.5;},function(x){return'Ne sevindim ne üzüldüm. Çay demlenmiş ama şekeri unutulmuş gibi bir maç.';}],
['cev','M',function(x){return x.res===.5&&x.at>=2;},function(x){return'Goller güzel de savunma nerede? İki taraf da kapıyı açık bırakmış.';}],
['cev','H',function(x){return x.res===.5;},function(x){return x.h+' son bölümde kilidi açacak bir hamle yapmalıydı. Kulübede oturup saate bakmakla olmaz.';}],
['cev','H',function(x){return x.res===.5;},function(x){return'Ne kızarım ne överim. '+x.h+' takımı ayakta tuttu ama kazandıran dokunuş gelmedi.';}],
['cev','H',function(x){return x.res===1;},function(x){return'Kazandığın gün konuşmak kolay. Yine de '+x.h+' doğru oyuncuları doğru yere koymuş, söylerim.';}],
['cev','H',function(x){return x.res===1&&x.fark>=2;},function(x){return x.h+' bu akşam rahat uyur. Rakibi iyi çalışmış, açığını bulmuş, oradan vurmuş.';}],
['cev','H',function(x){return x.res===0;},function(x){return'Yarın sabah ilk iş '+x.h+' bu maçı oyunculara baştan izletsin. Hem de iki kere.';}],
['cev','H',function(x){return x.res===0&&x.fark<=-2;},function(x){return'Devre arasında ne konuşuldu merak ediyorum. '+x.h+' takımı ayağa kaldıramadı.';}],
['nur','H',function(x){return x.res===1&&x.tp>=55;},function(x){return x.h+' topu isteyen bir takım kurmuş. '+x.diz+' bunun için uygun, pas açıları hep açıktı.';}],
['nur','H',function(x){return x.res===1;},function(x){return x.diz+' dizilişinde görev paylaşımı netti. '+x.h+' ev ödevini yapmış.';}],
['nur','H',function(x){return x.res===0;},function(x){return'Rakip '+x.diz+' düzenini çabuk çözdü. '+x.h+' için ikinci bir plan şart.';}],
['nur','H',function(x){return x.res===0&&x.guc<-4;},function(x){return'Kadro farkını unutmayalım. '+x.h+' bu maçtan puan çıkarsaydı sürpriz derdik.';}],
['nur','H',function(x){return x.res===.5;},function(x){return x.h+' riski ölçülü aldı. '+x.diz+' dengeyi korudu ama son paslarda destek az kaldı.';}],
['nur','H',function(x){return x.pr>=2;},function(x){return'Önde baskı fikri cesur. '+x.h+' bunu her maç oynatmak istiyorsa kadroyu döndürmek zorunda.';}],
['nur','H',function(x){return x.deg<=1;},function(x){return x.h+(x.deg?' sadece bir':' hiç')+' değişiklik yap'+(x.deg?'tı':'madı')+'. On bire güveniyor, ama uzun sezonda o enerji hep kalmaz.';}],
['tar','H',function(x){return x.res===1&&x.at>=3;},function(x){return x.at+' gol attıran hocaya ben laf söyletmem! '+x.h+' hücumcuya güveniyor.';}],
['tar','H',function(x){return x.res===.5;},function(x){return x.h+' bir forvet daha atsaydı ne olurdu? Bence kazanırdı. Ben hep hücumcuyu seçerim.';}]];
function baglam(m,me){var k=m.sd[0].user?0:1,s=m.sd[k],o=m.sd[1-k],g=m.g[k],y=m.g[1-k],pk=m.pkr?(m.pkr[k]>m.pkr[1-k]?1:0):null,res=pk!=null?pk:g>y?1:g===y?.5:0,al=s.on.concat(s.off),v=function(n){return n.toFixed(1).replace('.',',');},en=s.on.filter(function(q){return q.s!=='KL';});
 var el=al.slice().sort(function(a,b){return(b.r+b.g*.3)-(a.r+a.g*.3);})[0],ko=al.filter(function(q){return(q.out||m.min)-(q.in||0)>40;}).sort(function(a,b){return a.r-b.r;})[0],sc=[0,0],don=false,gec=0,ger=false;
 m.ev.forEach(function(e){if(e.t==='gol'){sc[e.k]++;if(sc[k]<sc[1-k])ger=true;if(e.k===k&&e.m>=84)gec=e.m;}});if(ger&&res===1)don=true;var yg=al.find(function(q){return q.in>1&&q.g>0;}),lf=(s.c.lf||[]).slice(-4).concat(res===1?'G':res===0?'M':'B'),tur=null,d=ENG.derby(m.f.h,m.f.a);
 if(m.f.ko&&m.f.leg!==1){var ag=m.agg();tur=pk!=null?pk:ag[k]>ag[1-k]?1:0;}
 return{tur:tur,kup:!!m.f.ko,fin:/final$/i.test(ENG.roundName(m.f))&&!/yarı|çeyrek/i.test(ENG.roundName(m.f)),pen:!!m.pkr,b:s.c.n,r:o.c.n,h:/^hoca$/i.test(me.n)?'Hoca':me.n+' Hoca',sk:m.g.join('-'),res:res,fark:g-y,at:g,yed:y,xa:v(s.xg),xb:v(o.xg),xf:s.xg-o.xg,s1:s.sh,s2:o.sh,so:s.so,tp:k?100-m.poss():m.poss(),kir1:s.rc,kir2:o.rc,guc:s.c.str-o.c.str,der:d&&d.n,el:el,eln:el&&ENG.sn(el.p),ko:ko,kon:ko&&ENG.sn(ko.p),kac:m.ev.some(function(e){return e.t==='kac'&&e.k===k;}),gec:res>0?gec:0,bc:me.bc,deg:s.subs,ser:lf.filter(function(z){return z==='G';}).length,mag:lf.filter(function(z){return z==='M';}).length,men:s.men,pr:s.pr,diz:s.f,en:Math.round(en.reduce(function(a,q){return a+q.e;},0)/Math.max(1,en.length)),yg:yg&&ENG.sn(yg.p),don:don};}
function uret(m,me,cc){var x=baglam(m,me),K=kadro(cc),son=me.yg=me.yg||[],out=[];function sec(kim,tur){var U=[];L.forEach(function(t,i){if(t[0]===kim&&t[1]===tur&&t[2](x)&&!(x.kup&&/ puan/.test(t[3](x)))&&!(x.el&&ENG.LINE[x.el.s]<3&&/Golcü dediğin|Golcü bilir|Forvetin hafta/.test(t[3](x))))U.push(i);});if(!U.length)return;var taze=U.filter(function(i){return son.indexOf(i)<0;}),i;if(taze.length){var r=Math.random();i=x.tur!=null?taze[0]:taze[Math.min(taze.length-1,r<.42?0:r<.68?1:r<.86?2:3)];}else i=U.slice().sort(function(a,b){return son.lastIndexOf(a)-son.lastIndexOf(b);})[0];son.push(i);out.push({k:kim,t:L[i][3](x),h:tur==='H'});}
 sec('nur','M');sec('cev','M');sec('tar','O');sec('cev','H');sec(Math.random()<.68?'nur':'tar','H');while(son.length>45)son.shift();
 var b=5.6+(x.res-.5)*3+Math.max(-1.2,Math.min(1.2,x.xf*.55))-(x.res===1?1:-1)*Math.max(-1,Math.min(1,x.guc*.07))*(x.res===.5?.6:1)+(x.don?.5:0)+Math.max(-1,Math.min(1,x.fark*.2)),nt={};['nur','cev','tar'].forEach(function(k){nt[k]=Math.round(Math.max(1,Math.min(10,b+(k==='cev'?-.6:k==='tar'?.4:0)+(Math.random()-.5)))*2)/2;});
 return{K:K,L:out,n:nt,o:((nt.nur+nt.cev+nt.tar)/3)};}
return{uret:uret,yuz:yuz,baglam:baglam,say:L.length};})();

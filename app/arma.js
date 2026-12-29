"use strict";
/* Özgün kulüp armaları: kulüp renkleri + şehirden esinlenen genel semboller. Gerçek logoların çizimi değildir. */
var ARMA=(function(){
var SM={
top:'<circle cx="0" cy="0" r="9"/>',
kule:'<path d="M-4 9V-3H-6V-6H-1.2L0-11 1.2-6H6V-3H4V9H1.4V4H-1.4V9Z"/>',
kale:'<path d="M-9 9V-7H-6V-4H-3V-7H3V-4H6V-7H9V9H2.6V4A2.6 2.6 0 0 0-2.6 4V9Z"/>',
fener:'<path d="M-3.6 9L-2-4H2L3.6 9ZM-3-5.2V-8H3V-5.2ZM0-11L3-8.8H-3ZM4.4-8.2L10-10.4V-4.6L4.4-6ZM-4.4-8.2L-10-10.4V-4.6L-4.4-6Z"/>',
dag:'<path d="M-11 8L-3.4-6 0 0 3.4-9 11 8Z"/>',
dalga:'<path d="M-10-3Q-7.5-8-5-3T0-3 5-3 10-3V0Q7.5 5 5 0T0 0-5 0-10 0ZM-10 4Q-7.5-1-5 4T0 4 5 4 10 4V7Q7.5 12 5 7T0 7-5 7-10 7Z"/>',
capa:'<path d="M-1.4-4.6A3 3 0 1 1 1.4-4.6V-2.6H5V0H1.4V6.6Q5.6 6 6.4 2.4L4.4 3.2 7.6-1.4 9.8 3.4 8.4 3Q7 9.4 0 9.8-7 9.4-8.4 3L-9.8 3.4-7.6-1.4-4.4 3.2-6.4 2.4Q-5.6 6-1.4 6.6V0H-5V-2.6H-1.4ZM0-8.9A1.4 1.4 0 1 0 0-6.1 1.4 1.4 0 0 0 0-8.9Z"/>',
gunes:(function(){var s='<circle r="4.6"/>';for(var i=0;i<12;i++)s+='<path d="M-1.3-6L0-10.6 1.3-6Z" transform="rotate('+i*30+')"/>';return s;})(),
cark:(function(){var s='<path fill-rule="evenodd" d="M0-7A7 7 0 1 0 0 7 7 7 0 0 0 0-7ZM0-3A3 3 0 1 1 0 3 3 3 0 0 1 0-3Z"/>';for(var i=0;i<8;i++)s+='<rect x="-1.9" y="-10" width="3.8" height="4.4" transform="rotate('+i*45+')"/>';return s;})(),
kopru:'<path d="M-11 3H11V6H7.6V9H5V6H-5V9H-7.6V6H-11ZM-6.8 2V-8H-4.6V-4Q0 1 4.6-4V-8H6.8V2H5.6V-1.4Q0 3.4-5.6-1.4V2ZM-7.8-3V2H-11Q-8.8 0-7.8-3ZM7.8-3V2H11Q8.8 0 7.8-3Z"/>',
agac:'<path d="M0-11L5.4-4H3L7 1H4.2L8.4 6H1.5V10H-1.5V6H-8.4L-4.2 1H-7L-3-4H-5.4Z"/>',
cinar:'<path d="M-1.4 10V4.4A5 5 0 0 1-7.6-.4 4.6 4.6 0 0 1-4.8-6.6 5 5 0 0 1 4.8-6.6 4.6 4.6 0 0 1 7.6-.4 5 5 0 0 1 1.4 4.4V10Z"/>',
can:'<path d="M0-10A1.6 1.6 0 0 1 1.5-7.6Q6-6.2 6-1 6 3.6 9 6H-9Q-6 3.6-6-1-6-6.2-1.5-7.6A1.6 1.6 0 0 1 0-10ZM-2.4 7H2.4A2.4 2.4 0 0 1-2.4 7Z"/>',
anahtar:'<path fill-rule="evenodd" d="M0-10A4.6 4.6 0 0 1 1.5-1.1V10H-1.5V8H-5V5.4H-1.5V4H-4V1.4H-1.5V-1.1A4.6 4.6 0 0 1 0-10ZM0-7.4A2 2 0 1 0 0-3.4 2 2 0 0 0 0-7.4Z"/>',
kitap:'<path d="M-.8-5Q-5-8-10-6.6V6Q-5 4.6-.8 7.6ZM.8-5Q5-8 10-6.6V6Q5 4.6.8 7.6Z"/>',
mesale:'<path d="M0-11Q5-6 3.4-2.4H-3.4Q-5-6-1.6-7.4-1-9 0-11ZM-4.6-1.4H4.6L3.6 1.6H1.8L1 10H-1L-1.8 1.6H-3.6Z"/>',
yaprak:'<path d="M0-11Q9-4 6 3 4 7 .9 7.4V11H-.9V7.4Q-4 7-6 3-9-4 0-11ZM-.5-5V5H.5V-5Z" fill-rule="evenodd"/>',
degirmen:'<path d="M-3.4 10L-2-2H2L3.4 10Z"/><g transform="translate(0 -3) rotate(20)"><path d="M-1-1H1L3.4-9H.4ZM1-1V1L9 3.4V.4ZM1 1H-1L-3.4 9H-.4ZM-1 1V-1L-9-3.4V-.4Z"/></g>',
basak:'<path d="M-.8 11V-3H.8V11ZM0-11Q2.4-8.4 0-5.4-2.4-8.4 0-11ZM1-2Q1.2-6 5.4-6.8 5.4-2.8 1-2ZM-1-2Q-1.2-6-5.4-6.8-5.4-2.8-1-2ZM1 2.4Q1.2-1.6 5.4-2.4 5.4 1.6 1 2.4ZM-1 2.4Q-1.2-1.6-5.4-2.4-5.4 1.6-1 2.4ZM1 6.8Q1.2 2.8 5.4 2 5.4 6 1 6.8ZM-1 6.8Q-1.2 2.8-5.4 2-5.4 6-1 6.8Z"/>',
gemi:'<path d="M-10 3H10L7 8.6H-7ZM-1 1.8H-7.4L-1-9.6ZM.6 1.8V-7L6.8 1.8Z"/>',
kubbe:'<path d="M0-11L.9-8.4Q7.4-6 7.4 0H-7.4Q-7.4-6-.9-8.4ZM-9 1H9V3.4H-9ZM-7.6 4.4H-4.6V10H-7.6ZM-1.5 4.4H1.5V10H-1.5ZM4.6 4.4H7.6V10H4.6Z"/>',
uzum:'<circle cx="-4.4" cy="-2" r="2.4"/><circle cy="-2" r="2.4"/><circle cx="4.4" cy="-2" r="2.4"/><circle cx="-2.2" cy="2" r="2.4"/><circle cx="2.2" cy="2" r="2.4"/><circle cy="6" r="2.4"/><path d="M-.7-5V-10H.7V-7.6Q4-10.6 7-8 4-4.6.7-6V-5Z"/>',
palmiye:'<path d="M-1.2 10Q.4 3-.6-3Q-5-3.6-8 0-8-6-2-5.8-6-9-9-7.6-5.6-11.6 0-7.4 5.6-11.6 9-7.6 6-9 2-5.8 8-6 8 0 5-3.6 1-3 2 3 2 10Z"/>',
balik:'<path fill-rule="evenodd" d="M-9-5L-4.6-1.4Q0-6 5-4.4 8.6-3 10 0 8.6 3 5 4.4 0 6-4.6 1.4L-9 5-7.4 0ZM6-1.6A1.1 1.1 0 1 0 6 .6 1.1 1.1 0 0 0 6-1.6Z"/>',
yildiz:'<path d="M0-10.5L2.6-3.6 10-3.2 4.2 1.4 6.2 8.5 0 4.5-6.2 8.5-4.2 1.4-10-3.2-2.6-3.6Z"/>'};
var SEC={Galatasaray:'kule','Fenerbahçe':'fener','Beşiktaş':'kopru',Trabzonspor:'dalga',Bursaspor:'dag','Başakşehir':'cark',Kayserispor:'dag',Konyaspor:'basak',Samsunspor:'gemi','Göztepe':'gunes',Kocaelispor:'cark',Alanyaspor:'kale',Antalyaspor:'palmiye',Rizespor:'dag','Gaziantep FK':'kale','Eyüpspor':'kubbe','Kasımpaşa':'capa','Gençlerbirliği':'kitap','Erzurumspor FK':'dag',Amedspor:'kale','Çorum FK':'basak',Sivasspor:'anahtar','Fatih Karagümrük':'gemi','Bodrum FK':'degirmen',Boluspor:'agac',Vanspor:'dalga','Iğdır FK':'dag','Manisa FK':'uzum','Mardin 1969':'kubbe','Muğlaspor':'agac','Sarıyer':'balik',Pendikspor:'capa','İstanbulspor':'kopru','Keçiörengücü':'kule','Ümraniyespor':'cinar','Bandırmaspor':'dalga','Batman Petrolspor':'mesale','Esenler Erokspor':'can',
Arsenal:'can',Liverpool:'capa','Manchester United':'cark','Manchester City':'kopru',Chelsea:'kitap',Tottenham:'kule',Newcastle:'kopru',Everton:'gemi','West Ham':'gemi','Aston Villa':'cark','Leeds United':'can',Wolves:'cark',
Barcelona:'gunes','Real Madrid':'cinar','Atlético Madrid':'dag',Sevilla:'kopru','Real Betis':'gunes',Valencia:'palmiye','Athletic Club':'cark','Real Sociedad':'dalga',
Juventus:'dag',Inter:'kubbe',Milan:'cinar',Roma:'kubbe',Napoli:'dag',Lazio:'basak',Fiorentina:'kubbe',Atalanta:'dag',
'Bayern Münih':'dag','Borussia Dortmund':'cark','Bayer Leverkusen':'kopru',Hamburg:'capa','Schalke 04':'mesale','Werder Bremen':'gemi',
'Paris Saint-Germain':'kopru',Marsilya:'gemi',Lyon:'kopru',Monaco:'dalga',Benfica:'gemi',Porto:'kopru','Sporting CP':'fener',Ajax:'degirmen',PSV:'cark',Feyenoord:'capa','Club Brugge':'can',Anderlecht:'kitap',Celtic:'gunes'};
var KOD={PSV:'EIN',AEK:'ATI',LASK:'LIN',AGF:'AAR',OFI:'GIR',NEC:'NIJ',KuPS:'KUO',AZ:'ALK','Paris FC':'PRS','CSKA Sofya':'SOF','1. FC Köln':'KOL','Real Madrid':'MAD','Real Sociedad':'SOC','Real Sociedad B':'SOB','Real Betis':'BET','Real Oviedo':'OVI','Real Valladolid':'VLD','Manchester City':'MCI','Manchester United':'MUN','FC Andorra':'AND','FC St. Pauli':'STP','1. FC Magdeburg':'MAG','1. FC Nürnberg':'NÜR','RB Leipzig':'LEI','Le Havre':'HAV','Le Mans':'LMA','La Louvière':'LOU','OH Leuven':'LEU','VfL Bochum':'BOC','VfL Osnabrück':'OSN','PEC Zwolle':'ZWO','ADO Den Haag':'LAH','OH Leuven':'LEU','SK Beveren':'BEV',QPR:'QPR_','Red Star':'STO','Gaziantep FK':'GAZ'};
var HAV=['dag','dalga','gunes','cark','kopru','agac','can','anahtar','kitap','mesale','cinar','degirmen','basak','yildiz','kubbe'];
var SK=['M32 3L58 9V32Q58 52 32 65 6 52 6 32V9Z','M8 6H56V36Q56 55 32 65 8 55 8 36Z','M32 3A31 31 0 1 1 31.9 3Z','M32 3Q44 11 58 8 62 40 32 65 2 40 6 8 20 11 32 3Z','M10 5H54L60 14V38Q56 56 32 65 8 56 4 38V14Z','M32 3L60 19V49L32 65 4 49V19Z','M7 10Q20 10 32 3 44 10 57 10V35Q57 54 32 65 7 54 7 35Z'];
function hs(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function lm(h){return(parseInt(h.slice(1,3),16)*.299+parseInt(h.slice(3,5),16)*.587+parseInt(h.slice(5,7),16)*.114)/255;}
function uz(a,b){var s=0;for(var i=1;i<7;i+=2)s+=Math.abs(parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16));return s;}
function kod(n,tr){var k=KOD[n];if(k)return k.replace('_','');var w=n.replace(/^(1\. FC|FC|Al|SK|VfL|Real|Olympique) /,'').replace(/[^\p{L} ]/gu,'').split(' ');return w[0].slice(0,3)[tr?'toLocaleUpperCase':'toUpperCase']('tr');}
var n=0,cache={};
function ciz(ad,kit,w,tr){var anh=ad+kit.join()+(w<30?'k':'b'),x=cache[anh];if(!x){var h=hs(ad),a=kit[0],b=uz(kit[0],kit[1])<90?(lm(a)>.5?'#1a2b24':'#f4f6ef'):kit[1],p=kit[2],yol=SK[h%SK.length],yv=yol===SK[2],kucuk=w<30;
  var sm=(SEC[ad]||HAV[(h>>>5)%HAV.length]).replace('_','');if(!SM[sm])sm='cinar';
  var al='';if(p==='c')al='<path fill="'+b+'" d="M13 0H21V70H13ZM28 0H36V70H28ZM43 0H51V70H43Z"/>';else if(p==='y')al='<path fill="'+b+'" d="M32 0H64V70H32Z"/>';else if(p==='h')al='<path fill="'+b+'" d="M0 12H64V21H0ZM0 30H64V39H0ZM0 48H64V57H0Z"/>';
  else al=['<path fill="'+b+'" d="M0 0H64V17H0Z"/>','<path fill="'+b+'" d="M0 70V46L32 26 64 46V70Z"/>','<path fill="'+b+'" d="M0 0H20L64 52V70H48L0 14Z"/>','<path fill="'+b+'" d="M32 0H64V34H0V70H32Z"/>','<path fill="'+b+'" d="M0 0H9V70H0ZM55 0H64V70H55Z"/>'][(h>>>9)%5];
  var koyu=lm(a)<lm(b)?a:b,acik=koyu===a?b:a;if(lm(acik)-lm(koyu)<.22)acik=lm(koyu)>.45?'#13241c':'#f4f6ef';
  var ters=(h>>>13)%2,zd=ters?acik:koyu,zs=ters?koyu:acik;if(Math.abs(lm(zd)-lm(zs))<.4)zs=lm(zd)>.5?'#13241c':'#f4f6ef';var ic=!kucuk&&(h>>>16)%5<2,cy=kucuk?34:yv?29:29,r=kucuk?19:16.5;
  x='<clipPath id="@"><path d="'+yol+'"/></clipPath><g clip-path="url(#@)"><path fill="'+a+'" d="M0 0H64V70H0Z"/>'+al+(kucuk||ic?'':'<path fill="'+zd+'" d="M0 47.5H64V58H0Z"/><path stroke="'+zs+'" stroke-width="1" d="M0 47.5H64M0 58H64"/>')+(ic?'<path d="'+yol+'" transform="translate(8 8.5) scale(.75)" fill="'+zd+'" stroke="'+zs+'" stroke-width="1.6"/>':'')+'</g>'+(ic?'':'<circle cx="32" cy="'+cy+'" r="'+r+'" fill="'+zd+'" stroke="'+zs+'" stroke-width="1.6"/>')+'<g fill="'+zs+'" transform="translate(32 '+(ic?28:cy)+') scale('+(kucuk?1.42:ic?1.05:1.14)+')">'+SM[sm]+'</g>'+(kucuk?'':'<text x="32" y="'+(ic?48.5:56.3)+'" text-anchor="middle" font-family="SofiaX" font-weight="800" font-size="10.5" letter-spacing="1" fill="'+zs+'">'+kod(ad,tr)+'</text>')+'<path d="'+yol+'" fill="none" stroke="#f4f6ef" stroke-width="'+(kucuk?3.4:2.4)+'"/>';cache[anh]=x;}
 return'<svg class="ar" width="'+w+'" height="'+Math.round(w*1.06)+'" viewBox="0 0 64 68" aria-hidden="true">'+x.replace(/@/g,'a'+(++n))+'</svg>';}
return{ciz:ciz,kod:kod};})();

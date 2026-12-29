/* Kulübe 27 – oyun motoru (arayüzden bağımsız, node ile test edilebilir) */
var ENG=(function(){
"use strict";
var R=Math.random, G=null;
function ri(a,b){return a+Math.floor(R()*(b-a+1));}
function pick(a){return a[Math.floor(R()*a.length)];}
function clamp(x,a,b){return x<a?a:x>b?b:x;}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function gauss(){return (R()+R()+R()+R()-2)/1.15;}
function wpick(arr,w){var s=0,i;for(i=0;i<arr.length;i++)s+=w[i];if(s<=0)return arr[0];var r=R()*s;for(i=0;i<arr.length;i++){r-=w[i];if(r<=0)return arr[i];}return arr[arr.length-1];}

var POS=['KL','SGB','STP','SLB','DOS','MO','OOS','SGK','SLK','SF'];
var POSN={KL:'Kaleci',SGB:'Sağ bek',STP:'Stoper',SLB:'Sol bek',DOS:'Defansif orta saha',MO:'Merkez orta saha',OOS:'Ofansif orta saha',SGK:'Sağ kanat',SLK:'Sol kanat',SF:'Santrfor'};
var POSK={KL:'KL',SGB:'SĞB',STP:'STP',SLB:'SLB',DOS:'DOS',MO:'MO',OOS:'OOS',SGK:'SĞK',SLK:'SLK',SF:'SF'};
var LINE={KL:0,SGB:1,STP:1,SLB:1,DOS:2,MO:2,OOS:2,SGK:3,SLK:3,SF:3};
var FORM={
'4-4-2':[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['SGK',84,46],['MO',61,52],['MO',39,52],['SLK',16,46],['SF',61,20],['SF',39,20]],
'4-3-3':[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['DOS',50,58],['MO',69,47],['MO',31,47],['SGK',82,25],['SLK',18,25],['SF',50,17]],
'4-2-3-1':[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['DOS',63,57],['DOS',37,57],['SGK',82,35],['OOS',50,36],['SLK',18,35],['SF',50,16]],
'4-1-4-1':[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['DOS',50,61],['SGK',84,41],['MO',62,44],['MO',38,44],['SLK',16,41],['SF',50,17]],
'4-3-1-2':[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['DOS',50,60],['MO',71,50],['MO',29,50],['OOS',50,36],['SF',62,18],['SF',38,18]],
'3-5-2':[['KL',50,92.5],['STP',73,74],['STP',50,75],['STP',27,74],['SGK',87,49],['DOS',50,60],['MO',66,47],['MO',34,47],['SLK',13,49],['SF',61,20],['SF',39,20]],
'3-4-3':[['KL',50,92.5],['STP',73,74],['STP',50,75],['STP',27,74],['SGB',87,52],['MO',61,53],['MO',39,53],['SLB',13,52],['SGK',80,25],['SLK',20,25],['SF',50,17]],
'5-3-2':[['KL',50,92.5],['SGB',88,66],['STP',69,74],['STP',50,75],['STP',31,74],['SLB',12,66],['DOS',50,55],['MO',70,48],['MO',30,48],['SF',61,20],['SF',39,20]],
'5-4-1':[['KL',50,92.5],['SGB',88,68],['STP',69,74],['STP',50,75],['STP',31,74],['SLB',12,68],['SGK',82,45],['MO',61,51],['MO',39,51],['SLK',18,45],['SF',50,18]]};
FORM['4-2-4']=[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['MO',62,52],['MO',38,52],['SGK',84,26],['SF',61,18],['SF',39,18],['SLK',16,26]];
FORM['4-2-2-2']=[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['DOS',62,58],['DOS',38,58],['OOS',72,37],['OOS',28,37],['SF',61,18],['SF',39,18]];
FORM['4-4-1-1']=[['KL',50,92.5],['SGB',84,72],['STP',62,77],['STP',38,77],['SLB',16,72],['SGK',84,48],['MO',61,54],['MO',39,54],['SLK',16,48],['OOS',50,34],['SF',50,16]];
FORM['3-4-2-1']=[['KL',50,92.5],['STP',73,74],['STP',50,75],['STP',27,74],['SGB',87,52],['MO',61,54],['MO',39,54],['SLB',13,52],['OOS',69,33],['OOS',31,33],['SF',50,16]];
FORM['3-4-1-2']=[['KL',50,92.5],['STP',73,74],['STP',50,75],['STP',27,74],['SGB',87,52],['MO',61,56],['MO',39,56],['SLB',13,52],['OOS',50,37],['SF',61,18],['SF',39,18]];
FORM['5-2-3']=[['KL',50,92.5],['SGB',88,68],['STP',69,74],['STP',50,75],['STP',31,74],['SLB',12,68],['MO',61,51],['MO',39,51],['SGK',80,25],['SLK',20,25],['SF',50,17]];
var AIF=['4-4-2','4-3-3','4-2-3-1','4-1-4-1','4-3-1-2','3-5-2','3-4-3','5-3-2','5-4-1','4-2-2-2','4-4-1-1','3-4-2-1'];
function slots(t){return t.sl||FORM[t.f];}
function posAt(x,y){if(y>=66)return x<30?'SLB':x>70?'SGB':'STP';if(y>=56)return x<22?'SLB':x>78?'SGB':'DOS';if(y>=43)return x<25?'SLK':x>75?'SGK':'MO';if(y>=30)return x<28?'SLK':x>72?'SGK':'OOS';return x<30?'SLK':x>70?'SGK':'SF';}
function fname(t){if(!t.sl)return t.f;var d=0,m=0,f=0;t.sl.forEach(function(z){if(z[0]==='KL')return;if(LINE[z[0]]===1)d++;else if(z[0]==='SF'||(LINE[z[0]]===3&&z[2]<32))f++;else m++;});return'Özel '+d+'-'+m+'-'+f;}
function bestForm(c){var b=c.tac.f,bs=-1;AIF.concat(['4-2-4','3-4-1-2','5-2-3']).forEach(function(f){var s=0;autoXI(c,f).forEach(function(i,k){if(i!=null)s+=eff(G.P[i],FORM[f][k][0]);});if(s>bs){bs=s;b=f;}});return b;}
function tal1(t,k){return t[k]==null?1:t[k];}
/* forma numaraları */
var NOP={KL:[1,12,25],SGB:[2,22],STP:[4,5,3,15,24],SLB:[3,33],DOS:[6,16],MO:[8,14,20],OOS:[10,21],SGK:[7,17],SLK:[11,27],SF:[9,19,18]};
function nums(c){if(c.nt)return;var u={};(c.em||[]).forEach(function(z){u[z[0]]=1;});var L=c.sq.map(function(i){return G.P[i];}).sort(function(a,b){return b.o-a.o;}),w=[];L.forEach(function(p){if(p.no&&(!u[p.no]||(c.em||[]).some(function(z){return z[0]===p.no&&z[1]===p.n;})))u[p.no]=1;else{p.no=0;w.push(p);}});w.forEach(function(p){var n=(NOP[p.p]||[]).find(function(x){return!u[x];});if(!n){n=13;while(u[n])n++;}p.no=n;u[n]=1;});}
function setNo(c,p,n){n=Math.round(n);if(!(n>=1&&n<=99)||(c.em||[]).some(function(z){return z[0]===n&&z[1]!==p.n;}))return false;var o=c.sq.map(function(i){return G.P[i];}).find(function(q){return q!==p&&q.no===n;});if(o)o.no=p.no;p.no=n;return o||true;}
var W={KL:[0,0,0],STP:[.05,.1,1],SGB:[.3,.35,.75],SLB:[.3,.35,.75],DOS:[.15,.9,.6],MO:[.4,1,.35],OOS:[.75,.7,.1],SGK:[.85,.5,.15],SLK:[.85,.5,.15],SF:[1,.15,.03]};
var REFW=[4.6,4.55,4.7];
var SIMTAB={};
[['SGB','SLB',.92],['SGB','STP',.88],['SLB','STP',.88],['STP','DOS',.88],['DOS','MO',.95],['MO','OOS',.94],['DOS','OOS',.87],['SGK','SLK',.95],['SGK','SGB',.86],['SLK','SLB',.86],['OOS','SGK',.92],['OOS','SLK',.92],['SGK','SF',.91],['SLK','SF',.91],['OOS','SF',.9],['MO','SGK',.86],['MO','SLK',.86],['SGB','DOS',.84],['SLB','DOS',.84]].forEach(function(x){SIMTAB[x[0]+x[1]]=SIMTAB[x[1]+x[0]]=x[2];});
var FSY=Symbol('fit');
function fit(p,s){var t=p[FSY];if(!t||t.p!==p.p||t.a!==p.a){t=p[FSY]={p:p.p,a:p.a};for(var z=0;z<POS.length;z++)t[POS[z]]=fit0(p,POS[z]);}return t[s];}
function fit0(p,s){if(p.p===s)return 1;if(p.p==='KL'||s==='KL')return .35;if(p.a&&p.a.indexOf(s)>=0)return .985;var b=SIMTAB[p.p+s]||.76,i;for(i=0;p.a&&i<p.a.length;i++){var q=(SIMTAB[p.a[i]+s]||0)*.97;if(q>b)b=q;}return b;}
function eff(p,s,e){e=e==null?p.e:e;return p.o*fit(p,s)*(.8+.2*Math.min(1,e/88))*(.962+.07*(p.m/100));}

/* ---- Ligler ---- */
var LG={
TUR:{n:'Türkiye',l:['Süper Lig','1. Lig'],down:3,up:2,po:[3,4,5,6],cup:'Türkiye Kupası',sc:'Süper Kupa',tv:1,wf:1},
ENG:{n:'İngiltere',l:['Premier League','Championship'],down:3,up:2,po:[3,4,5,6],cup:'İngiltere Kupası',sc:'Community Shield',tv:1.6,wf:1.2},
ESP:{n:'İspanya',l:['La Liga','La Liga 2'],down:3,up:2,po:[3,4,5,6],cup:'Kral Kupası',sc:'İspanya Süper Kupası',tv:1.2,wf:1},
ITA:{n:'İtalya',l:['Serie A','Serie B'],down:3,up:2,po:[3,4,5,6],cup:'İtalya Kupası',sc:'İtalya Süper Kupası',tv:1.1,wf:1},
GER:{n:'Almanya',l:['Bundesliga','2. Bundesliga'],down:2,up:2,bar:1,cup:'Almanya Kupası',sc:'Almanya Süper Kupası',tv:1.2,wf:1},
FRA:{n:'Fransa',l:['Ligue 1','Ligue 2'],down:2,up:2,bar:1,cup:'Fransa Kupası',sc:'Fransa Süper Kupası',tv:1,wf:.95},
POR:{n:'Portekiz',l:['Primeira Liga'],cup:'Portekiz Kupası',sc:'Portekiz Süper Kupası',tv:.7,wf:.75},
NED:{n:'Hollanda',l:['Eredivisie'],cup:'Hollanda Kupası',sc:'Hollanda Süper Kupası',tv:.7,wf:.75},
BEL:{n:'Belçika',l:['Pro League'],cup:'Belçika Kupası',sc:'Belçika Süper Kupası',tv:.6,wf:.75},
KSA:{n:'Suudi Arabistan',l:['Suudi Pro Ligi'],cup:'Kral Kupası (S. Arabistan)',sc:'Suudi Süper Kupası',tv:1.2,wf:1.9}};
var EU={UCL:{n:'Şampiyonlar Ligi',k:'ŞL',r:8,win:2.1,draw:.7,base:18,ko:[1,11,12.5,15,18.5,25],w:5,s:85},UEL:{n:'Avrupa Ligi',k:'AL',r:8,win:.45,draw:.15,base:4.3,ko:[.3,1.75,2.5,4.2,7,13],w:3,s:82},UECL:{n:'Konferans Ligi',k:'KL',r:6,win:.4,draw:.13,base:3.1,ko:[.2,.8,1.3,2.5,4,7],w:2,s:84}};
var EUQ={UCL:{ENG:5,ESP:5,ITA:4,GER:4,FRA:3,NED:2,POR:2,TUR:2,BEL:1},UEL:{ENG:2,ESP:2,ITA:2,GER:2,FRA:2,NED:2,POR:2,TUR:2,BEL:2},UECL:{ENG:1,ESP:1,ITA:1,GER:1,FRA:2,NED:2,POR:1,TUR:1,BEL:2}};
var LPW=[5,7,9,11,13,15,22,23], KOW=[[26,27],[29,30],[33,34],[36,37]];
var CUPW=[39,32,25,16,10,3], LAST=85;

/* ---- Tarih ---- */
function slotDate(s,season){var y=season==null?G.season:season,d=new Date(Date.UTC(y,7,15));while(d.getUTCDay()!==6)d.setUTCDate(d.getUTCDate()+1);if(d.getUTCDate()>19)d.setUTCDate(d.getUTCDate()-7);var w=Math.floor(s/2);d.setUTCDate(d.getUTCDate()+7*w-(s%2?0:3));return d;}
var AY=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'],AYU=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function dstr(s,lng,season){var d=slotDate(s,season);return d.getUTCDate()+' '+(lng?AYU:AY)[d.getUTCMonth()]+(lng?' '+d.getUTCFullYear():'');}
var DSY=Symbol('d'),TD=null,TK=-1;
function age(p){var q=p[DSY];if(!q||q.d!==p.d)q=p[DSY]={d:p.d,y:+p.d.slice(0,4),m:+p.d.slice(5,7),g:+p.d.slice(8)};var tk=G.season*1000+G.slot;if(tk!==TK){TK=tk;TD=slotDate(Math.max(0,G.slot));}var y=q.y,m=q.m,dd=q.g,d=TD;var a=d.getUTCFullYear()-y;if(d.getUTCMonth()+1<m||(d.getUTCMonth()+1===m&&d.getUTCDate()<dd))a--;return a;}
function windowOpen(){return G.opts.win==='hep'||G.slot<=8||(G.slot>=40&&G.slot<=48)||G.slot>=LAST;}

/* ---- Değer / maaş (milyon €) ---- */
function value(p){var a=age(p),g=p.p==='KL'?3:0,w=a<=18?.6:a<=20?.55:a<=22?.45:a<=24?.28:a<=26?.12:0;var o=p.o+(Math.max(p.q,p.o)-p.o)*w;var v=.3*Math.exp((o-60)*.2);var b=a-g;v*=b<=28?1:b<=29?.9:b<=30?.78:b<=31?.63:b<=32?.48:b<=33?.35:b<=34?.24:b<=35?.15:.08;return Math.max(.02,v);}
function wageFor(p,cc){var y=.13*Math.exp((p.o-60)*.16)*(p.o>79?1+(p.o-79)*.06:1);return Math.max(.0008,y/52*((LG[cc]||{}).wf||.8));}
function rnd(v){return v>=10?Math.round(v*2)/2:v>=1?Math.round(v*10)/10:Math.round(v*100)/100;}
function money(v){var a=Math.abs(v),s=v<0?'-':'';if(a>=1000)return s+(a/1000).toFixed(2).replace('.',',')+' mr €';if(a>=1)return s+(a>=100?Math.round(a):a.toFixed(1)).toString().replace('.',',')+' mn €';return s+Math.round(a*1000)+' bin €';}

/* ---- Kurulum ---- */
function mkPlayer(q,club,cc){var p={i:G.P.length,n:q[0],p:q[1],a:q[2]||[],t:q[3],d:q[4],o:q[5],q:Math.max(q[5],q[6]),k:q[7],c:club,e:100,m:70,u:q[8],s:st0(),j:0,x:0,yc:0};p.w=wageFor(p,cc)*(.9+R()*.2);G.P.push(p);return p;}
function st0(){return{ap:0,g:0,a:0,lg:0,la:0,y:0,r:0,rt:0,cs:0};}
function randName(nat){var N=DATA.names[nat]||DATA.names[pick(['TUR','ENG','ESP','BRA','FRA'])];return pick(N[0])+' '+pick(N[1]);}
function genPlayer(club,o,ag,pos,nat){var c=G.C[club];pos=pos||wpick(POS,[1.2,1,2.2,1,1.2,1.6,1,1,1,1.7]);nat=nat||(R()<.8?c.cc:pick(['BRA','FRA','ARG','NGA','SEN','ESP','GER','POR','SRB','CRO']));var y=slotDate(Math.max(0,G.slot)).getUTCFullYear()-ag;var T=pos==='KL'?['Refleks','Yer tutma','Çıkış','Penaltı kurtarma']:{1:['Markaj','Top çalma','Hız','Kafa','Güç','Orta'],2:['Pas','Dayanıklılık','Top çalma','Uzaktan şut','Dribling','Duran top'],3:['Bitiricilik','Hız','Dribling','Kafa','Orta','Uzaktan şut']}[LINE[pos]];T=shuffle(T.slice()).slice(0,2);var pot=clamp(o+ri(4,Math.max(5,26-(ag-16)*3))+Math.round(gauss()*5),o,94);
 return mkPlayer([randName(nat),pos,[],nat,y+'-'+('0'+ri(1,7)).slice(-2)+'-'+('0'+ri(1,28)).slice(-2),o,pot,T,G.season+ri(2,4)],club,c.cc);}

function newGame(o){
 G={v:1,season:2026,slot:0,P:[],C:[],comps:{},fx:[],news:[],nid:1,opts:{diff:o.diff||1,win:o.win||'pencere'},hist:[],offers:[],rec:{},data:DATA.date};
 DATA.clubs.forEach(function(d){
  var c={i:d[0],n:d[1],cc:d[2],dv:d[3],kit:d[4],st:d[5],cap:d[6],co:d[7],str:d[8],sq:[],tr:0,lf:[]};G.C.push(c);
  var L=d[10];
  if(!L.length){for(var i=0;i<24;i++){var pp=['KL','KL','SGB','SGB','STP','STP','STP','STP','SLB','SLB','DOS','DOS','MO','MO','MO','OOS','OOS','SGK','SGK','SLK','SLK','SF','SF','SF'][i];c.sq.push(genPlayer(c.i,Math.round(c.str)+ri(-5,2),ri(19,32),pp).i);}}
  else L.forEach(function(q){c.sq.push(mkPlayer(q,c.i,c.cc).i);});
 });
 G.C.forEach(function(c){fillSquad(c,21);initClub(c);});
 G.euQ=JSON.parse(JSON.stringify(DATA.euro));
 G.me={n:o.name||'Hoca',nat:'TUR',c:null,rep:20,bc:60,fc:60,car:[],tro:[],w:0,d:0,l:0,gf:0,ga:0,app:0};
 if(o.club!=null)takeClub(o.club,true);
 ntInit();G.me.tlk=[];G.me.der={};G.me.kut=[];G.me.yzs=1;startSeason();
 return G;}
function initClub(c){strength(c);c.rep=clamp(Math.round((c.str-54)*3),4,99);
 var wb=wageBill(c);c.inc=wb*1.0+.0035*Math.pow(c.rep/10,2.1)*.35;c.cash=rnd(Math.pow(c.rep/100,3.1)*170*(c.cc==='KSA'?1.6:1)+1.2);
 c.tp=Math.round(8+c.rep*.55*((c.cc==='TUR'||c.cc==='POR')?.6:1));c.yl=clamp(Math.round(c.rep/22)+1,1,5);c.loan=0;c.spn=null;c.build=null;c.tac=aiTactic(c);}
function wageBill(c){var s=0;c.sq.forEach(function(i){s+=G.P[i].w;});return s;}
function strength(c){var a=c.sq.map(function(i){return G.P[i].o;}).sort(function(x,y){return y-x;}).slice(0,16);c.str=a.length?a.reduce(function(x,y){return x+y;},0)/a.length:55;return c.str;}
function fillSquad(c,n){var need={KL:2,STP:3,SGB:1,SLB:1,MO:3,SF:2,SGK:1,SLK:1},cnt={};c.sq.forEach(function(i){var x=G.P[i].p;if(x==='DOS'||x==='OOS')x='MO';cnt[x]=(cnt[x]||0)+1;});var b=c.str||60;
 Object.keys(need).forEach(function(k){while((cnt[k]||0)<need[k]){c.sq.push(genPlayer(c.i,Math.round(b)-ri(5,10),ri(17,21),k).i);cnt[k]=(cnt[k]||0)+1;}});
 while(c.sq.length<n)c.sq.push(genPlayer(c.i,Math.round(b)-ri(6,11),ri(17,20)).i);}
function aiTactic(c){var best='4-4-2',bs=-1;AIF.forEach(function(f){var x=autoXI(c,f,true),s=0;x.forEach(function(i,k){if(i!=null)s+=G.P[i].o*fit(G.P[i],FORM[f][k][0]);});s+=R()*4-(f[0]==='5'?6:0)-(f[0]==='3'?3:0);if(s>bs){bs=s;best=f;}});return{f:best,men:2,pr:1,ch:0,tm:1,ln:1,ps:1,sr:1,sl:null,du:null,xi:null,bn:null,cap:null,fk:null,pk:null,ck:null};}

function takeClub(id,first){var c=G.C[id];G.me.c=id;G.me.bc=first?65:62;G.me.fc=60;G.me.since=G.season;if(first)G.me.rep=clamp(c.rep-8,8,80);
 c.tac=aiTactic(c);autoFill(c);G.offers=[];G.me.aim=null;G.youth=[];G.me.tr={int:1,foc:'genel'};G.me.tlk=[];if(Object.keys(G.comps).length){setAim();mkSponsors();setBudget();}}
function myClub(){return G.me.c==null?null:G.C[G.me.c];}

/* ---- Kadro seçimi ---- */
function avail(p,c){return c&&c.nt?!p.j&&p.c!==-9&&p.c!==-2:!p.j&&!p.x&&p.c>=0;}
function autoXI(c,f,ignore){var S=typeof f==='string'?FORM[f]:f,P=[],B=[],F=[],i,k,n,xi=new Array(11),used,cnt=[0,0,0,0,0,0,0,0,0,0,0],ord=[0,1,2,3,4,5,6,7,8,9,10];
 for(i=0;i<c.sq.length;i++){var p=G.P[c.sq[i]];if(ignore||avail(p,c)){fit(p,'KL');P.push(p);B.push(p.o*(.8+.2*Math.min(1,p.e/88))*(.962+.07*(p.m/100)));}}
 n=P.length;used=new Uint8Array(n);for(k=0;k<11;k++){var s=S[k][0];F.push(s);for(i=0;i<n;i++)if(P[i][FSY][s]>.95)cnt[k]++;}
 function v(i,k){return B[i]*P[i][FSY][F[k]];}
 ord.sort(function(a,b){return cnt[a]-cnt[b];});ord.forEach(function(k){var b=-1,bs=-1;for(var i=0;i<n;i++)if(!used[i]){var q=v(i,k);if(q>bs){bs=q;b=i;}}if(b>=0)used[b]=1;xi[k]=b;});
 for(var it=0;it<2;it++)for(var a=0;a<11;a++)for(var b=a+1;b<11;b++){if(xi[a]<0||xi[b]<0)continue;if(v(xi[a],b)+v(xi[b],a)>v(xi[a],a)+v(xi[b],b)+.01){var t=xi[a];xi[a]=xi[b];xi[b]=t;}}
 for(var z=0;z<2;z++)for(k=0;k<11;k++){if(xi[k]<0)continue;var m=v(xi[k],k)+.01,y=-1;for(i=0;i<n;i++)if(!used[i]&&v(i,k)>m){m=v(i,k);y=i;}if(y>=0){used[xi[k]]=0;used[y]=1;xi[k]=y;}}
 return xi.map(function(i){return i<0?null:P[i].i;});}
function autoBench(c,xi){var L=c.sq.map(function(i){return G.P[i];}).filter(function(p){return avail(p,c)&&xi.indexOf(p.i)<0;}).sort(function(a,b){return b.o*(.7+.3*b.e/100)-a.o*(.7+.3*a.e/100);});var bn=[],k=L.find(function(p){return p.p==='KL';});if(k)bn.push(k.i);
 var cnt={1:0,2:0,3:0};L.forEach(function(p){if(bn.length>=10||p.p==='KL')return;var l=LINE[p.p];if(cnt[l]>=4)return;cnt[l]++;bn.push(p.i);});return bn;}
function setPieces(c){var t=c.tac,X=t.xi.filter(function(i){return i!=null;}).map(function(i){return G.P[i];});if(!X.length)return;
 function best(fn){return X.slice().sort(function(a,b){return fn(b)-fn(a);})[0].i;}
 var h=function(p,k,b){return p.k.indexOf(k)>=0?b:0;};
 if(X.every(function(p){return p.i!==t.cap;}))t.cap=best(function(p){return p.o+age(p)*.8;});
 if(X.every(function(p){return p.i!==t.pk;}))t.pk=best(function(p){return p.o+LINE[p.p]*4+h(p,'Bitiricilik',5)+h(p,'Duran top',6);});
 if(X.every(function(p){return p.i!==t.fk;}))t.fk=best(function(p){return p.o+(p.p==='KL'?-40:0)+LINE[p.p]*2+h(p,'Duran top',14)+h(p,'Uzaktan şut',5);});
 if(X.every(function(p){return p.i!==t.ck;}))t.ck=best(function(p){return p.o+(p.p==='KL'?-40:0)+h(p,'Orta',10)+h(p,'Duran top',10)+h(p,'Pas',5);});}
function autoFill(c){c.tac.xi=autoXI(c,slots(c.tac));c.tac.bn=autoBench(c,c.tac.xi);setPieces(c);}
/* kullanıcının ilk 11'ini korur, sadece oynayamayacakları değiştirir */
function repairXI(c){var t=c.tac;if(!t.xi){autoFill(c);return[];}var out=[],S=slots(t),use={};
 t.xi=t.xi.map(function(i){if(i==null||c.sq.indexOf(i)<0||!avail(G.P[i],c)||use[i]){if(i!=null&&!use[i])out.push(i);return null;}use[i]=1;return i;});
 for(var k=0;k<11;k++)if(t.xi[k]==null){var b=null,bs=-1;c.sq.forEach(function(i){var p=G.P[i];if(use[i]||!avail(p,c))return;var s=eff(p,S[k][0]);if(s>bs){bs=s;b=i;}});if(b!=null){t.xi[k]=b;use[b]=1;}}
 t.bn=(t.bn||[]).filter(function(i){return c.sq.indexOf(i)>=0&&avail(G.P[i],c)&&!use[i];});
 if(t.bn.length<7){autoBench(c,t.xi).forEach(function(i){if(t.bn.length<10&&t.bn.indexOf(i)<0)t.bn.push(i);});}
 setPieces(c);return out;}
function xiProblems(c){var t=c.tac,bad=[];(t.xi||[]).forEach(function(i){if(i!=null){var p=G.P[i];if(c.sq.indexOf(i)<0||!avail(p,c))bad.push(i);}else bad.push(null);});return bad;}

/* ---- Fikstür ---- */
function rr(ids){var n=ids.length,a=shuffle(ids.slice()),rs=[],r,i;for(r=0;r<n-1;r++){var m=[];for(i=0;i<n/2;i++){var h=a[i],w=a[n-1-i];if(i===0?r%2:i%2){var t=h;h=w;w=t;}m.push([h,w]);}rs.push(m);a.splice(1,0,a.pop());}return rs;}
function leagueSlots(n,div,po){var last=div===0?40:39,w=[],i,drop=[20,21,8,3,13,31,19,22,18,14,4];for(i=0;i<=last;i++)w.push(i);var d=w.length-n;if(d>0){drop=drop.slice(0,d);w=w.filter(function(x){return drop.indexOf(x)<0;});}var s=w.map(function(x){return 2*x+1;});if(d<0){[4,8,14,18,24,28,21,31].slice(0,-d).forEach(function(m){s.push(2*m);});s.sort(function(a,b){return a-b;});}return s;}
function addFx(c,r,h,a,s,x){var f={c:c,r:r,h:h,a:a,s:s};if(x)for(var k in x)f[k]=x[k];G.fx.push(f);return f;}
function tbl0(ids){var t={};ids.forEach(function(i){t[i]=[0,0,0,0,0,0,0];});return t;} /* O G B M A Y P */
function startSeason(){
 G.comps={};G.fx=[];G.slot=0;
 G.C.forEach(function(c){c.lf=[];strength(c);});
 Object.keys(LG).forEach(function(cc){var L=LG[cc];
  L.l.forEach(function(nm,dv){var ids=G.C.filter(function(c){return c.cc===cc&&c.dv===dv;}).map(function(c){return c.i;});var id=cc+dv;
   var half=rr(ids),all=half.concat(half.map(function(m){return m.map(function(x){return[x[1],x[0]];});}));var sl=leagueSlots(all.length,dv);
   G.comps[id]={id:id,t:'L',cc:cc,dv:dv,n:nm,ids:ids,tb:tbl0(ids),nr:all.length};
   all.forEach(function(m,r){m.forEach(function(x){addFx(id,r,x[0],x[1],sl[r]);});});});
  var ids=G.C.filter(function(c){return c.cc===cc&&c.dv!=null;}).sort(function(a,b){return (a.dv-b.dv)||(b.rep-a.rep);}).map(function(c){return c.i;});
  G.comps[cc+'K']={id:cc+'K',t:'K',cc:cc,n:L.cup,ids:ids,alive:ids.slice(),nxt:null};drawCup(G.comps[cc+'K']);
  var pv=G.last&&G.last[cc];if(pv&&pv.ch!=null){var o=pv.cup!=null&&pv.cup!==pv.ch?pv.cup:pv.ru;G.comps[cc+'S']={id:cc+'S',t:'S',cc:cc,n:L.sc,ids:[pv.ch,o]};addFx(cc+'S',0,pv.ch,o,0,{ko:1,neu:1});}
 });
 Object.keys(EU).forEach(function(k){var E=EU[k],ids=G.euQ[k].slice();var best=null,bs=1e9;for(var t=0;t<60&&bs>0;t++){var x=rr(ids).slice(0,E.r),bad=0;x.forEach(function(m){m.forEach(function(y){if(G.C[y[0]].cc===G.C[y[1]].cc)bad++;});});if(bad<bs){bs=bad;best=x;}}
  /* iç/dış saha dengesi */
  var hc={};best.forEach(function(m){m.forEach(function(y){if((hc[y[0]]||0)>(hc[y[1]]||0)){var z=y[0];y[0]=y[1];y[1]=z;}hc[y[0]]=(hc[y[0]]||0)+1;hc[y[1]]=(hc[y[1]]||0)-1;});});
  G.comps[k]={id:k,t:'E',n:E.n,ids:ids,tb:tbl0(ids),nr:E.r,st:0};
  best.forEach(function(m,r){m.forEach(function(y){addFx(k,r,y[0],y[1],2*LPW[r]);});});
  ids.forEach(function(i){G.C[i].cash+=E.base;});});
 G.fx.sort(function(a,b){return a.s-b.s;});
 G.P.forEach(function(p){p.s=st0();p.yc=0;p.e=Math.max(p.e,92);});
 if(G.nt)ntSeason();
 if(G.me.c!=null){setBudget();G.me.bc=Math.max(G.me.bc,42);G.me.fc=Math.max(G.me.fc,35);setAim();mkSponsors();if(!G.youth||!G.youth.length)youthIntake();G.me.lp=[];kampAc();}
}
var KR={0:'Final',1:'Yarı final',2:'Çeyrek final',3:'Son 16',4:'Son 32',5:'Ön eleme'};
function drawCup(K){var n=K.alive.length;if(n<2)return;var p=1;while(p*2<=n)p*=2;var ties=[],i,A;if(p===n){A=shuffle(K.alive.slice());for(i=0;i<n;i+=2)ties.push([A[i],A[i+1]]);K.nxt=Math.log2(n)-1;K.bye=[];}else{var m=n-p;A=K.alive.slice().sort(function(a,b){return G.C[a].rep-G.C[b].rep;});var low=shuffle(A.slice(0,2*m));for(i=0;i<2*m;i+=2)ties.push([low[i],low[i+1]]);K.bye=A.slice(2*m);K.nxt=Math.log2(p);}
 ties.forEach(function(t){var h=t[0],a=t[1];if(K.nxt>0&&G.C[h].rep>G.C[a].rep+15&&R()<.7){h=t[1];a=t[0];}addFx(K.id,K.nxt,h,a,2*CUPW[K.nxt],{ko:1,neu:K.nxt===0?1:0});});sortFx();}
function sortFx(){G.fx.sort(function(a,b){return a.s-b.s;});}
function table(id){var K=G.comps[id];return K.ids.slice().sort(function(a,b){var x=K.tb[a],y=K.tb[b];return y[6]-x[6]||(y[4]-y[5])-(x[4]-x[5])||y[4]-x[4]||G.C[b].rep-G.C[a].rep;});}
function rank(id,c){return table(id).indexOf(c)+1;}
function fxAt(s){return G.fx.filter(function(f){return f.s===s;});}
function nextFx(cid){for(var i=0;i<G.fx.length;i++){var f=G.fx[i];if(!f.g&&f.s>=G.slot&&(f.h===cid||f.a===cid))return f;}return null;}
function clubFx(cid){return G.fx.filter(function(f){return f.h===cid||f.a===cid;});}
function roundName(f){if(f.nt)return ntRound(f);if(f.hz)return(f.r+1)+'. maç';var K=G.comps[f.c];if(K.t==='L')return(f.r+1)+'. hafta';if(K.t==='K')return KR[f.r]||'Tur';if(K.t==='S')return'Final';if(K.t==='P')return f.r===0?'Play-off yarı final':(K.bar?'Baraj':'Play-off final');if(f.r<K.nr&&!f.ko)return'Lig aşaması '+(f.r+1);return['Play-off','Son 16','Çeyrek final','Yarı final','Final'][f.kr]+(f.kr<4?(f.leg===1?' ilk maç':' rövanş'):'');}

/* ---- Maç motoru ---- */
var MEN=[[.66,.7],[.84,.8],[1,1],[1.18,1.17],[1.36,1.42]]; /* çok defansif..çok ofansif ; tac.men 0..4 (2 dengeli) */
function Match(f,opt){this.f=f;this.opt=opt||{};this.min=0;this.half=1;this.ev=[];this.g=[0,0];this.done=false;this.pkq=null;
 var self=this;this.hv=hava(f);this.sd=[f.h,f.a].map(function(id,k){var c=G.C[id],t=c.tac;var user=id===G.me.c||(c.nt&&c.k===G.nt.me);if(user){repairXI(c);}else{if(R()<.12)c.tac.f=aiTactic(c).f;t=c.tac;t.sl=null;t.du=null;autoFill(c);var o=G.C[k?f.h:f.a],df=c.str-o.str+(k?-1.5:1.5);t.men=df>7?3:df<-9?1:df<-4&&k?1:2;t.pr=df>4&&R()<.5?1:R()<.3?1:0;t.ch=ri(0,2);}
  var S=slots(t);return{c:c,user:user,f:fname(t),men:t.men,pr:t.pr,ch:t.ch,tm:tal1(t,'tm'),ln:tal1(t,'ln'),ps2:tal1(t,'ps'),sr:tal1(t,'sr'),on:t.xi.map(function(i,z){return i==null?null:{p:G.P[i],s:S[z][0],x:S[z][1],y:S[z][2],e:G.P[i].e,z:z,du:t.du&&t.du[z]||0,g:0,a:0,yc:0,in:0,r:6};}).filter(Boolean),off:[],bn:t.bn.map(function(i){return G.P[i];}),subs:0,sh:0,so:0,ps:0,fl:0,ck:0,yc:0,rc:0,pk:t.pk,fk:t.fk,ckT:t.ck,xg:0,gn:user?tal1(t,'gn'):1,kg:user?tal1(t,'kg'):1,us:user?tal1(t,'us'):1,kd:user?tal1(t,'kd'):1,vk:user?tal1(t,'vk'):1,oz:user?tal1(t,'oz'):1};});
 this.neu=!!f.neu;this.der=derby(f.h,f.a);this.ger=0;
  this.sd.forEach(function(s){var x=0;if(f.bs)x+=s.user?f.bs.b:f.bs.r;if(s.user&&!s.c.nt&&G.me.km&&G.me.km.y===G.season&&G.slot<12&&!f.hz)x+=.005*G.me.km.u;if(x)s.on.forEach(function(q){q.mk=x;});});if(f.bs)this.ger=f.bs.g||0;
  this.recalc();}
function gw(q){var w=W[q.s];return q.s==='KL'||!q.du?w:q.du>0?[w[0]*1.3+.05,w[1],w[2]*.72]:[w[0]*.65,w[1],w[2]*1.2+.06];}
function say(s,k){var n=0;s.on.forEach(function(q){if(q.s!=='KL'&&has(q.p,k))n++;});return n;}
Match.prototype.recalc=function(){var self=this;this.sd.forEach(function(s){var a=[0,0,0],w=[0,0,0],gk=20,wide=[],cen=[],fb=[],cb=[];s.on.forEach(function(q){var v=eff(q.p,q.s,q.e)*(1+(q.mk||0)),x=gw(q);q.v=v;q.w=x;if(q.s==='KL'){gk=v;return;}for(var i=0;i<3;i++){a[i]+=v*x[i];w[i]+=x[i];}if(q.s==='SGK'||q.s==='SLK')wide.push(v);if(q.s==='SF'||q.s==='OOS')cen.push(v);if(q.s==='SGB'||q.s==='SLB')fb.push(v);if(q.s==='STP'||q.s==='DOS')cb.push(v);});
  s.q=a.map(function(z,i){return w[i]?z/w[i]+9*(Math.min(1.35,w[i]/REFW[i])-1):30;});s.gk=gk;var av=function(l,d){return l.length?l.reduce(function(m,n){return m+n;},0)/l.length:d;};s.wide=wide.length?av(wide):av(fb,55)-6;s.cen=av(cen,s.q[0]-5);s.fb=av(fb,s.q[2]-6);s.cb=av(cb,s.q[2]);});
 for(var k=0;k<2;k++){var s=this.sd[k],o=this.sd[1-k];var df=s.q[0]-(o.q[2]*.72+o.gk*.28),md=s.q[1]-o.q[1];var l=1.17*Math.exp(.044*df+.021*md);if(!this.neu)l*=k?.9:1.14;
  l*=MEN[s.men][0]*MEN[o.men][1];l*=[1.03,1,1.05,1.08][s.pr===0?0:s.pr]||1;l*=[1.04,1,.95,.91][o.pr];
  var ch=s.ch===1?(s.wide-o.fb):s.ch===2?(s.cen-o.cb):0;l*=1+clamp((ch+1)*.011,-.09,.13)*(s.ch?1:0);
  if(o.men>=3&&s.men<=1)l*=1.1;
  l*=[.93,1,1.07][s.tm]*[.93,1,1.05][o.tm];
  l*=[.95,1,1.06][s.ln];l*=o.ln===0?.94:o.ln===2?(say(s,'Hız')>=2?1.11:1.01):1;
  if(s.ps2===0)l*=say(s,'Pas')>=3?1.05:.98;else if(s.ps2===2)l*=(s.on.some(function(q){return q.s==='SF'&&(has(q.p,'Kafa')||has(q.p,'Güç'));})?1.05:.96)*(o.pr>=2?1.05:1);
  l*=[1.03,1,.96][o.sr];
   var hv=this.hv.e;l*=hv[5];if(s.ps2===0)l*=hv[0];else if(s.ps2===2)l*=hv[1];if(s.ch===1)l*=hv[2];
   if(s.gn===0)l*=1+clamp((s.cen-o.cb+1)*.006,-.05,.05);else if(s.gn===2)l*=1+clamp((s.wide-o.fb+1)*.006,-.05,.06);l*=[.98,1,1.02][o.gn];
   if(s.kg===2)l*=o.men>=3||o.ln===2?1.07:.985;else if(s.kg===0)l*=.99;l*=[.98,1,1.01][o.kg];
   if(s.kd===0)l*=1.015;else if(s.kd===2)l*=s.on.some(function(q){return q.s==='SF'&&(has(q.p,'Kafa')||has(q.p,'Güç'));})?1.02:.985;if(o.kd===0&&s.pr>=2)l*=1.05;
   if(s.oz===2)l*=say(s,'Dribling')>=3?1.04:1;else if(s.oz===0)l*=.985;l*=[.975,1,1.025][o.oz];
   if(this.min>=60){var onde=this.g[k]-this.g[1-k];if(s.vk===2)l*=onde>0?.85:.93;if(o.vk===2)l*=onde<0?.87:.95;}if(s.vk===0)l*=1.01;if(o.vk===0)l*=1.01;
  l*=Math.pow(.72,11-s.on.length)*Math.pow(1.32,11-o.on.length);if(s.user&&G.opts.diff===2)l*=.95;if(s.user&&G.opts.diff===0)l*=1.08;if(this.der){var dz=.07*this.der.l;l=l*(1-dz)+1.35*dz;}s.l=clamp(l,.12,5.5);}
 var m0=this.sd[0].q[1]+(this.neu?0:1.5),m1=this.sd[1].q[1];this.pos0=clamp(50+(m0-m1)*1.7+(this.sd[0].pr-this.sd[1].pr)*2.5+(this.sd[1].tm-this.sd[0].tm)*2.5+(this.sd[1].ps2-this.sd[0].ps2)*3.5+(this.sd[0].on.length-this.sd[1].on.length)*4+(this.sd[1].kg-this.sd[0].kg)*3+(this.sd[1].kd-this.sd[0].kd)*1.5,24,76);};
Match.prototype.log=function(t,k,txt,x){var e={m:this.min,t:t,k:k,x:txt};if(x)for(var z in x)e[z]=x[z];this.ev.push(e);return e;};
function has(p,k){return p.k.indexOf(k)>=0;}
Match.prototype.lab=function(){return this.min;};
Match.prototype.step=function(){ /* bir dakika oynatır, o dakikanın olaylarını döndürür */
 if(this.done)return[];var n0=this.ev.length;this.min++;var m=this.min,self=this;
 if(m===1)this.log('bas',null,(this.neu?'Tarafsız saha':this.sd[0].c.st)+': ilk düdük çaldı.');
 if(m%5===0){this.sd.forEach(function(s){var d=[.62,.8,1.05,1.35][s.pr]*[.88,1,1.14][s.tm];s.on.forEach(function(q){q.r+=gauss()*.13+(q.v?(q.v-s.c.str)*.0012:0);q.e=Math.max(12,q.e-d*self.hv.e[3]*(q.s==='KL'?.25:1)*(q.du>0?1.12:q.du<0?.93:1)*(has(q.p,'Dayanıklılık')?.72:1)*(age(q.p)>31?1.15:1));});});this.recalc();}
 for(var k=0;k<2;k++){var s=this.sd[k],o=this.sd[1-k];s.ps+=k?100-this.pos0:this.pos0;
  if(R()<s.l*[.9,1,1.13][s.us]/(93*.138))this.attack(k);
  if(R()<.115*[.8,1,1.3,1.6][s.pr]*[.7,1,1.35][s.sr]*(this.der?1+.1*this.der.l:1)*(1+.12*this.ger)*(s.vk===2&&m>60?1.12:1))this.foul(k);
  if(R()<.00055*(s.pr>1?1.4:1)*this.hv.e[4]){var q=pick(s.on);if(q)this.injury(k,q);}
  if(!s.user&&m>54)this.aiThink(k);
 }
  if(m===75)this.sd.forEach(function(s){s.on.forEach(function(q){if(q.mk)q.mk*=.6;});});
  if(m===45){this.log('dev',null,'İlk yarı bitti: '+this.g[0]+'-'+this.g[1]);this.ht=true;}
 var fin=90;if(m===90){if(this.needMore()){this.log('uza',null,'90 dakika berabere, uzatmalara gidiliyor.');this.et=true;}else this.finish();}
 if(m===105)this.log('dev',null,'Uzatmaların ilk yarısı bitti.');
 if(m===120){if(this.needMore())this.shootout();this.finish();}
 return this.ev.slice(n0);};
Match.prototype.agg=function(){var f=this.f;return f.leg===2?[this.g[0]+f.ag1[1],this.g[1]+f.ag1[0]]:this.g;};
Match.prototype.needMore=function(){if(!this.f.ko||this.f.leg===1)return false;var a=this.agg();return a[0]===a[1];};
Match.prototype.attack=function(k){var s=this.sd[k],o=this.sd[1-k],r=R(),self=this;if(!s.on.length)return;
 if(r<.022){return this.penalty(k);}
 var hd=false,type='n',fkq=null;if(r<.075){fkq=s.on.find(function(q){return q.p.i===s.fk;});if(fkq)type='fk';}
 if(type==='n'){hd=R()<(s.ch===1?.27:s.ch===2?.12:.18);}
 var sh=fkq||wpick(s.on,s.on.map(function(q){return q.s==='KL'?0:Math.pow((q.w||W[q.s])[0]+.1,.95)*Math.pow(q.v/70,2)*(hd?(has(q.p,'Kafa')?2.2:1)*(q.s==='STP'?3.5:1):(has(q.p,'Bitiricilik')?1.2:1)*(has(q.p,'Uzaktan şut')?1.12:1));}));
 var as=null;if(type!=='fk'&&R()<.76){var L=s.on.filter(function(q){return q!==sh&&q.s!=='KL';});if(L.length)as=wpick(L,L.map(function(q){return((q.w||W[q.s])[1]*.6+(q.w||W[q.s])[0]*.7+.12)*Math.pow(q.v/70,3)*(has(q.p,'Pas')?1.35:1)*(hd&&has(q.p,'Orta')?1.8:1)*(hd&&q.p.i===s.ckT?1.5:1)*(has(q.p,'Dribling')?1.12:1);}));}
 var xg=clamp(.03+Math.pow(R(),2.6)*.4,.02,.5);if(hd)xg*=.85;xg*=[1.1,1,.885][s.us];if(type==='fk')xg=.055+(has(sh.p,'Duran top')?.045:0);
 var sk=1+(sh.v-o.gk)*.006+(has(sh.p,'Bitiricilik')&&!hd?.1:0)+(hd&&has(sh.p,'Kafa')?.14:0)+(has(sh.p,'Uzaktan şut')?(this.hv.e[6]-1)*.5+(s.us===2?.06:0):0)-(has(o.on[0]&&o.on[0].s==='KL'?o.on[0].p:sh.p,'Refleks')?.04:0);
 var pg=clamp(xg*sk,.01,.75);s.sh++;s.xg+=xg;sh.r+=.05;var gkp=(o.on.find(function(q){return q.s==='KL';})||{}).p,gn=gkp?sn(gkp):'Kaleci';
 var N=sn(sh.p),A=as?sn(as.p):'';
 if(R()<pg){s.so++;this.goal(k,sh,as,type==='fk'?N+' serbest vuruştan ağları buldu!':hd?(as?A+' ortaladı, '+N+' kafayla bitirdi!':N+' kafayla golü yazdı!'):as?pick([A+' ara pasını verdi, '+N+' affetmedi!',A+' indirdi, '+N+' vurdu ve gol!',A+' ile verkaç, '+N+' tek vuruşta bitirdi!']):pick([N+' ceza sahası dışından muhteşem vurdu!',N+' savunmanın arasından sıyrılıp golü attı!',N+' dönen topu tamamladı!']));}
 else{var z=R();if(z<.34){s.so++;var g0=o.on.find(function(q){return q.s==='KL';});if(g0)g0.r+=.09;if(!this.opt.q)this.log('kur',k,xg>.2?pick([gn+' müthiş kurtardı! '+N+' inanamıyor.',N+' karşı karşıya kaldı, '+gn+' gole izin vermedi.']):pick([N+' kaleyi yokladı, '+gn+' kontrol etti.',N+' vurdu, '+gn+' çeldi.']),{b:xg>.2});if(R()<.4)s.ck++;}
  else if(z<.66){if(!this.opt.q&&(xg>.12||R()<.4))this.log('dis',k,xg>.24?pick([N+' boş kaleye atamadı!',N+' direğe nişanladı, top geri döndü!']):pick([N+' denedi, top auta gitti.',N+' vurdu, az farkla dışarıda.',hd?N+' kafayı vurdu, üstten auta.':N+' uzaktan denedi, isabet yok.']),{b:xg>.24});}
  else{if(R()<.55)s.ck++;if(!this.opt.q&&R()<.35)this.log('blk',k,pick([N+' vurdu, savunma araya girdi.','Savunma '+N+' önünde duvar ördü.']));}}
};
function sn(p){var w=p.n.split(' ');return w.length<2?p.n:w.length===2||w[w.length-1].length>3?w.slice(-1)[0].length<3?p.n:w.slice(-1)[0]:w.slice(-2).join(' ');}
Match.prototype.goal=function(k,sh,as,txt,pen){this.g[k]++;sh.g++;sh.r+=pen?.75:1.05;if(as){as.a++;as.r+=.65;}var o=this.sd[1-k];o.on.forEach(function(q){if(LINE[q.s]<=1)q.r-=.16;});this.log('gol',k,txt,{p:sh.p.i,as:as?as.p.i:null,pen:!!pen,sc:this.g.slice()});};
Match.prototype.penalty=function(k){var s=this.sd[k],o=this.sd[1-k];var t=s.on.find(function(q){return q.p.i===s.pk;})||s.on.slice().sort(function(a,b){return W[b.s][0]-W[a.s][0];})[0];var g=o.on.find(function(q){return q.s==='KL';});if(!this.opt.q)this.log('pen',k,'Penaltı! Topun başında '+sn(t.p)+' var.',{b:true});s.sh++;s.xg+=.77;var p=.78+(t.v-72)*.004-(g&&has(g.p,'Penaltı kurtarma')?.08:0);
 if(R()<p){s.so++;this.goal(k,t,null,sn(t.p)+' penaltıdan golü attı!',true);}else{t.r-=.7;if(g)g.r+=.9;this.log('kac',k,g&&R()<.7?sn(g.p)+' penaltıyı kurtardı!':sn(t.p)+' penaltıyı kaçırdı!',{b:true});}};
Match.prototype.foul=function(k){var s=this.sd[k];s.fl++;if(R()<.165*(s.pr>=2?1.2:1)*[.8,1,1.15][s.sr]){var q=wpick(s.on,s.on.map(function(z){return z.s==='KL'?.12:.35+W[z.s][2]+(z.yc?-.25:0);}));if(!q)return;
  if(R()<.022){s.rc++;q.r-=1.6;this.log('kir',k,sn(q.p)+' sert müdahale sonrası direkt kırmızı kart gördü!',{p:q.p.i,b:true});this.sendOff(k,q,2);}
  else{q.yc++;s.yc++;q.r-=.2;if(q.yc>=2){s.rc++;q.r-=1.1;this.log('kir',k,sn(q.p)+' ikinci sarıdan oyun dışı!',{p:q.p.i,b:true});this.sendOff(k,q,1);}else this.log('sar',k,sn(q.p)+' sarı kart gördü.',{p:q.p.i});}}};
Match.prototype.sendOff=function(k,q,n){var s=this.sd[k];s.on.splice(s.on.indexOf(q),1);q.out=this.min;q.red=n;s.off.push(q);if(q.s==='KL')this.gkFix(k);this.recalc();};
Match.prototype.gkFix=function(k){var s=this.sd[k],b=s.bn.find(function(p){return p.p==='KL';});if(b&&s.subs<5&&s.on.length){var v=s.on.slice().sort(function(a,c){return a.v-c.v;})[0];this.sub(k,v.p.i,b.i,'KL');}else if(s.on.length)s.on.slice().sort(function(a,c){return a.v-c.v;})[0].s='KL';};
Match.prototype.injury=function(k,q){var s=this.sd[k];q.inj=wpick([1,2,3,5,8,14,24],[26,24,18,14,10,6,2]);this.log('sak',k,sn(q.p)+' sakatlandı ve devam edemiyor.',{p:q.p.i,b:true});
 if(s.subs>=5||!s.bn.length){s.on.splice(s.on.indexOf(q),1);q.out=this.min;s.off.push(q);if(q.s==='KL')this.gkFix(k);this.recalc();return;}
 if(s.user&&!this.opt.q&&!this.opt.auto){s.need=q;return;}
 var b=this.bestSub(s,q);this.sub(k,q.p.i,b.i);};
Match.prototype.bestSub=function(s,q){return s.bn.slice().sort(function(a,b){return eff(b,q.s)-eff(a,q.s);})[0];};
Match.prototype.sub=function(k,outId,inId,slot){var s=this.sd[k];if(s.subs>=5)return false;var q=s.on.find(function(z){return z.p.i===outId;}),b=s.bn.find(function(p){return p.i===inId;});if(!q||!b)return false;s.on.splice(s.on.indexOf(q),1);q.out=this.min;s.off.push(q);s.bn.splice(s.bn.indexOf(b),1);var n={p:b,s:slot||q.s,x:q.x,y:q.y,z:q.z,du:q.du,e:b.e,g:0,a:0,yc:0,in:this.min||1,r:6};s.on.push(n);s.subs++;if(s.need===q)s.need=null;this.log('deg',k,sn(b)+' oyunda, '+sn(q.p)+' kenarda.',{p:inId,o:outId});this.recalc();return true;};
Match.prototype.setForm=function(k,f,t){var s=this.sd[k],S=t?(t.sl||FORM[t.f]):FORM[f],left=s.on.slice(),slots=S.map(function(z,i){return i;});s.f=t?fname(t):f;var res=[];var pr=[];left.forEach(function(q){slots.forEach(function(z){pr.push([eff(q.p,S[z][0],q.e)+(S[z][0]==='KL'?100:0),q,z]);});});pr.sort(function(a,b){return b[0]-a[0];});var uq=[],uz=[];pr.forEach(function(x){if(uq.indexOf(x[1])>=0||uz.indexOf(x[2])>=0)return;uq.push(x[1]);uz.push(x[2]);x[1].s=S[x[2]][0];x[1].x=S[x[2]][1];x[1].y=S[x[2]][2];x[1].z=x[2];x[1].du=t&&t.du&&t.du[x[2]]||0;});this.recalc();};
Match.prototype.aiThink=function(k){var s=this.sd[k],m=this.min,df=this.g[k]-this.g[1-k];if(m===65||m===78){s.men=df<0?(m>70?4:3):df>1?1:df===1&&m>75?1:s.men;this.recalc();}
 if(s.subs<4&&s.bn.length&&(m===60||m===68||m===75||m===83)){var L=s.on.filter(function(q){return q.s!=='KL';}).sort(function(a,b){return(a.e-(a.yc?8:0))-(b.e-(b.yc?8:0));});var q=L[0];if(!q)return;var c=s.bn.filter(function(p){return p.p!=='KL';}).sort(function(a,b){return eff(b,q.s)-eff(a,q.s);})[0];if(c&&eff(c,q.s)>q.v-6)this.sub(k,q.p.i,c.i);}};
Match.prototype.shootout=function(){var a=[0,0],n=[0,0],self=this,L=this.sd.map(function(s){return s.on.filter(function(q){return q.s!=='KL';}).sort(function(x,y){return y.v-x.v;});}),K=[],i=0;
 function kick(k){var q=L[k][n[k]%Math.max(1,L[k].length)],g=self.sd[1-k].on.find(function(z){return z.s==='KL';});var p=.76+((q?q.v:60)-70)*.004-(g&&has(g.p,'Penaltı kurtarma')?.07:0);var ok=R()<p;n[k]++;if(ok)a[k]++;K.push([k,ok?1:0,q?sn(q.p):'']);}
 while(true){kick(0);if(n[0]<=5&&n[1]<=5&&(a[0]>a[1]+(5-n[1])||a[1]>a[0]+(5-n[0])))break;kick(1);if(n[0]<=5){if(a[0]>a[1]+(5-n[1])||a[1]>a[0]+(5-n[0]))break;if(n[0]===5&&a[0]!==a[1])break;}else if(a[0]!==a[1])break;if(++i>30){a[ri(0,1)]++;break;}}
 this.pkr=a;this.pkl=K;this.log('pks',a[0]>a[1]?0:1,'Penaltılar sonucu: '+a[0]+'-'+a[1]+'. '+this.sd[a[0]>a[1]?0:1].c.n+' kazandı!',{b:true});};
Match.prototype.finish=function(){this.done=true;this.log('bit',null,'Maç bitti: '+this.sd[0].c.n+' '+this.g[0]+'-'+this.g[1]+' '+this.sd[1].c.n);};
Match.prototype.poss=function(){var t=this.sd[0].ps+this.sd[1].ps;return t?Math.round(this.sd[0].ps/t*100):50;};
function playQuick(f){var m=new Match(f,{q:true});while(!m.done)m.step();commit(m);return m;}

/* ---- Sonuç işleme ---- */
function commit(m){var f=m.f,K=G.comps[f.c];f.g=m.g.slice();if(m.pkr)f.pk=m.pkr;if(m.et)f.et=1;
 var my=f.h===G.me.c||f.a===G.me.c;
 f.ev=m.ev.filter(function(e){return e.t==='gol'||e.t==='kir';}).map(function(e){return[e.t==='gol'?1:2,e.m,e.k,e.p,e.pen?1:0];});
 var isL=K.t==='L'; var win=m.g[0]>m.g[1]?0:m.g[1]>m.g[0]?1:-1;
 m.sd.forEach(function(s,k){var og=m.g[1-k],all=s.on.concat(s.off);
  all.forEach(function(q){var p=q.p,mins=(q.out||m.min)-(q.in||0);q.mins=mins;q.r+=(win===k?.35:win===-1?0:-.3)+gauss()*.2;if(og===0&&LINE[q.s]<=1&&mins>60){q.r+=q.s==='KL'?.6:.4;if(p.p==='KL')p.s.cs++;}q.r=clamp(q.r,3.5,10);
   p.s.ap++;p.s.g+=q.g;p.s.a+=q.a;p.s.y+=q.yc;p.s.rt+=q.r;if(isL){p.s.lg+=q.g;p.s.la+=q.a;}if(q.red){p.s.r++;p.x+=q.red;p.nx=G.slot;}
   if(isL&&q.yc&&!q.red){p.yc+=1;if(p.yc%4===0){p.x+=1;p.nx=G.slot;if(s.user)news(p.n+' sarı kart sınırını doldurdu, 1 maç cezalı.','kart');}}
   p.e=Math.max(15,q.e-(q.s==='KL'?1:3));p.m=clamp(p.m+(win===k?1.5:win===-1?0:-1.5)+(q.r>7.5?1:0),20,100);
   if(q.inj){p.j=q.inj;if(s.user)news(p.n+' '+q.inj+' hafta sahalardan uzak kalacak.','sak');}});
  /* oynamayanlar */
  s.c.sq.forEach(function(i){var p=G.P[i];if(p.x&&p.nx!==G.slot)p.x--;});
  s.c.lf.push(win===-1?'B':win===k?'G':'M');if(s.c.lf.length>5)s.c.lf.shift();
 });
 if(K.tb&&!f.ko){[[f.h,m.g[0],m.g[1]],[f.a,m.g[1],m.g[0]]].forEach(function(z){var t=K.tb[z[0]];t[0]++;t[z[1]>z[2]?1:z[1]===z[2]?2:3]++;t[4]+=z[1];t[5]+=z[2];t[6]+=z[1]>z[2]?3:z[1]===z[2]?1:0;});}
 if(K.t==='E'){var E=EU[K.id];if(!f.ko)[0,1].forEach(function(k){G.C[k?f.a:f.h].cash+=win===k?E.win:win===-1?E.draw:0;});}
 if(!f.neu){var c=G.C[f.h],at=attendance(c,G.C[f.a],f);f.att=at;var inc=at*c.tp/1e6;c.cash+=inc;if(c.i===G.me.c)fin('Maç hasılatı',inc);}
 else f.att=Math.round(Math.max(G.C[f.h].cap,G.C[f.a].cap)*.92);
 if(my){m.sd.forEach(function(s){if(s.user)relMatch(s);});ktMac(m);userAfter(f,win);}
}
function attendance(c,o,f){var base=.42+c.rep/260+(o.rep-50)/380,fp=8+c.rep*.55*((c.cc==='TUR'||c.cc==='POR')?.6:1);if(c.i===G.me.c)base+=(G.me.fc-50)/250;var w=c.lf.filter(function(x){return x==='G';}).length;base+=(w-2)*.03;if(G.comps[f.c].t==='E')base+=.1;var dr=derby(f.h,f.a);if(dr)base+=.07*dr.l;base*=Math.pow(fp/Math.max(1,c.tp),.85);return Math.round(c.cap*clamp(base+gauss()*.04,.06,1));}
function userAfter(f,win){var me=G.me,k=f.h===me.c?0:1,c=G.C[me.c],o=G.C[k?f.h:f.a],df=c.str-o.str+(f.neu?0:k?-2.5:2.5);var res=win===k?1:win===-1?.5:0;var ex=1/(1+Math.exp(-df*.115));var d=(res-ex);var big=G.comps[f.c].t==='L'?1:.8;
 var dr=derby(f.h,f.a),dm=dr?dr.l:0;if(dr){me.der=me.der||{};var dk=o.i,dv=me.der[dk]=me.der[dk]||[0,0,0];dv[res===1?0:res?1:2]++;c.sq.forEach(function(i){G.P[i].m=clamp(G.P[i].m+(res===1?2:res?0:-2)*dm,10,100);});if(res===1)news(dr.n+' bizim! '+o.n+' '+f.g[k]+'-'+f.g[1-k]+' yenildi, taraftar bayram ediyor.','der',{big:1});else if(!res)news(dr.n+' kaybedildi ('+f.g[k]+'-'+f.g[1-k]+'). Taraftar öfkeli, yönetim izliyor.','der',{big:1});}
 if(res===1){var pr=wageBill(c)*.11;c.cash-=pr;fin('Galibiyet primleri',-pr);}
 me.bc=clamp(me.bc+d*7*(1+.3*dm)*big*(G.opts.diff===2?1.15:1)+(d>0?.4:0),0,100);me.fc=clamp(me.fc+d*9*(1+.55*dm)*big+(res===1?dm*1.6:res?0:-dm*1.6)+(win===k&&f.g[k]>=3?1.5:0)-(win===1-k&&Math.abs(f.g[0]-f.g[1])>=3?3:0),0,100);
 me.rep=clamp(me.rep+d*.35,1,100);me.app++;me[res===1?'w':res===0?'l':'d']++;me.gf+=f.g[k];me.ga+=f.g[1-k];
 if(c.spn&&c.spn.win&&res===1){c.cash+=c.spn.win;fin('Sponsor primi',c.spn.win);}}
function winner(f){if(f.pk)return f.pk[0]>f.pk[1]?f.h:f.a;var a=f.leg===2?[f.g[0]+f.ag1[1],f.g[1]+f.ag1[0]]:f.g;return a[0]>a[1]?f.h:f.a;}
function fin(k,v){var F=G.fin||(G.fin={});F[k]=(F[k]||0)+v;}
function news(t,k,x){var n={id:G.nid++,s:G.slot,y:G.season,t:t,k:k||'genel',r:0};if(x)for(var z in x)n[z]=x[z];G.news.unshift(n);if(G.news.length>140)G.news.length=140;return n;}

/* ---- Gün işletme ---- */
function userFx(){return fxAt(G.slot).find(function(f){return!f.g&&(f.h===G.me.c||f.a===G.me.c);});}
function simSlot(skip){var L=fxAt(G.slot).filter(function(f){return!f.g&&f!==skip;});return L.map(playQuick);}
function endSlot(){var s=G.slot;
 Object.keys(G.comps).forEach(function(id){progress(G.comps[id]);});
 recover();if(s%2===1)weekly();else halfWeek();
 if(G.me.c!=null&&G.me.bc<=8&&!G.fired&&s>12&&s<80){G.fired=true;G.me.car.push({y:G.season,c:G.me.c,t:'kovuldu'});news(G.C[G.me.c].n+' yönetimi sözleşmeni feshetti.','yon');G.jobs=jobOffers(true);}
 ktSira();G.slot++;if(G.slot===1&&G.kamp)kampBit();ntBreak(s);if(G.opts.win!=='hep'&&(G.slot===8||G.slot===48)&&G.me.c!=null&&!G.fired)sonGun();else if(G.sg&&G.sg.s<G.slot)G.sg=null;if(s===AWS&&G.me.c!=null&&!G.fired)awards();
 if(G.slot>LAST){return'sezon';}
 return G.fired?'kovuldu':null;}
function progress(K){var s=G.slot;
 if(K.t==='K'&&K.nxt!=null&&2*CUPW[K.nxt]===s){var L=G.fx.filter(function(f){return f.c===K.id&&f.r===K.nxt;});if(!L.length||L.some(function(f){return!f.g;}))return;var w=L.map(winner);
  if(K.nxt===0){K.win=w[0];var ru=L[0].h===w[0]?L[0].a:L[0].h;K.nxt=null;trophy(w[0],K.n,3+LG[K.cc].tv*3,'C_'+K.cc);if(K.cc===(myClub()||{}).cc)news(K.n+' sahibini buldu: '+G.C[w[0]].n,'kupa');K.ru=ru;return;}
  L.forEach(function(f){var x=winner(f);var pr=.15*(6-K.nxt)*LG[K.cc].tv;G.C[x].cash+=pr;if(x===G.me.c){fin('Kupa primi',pr);news(K.n+': '+KR[K.nxt]+' turu geçildi!','kupa');}else if(f.h===G.me.c||f.a===G.me.c)news(K.n+' macerası '+KR[K.nxt].toLocaleLowerCase('tr')+' turunda bitti.','kupa');});
  K.alive=w.concat(K.bye||[]);drawCup(K);}
 if(K.t==='S'&&K.win==null){var f=G.fx.find(function(f){return f.c===K.id&&f.g;});if(f){K.win=winner(f);trophy(K.win,K.n,1.5,'S_'+K.cc);}}
 if(K.t==='E')progEuro(K,s);
 if(K.t==='L'&&!K.fin){var T=0;for(var i=0;i<K.ids.length;i++)T+=K.tb[K.ids[i]][0];if(T===K.ids.length*K.nr){K.fin=1;leagueDone(K);}}
 if(K.t==='P')progPO(K,s);
}
function trophy(c,n,pr,kd){var C=G.C[c];C.cash+=pr;C.tro=C.tro||[];C.tro.push([G.season,n]);if(c===G.me.c){G.me.tro.push([G.season,n,c,null,kd]);kutla({t:'kupa',n:n,c:c,k:kd});G.me.rep=clamp(G.me.rep+4,0,100);G.me.bc=clamp(G.me.bc+18,0,100);G.me.fc=clamp(G.me.fc+20,0,100);fin('Kupa ödülü',pr);news('ŞAMPİYON! '+C.n+' '+n+' kupasını kaldırdı!','kupa',{big:1});}}
function progEuro(K,s){var E=EU[K.id];
 if(K.st===0){if(s!==2*LPW[E.r-1]||G.fx.some(function(f){return f.c===K.id&&!f.g;}))return;var T=table(K.id);K.lp=T;K.st=1;var po=T.slice(8,24),A=po.slice(0,8),B=shuffle(po.slice(8));K.top=T.slice(0,8);T.slice(0,8).forEach(function(c){G.C[c].cash+=E.ko[0]*2;});
  if(K.ids.indexOf(G.me.c)>=0){var r=T.indexOf(G.me.c)+1;news(E.n+' lig aşaması '+r+'. sırada bitti. '+(r<=8?'Son 16 garantilendi!':r<=24?'Play-off turu oynanacak.':'Avrupa macerası sona erdi.'),'kupa');}
  A.forEach(function(a,i){tie(K,0,B[i],a);});sortFx();return;}
 var kr=K.st-1;if(kr<4){if(s!==2*KOW[kr][1])return;var L=G.fx.filter(function(f){return f.c===K.id&&f.kr===kr&&f.leg===2;});if(L.some(function(f){return!f.g;}))return;var w=L.map(winner);
   L.forEach(function(f){var x=winner(f);G.C[x].cash+=E.ko[kr+1];if(x===G.me.c){fin('Avrupa geliri',E.ko[kr+1]);news(E.n+': tur atlandı! +'+money(E.ko[kr+1]),'kupa');}else if(f.h===G.me.c||f.a===G.me.c)news(E.n+' macerası sona erdi.','kupa');});
   K.st++;if(kr===0){var X=shuffle(w);K.top.forEach(function(a,i){tie(K,1,X[i],a);});}else if(w.length>2){X=shuffle(w);for(var i=0;i<X.length;i+=2)tie(K,kr+1,X[i],X[i+1]);}else{addFx(K.id,99,w[0],w[1],E.s,{ko:1,kr:4,neu:1});}sortFx();return;}
 if(kr===4&&s===E.s){var f=G.fx.find(function(f){return f.c===K.id&&f.kr===4;});if(f&&f.g){K.win=winner(f);K.st=9;trophy(K.win,E.n,E.ko[5],K.id);news(G.C[K.win].n+', '+E.n+' şampiyonu oldu.','kupa');}}}
function tie(K,kr,a,b){var f1=addFx(K.id,99,a,b,2*KOW[kr][0],{ko:1,kr:kr,leg:1});addFx(K.id,99,b,a,2*KOW[kr][1],{ko:1,kr:kr,leg:2});return f1;}
function linkLegs(){fxAt(G.slot).forEach(function(f){if(f.leg===2&&!f.ag1){var p=G.fx.find(function(x){return x.c===f.c&&x.kr===f.kr&&x.leg===1&&x.h===f.a&&x.a===f.h;});f.ag1=p.g.slice();}});}
function leagueDone(K){var T=table(K.id),L=LG[K.cc],n=T.length;G.last=G.last||{};
 T.forEach(function(c,i){var pr=(K.dv===0?(n-i)/n*9:(n-i)/n*1.5)*L.tv*(K.cc==='ENG'?1.5:1);G.C[c].cash+=pr;if(c===G.me.c){fin('Lig sıralama ödülü',pr);news(K.n+' '+(i+1)+'. sırada tamamlandı. Ödül: '+money(pr),'lig');}});
 K.win=T[0];trophy(T[0],K.n+(K.dv?' şampiyonluğu':''),K.dv?1:4*L.tv,'L'+K.dv+'_'+K.cc);
 if(K.dv===1&&L.po){var P={id:K.cc+'P',t:'P',cc:K.cc,n:K.n+' Play-off',ids:L.po.map(function(r){return T[r-1];})};G.comps[P.id]=P;addFx(P.id,0,P.ids[0],P.ids[3],81,{ko:1});addFx(P.id,0,P.ids[1],P.ids[2],81,{ko:1});sortFx();}
 if(L.bar&&G.comps[K.cc+'0'].fin&&G.comps[K.cc+'1'].fin){var a=table(K.cc+'0'),b=table(K.cc+'1');var x=a[a.length-3],y=b[2];G.comps[K.cc+'P']={id:K.cc+'P',t:'P',bar:1,cc:K.cc,n:L.l[0]+' Barajı',ids:[x,y]};addFx(K.cc+'P',1,x,y,83,{ko:1});sortFx();}}
function progPO(K,s){var L=G.fx.filter(function(f){return f.c===K.id&&f.s===s;});if(!L.length||L.some(function(f){return!f.g;}))return;if(s===81){var w=L.map(winner);addFx(K.id,1,w[0],w[1],83,{ko:1,neu:1});sortFx();}else if(s===83){K.win=winner(L[0]);if(!K.bar||G.C[K.win].dv===1)news(G.C[K.win].n+(K.bar?' barajı geçti.':' play-off finalini kazandı ve üst lige çıktı!'),'lig');}}

/* ---- Haftalık ---- */
function recover(){var P=G.P,km=G.me.km&&G.me.km.y===G.season&&G.slot<G.me.km.s?G.me.km.e:0;for(var i=0;i<P.length;i++){var p=P[i];if(p.c<0)continue;var a=2026;var r=9.2+(p.k.indexOf('Dayanıklılık')>=0?1.6:0);if(p.c===G.me.c){var t=G.me.tr;r+=km+[1.6,0,-1.7][t.int]+(t.foc==='kondisyon'?1.8:0);}p.e=Math.min(100,p.e+r);}}
function halfWeek(){var now=G.slot;if(windowOpen())aiMarket(14);userBids();}
function weekly(){var P=G.P,mc=myClub(),i;
 for(i=0;i<P.length;i++){var p=P[i];if(p.c<0)continue;if(p.j>0)p.j--;develop(p);}
 G.C.forEach(function(c){if(c.i===G.me.c)return;c.cash+=c.inc-wageBill(c);if(c.cash<-5)c.cash+=2;});
 if(mc){var w=wageBill(mc);mc.cash+=mc.inc;fin('Yayın ve ticari gelir',mc.inc);mc.cash-=w;fin('Maaşlar',-w);if(mc.spn){mc.cash+=mc.spn.wk;fin('Sponsor',mc.spn.wk);}var op=mc.inc*.2;mc.cash-=op;fin('İşletme giderleri',-op);if(G.slot===41){G.me.bud=rnd(Math.max(G.me.bud,mc.cash*.32));G.me.ek=0;}weeklyTalk(mc);var nf=nextFx(mc.i),nd=nf&&derby(nf.h,nf.a);if(nd&&nf.s-G.slot<=2&&nf.s>G.slot){var ro=G.C[nf.h===mc.i?nf.a:nf.h];news(nd.n+' haftası! Sıradaki rakip '+ro.n+'.','der',{big:1});}var up=mc.cap*.0000009+mc.yl*.004;mc.cash-=up;fin('Tesis ve bakım',-up);if(mc.loan){var it=mc.loan*.0022;mc.cash-=it;fin('Kredi faizi',-it);}
  if(mc.build){mc.build.w--;if(mc.build.w<=0){mc.cap+=mc.build.n;news('Stadyum genişletmesi tamamlandı. Yeni kapasite: '+mc.cap.toLocaleString('tr'),'stad');mc.build=null;}}
  if(mc.ybuild){mc.ybuild--;if(!mc.ybuild){mc.yl++;delete mc.ybuild;news('Altyapı tesisleri '+mc.yl+'. seviyeye çıktı.','alt');}}
  if(mc.cash<0){G.me.bc=clamp(G.me.bc-1.2,0,100);if(G.slot%8===1)news('Kasa ekside! Yönetim borçtan rahatsız.','para');}
  var LK=G.comps[mc.cc+mc.dv];if(LK&&G.me.aim&&LK.tb[mc.i]&&LK.tb[mc.i][0]>5){var r=rank(LK.id,mc.i),d=G.me.aim.r-r;G.me.bc=clamp(G.me.bc+clamp(d*.12,-1,.5),0,100);}
  mc.sq.forEach(function(i){var p=P[i];if(p.s.ap<G.slot/9&&p.o>mc.str)p.m=clamp(p.m-.8,15,100);else p.m+=(70-p.m)*.03;});
  if(G.slot===45)mc.sq.filter(function(i){return P[i].u===G.season+1;}).slice(0,1).forEach(function(){news('Sezon sonunda sözleşmesi bitecek oyuncular var. Kadro ekranından yenileyebilirsin.','soz');});
  if(G.slot===41)youthIntake();if((G.slot===21||G.slot===43)&&G.me.tak&&G.me.tak.length)takOde();
  if(R()<.02&&G.slot>10&&G.slot<70){var j=jobOffers(false,1)[0];if(j!=null&&!G.jobs){G.jobs=[j];news(G.C[j].n+' seni teknik direktör olarak istiyor! Menajer ekranından yanıtla.','yon',{big:1});}}else if(G.jobs&&!G.fired&&R()<.35)G.jobs=null;
 }
 if(windowOpen())aiMarket(26);userBids();
 G.offers.filter(function(o){return o.rkb&&o.till<G.slot&&P[o.p].c===G.me.c;}).forEach(function(o){news(P[o.p].n+' serbest kalma bedeli ödendiği için ayrıldı.','tr',{big:1});sellTo(o);});
 G.offers=G.offers.filter(function(o){return o.till>=G.slot&&P[o.p].c===G.me.c;});}
function develop(p){var a=age(p),g=p.p==='KL'?3:0,me=p.c===G.me.c,pl=clamp(p.s.ap/Math.max(4,G.slot*.55),0,1),d=0;
 if(a<=28+g&&p.o<p.q){d=(p.q-p.o)*(a<=19?.0062:a<=22?.0068:a<=25?.007:.005)*(.45+pl*1.05);if(me){var t=G.me.tr,f={hucum:3,orta:2,savunma:1,kaleci:0}[t.foc];d*=[.8,1,1.25][t.int]*(f===LINE[p.p]?1.35:f!=null?.88:1.05)*(t.foc==='kondisyon'?.8:1)*(p.yz?1.18:1);}else d*=1.02;}
 else if(a>30+g)d=-(a-30-g)*.0085*(1.2-pl*.4);
 p.o=clamp(p.o+d,40,97);}

/* ---- Transfer ---- */
function moveP(p,to,fee,loan){var fr=G.C[p.c],my=G.me.c;if(p.spay&&!loan){if(fee&&fr&&p.spay.c!==p.c&&G.C[p.spay.c]){var sp=rnd(fee*p.spay.y/100);fr.cash-=sp;G.C[p.spay.c].cash+=sp;if(p.spay.c===my){fin('Sonraki satıştan pay',sp);G.me.bud=rnd((G.me.bud||0)+sp*.75);news(p.n+' '+money(fee)+' karşılığında satıldı. Sözleşmedeki yüzde '+p.spay.y+' payından kasana '+money(sp)+' girdi.','para',{big:1});}else if(p.c===my){fin('Satıştan verilen pay',-sp);news(p.n+' satışından '+G.C[p.spay.c].n+' yüzde '+p.spay.y+' pay aldı ('+money(sp)+').','para');}}delete p.spay;}if(!loan)delete p.rk;
 if(fee&&my!=null&&(to===my||p.c===my)){var KT=ktAl(G.C[my]),kx=to===my?'tin':'tout';if(!KT[kx]||fee>KT[kx][1])KT[kx]=[p.n,rnd(fee),G.season,(G.C[to===my?p.c:to]||{}).n||''];}
 if(fr){fr.sq.splice(fr.sq.indexOf(p.i),1);if(fr.tac&&fr.tac.xi)fr.tac.xi=fr.tac.xi.map(function(i){return i===p.i?null:i;});if(fr.tac&&fr.tac.bn)fr.tac.bn=fr.tac.bn.filter(function(i){return i!==p.i;});}
 if(loan)p.ln={c:p.c,y:G.season};else delete p.ln;var from=p.c;p.c=to;if(to>=0)G.C[to].sq.push(p.i);p.l=0;p.lo=0;p.no=0;p.ay=0;p.os=0;delete p.pr;if(fee&&fr){fr.cash+=fee;}if(fee&&to>=0)G.C[to].cash-=fee;p.m=78;
 G.tl=G.tl||[];G.tl.unshift([G.season,G.slot,p.i,from,to,fee||0,loan?1:0]);if(G.tl.length>400)G.tl.length=400;}
function imp(p){var c=G.C[p.c];if(!c)return 1;var r=0;c.sq.forEach(function(i){if(G.P[i].o>p.o)r++;});return r<3?1.75:r<7?1.4:r<12?1.15:r<18?.98:.82;}
function askPrice(p){if(p.c<0)return 0;var v=value(p),left=p.u-G.season;v*=imp(p)*(left<=1?.62:left===2?.88:1.05);if(p.l)v*=.85;if(p.ay)v*=.88;if(p.c!==G.me.c)v*=[.92,1.05,1.2][G.opts.diff];v*=.94+((p.i*7919+G.season*31)%100)/100*.18;return rnd(Math.max(.05,v));}
function willJoin(p,c){var lv=(p.o-54)*3,gap=lv-c.rep;var cur=G.C[p.c];if(cur)gap+=(cur.rep-c.rep)*.25;if(cur&&cur.cc!==c.cc&&c.cc==='KSA')gap-=16;if(age(p)>30)gap-=9;if(p.c<0)gap-=14;if(inEurope(c.i))gap-=5;return gap;} /* büyük => istemez */
function inEurope(i){return['UCL','UEL','UECL'].some(function(k){return G.comps[k]&&G.comps[k].ids.indexOf(i)>=0;});}
function wageAsk(p,c){var g=willJoin(p,c);return Math.max(p.w*1.05,wageFor(p,c.cc)*1.05)*(1+clamp(g,0,40)*.022);}
function bid(p,fee,loan){ /* kulübe teklif */
 var c=myClub(),S=G.C[p.c];if(!windowOpen())return{ok:0,t:'Transfer dönemi kapalı.'};if(c.sq.length>=36)return{ok:0,t:'Kadron dolu (36 oyuncu).'};if(p.ln)return{ok:0,t:'Oyuncu kiralık, kulübü satış yapamaz.'};
 if(S.sq.length<=18)return{ok:0,t:S.n+' kadrosu dar olduğu için oyuncu satmıyor.'};
 if(p.nb&&p.nb>=G.slot)return{ok:0,t:S.n+' görüşmeleri kesti. Bir süre sonra tekrar dene.'};
 if(willJoin(p,c)>26)return{ok:0,t:p.n+' şu an '+c.n+' projesine sıcak bakmıyor.'};
 if(loan){if(imp(p)>1.2)return{ok:0,t:S.n+' ilk 11 oyuncusunu kiralamaz.'};return{ok:1,t:S.n+' kiralama teklifini kabul etti. Maaşını sen ödeyeceksin.'};}
 if(fee>c.cash)return{ok:0,t:'Kasada bu kadar para yok.'};if(fee>G.me.bud)return{ok:0,t:'Transfer bütçen yetmiyor (kalan '+money(G.me.bud)+'). Yönetimden ek bütçe isteyebilir ya da oyuncu satabilirsin.'};
 var a=askPrice(p);if(fee>=a*.98)return{ok:1,t:S.n+' '+money(fee)+' teklifini kabul etti!'};
 p.bt=(p.bt||0)+1;if(fee<a*.4||p.bt>4){p.nb=G.slot+3;p.bt=0;return{ok:0,t:S.n+' teklifi ciddiye almadı ve görüşmeleri kesti.'};}
 return{ok:0,cn:rnd(a*(1.0+R()*.05)),t:S.n+' teklifi az buldu. İstedikleri rakam: '};}
function sign(p,fee,wage,yrs,loan,x){x=x||{};var c=myClub(),ask=wageAsk(p,c)*(yrs>=4&&age(p)>30?.95:1)*(RKF[x.rk||0]||1),pe=x.n?(x.pe==null?50:x.pe):100,up=rnd(fee*pe/100),def=fee-up;if(!loan&&wage<ask*.97){p.wt=(p.wt||0)+1;if(p.wt>3){p.wt=0;p.nb=G.slot+4;return{ok:0,end:1,t:p.n+' masadan kalktı.'};}return{ok:0,t:p.n+' en az haftalık '+money(ask)+' istiyor.'};}
 if(up>c.cash)return{ok:0,t:'Kasada bu kadar para yok.'};var fr=p.c;if(x.sw!=null){var sx=G.P[x.sw];moveP(sx,fr,0);sx.u=G.season+3;news(sx.n+' takasta '+G.C[fr].n+' takımına gitti.','tr');}moveP(p,c.i,fee,loan);if(fee){fin('Transfer gideri',-up);G.me.bud=rnd(Math.max(0,G.me.bud-up));}if(def>0){c.cash+=def;G.C[fr].cash-=def;G.me.tak=G.me.tak||[];G.me.tak.push({ad:p.n,c:fr,v:rnd(def/x.n),n:x.n,y:-1});}if(x.pay&&fr>=0)p.spay={c:fr,y:x.pay};if(!loan){var im=fee*.05+wage*5;c.cash-=im;fin('İmza ve menajer ücreti',-im);}if(!loan){p.w=wage;p.u=G.season+yrs;if(x.rk)p.rk=rkBedel(p,x.rk);}p.wt=0;p.bt=0;news(p.n+(fr>=0?' '+G.C[fr].n+' takımından':' serbest statüden')+(loan?' kiralandı.':' transfer edildi'+(fee?' ('+money(fee)+').':'.')),'tr');return{ok:1,t:p.n+' artık '+c.n+' oyuncusu!'};}
function sellTo(o){var p=G.P[o.p],c=myClub();if(c.sq.length<=17)return{ok:0,t:'Kadroda en az 17 oyuncu kalmalı.'};var pe=o.n?o.pe:100,up=rnd(o.fee*pe/100),def=o.fee-up,al=o.c;moveP(p,o.c,o.fee,o.loan);if(o.fee){fin('Transfer geliri',up);G.me.bud=rnd(G.me.bud+up*.75);}if(def>0&&o.n){c.cash-=def;G.me.tak=G.me.tak||[];G.me.tak.push({ad:p.n,c:al,v:rnd(def/o.n),n:o.n,y:1});}if(o.pay)p.spay={c:c.i,y:o.pay};if(o.sw!=null&&G.P[o.sw]&&G.P[o.sw].c===o.c){var sx=G.P[o.sw];moveP(sx,c.i,0);sx.w=Math.max(sx.w,wageFor(sx,c.cc));sx.u=G.season+3;news(sx.n+' takasta takımına katıldı.','tr');}p.w=Math.max(p.w,wageFor(p,G.C[o.c].cc));if(!o.loan)p.u=G.season+ri(2,4);G.offers=G.offers.filter(function(x){return x.p!==o.p;});var star=p.o>c.str+3&&!o.loan;if(star)G.me.fc=clamp(G.me.fc-5,0,100);news(p.n+' '+G.C[o.c].n+(o.loan?' takımına kiralandı.':' takımına satıldı ('+money(o.fee)+').'),'tr');return{ok:1};}
function buyersFor(p,n,loan){var v=value(p),lv=(p.o-54)*3;return shuffle(G.C.filter(function(c){return c.i!==G.me.c&&c.i!==p.c&&c.sq.length<33&&(loan||c.cash>v*.8)&&c.rep<lv+(loan?8:26)&&c.rep>lv-(loan?40:26);})).slice(0,n);}
function shop(p,loan){if(!windowOpen())return[];if(p.sh===G.slot)return[];p.sh=G.slot;var B=buyersFor(p,ri(0,3),loan),v=askPrice(p),out=[];B.forEach(function(c){var o={id:G.nid++,p:p.i,c:c.i,fee:loan?0:rnd(Math.min(c.cash,v*(.62+R()*.36))),loan:loan?1:0,till:G.slot+5};G.offers.push(o);out.push(o);});return out;}
function userBids(){var c=myClub();if(!c||!windowOpen())return;if(c.sq.length>19)c.sq.slice().forEach(function(i){var p=G.P[i];if(!p.rk||p.ln||G.offers.some(function(o){return o.p===i&&o.rkb;}))return;var or=askPrice(p)/p.rk;if(R()>(or>1?.05:or>.8?.02:.003))return;var B=buyersFor(p,6).filter(function(b){return b.cash>=p.rk&&b.rep>c.rep-12;});if(!B.length)return;G.offers=G.offers.filter(function(o){return o.p!==i;});G.offers.push({id:G.nid++,p:i,c:B[0].i,fee:p.rk,loan:0,till:G.slot+3,rkb:1});news(B[0].n+', '+p.n+' için serbest kalma bedelini yatırdı ('+money(p.rk)+'). Oyuncuyu ikna etmezsen gidecek!','tr',{big:1});});c.sq.forEach(function(i){var p=G.P[i];if(p.ln||G.offers.some(function(o){return o.p===i;}))return;var pr=p.l?.2:p.ay?.1:p.lo?.18:(p.o>c.str?.011:.004);if(R()>pr)return;var B=buyersFor(p,1,!!p.lo&&!p.l);if(!B.length)return;var fee=p.lo&&!p.l?0:rnd(Math.min(B[0].cash,askPrice(p)*(p.l?.75+R()*.35:.85+R()*.45)));if(!fee&&!p.lo)return;var of={id:G.nid++,p:i,c:B[0].i,fee:fee,loan:fee?0:1,till:G.slot+6};if(fee>1&&R()<.3){of.n=pick([2,4]);of.pe=pick([40,50,60]);of.fee=fee=rnd(fee*1.07);}else if(fee>.4&&R()<.2){var SX=B[0].sq.map(function(z){return G.P[z];}).filter(function(z){return!z.ln&&z.o>c.str-5&&z.o<p.o+1&&value(z)<fee*.75&&willJoin(z,c)<12;});if(SX.length){var sx=pick(SX);of.sw=sx.i;of.fee=fee=rnd(Math.max(.05,fee-value(sx)*.8));}}G.offers.push(of);news(B[0].n+', '+p.n+' için '+(fee?money(fee)+' önerdi.':'kiralama teklif etti.'),'tr',{big:p.o>c.str+2});});}
function counter(o,fee,pay,pes){if(o.rkb)return{ok:0,t:'Serbest kalma bedelinde pazarlık olmaz.'};var ham=fee;pay=pay||0;fee=fee*(1+pay*.0038)*(o.n&&pes?1.05:1);var p=G.P[o.p],c=G.C[o.c],mx=Math.min(c.cash,value(p)*imp(p)*(1.02+((o.id*37)%30)/100));if(fee<=mx){o.fee=ham;if(pay)o.pay=pay;if(pes){delete o.n;delete o.pe;}return{ok:1,t:c.n+' şartlarını kabul etti: '+money(ham)+(pay?', sonraki satıştan yüzde '+pay:'')+'.'};}if(R()<.45){G.offers=G.offers.filter(function(x){return x!==o;});return{ok:0,end:1,t:c.n+' masadan çekildi.'};}o.fee=rnd(Math.max(o.fee,Math.min(mx,(o.fee+fee)/2)));return{ok:0,t:c.n+' en fazla '+money(o.fee)+' verebileceğini söyledi.'};}
function renewAsk(p){var c=myClub();return Math.max(p.w*1.02,wageFor(p,c.cc)*(1.03+clamp(willJoin(p,c),0,40)*.012))*(p.m<45?1.2:1)*(p.s.ap>9?1+clamp((p.s.rt/p.s.ap-6.55)*.22,0,.2):1);}
function renew(p,wage,yrs,rk){if(p.ay&&p.m<55)return{ok:0,t:p.n+' ayrılmak istiyor, sözleşme konuşmuyor. Önce onu kazanman lazım.'};if(p.ln)return{ok:0,t:'Kiralık oyuncu.'};if(age(p)>=37)return{ok:0,t:p.n+' sezon sonunda futbolu bırakmayı düşünüyor.'};if(willJoin(p,myClub())>34)return{ok:0,t:p.n+' daha büyük bir kulüpte oynamak istiyor.'};var a=renewAsk(p)*(RKF[rk||0]||1);if(wage<a*.97)return{ok:0,t:p.n+' haftalık '+money(a)+' istiyor.'};p.w=wage;if(rk)p.rk=rkBedel(p,rk);else delete p.rk;p.u=Math.max(p.u,G.season+yrs);p.m=clamp(p.m+10,0,100);return{ok:1,t:p.n+' '+p.u+' yılına kadar imzaladı.'};}
function release(p){var c=myClub();if(c.sq.length<=17)return{ok:0,t:'Kadroda en az 17 oyuncu kalmalı.'};if(p.ln)return{ok:0,t:'Kiralık oyuncu serbest bırakılamaz.'};var cost=p.w*Math.max(8,(p.u-G.season)*30-G.slot/3);c.cash-=cost;fin('Fesih bedeli',-cost);moveP(p,-1,0);return{ok:1,t:p.n+' serbest kaldı. Fesih: '+money(cost)};}
function aiMarket(n){var CL=G.C,k;for(k=0;k<n;k++){var c=pick(CL);if(c.i===G.me.c||c.sq.length>=31)continue;
  var cnt={0:0,1:0,2:0,3:0},best={0:[],1:[],2:[],3:[]};c.sq.forEach(function(i){var p=G.P[i];cnt[LINE[p.p]]++;best[LINE[p.p]].push(p.o);});var need=[1,4,4,3],wl=-1,wv=1e9;for(var l=0;l<4;l++){var a=best[l].sort(function(x,y){return y-x;}).slice(0,need[l]),m=a.length?a.reduce(function(x,y){return x+y;},0)/need[l]:0;if(cnt[l]<need[l]*1.6)m-=4;m+=R()*3;if(m<wv){wv=m;wl=l;}}
  var bd=c.cash*.7,bst=null,bs=0;for(var t=0;t<70;t++){var p=pick(G.P);if(p.c<0){if(p.c!==-1||p.o<c.str-6||LINE[p.p]!==wl)continue;}else{if(p.c===c.i||p.c===G.me.c||p.ln||LINE[p.p]!==wl)continue;var S=CL[p.c];if(S.sq.length<=22||(p.tm&&p.tm===G.season))continue;}
   if(p.o<c.str-3||p.o>c.str+9||willJoin(p,c)>10)continue;var pr=p.c<0?0:askPrice(p);if(pr>bd)continue;var sc=p.o-c.str+4+(p.q-p.o)*.35-(age(p)>30?3:0)-pr/(c.cash+1)*3;if(sc>bs){bs=sc;bst=[p,pr];}}
  if(bst){var q=bst[0],fr=q.c;moveP(q,c.i,bst[1]);q.tm=G.season;q.w=Math.max(q.w,wageFor(q,c.cc));q.u=G.season+ri(2,5);var mc=myClub();if(bst[1]>22||(mc&&(c.cc===mc.cc&&c.dv===mc.dv)&&bst[1]>1.5))news(q.n+': '+(fr>=0?CL[fr].n:'Serbest')+' → '+c.n+(bst[1]?' ('+money(bst[1])+')':''),'dtr');}}}

/* ---- Altyapı, sponsor, hedef ---- */
function youthIntake(){var c=myClub();if(!c)return;var n=ri(3,4)+(c.yl>3?1:0),L=[];G.youth=G.youth||[];for(var i=0;i<n;i++){var o=Math.round(clamp(43+c.yl*2.6+c.rep*.08+gauss()*4,42,68)),a=ri(15,18);var p=genPlayer(c.i,o,a,null,R()<.93?c.cc:null);p.q=Math.round(clamp(58+c.yl*3+c.rep*.07+gauss()*8,o+3,93));p.c=-2;p.w=.0006;p.u=G.season+3;L.push(p.i);}G.youth=G.youth.concat(L).slice(-14);news('Altyapıdan '+n+' yeni genç yetenek A takım kapısında bekliyor.','alt');
 G.me.yzs=(G.me.yzs||0)+1;if(R()<.07+c.yl*.02+(G.me.yzs>=4?1:G.me.yzs>=3?.3:0)){G.me.yzs=0;var yp=wpick(['SF','SGK','SLK','OOS','MO','STP','KL'],[3,2,2,3,2,1.5,.8]),yo=Math.round(clamp(c.str-ri(6,10),52,72)),y=genPlayer(c.i,yo,ri(16,17),yp,c.cc);y.q=clamp(Math.round(Math.max(84,c.str+9)+R()*7),84,95);y.c=-2;y.w=.0006;y.u=G.season+3;y.yz=1;y.yh=[[G.season,G.slot,'Altyapıdan yıldız adayı olarak çıktı.']];G.youth=[y.i].concat(G.youth).slice(0,14);kutla({t:'yz',p:y.i,n:y.n});news('Altyapı müdürü heyecanlı: '+y.n+' yıllardır görülen en büyük yetenek!','alt',{big:1});}}
function promote(i){var p=G.P[i],c=myClub();if(c.sq.length>=36)return false;G.youth.splice(G.youth.indexOf(i),1);p.c=c.i;c.sq.push(i);p.u=G.season+3;p.w=wageFor(p,c.cc);return true;}
function dropYouth(i){G.youth.splice(G.youth.indexOf(i),1);G.P[i].c=-1;}
function setAim(){var c=myClub(),K=G.comps[c.cc+c.dv];if(!K)return;var L=K.ids.slice().sort(function(a,b){return G.C[b].str-G.C[a].str;}),r=L.indexOf(c.i)+1,n=L.length,t;if(r===1)t={r:1,t:'Şampiyonluk'};else if(r<=3)t={r:3,t:c.dv?'Üst lige yükselme':'İlk 3'};else if(r<=6)t={r:6,t:c.dv?'Play-off':'İlk 6'};else if(r<=n*.62)t={r:Math.ceil(n*.6),t:'Ligde rahat bir sezon'};else t={r:c.dv?n-2:n-3,t:c.dv?'Alt sıralardan uzak durmak':'Ligde kalmak'};G.me.aim=t;}
var SPES=['Anka Havayolları','Kuzey Telekom','Volta Enerji','Mercan Sigorta','Poyraz Otomotiv','Lodos Lojistik','Atlas Bank','Demir Çimento','Yıldız Market','Orkide Mobilya'];
/* hepsi uydurma markalar: ilk 6 büyük, son 5 yerel */
var SPN={TUR:['Anka Havayolları','Toros Bankası','Kuzey Telekom','Volta Enerji','Mercan Sigorta','Poyraz Otomotiv','Lodos Lojistik','Çınaraltı Market','Demirkaya Çimento','Orkide Mobilya','Gülpınar Süt'],
ENG:['Albion Airways','Northmoor Bank','Kestrel Mobile','Thornbury Energy','Harrowgate Insurance','Pennine Motors','Fairlea Homes','Oakhurst Logistics','Merrivale Tools','Wexcombe Foods','Brindle & Sons'],
ESP:['Aerolíneas Tramontana','Banco Miraflor','Telefonía Meseta','Energía Solana','Seguros Alborada','Motores Cierzo','Aceites Olivar Real','Cerámicas Levantina','Hoteles Costamar','Transportes Guadalén','Muebles Encina'],
ITA:['Linee Aeree Maestrale','Banca Montechiaro','Rete Adriatica','Energia Vallerossa','Assicurazioni Belcolle','Motori Sanverio','Pasta Fiorvento','Caffè Dorabella','Ceramiche Pontenero','Arredi Castelverde','Cantina Roccalta'],
GER:['Nordwald Bank','Steinadler Motoren','Blauhorn Mobilfunk','Rheintal Energie','Falkenberg Versicherung','Alpenflug','Schwarzfels Werkzeuge','Havelstern Logistik','Eichgrund Bau','Lindenhof Bäckerei','Morgentau Molkerei'],
FRA:['Ailes de Provence','Banque Clairval','Mobile Azurine','Énergie Valbrune','Assurances Montfleury','Automobiles Ravenel','Fromagerie Belleroche','Maison Dorimont','Transports Hautvent','Boulangerie Saint-Elme','Meubles Tilleul'],
POR:['Linhas Aéreas Atlântida','Banco Serra Azul','Energia Maré Alta','Rede Lusitânia Móvel','Seguros Boa Vela','Conservas Mar Bravo','Cortiças do Montado','Azulejos Ribeira','Café Miradouro','Vinhos Quinta Clara'],
NED:['Noordzee Bank','Tulpenland Airways','Polder Energie','Zilvermeer Telecom','Waterkant Verzekeringen','Windmolen Motoren','Kaasmakerij De Linde','Fietsen Van Duin','Grachtenhuis Bouw','Bloemen Oranjehof'],
BEL:['Banque des Ardennes','Schelde Energie','Lys Télécom','Verzekeringen Belfort','Meuse Airlines','Chocolaterie Valmont','Wafels De Gouden Ster','Brabant Logistics','Bouwgroep Kempen','Meubles Hautes Fagnes'],
KSA:['Najd Havayolları','Wahat Bank','Rimal Telecom','Safa Energy','Noor Al Sahra Insurance','Qamar Motors','Nakheel Dates','Marjan Hotels','Bawadi Construction','Oud Al Hijaz Perfumes']};
SPN.KSA[0]='Najd Airways';
function spnFor(c,n){var L=SPN[c.cc]||SPN.TUR;return shuffle(c.rep>52?L.slice(0,6):L.slice(-6)).slice(0,n);}
function migrate(x){var c=x.me&&x.me.c!=null?x.C[x.me.c]:null;if(c&&SPN[c.cc]){var n=spnFor(c,3),y=function(s){return s&&(SPES.indexOf(s.n)>=0)&&SPN[c.cc].indexOf(s.n)<0;};(x.spo||[]).forEach(function(s,i){if(y(s))s.n=n[i];});if(y(c.spn))c.spn.n=n[0];}return x;}
function mkSponsors(){var c=myClub(),b=Math.max(.004,c.inc*.16+.004),n=spnFor(c,3);c.spn=null;G.spo=[{n:n[0],t:'Garantili',wk:b*1.0,win:0,ch:0},{n:n[1],t:'Galibiyet primli',wk:b*.6,win:b*.95,ch:0},{n:n[2],t:'Şampiyonluk primli',wk:b*.7,win:0,ch:b*45}];}
function chooseSponsor(k){var c=myClub();c.spn=G.spo[k];G.spo=null;}
function jobOffers(fired,n){var me=G.me;var L=G.C.filter(function(c){return c.dv!=null&&c.i!==me.c&&c.rep<=me.rep+6&&c.rep>=me.rep-(fired?45:12);});if(!L.length)L=G.C.filter(function(c){return c.dv!=null;}).sort(function(a,b){return a.rep-b.rep;}).slice(0,8);var cc=me.c!=null?G.C[me.c].cc:'TUR';shuffle(L);L.sort(function(a,b){return(b.cc===cc?1:0)*(R()<.6?1:0)-(a.cc===cc?1:0)*(R()<.6?1:0);});return L.slice(0,n||4).map(function(c){return c.i;});}
function acceptJob(i){G.fired=false;G.jobs=null;var old=myClub();if(old){old.tac=aiTactic(old);if(G.youth)G.youth.forEach(function(y){G.P[y].c=-1;});old.co='Yeni teknik direktör';}G.me.tak=[];G.me.mh=[];G.me.lp=[];G.me.sm=null;G.me.km=null;G.kamp=null;G.sg=null;if(G.comps.HZR)delete G.comps.HZR;takeClub(i);G.fin={};news(G.C[i].n+' ile anlaştın. Hayırlı olsun hocam!','yon',{big:1});if(G.slot===0||true)youthIntake();}

/* ---- Sezon sonu ---- */
function seasonEnd(){var S={y:G.season,lg:{},eu:{}},P=G.P;G.last={};
 Object.keys(LG).forEach(function(cc){var L=LG[cc],T=table(cc+'0'),K=G.comps[cc+'K'];var pool=P.filter(function(p){return p.c>=0&&G.C[p.c].cc===cc&&G.C[p.c].dv===0;});var ts=pool.slice().sort(function(a,b){return b.s.lg-a.s.lg;})[0];var bp=pool.filter(function(p){return p.s.ap>=18;}).sort(function(a,b){return b.s.rt/b.s.ap-a.s.rt/a.s.ap;})[0]||ts;
  S.lg[cc]={ch:T[0],ru:T[1],cup:K.win,ts:[ts.n,ts.c,ts.s.lg],bp:[bp.n,bp.c,+(bp.s.rt/Math.max(1,bp.s.ap)).toFixed(2)]};G.last[cc]={ch:T[0],ru:T[1],cup:K.win,T:T};
  if(L.l[1]){var B=table(cc+'1'),PO=G.comps[cc+'P'],dn=T.slice(-L.down),up=B.slice(0,L.up);if(L.po&&PO)up.push(PO.win);if(L.bar&&PO&&G.C[PO.win].dv===1){up.push(PO.win);dn.push(PO.ids[0]);}S.lg[cc].up=up;S.lg[cc].dn=dn;}});
 ['UCL','UEL','UECL'].forEach(function(k){S.eu[k]=G.comps[k].win;});
 var all=P.filter(function(p){return p.c>=0&&p.s.ap>=20;}).sort(function(a,b){return(b.s.rt/b.s.ap+b.o*.05+b.s.g*.01)-(a.s.rt/a.s.ap+a.o*.05+a.s.g*.01);});S.pot=all[0]?[all[0].n,all[0].c,all[0].s.g,all[0].s.a,+(all[0].s.rt/all[0].s.ap).toFixed(2)]:null;
 var xi=[],u={};var mc=myClub();if(mc){var Lq=P.filter(function(p){return p.c>=0&&G.C[p.c].cc===mc.cc&&G.C[p.c].dv===mc.dv&&p.s.ap>=15;}).sort(function(a,b){return b.s.rt/b.s.ap-a.s.rt/a.s.ap;});FORM['4-3-3'].forEach(function(z){var q=Lq.find(function(p){return!u[p.i]&&fit(p,z[0])>=.94;});if(q){u[q.i]=1;xi.push([q.n,q.c,z[0]]);}});}
 S.xi=xi;if(G.aw&&G.aw.y===G.season){var bo=G.aw.A[G.aw.A.length-1].w,bp_=G.P[bo.p];if(bp_&&bp_.n===bo.n){S.pot=[bo.n,bo.c,bp_.s.g,bp_.s.a,+(bp_.s.rt/Math.max(1,bp_.s.ap)).toFixed(2)];S.bo=1;}var ax=G.aw.A.find(function(a){return a.xi;});if(mc&&ax&&G.aw.l===G.comps[mc.cc+mc.dv].n)S.xi=ax.xi.map(function(z){return[z[1],z[2],z[3]];});var ay=G.aw.A.find(function(a){return a.ad===G.aw.l+' yılın oyuncusu';});if(mc&&mc.dv===0&&ay&&G.aw.l===G.comps[mc.cc+'0'].n){var q_=G.P[ay.w.p];if(q_&&q_.s.ap)S.lg[mc.cc].bp=[ay.w.n,ay.w.c,+(q_.s.rt/q_.s.ap).toFixed(2)];}}if(G.nt&&G.nt.tur&&G.nt.tur.win)S.nt=[G.nt.tur.n,ntT(G.nt.tur.win).n,ntT(G.nt.tur.ru).n];
 if(mc){var K=G.comps[mc.cc+mc.dv],r=rank(K.id,mc.i);S.me={c:mc.i,r:r,l:K.n,aim:G.me.aim};G.me.car.push({y:G.season,c:mc.i,r:r,l:K.n,cup:G.comps[mc.cc+'K'].win===mc.i,w:G.me.w,d:G.me.d,ls:G.me.l});
  if(G.me.aim){var d=G.me.aim.r-r;G.me.bc=clamp(G.me.bc+(d>=0?10+Math.min(8,d*2):Math.max(-32,d*4.5)),0,100);G.me.rep=clamp(G.me.rep+clamp(d*.8,-6,6)+(r===1?3:0),1,100);}
  if(r===1&&mc.spn&&mc.spn.ch){mc.cash+=mc.spn.ch;fin('Şampiyonluk primi',mc.spn.ch);}var ust=mc.inc*52*.8+6,fz=mc.cash-ust;if(fz>0){fz*=.6;mc.cash-=fz;fin('Borç ödemesi ve yatırım',-fz);news('Yönetim, kasadaki fazlanın '+money(fz)+' kadarını kulüp borçlarına ve yatırımlara ayırdı.','para');}S.fin=G.fin;S.top=mc.sq.map(function(i){return P[i];}).sort(function(a,b){return b.s.g-a.s.g;}).slice(0,3).map(function(p){return[p.n,p.s.g,p.s.a,p.s.ap];});}
 G.hist.push(S);G.sum=S;return S;}
function newSeason(){var P=G.P,S=G.sum;ntClear();
 /* yükselme/düşme */
 Object.keys(LG).forEach(function(cc){var x=S.lg[cc];if(!x.up)return;x.dn.forEach(function(i){var c=G.C[i];c.dv=1;c.inc*=.62;c.rep=Math.max(4,c.rep-5);if(i===G.me.c)news('Küme düştük. Gelirler azalacak.','lig',{big:1});});x.up.forEach(function(i){var c=G.C[i];c.dv=0;c.inc*=1.45;c.cash+=5*LG[cc].tv;c.rep=Math.min(99,c.rep+5);if(i===G.me.c)news('Üst lige yükseldik!','lig',{big:1});});});
 /* Avrupa */
 var q={UCL:[],UEL:[],UECL:[]},used={};Object.keys(LG).forEach(function(cc){if(!EUQ.UCL[cc])return;var T=G.last[cc].T.slice(),i=0,k;for(k=0;k<EUQ.UCL[cc];k++){q.UCL.push(T[i]);used[T[i++]]=1;}var cw=G.last[cc].cup,n=EUQ.UEL[cc];if(cw!=null&&!used[cw]){q.UEL.push(cw);used[cw]=1;n--;}while(n>0){if(!used[T[i]]){q.UEL.push(T[i]);used[T[i]]=1;n--;}i++;}n=EUQ.UECL[cc];while(n>0){if(!used[T[i]]){q.UECL.push(T[i]);used[T[i]]=1;n--;}i++;}});
 var oth=G.C.filter(function(c){return c.dv==null;}).sort(function(a,b){return b.str+gauss()*2-a.str-gauss()*2;}).map(function(c){return c.i;});['UCL','UEL','UECL'].forEach(function(k){while(q[k].length<36&&oth.length)q[k].push(oth.shift());if(k!=='UCL')return;});
 var rest=G.C.filter(function(c){return c.dv===0&&c.cc!=='KSA'&&!used[c.i];}).sort(function(a,b){return b.str-a.str;});while(q.UECL.length<36)q.UECL.push(rest.shift().i);
 G.euQ=q;G.season++;G.slot=0;
 /* oyuncular */
 for(var i=0;i<P.length;i++){var p=P[i];if(p.s.ap||p.c===G.me.c){p.h=p.h||[];if(p.c>=0)p.h.push([G.season-1,p.c,p.s.ap,p.s.g,p.s.a]);if(p.h.length>8)p.h.shift();}
  if(p.c===-9)continue;p.os=0;delete p.pr;if(p.ln){var own=p.ln.c,cur=G.C[p.c];if(cur){cur.sq.splice(cur.sq.indexOf(p.i),1);}p.c=own;delete p.ln;if(G.C[own])G.C[own].sq.push(p.i);}
  p.j=0;p.x=0;var a=age(p);if(p.c===-2)continue;
  if(a>=34&&R()<(a-33)*.16-(p.o>78?.12:0)||a>=41){if(p.c===G.me.c){var ef=G.C[p.c].kt&&G.C[p.c].kt.o[p.n];if(ef&&efsPuan(ef)>=150)news('Kulüp efsanesi '+p.n+' futbolu bıraktı. Müzeden formasını emekli edebilirsin.','kupa',{big:1});else news(p.n+' futbolu bıraktı.','genel');}dropFrom(p);p.c=-9;continue;}
  if(p.c>=0&&p.u<=G.season){if(p.c===G.me.c){news(p.n+' sözleşmesi bittiği için ayrıldı.','soz',{big:p.o>G.C[p.c].str});dropFrom(p);p.c=-1;}
   else if(R()<.78){p.u=G.season+ri(1,4);p.w=Math.max(p.w*.95,wageFor(p,G.C[p.c].cc));}else{dropFrom(p);p.c=-1;}}
  if(p.c===-1&&a>=33&&R()<.5)p.c=-9;}
 if(G.youth)G.youth=G.youth.filter(function(y){if(age(P[y])>19){var yk=myClub();if(P[y].yz&&yk&&yk.sq.length<36){P[y].c=yk.i;yk.sq.push(y);P[y].u=G.season+3;P[y].w=wageFor(P[y],yk.cc);news(P[y].n+' altyapıdan A takıma yükseldi.','alt',{big:1});}else P[y].c=-1;return false;}return true;});
 /* kulüpler */
 G.C.forEach(function(c){strength(c);var me=c.i===G.me.c;if(!me){var n=ri(1,3);for(var k=0;k<n&&c.sq.length<30;k++){var g=genPlayer(c.i,Math.round(clamp(c.str-ri(8,16),44,70)),ri(16,19));if(R()<.12)g.q=Math.min(94,g.q+ri(4,12));c.sq.push(g.i);}
   fillSquad(c,23);if(c.sq.length>31){c.sq.map(function(i){return P[i];}).sort(function(a,b){return a.o+(a.q-a.o)*.5-b.o-(b.q-b.o)*.5;}).slice(0,c.sq.length-30).forEach(function(p){dropFrom(p);p.c=-1;});}}
  else if(c.sq.length<16)fillSquad(c,18);
  strength(c);var tr=clamp((c.str-54)*3,4,99);c.rep=clamp(Math.round(c.rep*.7+tr*.3),4,99);if(!me){var wb=wageBill(c);c.inc=c.inc*.6+(wb*1.0+.0035*Math.pow(c.rep/10,2.1)*.35)*.4;c.tac=aiTactic(c);if(c.cash>280)c.cash=280;}else{c.inc*=1+clamp((G.me.fc-50)/600,-.06,.08);}});
 G.C.forEach(ktTemizle);trimPlayers();G.sg=null;G.fin={};G.sum=null;G.aw=null;G.awq=0;G.me.w0=G.me.w;
 startSeason();if(G.me.c!=null){repairXI(myClub());var jb=G.me.rep>G.C[G.me.c].rep-4&&R()<.75?jobOffers(false,2):null;if(jb&&jb.length&&!G.fired)G.jobs=jb;}
}
function dropFrom(p){var c=G.C[p.c];if(!c)return;var k=c.sq.indexOf(p.i);if(k>=0)c.sq.splice(k,1);if(c.tac&&c.tac.xi)c.tac.xi=c.tac.xi.map(function(i){return i===p.i?null:i;});if(c.tac&&c.tac.bn)c.tac.bn=c.tac.bn.filter(function(i){return i!==p.i;});}
/* emeklileri veri dizisinden temizler (kayıt dosyası şişmesin) */
function trimPlayers(){var map={},N=[];var free=G.P.filter(function(p){return p.c===-1;}).sort(function(a,b){return b.o-a.o;}).slice(500);free.forEach(function(p){p.c=-9;});G.P.forEach(function(p){if(p.c===-9)return;map[p.i]=N.length;N.push(p);});N.forEach(function(p){p.i=map[p.i];});var m=function(i){return i==null?null:(map[i]==null?null:map[i]);};G.P=N;G.C.forEach(function(c){c.sq=c.sq.map(m).filter(function(x){return x!=null;});var t=c.tac;if(t){if(t.xi)t.xi=t.xi.map(m);if(t.bn)t.bn=t.bn.map(m).filter(function(x){return x!=null;});['cap','fk','pk','ck'].forEach(function(k){t[k]=m(t[k]);});}});G.youth=(G.youth||[]).map(m).filter(function(x){return x!=null;});(G.me.tk||[]).forEach(function(t){t.xi=(t.xi||[]).map(m);t.bn=(t.bn||[]).map(m).filter(function(x){return x!=null;});});G.offers=[];G.tl=(G.tl||[]).map(function(x){x[2]=m(x[2]);return x;}).filter(function(x){return x[2]!=null;});G.watch=(G.watch||[]).map(m).filter(function(x){return x!=null;});}
/* ================= DERBİLER ================= */
var DERL='Galatasaray|Fenerbahçe|Kıtalararası Derbi|3;Galatasaray|Beşiktaş|İstanbul derbisi|3;Fenerbahçe|Beşiktaş|İstanbul derbisi|3;Trabzonspor|Fenerbahçe|Büyük rekabet|2;Trabzonspor|Galatasaray|Büyük maç|1;Trabzonspor|Beşiktaş|Büyük maç|1;Trabzonspor|Rizespor|Karadeniz derbisi|2;Trabzonspor|Samsunspor|Karadeniz derbisi|1;Bursaspor|Beşiktaş|Büyük rekabet|1;Kayserispor|Sivasspor|İç Anadolu derbisi|2;Alanyaspor|Antalyaspor|Akdeniz derbisi|2;Kasımpaşa|Eyüpspor|Haliç derbisi|1;Kasımpaşa|Fatih Karagümrük|Haliç derbisi|1;Eyüpspor|Fatih Karagümrük|Haliç derbisi|1;Mardin 1969|Batman Petrolspor|Bölge derbisi|1;Bodrum FK|Muğlaspor|Muğla derbisi|2;Gençlerbirliği|Keçiörengücü|Ankara derbisi|1;Göztepe|Manisa FK|Ege derbisi|1;Kocaelispor|Pendikspor|Marmara derbisi|1;'+
'Liverpool|Manchester United|Büyük rekabet|3;Liverpool|Everton|Merseyside derbisi|3;Manchester United|Manchester City|Manchester derbisi|3;Arsenal|Tottenham|Kuzey Londra derbisi|3;Chelsea|Tottenham|Londra derbisi|2;Chelsea|Fulham|Batı Londra derbisi|2;Chelsea|Arsenal|Londra derbisi|2;Newcastle|Sunderland|Tyne-Wear derbisi|3;Aston Villa|Birmingham City|Birmingham derbisi|3;Crystal Palace|Brighton|M23 derbisi|2;West Bromwich|Wolves|Black Country derbisi|3;Southampton|Portsmouth|Güney kıyısı derbisi|3;Cardiff City|Swansea City|Güney Galler derbisi|3;Nottingham Forest|Derby County|Doğu Midlands derbisi|3;Burnley|Blackburn Rovers|Doğu Lancashire derbisi|3;Ipswich|Norwich|Doğu Anglia derbisi|3;West Ham|Millwall|Doğu Londra derbisi|3;Bristol City|Cardiff City|Severn derbisi|1;Leeds United|Manchester United|Gül derbisi|2;Preston|Blackburn Rovers|Lancashire derbisi|1;Brentford|Fulham|Batı Londra derbisi|1;QPR|Fulham|Batı Londra derbisi|1;'+
'Barcelona|Real Madrid|El Clásico|3;Real Madrid|Atlético Madrid|Madrid derbisi|3;Barcelona|Espanyol|Katalonya derbisi|2;Sevilla|Real Betis|Sevilla derbisi|3;Athletic Club|Real Sociedad|Bask derbisi|3;Valencia|Levante|Valencia derbisi|2;Celta|Deportivo La Coruña|Galiçya derbisi|3;Real Oviedo|Sporting Gijón|Asturias derbisi|3;Las Palmas|Tenerife|Kanarya derbisi|3;Valencia|Villarreal|Bölge derbisi|1;Getafe|Leganés|Güney Madrid derbisi|2;Granada|Almería|Endülüs derbisi|1;Málaga|Granada|Endülüs derbisi|1;'+
'Inter|Milan|Milano derbisi|3;Juventus|Inter|İtalya derbisi|3;Juventus|Torino|Torino derbisi|3;Roma|Lazio|Roma derbisi|3;Genoa|Sampdoria|Cenova derbisi|3;Napoli|Juventus|Büyük rekabet|2;Roma|Napoli|Güneş derbisi|2;Fiorentina|Juventus|Büyük rekabet|2;Pisa|Empoli|Toskana derbisi|1;Padova|Vicenza|Veneto derbisi|2;Hellas Verona|Vicenza|Veneto derbisi|2;Venezia|Padova|Veneto derbisi|1;Benevento|Avellino|Campania derbisi|2;Parma|Modena|Emilia derbisi|1;Sassuolo|Modena|Emilia derbisi|2;'+
'Borussia Dortmund|Schalke 04|Ruhr derbisi|3;Bayern Münih|Borussia Dortmund|Büyük rekabet|3;Köln|Mönchengladbach|Ren derbisi|3;Köln|Bayer Leverkusen|Ren derbisi|2;Hamburg|Werder Bremen|Kuzey derbisi|3;Hertha BSC|Union Berlin|Berlin derbisi|3;Hamburg|FC St. Pauli|Hamburg derbisi|3;Hannover 96|Eintracht Braunschweig|Aşağı Saksonya derbisi|3;1. FC Nürnberg|Greuther Fürth|Franken derbisi|3;Eintracht Frankfurt|Mainz 05|Ren-Main derbisi|2;Dynamo Dresden|1. FC Magdeburg|Doğu derbisi|2;Schalke 04|VfL Bochum|Küçük Ruhr derbisi|1;Karlsruher SC|Stuttgart|Güneybatı derbisi|2;Freiburg|Stuttgart|Güneybatı derbisi|1;'+
'Paris Saint-Germain|Marsilya|Le Classique|3;Lyon|Saint-Étienne|Rhône derbisi|3;Lille|Lens|Kuzey derbisi|3;Nice|Monaco|Côte d’Azur derbisi|2;Rennes|Nantes|Bretonya derbisi|2;Paris Saint-Germain|Paris FC|Paris derbisi|2;Brest|Guingamp|Bretonya derbisi|2;Rennes|Brest|Bretonya derbisi|1;Strasbourg|Metz|Doğu derbisi|2;Nancy|Metz|Lorraine derbisi|3;Marsilya|Lyon|Olimpik derbi|2;Lorient|Brest|Bretonya derbisi|1;'+
'Benfica|Sporting CP|Lizbon derbisi|3;Benfica|Porto|O Clássico|3;Porto|Sporting CP|Büyük rekabet|3;Braga|Vitória Guimarães|Minho derbisi|3;Marítimo|Nacional|Madeira derbisi|3;Ajax|Feyenoord|De Klassieker|3;Ajax|PSV|Büyük rekabet|2;Feyenoord|PSV|Büyük rekabet|2;Feyenoord|Sparta Rotterdam|Rotterdam derbisi|2;Groningen|Heerenveen|Kuzey derbisi|3;Cambuur|Heerenveen|Friesland derbisi|3;'+
'Club Brugge|Anderlecht|Büyük rekabet|3;Club Brugge|Cercle Brugge|Brugge derbisi|3;Anderlecht|Standard Liège|Büyük rekabet|3;Union Saint-Gilloise|Anderlecht|Brüksel derbisi|2;Genk|Sint-Truiden|Limburg derbisi|2;Standard Liège|Charleroi|Valon derbisi|2;Gent|Club Brugge|Flaman derbisi|2;Antwerp|SK Beveren|Schelde derbisi|2;'+
'Al Hilal|Al Nassr|Riyad derbisi|3;Al Ahli|Al Ittihad|Cidde derbisi|3;Al Hilal|Al Ittihad|Suudi klasiği|3;Al Shabab|Al Nassr|Riyad derbisi|1;Al Shabab|Al Hilal|Riyad derbisi|1;Al Ettifaq|Al Qadsiah|Doğu derbisi|2;Panathinaikos|Olympiakos|Ezeli rekabet|3;AEK|Olympiakos|Atina derbisi|2;AEK|Panathinaikos|Atina derbisi|3;Slavia Prag|Sparta Prag|Prag derbisi|3;Dinamo Zagreb|Hajduk Split|Ezeli rekabet|3;Levski Sofya|CSKA Sofya|Ezeli derbi|3;Celtic|Hearts|İskoç rekabeti|1;Salzburg|Sturm Graz|Büyük rekabet|1',DERM=null;
function derby(a,b){if(typeof a!=='number'||typeof b!=='number')return null;if(!DERM){DERM={};DERL.split(';').forEach(function(x){var z=x.split('|');DERM[z[0]+'|'+z[1]]=DERM[z[1]+'|'+z[0]]={n:z[2],l:+z[3]};});}return DERM[G.C[a].n+'|'+G.C[b].n]||null;}

/* ================= BÜTÇE ================= */
function setBudget(){var c=myClub(),tk=(G.me.tak||[]).reduce(function(a,t){return a-t.y*t.v*Math.min(2,t.n);},0);G.me.bud=rnd(Math.max(.2,Math.max(0,c.cash)*[.6,.5,.42][G.opts.diff]*(.75+G.me.bc/200)-Math.max(0,tk)*.6));G.me.ek=0;}
function askBudget(){var c=myClub(),m=G.me,b=Math.max(0,c.cash-m.bud);if(m.ek)return{ok:0,t:'Yönetim bu dönem ek bütçe talebini zaten yanıtladı.'};m.ek=1;var v=rnd(b*.4);if(m.bc<45||v<.1||R()>.25+m.bc/140){m.bc=clamp(m.bc-3,0,100);return{ok:0,t:m.bc<45?'Yönetim sonuçlardan memnun değil, ek bütçe vermedi.':'Yönetim şu an daha fazlasını ayıramayacağını söyledi.'};}m.bud=rnd(m.bud+v);return{ok:1,t:'Yönetim transfer bütçene '+money(v)+' ekledi.'};}

/* ================= OYUNCULARLA İLİŞKİ ================= */
var TLK={
sure:{t:function(p){return'Hocam, '+(p.os||4)+' maçtır yeterince oynamıyorum. Bu takımda daha çok süre almayı hak ediyorum.';},o:[['soz','Söz veriyorum: önündeki 6 maçın en az 3’ünde oynayacaksın'],['hak','Formayı antrenmanda kazanacaksın'],['git','Mutlu değilsen ayrılabilirsin']]},
zam:{t:function(p){return'Bu sezon takımı taşıyanlardan biriyim ama maaşım bunu göstermiyor. Yeni sözleşme konuşalım mı?';},o:[['yenile','Haklısın, oturup konuşalım'],['bekle','Sezon sonunda değerlendireceğiz'],['yok','Maaşın gayet yeterli']]},
genc:{t:function(p){return'Hocam, gelişmek için oynamam lazım. Beni bir yere kiralık gönderir misiniz?';},o:[['kira','Olur, sana kulüp bulalım'],['kal','Burada kal, şansın gelecek'],['sus','Karar bana ait, işine bak']]},
ayril:{t:function(p){return'Kariyerimde bir üst seviyeye çıkmak istiyorum. İyi bir teklif gelirse önümü kapatmayın.';},o:[['ikna','Bu takımı birlikte zirveye taşıyacağız'],['teklif','Uygun teklif gelirse izin veririm'],['hayir','Sözleşmen var, burada kalıyorsun']]}};
function talk(p,k){G.me.tlk=G.me.tlk||[];if(G.me.tlk.length>=3||(p.tc||0)>gun())return;p.tc=gun()+20;G.me.tlk.push({id:G.nid++,p:p.i,k:k,t:TLK[k].t(p),till:gun()+6});}
function gun(){return G.season*100+G.slot;}
function weeklyTalk(c){var L=c.sq.map(function(i){return G.P[i];}).filter(function(p){return!p.ln;}),O=L.filter(function(p){return p.p!=='KL';}).sort(function(a,b){return b.o-a.o;}),me=G.me;
 me.tlk=(me.tlk||[]).filter(function(t){var p=G.P[t.p];if(!p||p.c!==c.i)return false;if(t.till<gun()){p.m=clamp(p.m-9,0,100);news(p.n+' konuşma isteğine yanıt alamadığı için kırgın.','oy');return false;}return true;});
 shuffle(L).forEach(function(p){var a=age(p),r=O.indexOf(p),av=p.s.ap?p.s.rt/p.s.ap:0;if(p.j)return;
  if(r>=0&&r<14&&p.o>=c.str-1.5&&(p.os||0)>=4&&!p.pr&&!p.ay&&R()<.45)talk(p,'sure');
  else if(p.s.ap>=10&&av>=6.75&&p.w<wageFor(p,c.cc)*.92&&R()<.1)talk(p,'zam');
  else if(a<=21&&(p.os||0)>=7&&p.q-p.o>6&&!p.lo&&p.o<c.str-3&&R()<.12)talk(p,'genc');
  else if((G.slot<5||(G.slot>38&&G.slot<44))&&p.o>c.str+4&&(p.o-54)*3>c.rep+18&&!p.ay&&R()<.22)talk(p,'ayril');
  if(p.ay){if(p.m>64||(p.os||0)===0&&R()<.12){p.ay=0;news(p.n+' yeniden takımda mutlu.','oy');}else p.m=clamp(p.m-.6,10,100);}});}
function answer(id,k){var me=G.me,t=me.tlk.find(function(x){return x.id===id;});if(!t)return null;var p=G.P[t.p],r;me.tlk=me.tlk.filter(function(x){return x!==t;});
 function m(d){p.m=clamp(p.m+d,5,100);}
 switch(k){
 case'soz':p.pr=[6,3];m(9);r=p.n+' sözüne güveniyor. 6 maç içinde en az 3 kez oynat, yoksa güvenini kaybedersin.';break;
 case'hak':if(R()<.45+me.rep/300){m(-3);r=p.n+' bunu bir meydan okuma olarak gördü, daha çok çalışacak.';}else{m(-13);r=p.n+' bu cevaptan hoşlanmadı.';}p.os=1;break;
 case'git':p.ay=1;p.l=1;m(-4);r=p.n+' satış listesine kondu.';break;
 case'yenile':m(3);r='';break;
 case'bekle':m(-4);r=p.n+' şimdilik bekleyecek.';break;
 case'yok':m(-14);r=p.n+' kendini değersiz hissediyor.';break;
 case'kira':p.lo=1;p.os=0;m(6);r=p.n+' kiralık listesine kondu.';break;
 case'kal':m(-2);p.os=0;r=p.n+' şansını bekleyecek.';break;
 case'sus':m(-12);r=p.n+' küstü.';break;
 case'ikna':if(R()<(me.bc+me.rep)/210){m(8);r=p.n+' ikna oldu, kalıyor.';}else{m(-6);p.ay=1;r=p.n+' ikna olmadı, gözü dışarıda.';}break;
 case'teklif':m(4);p.l=1;r=p.n+' dürüstlüğün için teşekkür etti. Satış listesine kondu.';break;
 case'hayir':m(-15);p.ay=R()<.5?1:0;r=p.n+' bu cevaba çok kızdı.';break;}
 return{t:r,p:p.i,ac:k==='yenile'?'yenile':null};}
function talkTo(p,k){if((p.tg||0)>gun())return'Onunla yakın zamanda konuştun. Birkaç hafta bekle.';p.tg=gun()+8;var av=p.s.ap?p.s.rt/p.s.ap:6.3;
 if(k==='ov'){if(av>=6.6){p.m=clamp(p.m+8,0,100);return p.n+' övgünle keyiflendi.';}p.m=clamp(p.m+1,0,100);return p.n+' övgüyü pek inandırıcı bulmadı.';}
 if(k==='el'){if(av<6.25&&R()<.65){p.m=clamp(p.m+6,0,100);return p.n+' eleştiriyi kabul etti, toparlanmak istiyor.';}p.m=clamp(p.m-11,0,100);return p.n+' eleştiriyi haksız buldu.';}
 p.pr=[6,3];p.m=clamp(p.m+7,0,100);return p.n+' söz verdiğin süreyi bekliyor: 6 maçta en az 3.';}
function relMatch(s){var g={};s.on.concat(s.off).forEach(function(q){g[q.p.i]=q.mins||0;});s.c.sq.forEach(function(i){var p=G.P[i],mn=g[i]||0;if(p.j&&!mn)return;if(mn>=25)p.os=0;else if(!p.x)p.os=(p.os||0)+1;
  if(p.pr){p.pr[0]--;if(mn>=25)p.pr[1]--;if(p.pr[1]<=0){delete p.pr;p.m=clamp(p.m+10,0,100);news(p.n+' sözünü tuttuğun için sana daha çok güveniyor.','oy');}else if(p.pr[0]<=0||p.pr[0]<p.pr[1]){delete p.pr;p.ay=1;p.m=clamp(p.m-24,5,100);news(p.n+': "Hoca sözünü tutmadı." Takımdan ayrılmak istiyor.','oy',{big:1});}}});}

/* ================= RAKİP ANALİZİ ================= */
function calcSide(c,xi){var S=slots(c.tac),a=[0,0,0],w=[0,0,0],gk=30,wd=[],ce=[],fb=[],cb=[],hz=0;xi.forEach(function(i,k){if(i==null)return;var p=G.P[i],s=S[k][0],v=eff(p,s),x=W[s];if(s==='KL'){gk=v;return;}for(var z=0;z<3;z++){a[z]+=v*x[z];w[z]+=x[z];}if(has(p,'Hız'))hz++;if(s==='SGK'||s==='SLK')wd.push(v);if(s==='SF'||s==='OOS')ce.push(v);if(s==='SGB'||s==='SLB')fb.push(v);if(s==='STP'||s==='DOS')cb.push(v);});
 var av=function(l,d){return l.length?l.reduce(function(m,n){return m+n;},0)/l.length:d;},q=a.map(function(z,i){return w[i]?z/w[i]:40;});return{q:q,gk:gk,wide:wd.length?av(wd):av(fb,55)-6,cen:av(ce,q[0]-5),fb:av(fb,q[2]-6),cb:av(cb,q[2]),hz:hz,pas:xi.filter(function(i){return i!=null&&G.P[i].p!=='KL'&&has(G.P[i],'Pas');}).length,en:av(xi.filter(function(i){return i!=null;}).map(function(i){return G.P[i].e;}),90)};}
function analyze(f,my){var ev=f.h===my.i,o=G.C[ev?f.a:f.h];strength(o);var S=slots(o.tac),xi=autoXI(o,S),R1=calcSide(o,xi),myx=(my.tac.xi||autoXI(my,slots(my.tac))).map(function(i){return i;}),B=calcSide(my,myx),df=my.str-o.str+(f.neu?0:ev?2:-2);
 var wd=B.wide-R1.fb,cn=B.cen-R1.cb,on={};on.ch=wd<-1.5&&cn<-1.5?0:wd>=cn?1:2;on.men=df>7?3:df>-5?2:df>-11?1:0;if(f.leg===2&&f.ag1){var ag=ev?f.ag1[1]-f.ag1[0]:f.ag1[0]-f.ag1[1];if(ag<0)on.men=Math.min(4,on.men+1);else if(ag>1)on.men=Math.max(1,on.men-1);}
 on.ln=R1.hz>=3?0:R1.hz<2&&df>-4?2:1;on.pr=R1.en<78||df>5?2:B.en<72?0:1;var sfi=slots(my.tac).findIndex(function(z){return z[0]==='SF';}),sf=sfi>=0&&myx[sfi]!=null?G.P[myx[sfi]]:null;on.ps=B.pas>=3?0:sf&&(has(sf,'Kafa')||has(sf,'Güç'))?2:1;on.tm=df>4?2:df<-8?0:1;on.sr=1;var hv=hava(f);if((hv.k==='kar'||hv.k==='sag')&&on.ps===0)on.ps=1;if(hv.k==='sic'){on.pr=Math.min(1,on.pr);on.tm=Math.min(1,on.tm);}
 var zy=[['Bekler',R1.fb],['Stoperler',R1.cb],['Orta saha',R1.q[1]],['Kaleci',R1.gk]].sort(function(a,b){return a[1]-b[1];});
 var L=o.sq.map(function(i){return G.P[i];});
 return{o:o,hv:hv,xi:xi,S:S,opp:R1,me:B,on:on,zayif:zy[0][0],guclu:R1.wide>R1.cen+1.5?'Kanat hücumları':R1.cen>R1.wide+1.5?'Merkezden hücum':'Dengeli hücum',key:xi.filter(function(i){return i!=null;}).map(function(i){return G.P[i];}).sort(function(a,b){return b.o-a.o;}).slice(0,3),gol:L.slice().sort(function(a,b){return b.s.g-a.s.g;})[0],yok:L.filter(function(p){return!avail(p,o);}).sort(function(a,b){return b.o-a.o;}).slice(0,5),df:df};}

/* ================= ÖDÜL HAFTASI ================= */
var AWS=75;
function kutla(x){G.me.kut=G.me.kut||[];x.y=G.season;G.me.kut.push(x);}
function bsk(c){if(!c.bsk)c.bsk=randName(DATA.names[c.cc]?c.cc:'ENG');return c.bsk;}
function awards(){var mc=myClub();if(!mc)return;var P=G.P.filter(function(p){return p.c>=0&&p.s.ap>=16;}),av=function(p){return p.s.rt/p.s.ap;},A=[],cc=mc.cc,dv=mc.dv,K=G.comps[cc+dv];
 var ALV={};['UCL','UEL','UECL'].forEach(function(k,z){var E=G.comps[k];G.fx.forEach(function(f){if(f.c===k&&f.kr>=2)[f.h,f.a].forEach(function(c){ALV[c]=Math.max(ALV[c]||0,(f.kr-1)*[2.2,1,.6][z]);});});});
 function yz(p,x){return{p:p.i,n:p.n,c:p.c,x:x};}
 function sc(p){return av(p)*11+p.o*.95+p.s.g*.34+p.s.a*.22+G.C[p.c].rep*.1+(ALV[p.c]||0);}
 function ver(p,t,m){p.od=p.od||[];p.od.push([G.season,t]);p.m=clamp(p.m+(m||8),0,100);}
 function ist(p){return p.p==='KL'?p.s.cs+' maçta gol yemedi, ortalama '+av(p).toFixed(2).replace('.',','):p.s.g+' gol, '+p.s.a+' asist, ortalama '+av(p).toFixed(2).replace('.',',');}
 function ekle(k,ad,L,al){if(!L.length)return;var w=L[0];A.push({k:k,ad:ad,al:al||'',L:shuffle(L.slice(0,3)),w:w});return w;}
 var dun=P.slice().sort(function(a,b){return sc(b)-sc(a);});
 var ge=dun.filter(function(p){return age(p)<=21;}).slice(0,3),ka=P.filter(function(p){return p.p==='KL';}).sort(function(a,b){return(av(b)*9+b.s.cs*.35+b.o*.6)-(av(a)*9+a.s.cs*.35+a.o*.6);}).slice(0,3),go=P.filter(function(p){return G.C[p.c].dv===0;}).sort(function(a,b){return b.s.lg-a.s.lg||b.o-a.o;}).slice(0,3);
 var lig=P.filter(function(p){return G.C[p.c].cc===cc&&G.C[p.c].dv===dv;}),lo=lig.slice().sort(function(a,b){return(av(b)*10+b.s.lg*.3+b.s.la*.2+b.o*.25)-(av(a)*10+a.s.lg*.3+a.s.la*.2+a.o*.25);});
 var T=table(K.id),be=K.ids.slice().sort(function(a,b){return G.C[b].str-G.C[a].str;}),n=T.length;
 var KL=T.map(function(c,i){var fark=be.indexOf(c)-i;return{c:c,i:i,f:fark,s:fark*1.15+(n-i)*.42+(i===0?2.2:0)+(ALV[c]||0)*.8+R()*.8};}).sort(function(a,b){return b.s-a.s;});
 ekle('O_D',K.n+' yılın genç oyuncusu',lig.filter(function(p){return age(p)<=21;}).sort(function(a,b){return(av(b)*8+b.o*.5+b.s.g*.2)-(av(a)*8+a.o*.5+a.s.g*.2);}).slice(0,3).map(function(p){return yz(p,ist(p));}));
 ekle('O_C',K.n+' yılın kalecisi',lig.filter(function(p){return p.p==='KL';}).sort(function(a,b){return(av(b)*9+b.s.cs*.4)-(av(a)*9+a.s.cs*.4);}).slice(0,3).map(function(p){return yz(p,ist(p));}));
 var u={},xi=[];FORM['4-3-3'].forEach(function(z){var q=lo.find(function(p){return!u[p.i]&&fit(p,z[0])>=.94;});if(q){u[q.i]=1;xi.push([q.i,q.n,q.c,z[0]]);ver(q,K.n+' sezonun 11’i',4);}});A.push({k:'O_A',ad:K.n+' sezonun 11’i',xi:xi});
 ekle('O_A',K.n+' yılın oyuncusu',lo.slice(0,3).map(function(p){return yz(p,ist(p));}));
 var tk=function(o){return(o.i+1)+'. sırada, beklenti '+(be.indexOf(o.c)+1)+'. sıraydı';};
 var hw=ekle('O_B',K.n+' yılın teknik direktörü',KL.slice(0,3).map(function(o){return{n:o.c===mc.i?G.me.n:G.C[o.c].co||'Teknik direktör',c:o.c,x:tk(o),me:o.c===mc.i};}));
 var bw=ekle('O_E',K.n+' yılın başkanı',T.map(function(c,i){var C=G.C[c];return{c:c,s:(be.indexOf(c)-i)*.8+Math.min(6,C.cash/40)+(C.lf.filter(function(x){return x==='G';}).length)*.5+(n-i)*.2+R()*1.5};}).sort(function(a,b){return b.s-a.s;}).slice(0,3).map(function(o){return{n:bsk(G.C[o.c]),c:o.c,x:G.C[o.c].n+', kasa '+money(G.C[o.c].cash),b:1};}));
 var tw=ekle('O_A','Dünyada yılın takımı',G.C.filter(function(c){return c.dv===0;}).map(function(c){var k=G.comps[c.cc+'0'],t=k.tb[c.i];return{c:c.i,s:c.rep*.06+t[6]/Math.max(1,t[0])*2.4+(ALV[c.i]||0)*1.1};}).sort(function(a,b){return b.s-a.s;}).slice(0,3).map(function(o){var c=G.C[o.c],t=G.comps[c.cc+'0'].tb[c.i];return{n:c.n,c:c.i,x:LG[c.cc].l[0]+' '+t[6]+' puan, '+t[4]+' gol',t:1};}));
 ekle('O_D','Dünyada yılın genç oyuncusu',ge.map(function(p){return yz(p,ist(p));}));ekle('O_E','Avrupa’nın gol kralı',go.map(function(p){return yz(p,p.s.lg+' lig golü');}));ekle('O_C','Dünyada yılın kalecisi',ka.map(function(p){return yz(p,ist(p));}));
 var t10=dun.slice(0,10).map(function(p,i){return{p:p.i,n:p.n,c:p.c,x:ist(p),pu:0};}),pu=620+ri(0,120);t10.forEach(function(x,i){x.pu=pu;pu=Math.max(12,Math.round(pu*(.62+R()*.24)));});A.push({k:'TOP',ad:'Ballon d’Or',al:'Dünyanın en iyi oyuncusu',L:shuffle(t10.slice(0,3)),w:t10[0],t10:t10});
 A.forEach(function(a){if(a.w&&a.w.p!=null){ver(G.P[a.w.p],a.ad,a.k==='TOP'?15:9);}if(a.w&&a.w.c===mc.i){a.biz=1;G.me.fc=clamp(G.me.fc+2,0,100);}if(a.w&&(a.w.me||(a.w.t&&a.w.c===mc.i))){G.me.odl=G.me.odl||[];G.me.odl.push([G.season,a.ad,a.k,mc.i]);G.me.rep=clamp(G.me.rep+(a.w.me?4:3),0,100);G.me.bc=clamp(G.me.bc+6,0,100);}});
 G.aw={y:G.season,l:K.n,A:A};G.awq=1;G.awh=G.awh||[];G.awh.push({y:G.season,L:A.filter(function(a){return a.w;}).map(function(a){return[a.ad,a.w.n,a.w.c,a.k];})});if(G.awh.length>12)G.awh.shift();
 news('Ödül haftası: Ballon d’Or '+t10[0].n+' ('+G.C[t10[0].c].n+').'+(hw&&hw.me?' Yılın teknik direktörü sensin!':''),'od',{big:1});}

/* ================= MİLLİ TAKIMLAR ================= */
var NTN={ESP:'İspanya|#c8102e,#ffc72c',FRA:'Fransa|#1d3f8f,#ffffff',TUR:'Türkiye|#d0121f,#ffffff,b',ITA:'İtalya|#1c64c8,#ffffff',GER:'Almanya|#ffffff,#111111',ENG:'İngiltere|#ffffff,#1b2a5c',NED:'Hollanda|#f36c21,#111111',BEL:'Belçika|#c4122e,#f4c300',POR:'Portekiz|#a8122a,#0b7a3b',DEN:'Danimarka|#c60c30,#ffffff',NOR:'Norveç|#ba0c2f,#00205b',CRO:'Hırvatistan|#e01020,#ffffff,c',SWE:'İsveç|#ffd100,#1560a8',SUI:'İsviçre|#d52b1e,#ffffff',AUT:'Avusturya|#c8102e,#ffffff',POL:'Polonya|#ffffff,#d4213d',SRB:'Sırbistan|#b5121b,#1f3c88',CZE:'Çekya|#d7141a,#11457e',GRE:'Yunanistan|#1a5bb5,#ffffff',SCO:'İskoçya|#142c55,#ffffff',IRL:'İrlanda|#138a4e,#ffffff',BIH:'Bosna Hersek|#1c3f94,#ffd200',GEO:'Gürcistan|#ffffff,#d0121f',UKR:'Ukrayna|#ffd500,#1560bd',FIN:'Finlandiya|#ffffff,#1a4b9b',SVN:'Slovenya|#ffffff,#2f9e8f',HUN:'Macaristan|#b3152a,#ffffff',SVK:'Slovakya|#1f55a5,#ffffff',ROU:'Romanya|#ffd400,#1746a2',WAL:'Galler|#c8102e,#00843d',ALB:'Arnavutluk|#c4122e,#111111',BUL:'Bulgaristan|#ffffff,#0b8a43',KVX:'Kosova|#21469b,#f4c300',ISR:'İsrail|#1560bd,#ffffff',ISL:'İzlanda|#12499b,#ffffff',KAZ:'Kazakistan|#f4d000,#1a9db0',ARM:'Ermenistan|#c8102e,#f2a900',NIR:'Kuzey İrlanda|#0a7d40,#ffffff',MNE:'Karadağ|#c40e2c,#d9a520',LTU:'Litvanya|#fdc500,#0b7a45',CYP:'Kıbrıs|#1b54a8,#ffffff',AZE:'Azerbaycan|#c8102e,#1a93c4',LUX:'Lüksemburg|#c8102e,#4fb0e0',MKD:'Kuzey Makedonya|#d0121f,#ffd200',LVA:'Letonya|#8a1c32,#ffffff',EST:'Estonya|#1a72c8,#111111',BLR:'Belarus|#c8102e,#0b8a43',MLT:'Malta|#c8102e,#ffffff',
BRA:'Brezilya|#ffdc02,#0b8a43',ARG:'Arjantin|#76b6e6,#ffffff,c',URU:'Uruguay|#6bb3e0,#111111',COL:'Kolombiya|#fcd116,#14387f',ECU:'Ekvador|#ffdd00,#12408f',PAR:'Paraguay|#d0121f,#ffffff,c',CHI:'Şili|#d0121f,#14387f',PER:'Peru|#ffffff,#d0121f,q',VEN:'Venezuela|#7a1432,#f4c300',MAR:'Fas|#b8142a,#0b7a3b',SEN:'Senegal|#ffffff,#0b8a43',CIV:'Fildişi Sahili|#f47b20,#ffffff',NGA:'Nijerya|#0b8a43,#ffffff',GHA:'Gana|#ffffff,#111111',CMR:'Kamerun|#0b7a45,#d0121f',ALG:'Cezayir|#ffffff,#0b7a45',MLI:'Mali|#f4d000,#0b8a43',TUN:'Tunus|#ffffff,#d0121f',EGY:'Mısır|#c8102e,#111111',COD:'Kongo DC|#2a8fd0,#f4c300',BFA:'Burkina Faso|#0b8a43,#d0121f',CPV:'Yeşil Burun|#1746a2,#ffffff',RSA:'Güney Afrika|#ffd100,#0b7a45',JPN:'Japonya|#14286b,#ffffff',KOR:'Güney Kore|#d81e34,#111111',AUS:'Avustralya|#ffcd00,#0b7a45',KSA:'Suudi Arabistan|#0b8a43,#ffffff',IRN:'İran|#ffffff,#d0121f',IRQ:'Irak|#0b8a43,#ffffff',UZB:'Özbekistan|#2f9bd6,#ffffff',QAT:'Katar|#7a1537,#ffffff',JOR:'Ürdün|#ffffff,#c8102e',USA:'ABD|#ffffff,#1b2a5c',MEX:'Meksika|#0b7a45,#ffffff',CAN:'Kanada|#d0121f,#ffffff',PAN:'Panama|#d0121f,#14387f',CRC:'Kosta Rika|#c8102e,#14387f',JAM:'Jamaika|#ffd100,#111111',HON:'Honduras|#ffffff,#1a72c8',NZL:'Yeni Zelanda|#ffffff,#111111'};
var NCODE=Object.keys(NTN),UEFA=NCODE.slice(0,48),DUN={G:['BRA','ARG','URU','COL','ECU','PAR','CHI','PER','VEN'],A:['MAR','SEN','CIV','NGA','GHA','CMR','ALG','MLI','TUN','EGY','COD','BFA','CPV','RSA'],S:['JPN','KOR','AUS','KSA','IRN','IRQ','UZB','QAT','JOR'],K:['USA','MEX','CAN','PAN','CRC','JAM','HON']},DUNN={G:6,A:10,S:8,K:6};
var NVEK={KOR:['Min-jae Ji-sung Seung-ho Jun-ho Tae-hwan Dong-won Hyun-soo Woo-jin Sang-min Kyung-ho','Kim Lee Park Choi Jung Kang Cho Yoon Jang Lim'],EGY:'KSA',IRN:'KSA',IRQ:'KSA',QAT:'KSA',JOR:'KSA',TUN:'MAR',ALG:'MAR',UZB:'BIH',KAZ:'BIH',MEX:'ESP',CRC:'ESP',PAN:'ESP',HON:'ESP',PAR:'ARG',PER:'ARG',CHI:'ARG',VEN:'ARG',ECU:'ARG',BLR:'UKR',EST:'FIN',LVA:'LTU',MLT:'ITA',AUS:'ENG',NZL:'ENG',RSA:'ENG',CPV:'POR',ANG:'POR',USA:'ENG',JAM:'ENG',LUX:'FRA',CYP:'GRE',MKD:'SRB',MNE:'SRB'};
var NTW=[3,8,13,31];
function ntT(c){return G.nt.T[c];}
function ntAttach(){NCODE.forEach(function(k){var t=G.nt.T[k];if(t)G.C[t.i]=t;});}
function ntInit(){G.nt={T:{},me:null,nc:60,fx:[],q:[],off:[],rec:[0,0,0],hist:[],tur:null};var N=ntList();NCODE.forEach(function(k){var z=NTN[k].split('|'),r=z[1].split(',');G.nt.T[k]={i:'N_'+k,nt:1,k:k,cc:k,n:z[0],kit:[r[0],r[1],r[2]||'d',r[0]],st:z[0]+' Ulusal Stadı',cap:48000,co:'',sq:[],lf:[],tac:{f:'4-3-3',men:2,pr:1,ch:0,tm:1,ln:1,ps:1,sr:1,sl:null,du:null,xi:null,bn:null},str:60,rep:40,rk:0};ntPick(k,N);var t=G.nt.T[k];t.rk=t.str;});ntAttach();}
function ntList(){var N={};G.P.forEach(function(p){if(p.c>=-1||p.c===-3)(N[p.t]=N[p.t]||[]).push(p);});return N;}
var NQ={KL:3,SGB:2,STP:4,SLB:2,DOS:2,MO:3,OOS:2,SGK:2,SLK:2,SF:3};
function ntSc(p){return p.o+(p.s.ap>4?clamp((p.s.rt/p.s.ap-6.4)*2,-2,2.5):0);}
function ntGen(k,o,pos){var v=NVEK[k],old=DATA.names[k],nm;if(!old&&v){if(typeof v==='string')nm=randName(v);else nm=pick(v[0].split(' '))+' '+pick(v[1].split(' '));}var p=genPlayer(0,clamp(Math.round(o),45,72),ri(20,30),pos,k);if(nm)p.n=nm;p.q=p.o;p.c=-3;p.w=0;return p;}
/* kadro kurar; keep: kullanıcının seçtikleri */
function ntPick(k,N,keep){var t=G.nt.T[k],L=((N||ntList())[k]||[]).filter(function(p){return!p.j;}).sort(function(a,b){return ntSc(b)-ntSc(a);}),sq=[],u={},cn={};function al(p){if(u[p.i])return;u[p.i]=1;sq.push(p);cn[p.p]=(cn[p.p]||0)+1;}
 (keep||[]).forEach(function(i){var p=G.P[i];if(p&&!p.j&&p.t===k&&p.c!==-9&&sq.length<26)al(p);});
 var hed=keep?Math.max(23,Math.min(26,sq.length)):25;Object.keys(NQ).forEach(function(z){L.forEach(function(p){if(p.p===z&&(cn[z]||0)<NQ[z]&&sq.length<hed)al(p);});});L.forEach(function(p){if(sq.length<hed&&(p.p!=='KL'||(cn.KL||0)<3))al(p);});
 var b=sq.slice().sort(function(x,y){return y.o-x.o;})[Math.min(13,Math.max(0,sq.length-1))],bo=(b?b.o:60)-5;
 [['KL',2],['STP',3],['SGB',1],['SLB',1],['MO',2],['SF',2]].forEach(function(z){while((cn[z[0]]||0)<z[1])al(ntGen(k,bo+ri(-2,2),z[0]));});while(sq.length<18)al(ntGen(k,bo+ri(-3,1),pick(['STP','MO','DOS','OOS','SGK','SLK'])));
 sq.forEach(function(p){if(p.c<0)p.e=100;});t.sq=sq.map(function(p){return p.i;});strength(t);t.rep=clamp(Math.round((t.str-58)*2.7),5,95);var eski=t.tac;if(G.nt.me!==k||!eski.xi&&!eski.own){var a=aiTactic(t);Object.keys(a).forEach(function(z){eski[z]=a[z];});eski.own=1;}
 if(G.nt.me===k)repairXI(t);t.nos={};var nn={},S=t.sq.map(function(i){return G.P[i];}).sort(function(x,y){return y.o-x.o;});S.forEach(function(p){var n=(NOP[p.p]||[]).find(function(x){return!nn[x]&&x<27;});if(!n){n=12;while(nn[n])n++;}nn[n]=1;t.nos[p.i]=n;});return t;}
function noOf(p,c){return c&&c.nt?(c.nos&&c.nos[p.i]||''):p.no;}
function ntComp(id,n,ids,x){var K={id:id,t:'N',n:n,ids:ids.map(function(k){return'N_'+k;}),tb:tbl0(ids.map(function(k){return'N_'+k;}))};for(var z in x||{})K[z]=x[z];G.comps[id]=K;return K;}
function ntFx(c,r,h,a,x){var f={c:c,r:r,h:'N_'+h,a:'N_'+a,s:r<8?2*NTW[Math.floor(r/2)]+1:LAST+1,nt:1};for(var z in x||{})f[z]=x[z];G.nt.fx.push(f);return f;}
var HRF='ABCDEFGHIJKL';
function ntSeason(){var y=G.season,tek=y%2===1,nt=G.nt;nt.fx=[];nt.q=[];nt.tur=null;nt.qd=null;nt.po=null;nt.gr=[];
 var L=UEFA.slice().sort(function(a,b){return ntT(b).rk-ntT(a).rk;}),gr=[],i,j;
 if(tek){for(i=0;i<12;i++)gr.push([]);for(j=0;j<4;j++)shuffle(L.slice(j*12,j*12+12)).forEach(function(k,z){gr[z].push(k);});nt.ad=(y+1)%4===0?'Avrupa Şampiyonası':'Dünya Kupası';}
 else{nt.ad='Uluslar Ligi';for(i=0;i<3;i++){var g=[[],[],[],[]];for(j=0;j<4;j++)shuffle(L.slice(i*16+j*4,i*16+j*4+4)).forEach(function(k,z){g[z].push(k);});gr=gr.concat(g);}}
 gr.forEach(function(g,z){var id='N'+z,n=tek?nt.ad+' Elemeleri '+HRF[z]+' Grubu':'Uluslar Ligi '+'ABC'[z/4|0]+(z%4+1);ntComp(id,n,g,{lv:tek?0:z/4|0});nt.gr.push(id);var h=rr(g),A=h.concat(h.map(function(m){return m.map(function(x){return[x[1],x[0]];});}));A.forEach(function(m,r){m.forEach(function(x){ntFx(id,r,x[0],x[1]);});});});}
function ntDate(r){var d=r<8?slotDate(2*NTW[Math.floor(r/2)]+1):slotDate(LAST);d.setUTCDate(d.getUTCDate()+(r<8?(r%2?2:-1):6+(r-10)*4));return d.getUTCDate()+' '+AYU[d.getUTCMonth()]+' '+d.getUTCFullYear();}
function ntRound(f){if(!f.ko)return f.r<8?(f.r+1)+'. maç':'Grup '+(f.r-9)+'. maç';if(f.leg)return f.rn+(f.leg===1?' ilk maç':' rövanş');return f.rn;}
function ntDay(){var r=G.nt.q[0];return r==null?[]:G.nt.fx.filter(function(f){return f.r===r&&!f.g;});}
function ntUserFx(){var m=G.nt&&G.nt.me;if(!m||!G.nt.q.length)return null;return ntDay().find(function(f){return f.h==='N_'+m||f.a==='N_'+m;})||null;}
function ntNext(){var m=G.nt&&G.nt.me;if(!m)return null;return G.nt.fx.filter(function(f){return!f.g&&(f.h==='N_'+m||f.a==='N_'+m);}).sort(function(a,b){return a.r-b.r;})[0]||null;}
function ntLink(f){if(f.leg===2&&!f.ag1){var p=G.nt.fx.find(function(x){return x.leg===1&&x.h===f.a&&x.a===f.h&&x.c===f.c&&x.g;});f.ag1=p?p.g.slice():[0,0];}}
function ntReady(){var N=ntList();NCODE.forEach(function(k){if(G.nt.fx.some(function(f){return!f.g&&(f.h==='N_'+k||f.a==='N_'+k);}))ntPick(k,N,G.nt.me===k?G.nt.sec:null);});}
function ntBreak(s){var i=NTW.indexOf((s-1)/2);if(s%2===0||i<0||!G.nt)return;var q=[2*i,2*i+1].filter(function(r){return G.nt.fx.some(function(f){return f.r===r&&!f.g;});});if(!q.length)return;G.nt.q=q;ntReady();ntFlush();if(G.nt.q.length)news('Milli ara: '+ntT(G.nt.me).n+' kadrosu hazır. Milli maçlar seni bekliyor.','nt',{big:1});}
function ntFlush(){while(G.nt.q.length&&!ntUserFx())ntPlay(null,null);}
/* turu oynatır. m: kullanıcının maçı, ot: önceden simüle edilen diğerleri */
function ntPlay(m,ot){var r=G.nt.q[0];if(m)ntCommit(m);if(ot)ot.forEach(ntCommit);ntDay().forEach(function(f){ntLink(f);var x=new Match(f,{q:true});while(!x.done)x.step();ntCommit(x);});G.nt.q.shift();ntAfter(r);}
function ntCommit(m){var f=m.f,K=G.comps[f.c];f.g=m.g.slice();if(m.pkr)f.pk=m.pkr;if(m.et)f.et=1;f.ev=m.ev.filter(function(e){return e.t==='gol';}).map(function(e){return[1,e.m,e.k,e.p,e.pen?1:0];});f.att=Math.round(48000*clamp(.72+R()*.28,0,1));var win=m.g[0]>m.g[1]?0:m.g[1]>m.g[0]?1:-1,wk=f.pk?(f.pk[0]>f.pk[1]?0:1):win;
 if(K.tb&&!f.ko)[[f.h,m.g[0],m.g[1]],[f.a,m.g[1],m.g[0]]].forEach(function(z){var t=K.tb[z[0]];t[0]++;t[z[1]>z[2]?1:z[1]===z[2]?2:3]++;t[4]+=z[1];t[5]+=z[2];t[6]+=z[1]>z[2]?3:z[1]===z[2]?1:0;});
 m.sd.forEach(function(s,k){var o=m.sd[1-k].c,ex=1/(1+Math.exp(-(s.c.str-o.str)*.15)),res=win===-1?.5:win===k?1:0;s.c.rk+=(res-ex)*.5;s.c.lf.push(win===-1?'B':win===k?'G':'M');if(s.c.lf.length>5)s.c.lf.shift();
  s.on.concat(s.off).forEach(function(q){var p=q.p;p.nt=p.nt||[0,0];p.nt[0]++;p.nt[1]+=q.g;if(p.c>=0)p.e=clamp(q.e+4,20,100);else p.e=100;if(q.inj){p.j=q.inj;if(p.c===G.me.c)news(p.n+' milli maçta sakatlandı, '+q.inj+' hafta yok.','sak',{big:1});}});
  if(s.user){var n=G.nt;n.rec[res===1?0:res?1:2]++;n.nc=clamp(n.nc+(res-ex)*13,0,100);G.me.rep=clamp(G.me.rep+(res-ex)*.7,1,100);if(f.ko&&!f.leg&&wk===k)n.nc=clamp(n.nc+7,0,100);}});}
function ntTab(ids,n){return ids.map(function(id){return table(id)[n];}).filter(Boolean).sort(function(a,b){var x=ntRow(a),y=ntRow(b);return y[6]-x[6]||(y[4]-y[5])-(x[4]-x[5])||y[4]-x[4];}).map(function(i){return i.slice(2);});}
function ntRow(i){for(var id in G.comps){var K=G.comps[id];if(K.t==='N'&&K.tb&&K.tb[i]&&(!G.nt.tg||G.nt.tg.indexOf(id)>=0))return K.tb[i];}return[0,0,0,0,0,0,0];}
function ntPO(A,B,ad){ntComp('NP',ad,A.concat(B),{ko:1});B=shuffle(B.slice());A.forEach(function(a,i){ntFx('NP',6,B[i],a,{ko:1,leg:1,rn:'Tur'});ntFx('NP',7,a,B[i],{ko:1,leg:2,rn:'Tur'});});}
function ntAfter(r){var nt=G.nt,tek=G.season%2===1,me=nt.me;
 if(r===5){nt.tg=null;var w=ntTab(nt.gr,0),s=ntTab(nt.gr,1),t=ntTab(nt.gr,2);
  if(tek){if((G.season+1)%4===0){nt.qd=w.concat(s.slice(0,8));ntPO(s.slice(8),t.slice(0,4),'Avrupa Şampiyonası Play-off');}else{nt.qd=w.slice();ntPO(s.slice(0,4),s.slice(4,8),'Dünya Kupası Play-off');}
   if(me){if(nt.qd.indexOf(me)>=0){news(ntT(me).n+', '+nt.ad+' biletini aldı!','nt',{big:1});nt.nc=clamp(nt.nc+15,0,100);G.me.rep=clamp(G.me.rep+3,0,100);}else if(!nt.fx.some(function(f){return f.r===6&&(f.h==='N_'+me||f.a==='N_'+me);}))ntFail();else news(ntT(me).n+' play-off oynayacak. Maçlar mart ayında.','nt',{big:1});}}
  else{var ga=nt.gr.slice(0,4);w=ntTab(ga,0);s=ntTab(ga,1);ntPO(w,s,'Uluslar Ligi A Çeyrek Final');nt.gr.forEach(function(id,z){var T=table(id);G.C[T[0]].rk+=1.2;G.C[T[3]].rk-=1.2;});if(me){var gid=nt.gr.find(function(id){return G.comps[id].ids.indexOf('N_'+me)>=0;}),p=table(gid).indexOf('N_'+me)+1;news(ntT(me).n+' '+G.comps[gid].n+' grubunu '+p+'. sırada bitirdi.','nt',{big:1});}}}
 if(r===7){var W=nt.fx.filter(function(f){return f.r===7;}).map(function(f){return winner(f).slice(2);});if(tek){nt.qd=nt.qd.concat(W);if(me&&nt.fx.some(function(f){return f.r===7&&(f.h==='N_'+me||f.a==='N_'+me);})){if(W.indexOf(me)>=0){news(ntT(me).n+' play-offu geçti: '+nt.ad+' bileti cepte!','nt',{big:1});nt.nc=clamp(nt.nc+18,0,100);}else ntFail();}}else nt.qd=W;}
 if(r>=10&&nt.tur)ntTurAfter(r);
 if(r===1||r===3||r===5)ntOffer();}
function ntFail(){var nt=G.nt;news(ntT(nt.me).n+', '+nt.ad+' vizesi alamadı.','nt',{big:1});nt.nc=clamp(nt.nc-(ntT(nt.me).rep>38?34:12),0,100);ntCheck();}
function ntCheck(){var nt=G.nt;if(nt.me&&nt.nc<18){news(ntT(nt.me).n+' federasyonu seninle yollarını ayırdı.','nt',{big:1});G.me.car.push({y:G.season,c:null,nt:ntT(nt.me).n,t:'ayrildi'});nt.me=null;nt.sec=null;}}
function ntOffer(){var nt=G.nt,m=G.me;if(nt.off.length&&(nt.ot||0)<gun())nt.off=[];if(nt.me||nt.off.length||m.app<15||!(m.tro.length||m.bc>=66)||R()<.35)return;var L=UEFA.filter(function(k){var r=ntT(k).rep;return r<=m.rep+4&&r>=m.rep-28;});if(!L.length)return;var k=L.indexOf('TUR')>=0&&R()<.6?'TUR':pick(L);nt.off=[k];nt.ot=gun()+16;news(ntT(k).n+' milli takımı seni teknik direktör olarak istiyor! Milli takım ekranından yanıtla.','nt',{big:1});}
function ntApply(k){var nt=G.nt,m=G.me;if((nt.bas||0)>gun())return{ok:0,t:'Son başvurunun üstünden henüz çok geçmedi.'};nt.bas=gun()+10;var t=ntT(k);if(m.rep+2>=t.rep){ntTake(k);return{ok:1,t:t.n+' federasyonu başvurunu kabul etti!'};}return{ok:0,t:t.n+' daha deneyimli bir isim arıyor. İtibarın en az '+Math.round(t.rep-2)+' olmalı.'};}
function ntTake(k){var nt=G.nt;nt.me=k;nt.off=[];nt.nc=60;nt.sec=null;nt.rec=[0,0,0];ntT(k).tac.xi=null;ntPick(k);news(ntT(k).n+' milli takımının başındasın. Kulüp görevine de devam ediyorsun.','nt',{big:1});}
function ntQuit(){var nt=G.nt;news(ntT(nt.me).n+' milli takımından ayrıldın.','nt');nt.me=null;nt.sec=null;nt.nc=60;ntFlush();}
function ntToggle(i){var nt=G.nt,t=ntT(nt.me),k=t.sq.indexOf(i);if(k>=0){if(t.sq.length<=18)return'Kadroda en az 18 oyuncu olmalı.';if(G.P[i].p==='KL'&&t.sq.filter(function(x){return G.P[x].p==='KL';}).length<=2)return'En az 2 kaleci gerekli.';t.sq.splice(k,1);}else{if(t.sq.length>=26)return'Kadro dolu (26). Önce birini çıkar.';if(G.P[i].j)return G.P[i].n+' sakat.';t.sq.push(i);var n=1,u=Object.keys(t.nos).map(function(z){return t.nos[z];});while(u.indexOf(n)>=0)n++;t.nos[i]=n;}nt.sec=t.sq.slice();repairXI(t);strength(t);return'';}
/* yaz turnuvası */
function ntSummer(){var nt=G.nt;if(!nt||nt.tur||!nt.qd)return;var tek=G.season%2===1;
 if(!tek){nt.tur={n:'Uluslar Ligi Finalleri',al:nt.qd.slice(),win:null};ntComp('NK',nt.tur.n,nt.qd,{ko:1});ntKO(16);}
 else{var T=nt.qd.slice();if((G.season+1)%4!==0){Object.keys(DUN).forEach(function(z){T=T.concat(DUN[z].slice().sort(function(a,b){return ntT(b).rk+gauss()*2-ntT(a).rk-gauss()*2;}).slice(0,DUNN[z]));});T.push('NZL');var rst=DUN.A.concat(DUN.S,DUN.G,DUN.K).filter(function(k){return T.indexOf(k)<0;}).sort(function(a,b){return ntT(b).rk-ntT(a).rk;});while(T.length<48)T.push(rst.shift());}
  T.sort(function(a,b){return ntT(b).rk-ntT(a).rk;});var ng=T.length/4,g=[];for(var i=0;i<ng;i++)g.push([]);for(var j=0;j<4;j++)shuffle(T.slice(j*ng,j*ng+ng)).forEach(function(k,z){g[z].push(k);});nt.tg=[];g.forEach(function(x,z){var id='NT'+z;ntComp(id,nt.ad+' '+HRF[z]+' Grubu',x);nt.tg.push(id);rr(x).forEach(function(m,r){m.forEach(function(y){ntFx(id,10+r,y[0],y[1],{neu:1});});});});nt.tur={n:nt.ad,al:T,win:null};ntComp('NK',nt.ad,T,{ko:1});nt.q=[10,11,12];}
 G.P.forEach(function(p){if(p.c>=0)p.e=Math.max(p.e,94);});ntReady();if(nt.me&&nt.tur.al.indexOf(nt.me)>=0)news(nt.tur.n+' başlıyor. '+ntT(nt.me).n+' kadronu kontrol et.','nt',{big:1});ntFlush();}
function ntKO(r){var nt=G.nt,A=nt.tur.al,n=A.length,ad={32:'Son 32',16:'Son 16',8:'Çeyrek final',4:'Yarı final',2:'Final'}[n],X=nt.tur.sr?nt.tur.sr:shuffle(A.slice());for(var i=0;i<n;i+=2)ntFx('NK',r,X[i],X[i+1],{ko:1,neu:1,rn:ad});nt.q=[r];G.P.forEach(function(p){if(p.c>=0&&p.e<82)p.e=82;});ntReady();}
function ntTurAfter(r){var nt=G.nt,T=nt.tur,me=nt.me;if(r<12)return;
 if(r===12){var w=ntTab(nt.tg,0),s=ntTab(nt.tg,1),t=ntTab(nt.tg,2),h=nt.tg.length===12?32:16,b=w.concat(s,t.slice(0,h-w.length-s.length)),hv=b.slice(0,h/2),al=b.slice(h/2),gr=function(k){return nt.tg.findIndex(function(id){return G.comps[id].ids.indexOf('N_'+k)>=0;});},sr=[];al=shuffle(al);for(var d=0;d<50;d++){if(!hv.some(function(k,i){return gr(k)===gr(al[i]);}))break;al=shuffle(al);}var ci=shuffle(hv.map(function(k,i){return[k,al[i]];}));ci.forEach(function(c){sr.push(c[0],c[1]);});if(me&&T.al.indexOf(me)>=0){if(b.indexOf(me)<0){news(ntT(me).n+' gruptan çıkamadı.','nt',{big:1});nt.nc=clamp(nt.nc-10,0,100);}else news(ntT(me).n+' gruptan çıktı!','nt',{big:1});}T.al=sr;T.sr=sr;ntKO(13);return;}
 var F=nt.fx.filter(function(f){return f.r===r&&f.c==='NK';}),W=F.map(function(f){return winner(f).slice(2);});if(me&&T.al.indexOf(me)>=0&&W.indexOf(me)<0)news(ntT(me).n+' '+T.n+' '+F[0].rn.toLocaleLowerCase('tr')+' maçında elendi.','nt',{big:1});
 T.al=W;T.sr=W.slice();if(W.length===1){T.win=W[0];T.ru=(F[0].h==='N_'+W[0]?F[0].a:F[0].h).slice(2);ntT(W[0]).rk+=1.5;nt.hist.push([G.season+1,T.n,T.win,T.ru]);news(ntT(T.win).n+', '+T.n+' şampiyonu!','nt',{big:1});if(me===T.win){var ntk=G.season%2===0?'NL':(G.season+1)%4===0?'EURO':'WC';G.me.tro.push([G.season,T.n,null,ntT(me).n,ntk]);kutla({t:'kupa',n:T.n,c:'N_'+me,k:ntk});G.me.rep=clamp(G.me.rep+12,0,100);nt.nc=100;}nt.q=[];}else ntKO(r+1);}
/* sezon değişiminde geçici oyuncuları ve kadroları temizler */
function ntClear(){if(!G.nt)return;ntCheck();G.P.forEach(function(p){if(p.c===-3)p.c=-9;});NCODE.forEach(function(k){var t=ntT(k);t.sq=[];t.nos={};t.tac.xi=null;t.tac.bn=[];['cap','fk','pk','ck'].forEach(function(z){t.tac[z]=null;});});G.nt.sec=null;G.nt.q=[];}
/* eski kayıtlara yeni sistemleri ekler */
function upgrade(){if(G.me.c==null)return;if(G.me.yzs==null)G.me.yzs=6;if(G.slot===0&&!G.kamp&&!G.fired)kampAc();if(G.me.bud==null){setBudget();}G.me.tlk=G.me.tlk||[];G.me.der=G.me.der||{};if(!G.nt){ntInit();ntSeason();var jj=G.P.map(function(p){return[p.j,p.e];});for(var s=0;s<Math.min(G.slot,LAST+1);s++)ntBreak(s);jj.forEach(function(z,i){G.P[i].j=z[0];G.P[i].e=z[1];});G.news=G.news.filter(function(n){return n.k!=='nt';});}ntAttach();}


/* ================= HAVA DURUMU ================= */
var HVN={gun:'Güneşli',bul:'Bulutlu',yag:'Yağmurlu',sag:'Sağanak yağmur',ruz:'Rüzgârlı',kar:'Karlı',sic:'Çok sıcak',sis:'Sisli'};
/* kısa pas, uzun top, kanat oyunu, enerji kaybı, sakatlık, gol, uzaktan şut */
var HVE={gun:[1.01,1,1.01,1,1,1.01,1],bul:[1,1,1,1,1,1,1],yag:[.97,1.02,.99,1.05,1.25,1,1.12],sag:[.92,1.05,.96,1.13,1.55,.98,1.22],ruz:[1.02,.93,.94,1.03,1.05,.98,.9],kar:[.9,1.04,.95,1.16,1.65,.94,.95],sic:[1.01,1,1,1.24,1.2,.98,1],sis:[1.01,.94,.97,1,1.05,.96,.85]};
var IKL={TUR:[[5,6,9,14,19,24,27,27,22,17,11,7],.27],ENG:[[5,5,7,10,13,16,19,18,16,12,8,6],.42],ESP:[[9,10,12,15,19,24,27,27,23,18,13,10],.2],ITA:[[6,7,11,14,19,23,26,26,22,17,11,7],.27],GER:[[1,2,6,10,14,18,20,19,15,10,5,2],.34],FRA:[[5,6,9,12,16,19,21,21,18,14,8,6],.32],POR:[[10,11,13,15,18,21,23,23,21,18,13,11],.29],NED:[[4,4,7,10,14,16,18,18,15,11,7,5],.42],BEL:[[3,4,7,10,14,17,19,18,15,11,7,4],.4],KSA:[[14,17,21,27,33,36,37,37,34,28,21,16],.03],_:[[3,4,8,12,17,21,23,22,18,12,7,4],.32]};
var IKB={'Erzurumspor FK':-10,Vanspor:-7,Sivasspor:-7,Kayserispor:-4,'Iğdır FK':-3,'Çorum FK':-4,Boluspor:-4,Amedspor:1,'Batman Petrolspor':1,'Mardin 1969':1,Antalyaspor:5,Alanyaspor:5,'Bodrum FK':4,Muğlaspor:2,Göztepe:2,'Manisa FK':1,Gençlerbirliği:-4,Keçiörengücü:-4,Abha:-9};
function rnd0(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
function hava(f){var c=G.C[f.h],k=c.nt?c.k:c.cc,I=IKL[k]||IKL._,d=slotDate(f.s==null?G.slot:f.s),ay=d.getUTCMonth(),z=(typeof f.h==='number'?f.h:c.k.charCodeAt(0)*31+c.k.charCodeAt(1)*7+c.k.charCodeAt(2))*13.7+(typeof f.a==='number'?f.a*3.1:7)+G.season*101+(f.s||0)*17+(f.hz?f.r*53:0)+(f.nt?f.r*29:0);
 var t=Math.round(I[0][ay]+(IKB[c.n]||0)+(rnd0(z)+rnd0(z+1)-1)*7-1),r=rnd0(z+2),w=rnd0(z+3),q;if(r<I[1])q=t<=2?'kar':w<.3?'sag':'yag';else if(t>=31)q='sic';else if(w<.1)q='ruz';else if(w<.15&&t<11)q='sis';else q=rnd0(z+4)<(t>17?.68:.42)?'gun':'bul';
 if(q==='yag'||q==='sag')t=Math.max(3,Math.min(t,25));if(q==='kar')t=Math.min(t,1);return{k:q,n:HVN[q],t:t,e:HVE[q]};}
function havaOneri(h){return{yag:'Zemin ıslak: kısa pas biraz zorlaşır, uzaktan şut tehlikeli olur. Enerji daha hızlı düşer.',sag:'Zemin ağır: kısa pas aksar, uzun top ve uzaktan şut işe yarar. Sakatlık riski artar.',ruz:'Rüzgâr uzun topları ve ortaları bozar. Yerden ve kısa oyna.',kar:'Karda kısa pas çok zor. Uzun oyna, yedeklerini erken kullan, sakatlık riski yüksek.',sic:'Aşırı sıcakta pres ve hızlı tempo oyuncuları bitirir.',sis:'Görüş düşük: uzun top ve uzaktan şut verimsiz.',gun:'Zemin kusursuz, her oyun planı uygulanabilir.',bul:'Hava oyunu etkilemez.'}[h.k];}

/* ================= DEVRE ARASI KONUŞMASI ================= */
Match.prototype.konus=function(k,ton){var s=this.sd[k],o=this.sd[1-k],self=this;if(s.kn)return null;s.kn=ton;
 var df=this.g[k]-this.g[1-k],bek=clamp(((s.c.str-o.c.str)+(this.neu?0:k?-2:2))/9,-1,1),d=df-bek*.7,L=[],ar=0,ek=0;
 s.on.forEach(function(q){var p=q.p,y=age(p),x;if(ton==='sert')x=(d<-.45?.72:d<.5?-.02:-.85)+(p.m-62)/55-(y<=20?.25:0)+(q.r<5.8?.2:0)-(q.r>7.2?.45:0);
  else if(ton==='motive')x=(d<-1.7?-.15:d<.45?.5:.08)+(64-p.m)/90+(y<=21?.2:0);
  else x=(d>=.45?.6:d>-.6?.22:-.5)+(self.der?.15:0)+(q.yc?.25:0)+(y>=30?.1:0);
  x+=gauss()*.85;var t=x>.3?1:x<-.32?-1:0;if(t>0)ar++;if(t<0)ek++;q.mk=(q.mk||0)+(t>0?{sert:.038,motive:.032,sakin:.026}[ton]:t<0?-{sert:.04,motive:.022,sakin:.024}[ton]:0);p.m=clamp(p.m+(t>0?(ton==='sert'?1:2):t<0?(ton==='sert'?-5:-2):0),10,100);if(ton==='sakin')q.e=Math.min(100,q.e+3);L.push({p:p,t:t});});
 this.recalc();var son=ar-ek;return{ar:ar,ek:ek,L:L,son:son>2?1:son<-2?-1:0,d:d};};

/* ================= BASIN TOPLANTISI ================= */
/* bu maçtan önce gazeteciler gelir mi, gelirse hangi konu */
function basinGerek(f){if(!f||f.bt||f.hz)return null;var K=G.comps[f.c],nt=!!f.nt,c=nt?ntT(G.nt.me):myClub();if(!c)return null;var ev=f.h===c.i,o=G.C[ev?f.a:f.h],dr=derby(f.h,f.a),me=G.me,ara=gun()-(me.bsl==null?-99:me.bsl);
 var fin=f.ko&&/^Final$/i.test(roundName(f));if(fin)return'final';if(nt)return f.ko&&ara>=3||(f.r>=9&&ara>=3)?'milli':null;
 if(dr&&(dr.l>1||ara>=5))return'derbi';if(ara<6)return null;
 if(K.t==='E'&&(f.ko&&f.kr<=3||o.rep>c.rep+16))return'avrupa';
 if(K.t==='L'){var T=K.tb[c.i],n=K.ids.length,a=rank(K.id,c.i),b=rank(K.id,o.i);if(T[0]>=9&&a<=4&&b<=4)return'zirve';if(T[0]>=22&&a>n-5&&b>n-7)return'alt';if(o.rep>c.rep+24&&R()<.5)return'buyuk';if(c.lf.length>=4&&c.lf.slice(-4).every(function(x){return x!=='G';})&&R()<.5)return'kotu';}
 return null;}
/* e: m moral, y yıldız morali, fc taraftar, bc yönetim, b bizim güç, r rakip güç, g gerilim */
function basinEtki(f,e,yid){var nt=!!f.nt,c=nt?ntT(G.nt.me):myClub(),b=f.bs=f.bs||{b:0,r:0,g:0};b.b=clamp(b.b+(e.b||0),-.03,.03);b.r=clamp(b.r+(e.r||0),-.03,.03);b.g=clamp(b.g+(e.g||0),0,3);
 if(e.m)c.sq.forEach(function(i){G.P[i].m=clamp(G.P[i].m+e.m,10,100);});if(e.y&&yid!=null&&G.P[yid])G.P[yid].m=clamp(G.P[yid].m+e.y,10,100);
 if(nt){G.nt.nc=clamp(G.nt.nc+(e.fc||0)*.5+(e.bc||0)*.5,0,100);}else{G.me.fc=clamp(G.me.fc+(e.fc||0),0,100);G.me.bc=clamp(G.me.bc+(e.bc||0),0,100);}}
function basinBitti(f){f.bt=1;G.me.bsl=gun();}

/* ================= PAZARLIK ================= */
var TKT={0:1,1:.97,2:.95,4:.9,6:.85}; /* taksit sayısına göre satıcının gözündeki değer */
function borc(){return(G.me.tak||[]).reduce(function(a,t){return a+(t.y<0?t.v*t.n:0);},0);}
function borcLim(){var c=myClub();return rnd(Math.max(.4,c.inc*22+Math.max(0,c.cash)*.35));}
function rkOf(p){if(p.c===G.me.c)return p.rk||0;if(p.rk!=null)return p.rk;if(p.c<0||p.ln)return 0;var h=0,i;for(i=0;i<p.n.length;i++)h=(h*31+p.n.charCodeAt(i))%9973;h=(h+p.u*37)%9973/9973;var es=G.C[p.c].cc==='ESP';if(!es&&h>.24)return p.rk=0;var g=es?h:h/.24;return p.rk=rnd(Math.max(.3,value(p)*imp(p)*(es?1.55+g*1.7:1.25+g*.95)));}
function sgFiyat(p){var s=G.sg;if(!s||s.s!==G.slot)return 0;var x=s.F.find(function(z){return z[0]===p.i;});return x?x[1]:0;}
function istek(p){var a=askPrice(p),s=sgFiyat(p);return s?Math.min(a,s):a;}
function takasDeg(x,S){var v=value(x);if(x.o<S.str-6)v*=.45;else if(x.o<S.str-3)v*=.75;else v*=.92;if(x.l||x.ay)v*=.9;if(x.u-G.season<=1)v*=.7;return v;}
function onKosul(p){var c=myClub(),S=G.C[p.c];if(!windowOpen())return'Transfer dönemi kapalı.';if(p.ln)return'Oyuncu kiralık, kulübü satış yapamaz.';if(S.sq.length<=18)return S.n+' kadrosu dar olduğu için oyuncu satmıyor.';if(willJoin(p,c)>26)return p.n+' şu an '+c.n+' projesine sıcak bakmıyor.';return null;}
/* o: {fee, pe: peşin yüzdesi, n: taksit, sw: takas oyuncusu, pay: sonraki satıştan yüzde} */
function teklif(p,o){var c=myClub(),S=G.C[p.c],h=onKosul(p);if(h)return{ok:0,t:h};if(p.nb&&p.nb>=G.slot)return{ok:0,t:S.n+' görüşmeleri kesti. Bir süre sonra tekrar dene.'};
 var sw=o.sw!=null?G.P[o.sw]:null;if(c.sq.length>=36&&!sw)return{ok:0,t:'Kadron dolu (36 oyuncu).'};
 var fee=Math.max(0,+o.fee||0),pe=o.n?(o.pe==null?50:o.pe):100,up=fee*pe/100,def=fee-up;
 if(up>c.cash)return{ok:0,yum:1,t:'Kasada bu kadar para yok.'};if(up>G.me.bud)return{ok:0,yum:1,t:'Peşin tutar transfer bütçeni aşıyor (kalan '+money(G.me.bud)+'). Taksiti artırabilir, takas önerebilir ya da yönetimden ek bütçe isteyebilirsin.'};
 if(def>0&&borc()+def>borcLim())return{ok:0,yum:1,t:'Yönetim bu kadar taksit yükünü onaylamıyor (kalan sınır '+money(Math.max(0,borcLim()-borc()))+').'};
 var sv=0;if(sw){if(sw.c!==c.i||sw.ln)return{ok:0,yum:1,t:'Bu oyuncu takasta kullanılamaz.'};if(willJoin(sw,S)>16)return{ok:0,yum:1,t:sw.n+' '+S.n+' takımına gitmek istemiyor.'};if(S.sq.length>=35)return{ok:0,yum:1,t:S.n+' kadrosunda yer yok.'};sv=takasDeg(sw,S);}
 var pay=clamp(+o.pay||0,0,40),pv=pay/100*value(p)*(p.q-p.o>5?.75:.4),kt=pe/100+(1-pe/100)*(TKT[o.n||0]||1),W=fee*kt+sv+pv,a=istek(p);
 if(W>=a*.98)return{ok:1,t:S.n+' teklifini kabul etti!'};
 p.bt=(p.bt||0)+1;if(W<a*.4||p.bt>5){p.nb=G.slot+3;p.bt=0;return{ok:0,t:S.n+' teklifi ciddiye almadı ve görüşmeleri kesti.'};}
 var or=W/a;return{ok:0,yum:1,cn:rnd(Math.max(.05,(a*(1+R()*.04)-sv-pv)/kt)),or:or,t:or>.88?S.n+' anlaşmaya çok yakın.':or>.7?S.n+' daha iyi bir teklif bekliyor.':S.n+' teklifi yetersiz buldu.'};}
function rkKullan(p){var c=myClub(),r=rkOf(p),h=onKosul(p);if(h&&!/dar olduğu/.test(h))return{ok:0,t:h};if(!r)return{ok:0,t:'Sözleşmesinde serbest kalma bedeli yok.'};if(c.sq.length>=36)return{ok:0,t:'Kadron dolu (36 oyuncu).'};if(r>c.cash)return{ok:0,t:'Bedel peşin ödenir, kasada yeterli para yok.'};if(r>G.me.bud)return{ok:0,t:'Bedel peşin ödenir, transfer bütçen yetmiyor.'};return{ok:1,t:'Bedel yatırıldı, '+G.C[p.c].n+' engel olamaz.'};}
var RKF={0:1,1.5:.9,2:.94,3:.98};
function rkBedel(p,x){return x?rnd(Math.max(.2,value(p)*imp(p)*x)):0;}
/* taksit günleri: sezonda iki kez */
function takOde(){var c=myClub(),T=G.me.tak||[];T.forEach(function(t){t.n--;c.cash+=t.y*t.v;fin(t.y<0?'Transfer taksitleri':'Transfer taksit geliri',t.y*t.v);news(t.y<0?t.ad+' taksiti ödendi: '+money(t.v)+(t.n?', '+t.n+' taksit kaldı.':'. Borç bitti.'):t.ad+' satışından '+money(t.v)+' taksit geldi.','para');});G.me.tak=T.filter(function(t){return t.n>0;});}
function ikna(o,wage){var p=G.P[o.p],c=myClub(),d=G.C[o.c],a=renewAsk(p),x=.28+(p.m-50)/95+(wage/a-1)*1.3-clamp((d.rep-c.rep)/55,-.25,.55);if(o.ik)return{ok:0,t:p.n+' kararını verdi.'};o.ik=1;if(wage<p.w)return{ok:0,t:p.n+' daha düşük maaşı konuşmaz bile.'};if(R()<x){p.w=wage;p.m=clamp(p.m+6,0,100);p.u=Math.max(p.u,G.season+3);G.offers=G.offers.filter(function(z){return z!==o;});G.me.fc=clamp(G.me.fc+3,0,100);news(p.n+' ayrılmayı reddetti ve '+c.n+' ile devam dedi!','soz',{big:1});return{ok:1,t:p.n+' kaldı!'};}return{ok:0,t:p.n+' '+d.n+' ile görüşmek istiyor, ikna olmadı.'};}

/* ---- transferin son günü ---- */
var SGH=['12.00','16.00','19.00','22.00','23.59'];
function sonGun(){if(G.me.c==null||G.fired)return;G.sg={s:G.slot,h:-1,F:[],L:[],yeni:1};news('Transferin son günü! Telefonlar susmuyor.','tr',{big:1});sonGunAdim();}
function sonGunAdim(){var s=G.sg,c=myClub();if(!s||s.s!==G.slot||s.h>=4)return false;s.h++;var h=s.h,n0=G.tl.length?G.tl[0]:null;function ek(t,x){var o={h:h,t:t};if(x)for(var k in x)o[k]=x[k];s.L.unshift(o);}
 if(h)s.F=s.F.filter(function(z){var p=G.P[z[0]];if(p.c<0||p.c===c.i)return false;if(R()<.24){var B=buyersFor(p,1);if(B.length&&B[0].cash>=z[1]){moveP(p,B[0].i,z[1]);p.w=Math.max(p.w,wageFor(p,B[0].cc));p.u=G.season+ri(2,4);p.tm=G.season;ek(p.n+' elinden kaçtı: '+B[0].n+' '+money(z[1])+' ödeyip aldı.',{k:'kac',p:p.i});return false;}}z[1]=rnd(z[1]*(.9+R()*.06));return true;});
 var tl0=G.tl.length;aiMarket(12);var yn=[];for(var i=0;i<G.tl.length&&G.tl[i]!==n0&&i<40;i++)if(G.tl[i][5]>0&&G.tl[i][4]!==c.i)yn.push(G.tl[i]);yn.sort(function(a,b){return b[5]-a[5];}).slice(0,3).forEach(function(x){ek(G.P[x[2]].n+(x[3]>=0?', '+G.C[x[3]].n+' takımından ':' ')+G.C[x[4]].n+' takımına geçti ('+money(x[5])+').',{k:'tr',p:x[2]});});
 var kac=h===0?3:h===4?0:ri(1,2),d=0;while(kac>0&&d++<900){var p=pick(G.P);if(p.c<0||p.c===c.i||p.ln||s.F.some(function(z){return z[0]===p.i;}))continue;var S=G.C[p.c];if(S.sq.length<=21||p.o<c.str-2||p.o>c.str+8||willJoin(p,c)>20)continue;var a=askPrice(p);if(a>Math.max(1,c.cash*1.1)&&d<700)continue;kac--;var u=rnd(Math.max(.05,a*(.62+R()*.2)));s.F.push([p.i,u]);ek(S.n+' son gün '+p.n+' için '+money(u)+' istiyor, normalde '+money(a)+' isterlerdi.',{k:'fir',p:p.i});}
 if(h<4&&R()<.42){var L=c.sq.map(function(i){return G.P[i];}).filter(function(p){return!p.ln&&p.o>c.str-3&&!G.offers.some(function(o){return o.p===p.i;});});if(L.length&&c.sq.length>19){var q=pick(L),B=buyersFor(q,1);if(B.length){var fe=rnd(Math.min(B[0].cash,askPrice(q)*(1.05+R()*.3)));if(fe>.05){G.offers.push({id:G.nid++,p:q.i,c:B[0].i,fee:fe,loan:0,till:G.slot,sg:1});ek(B[0].n+' panikte: '+q.n+' için '+money(fe)+' önerdi. Cevap için bugün son.',{k:'tek',p:q.i});}}}}
 if(h===4)ek('Transfer dönemi bu gece yarısı kapanıyor.',{k:'son'});return true;}

/* ================= SEZON ÖNCESİ KAMPI ================= */
var KMP={tesis:{n:'Kendi tesislerin',d:'Masrafsız ve sakin. Etkisi küçük.',e:.3,m:1,mal:0},dag:{n:'Dağ kampı',d:'Temiz hava, ağır koşular. Takım kasıma kadar daha çabuk dinlenir.',e:1.4,m:-1,mal:.3},deniz:{n:'Deniz kenarı',d:'Moral ve arkadaşlık. Takım sezona yüksek moralle girer.',e:.5,m:9,mal:.35},tur:{n:'Yurt dışı turu',d:'Kasaya para, taraftara heyecan. Yolculuk yorar.',e:-.5,m:2,mal:-1.1}};
function kampAc(){G.kamp={y:G.season,st:0,yer:null,yog:1,R:[],F:[],S:[]};}
function kampMal(k){var c=myClub();return rnd(Math.max(k==='tesis'?0:.02,Math.abs(KMP[k].mal*c.inc)))*(KMP[k].mal<0?-1:1)||0;}
function kampBasla(yer,yog){var K=G.kamp,c=myClub(),Y=KMP[yer],m=kampMal(yer);if(m>0&&c.cash<m)return{ok:0,t:'Kasada kamp için para yok.'};c.cash-=m;if(m)fin(m>0?'Sezon öncesi kampı':'Yurt dışı turu geliri',-m);K.yer=yer;K.yog=yog;K.st=1;var sk=[],gl=[];
 c.sq.forEach(function(i){var p=G.P[i];p.m=clamp(p.m+Y.m+[3,0,-4][yog],10,100);if(age(p)<=22){var a=[.05,.16,.3][yog]*(.5+R());p.o=Math.min(p.q,p.o+a);if(a>.3)gl.push(p.n);}if(yer==='tur')p.e=Math.max(60,p.e-10);if(!p.j&&R()<[.002,.01,.034][yog]){p.j=ri(1,3);sk.push(p.n);}});
 if(yer==='tur')G.me.fc=clamp(G.me.fc+4,0,100);G.me.km={e:Y.e+[0,.45,.95][yog],s:24,y:G.season,u:0};
 var U=G.C.filter(function(x){return x.i!==c.i&&!(x.cc===c.cc&&x.dv===c.dv);}),f=function(a,b){var L=shuffle(U.filter(function(x){return x.str-c.str>=a&&x.str-c.str<b;}));return(L[0]||pick(U)).i;};
 K.R=[0,1,2].map(function(){return[f(-14,-4),f(-4,3),f(3,14)];});G.comps.HZR={id:'HZR',t:'H',n:'Hazırlık maçı',ids:[],nr:3};
 news(KMP[yer].n+' başladı.'+(sk.length?' Sakatlanan: '+sk.join(', ')+'.':''),'oy');return{ok:1,sk:sk,gl:gl.slice(0,3)};}
function hzSec(n,k,ev){var K=G.kamp,c=myClub(),o=K.R[n][k];K.F[n]={c:'HZR',r:n,h:ev?c.i:o,a:ev?o:c.i,s:0,hz:1,zr:k};return K.F[n];}
function hzCommit(m){var f=m.f,w=m.g[0]>m.g[1]?0:m.g[1]>m.g[0]?1:-1,c=myClub();f.g=m.g.slice();f.ev=m.ev.filter(function(e){return e.t==='gol';}).map(function(e){return[1,e.m,e.k,e.p,e.pen?1:0];});var not=[];
 m.sd.forEach(function(s,k){s.on.concat(s.off).forEach(function(q){var p=q.p,mn=(q.out||m.min)-(q.in||0);if(!s.user){p.e=Math.max(p.e,92);return;}q.mins=mn;p.e=clamp(q.e+26,60,100);p.m=clamp(p.m+(w===k?2:w===-1?.5:-1)+(q.r>7?1:0),10,100);if(age(p)<=21&&mn>=30&&q.r>6.3){var a=Math.min(p.q-p.o,.12+R()*.16);if(a>0){p.o+=a;not.push(p.n);}}if(q.inj)p.j=Math.max(1,Math.min(4,Math.ceil(q.inj/3)));});});
 if(f.h===c.i){var at=Math.round(c.cap*clamp(.18+c.rep/400+G.C[f.a].rep/500,.1,.75)),g=at*c.tp*.45/1e6;f.att=at;c.cash+=g;fin('Hazırlık maçı geliri',g);}G.me.km.u=Math.min(3,G.me.km.u+1);G.kamp.S.push({r:f.r,L:not});
 if(f.zr===2&&w===(f.h===c.i?0:1))G.me.fc=clamp(G.me.fc+2,0,100);}
function kampBit(){if(!G.kamp)return;var o=G.kamp;o.st=2;delete G.comps.HZR;}

/* ================= KULÜP TARİHİ ================= */
function ktAl(c){return c.kt=c.kt||{y:G.season,o:{},ym:0,gs:0,G:[]};}
function ktMac(m){var f=m.f,c=myClub(),k=f.h===c.i?0:1,s=m.sd[k],o=m.sd[1-k].c,K=ktAl(c),nn=nums(c),g=m.g[k],y=m.g[1-k],r=[g,y,o.n,G.season,G.comps[f.c].n,f.neu?2:k];
 s.on.concat(s.off).forEach(function(q){var p=q.p,x=K.o[p.n]=K.o[p.n]||[0,0,0,G.season,G.season,p.p,p.no||0,p.t,p.d];x[0]++;x[1]+=q.g;x[2]+=q.a;x[4]=G.season;x[6]=p.no||x[6];if(q.g>=3&&(!K.hat||q.g>K.hat[1]))K.hat=[p.n,q.g,o.n,G.season];
  if(p.yz&&s.user){var h=p.yh=p.yh||[];if(!p.y1){p.y1=1;h.push([G.season,G.slot,'A takımda ilk maçına çıktı ('+o.n+').']);news(p.n+' A takımda ilk maçına çıktı. Tribünler onu ayakta alkışladı.','alt',{big:1});}if(q.g&&!p.y2){p.y2=1;h.push([G.season,G.slot,'İlk golünü attı ('+o.n+').']);news('Altyapının yıldızı '+p.n+' ilk golünü attı!','alt',{big:1});}var ta=x[0];if(ta===50||ta===100||ta===200)h.push([G.season,G.slot,ta+'. maçına çıktı.']);}});
 if(g>y&&(!K.bw||g-y>K.bw[0]-K.bw[1]||(g-y===K.bw[0]-K.bw[1]&&g>K.bw[0])))K.bw=r;if(y>g&&(!K.bl||y-g>K.bl[1]-K.bl[0]))K.bl=r;if(!K.bg||g+y>K.bg[0]+K.bg[1])K.bg=r;
 if(g>y){K.gs++;if(!K.mgs||K.gs>K.mgs[0])K.mgs=[K.gs,G.season];}else K.gs=0;if(g>=y){K.ym++;if(!K.mym||K.ym>K.mym[0])K.mym=[K.ym,G.season];}else K.ym=0;
 if(!f.neu&&k===0&&f.att&&(!K.att||f.att>K.att[0]))K.att=[f.att,o.n,G.season];
 if(g-y>=4){K.G.push(r);K.G.sort(function(a,b){return(b[0]-b[1])-(a[0]-a[1])||b[0]-a[0];});K.G.length=Math.min(6,K.G.length);}
 var me=G.me,I=function(q){return Math.round(q*100)/100;};me.mh=me.mh||[];me.mh.push([G.season,G.slot,o.i,f.neu?2:k,g,y,I(s.xg),I(m.sd[1-k].xg),k?100-m.poss():m.poss(),s.sh,s.so,m.sd[1-k].sh,G.comps[f.c].n]);if(me.mh.length>44)me.mh.shift();
 var LK=G.comps[c.cc+c.dv];if(LK&&f.c===LK.id){me.lps=1;}
 me.sm={y:G.season,s:G.slot,h:m.sd[0].c.i,a:m.sd[1].c.i,g:m.g.slice(),k:k,ad:G.comps[f.c].n,T:m.sd.map(function(z){return{men:z.men,ch:z.ch,ln:z.ln,gn:z.gn,L:z.on.concat(z.off).map(function(q){return[q.p.n,q.p.no||0,q.s,Math.round(q.x),Math.round(q.y),q.du,q.mins||0,Math.round(q.r*10)/10,q.g,q.a];}).sort(function(a,b){return LINE[a[2]]-LINE[b[2]]||b[6]-a[6];})};}),po:m.poss()};}
function ktSira(){var c=myClub();if(!c||c.dv==null)return;var L=G.me.lp=G.me.lp||[],K=G.comps[c.cc+c.dv];if(!K||!K.tb[c.i]||!K.tb[c.i][0])return;var o=K.tb[c.i][0],r=rank(K.id,c.i),z=L[L.length-1];if(z&&z[0]===o)z[1]=r;else L.push([o,r]);}
function efsPuan(x){return x[0]+x[1]*1.5+x[2];}
function efsaneler(c){var K=ktAl(c);return Object.keys(K.o).map(function(n){return{n:n,x:K.o[n],p:efsPuan(K.o[n])};}).sort(function(a,b){return b.p-a.p;});}
function emekliEt(c,n){var K=ktAl(c),x=K.o[n];if(!x||efsPuan(x)<150)return{ok:0,t:'Bir formayı emekli etmek için oyuncunun kulüpte efsaneleşmesi gerekir.'};var no=x[6];c.em=c.em||[];if(!no||c.em.some(function(z){return z[0]===no;}))return{ok:0,t:'Bu numara zaten emekli edildi.'};if(c.em.length>=5)return{ok:0,t:'En fazla 5 forma emekli edilebilir.'};c.em.push([no,n,G.season]);c.sq.forEach(function(i){var p=G.P[i];if(p.no===no&&p.n!==n)p.no=0;});nums(c);G.me.fc=clamp(G.me.fc+5,0,100);news(no+' numaralı forma '+n+' onuruna emekli edildi.','kupa',{big:1});return{ok:1,t:no+' numara artık '+n+' adına müzede.'};}
function ktTemizle(c){var K=c.kt;if(!K)return;var L=efsaneler(c);if(L.length>150)L.slice(150).forEach(function(z){if(z.x[4]<G.season)delete K.o[z.n];});}


return{hava:hava,HVN:HVN,HVE:HVE,havaOneri:havaOneri,basinGerek:basinGerek,basinEtki:basinEtki,basinBitti:basinBitti,teklif:teklif,istek:istek,sgFiyat:sgFiyat,rkOf:rkOf,rkKullan:rkKullan,rkBedel:rkBedel,RKF:RKF,borc:borc,borcLim:borcLim,ikna:ikna,takasDeg:takasDeg,SGH:SGH,sonGun:sonGun,sonGunAdim:sonGunAdim,KMP:KMP,kampAc:kampAc,kampMal:kampMal,kampBasla:kampBasla,hzSec:hzSec,hzCommit:hzCommit,kampBit:kampBit,ktAl:ktAl,efsaneler:efsaneler,efsPuan:efsPuan,emekliEt:emekliEt,newGame:newGame,get G(){return G;},load:function(x){G=migrate(x);upgrade();return G;},derby:derby,askBudget:askBudget,answer:answer,talkTo:talkTo,TLK:TLK,analyze:analyze,UEFA:UEFA,ntT:ntT,ntPlay:ntPlay,ntFlush:ntFlush,ntUserFx:ntUserFx,ntNext:ntNext,ntDay:ntDay,ntLink:ntLink,ntDate:ntDate,ntSummer:ntSummer,ntTake:ntTake,ntApply:ntApply,ntQuit:ntQuit,ntToggle:ntToggle,ntList:ntList,ntSc:ntSc,noOf:noOf,awards:awards,bsk:bsk,playM:function(f){var m=new Match(f,{q:true});while(!m.done)m.step();return m;},ntPick:ntPick,avail2:avail,calcSide:calcSide,slots:slots,posAt:posAt,fname:fname,bestForm:bestForm,nums:nums,setNo:setNo,SPN:SPN,has:has,FORM:FORM,POS:POS,POSN:POSN,POSK:POSK,LINE:LINE,LG:LG,EU:EU,KR:KR,Match:Match,commit:commit,playQuick:playQuick,simSlot:simSlot,endSlot:endSlot,linkLegs:linkLegs,userFx:userFx,fxAt:fxAt,nextFx:nextFx,clubFx:clubFx,roundName:roundName,table:table,rank:rank,winner:winner,seasonEnd:seasonEnd,newSeason:newSeason,value:value,wageBill:wageBill,wageAsk:wageAsk,wageFor:wageFor,money:money,rnd:rnd,age:age,avail:avail,fit:fit,eff:eff,autoFill:autoFill,autoXI:autoXI,autoBench:autoBench,setPieces:setPieces,repairXI:repairXI,xiProblems:xiProblems,askPrice:askPrice,willJoin:willJoin,bid:bid,sign:sign,sellTo:sellTo,shop:shop,counter:counter,renew:renew,renewAsk:renewAsk,release:release,promote:promote,dropYouth:dropYouth,chooseSponsor:chooseSponsor,acceptJob:acceptJob,jobOffers:jobOffers,windowOpen:windowOpen,dstr:dstr,slotDate:slotDate,news:news,strength:strength,sn:sn,fin:fin,clamp:clamp,LAST:LAST,myClub:myClub,imp:imp,inEurope:inEurope,attendance:attendance};
})();
if(typeof module!=='undefined')module.exports=ENG;

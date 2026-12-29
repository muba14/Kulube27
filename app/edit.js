/* Kadro veritabanı düzenleme ve internetten güncelleme */
var EDIT=(function(){
var UL='https://raw.githubusercontent.com/Brasfoot-Next/database/main/clubs/';
function fold(s){return s.replace(/ı/g,'i').replace(/İ/g,'I').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z ]/g,' ').replace(/ +/g,' ').trim();}
function csv(t){var L=t.replace(/^\ufeff/,'').split(/\r?\n/).filter(Boolean),h=L[0].split(',');if(h.indexOf('name')<0||h.indexOf('position')<0)return null;return L.slice(1).map(function(l){var out=[],q=false,c='';for(var i=0;i<l.length;i++){var x=l[i];if(x==='"')q=!q;else if(x===','&&!q){out.push(c);c='';}else c+=x;}out.push(c);var o={};h.forEach(function(k,i){o[k]=(out[i]||'').slice(0,60);});o.name=o.name.split(/cite web|[|<{]/)[0].trim();return o;}).filter(function(o){return o.name;});}
var TT={tackling:'Top çalma',pace:'Hız',finishing:'Bitiricilik',stamina:'Dayanıklılık',marking:'Markaj',dribbling:'Dribling',heading:'Kafa',playmaking:'Pas',passing:'Pas',positioning:'Yer tutma',reflexes:'Refleks','penalty-saving':'Penaltı kurtarma','rushing-out':'Çıkış',crossing:'Orta'};
function pos(r){var a=r.trait1,b=r.trait2,h=function(k){return a===k||b===k;},L=r.side==='L';switch(r.position){case'GK':return'KL';case'CB':return'STP';case'FB':return L?'SLB':'SGB';case'MF':return h('tackling')||h('marking')?'DOS':h('crossing')?(L?'SLK':'SGK'):h('finishing')||h('dribbling')?'OOS':'MO';default:return a==='finishing'||h('heading')?'SF':L?'SLK':'SGK';}}
var GR={KL:'GK',STP:'CB',SGB:'FB',SLB:'FB',DOS:'MF',MO:'MF',OOS:'MF',SGK:'FW',SLK:'FW',SF:'FW'};
/* files: {kulupAnahtari: csvMetni}. Eski anlık görüntüyle farkı uygular. */
function apply(D,files){var pool={},all={},rep={moves:[],news:[],outs:0,clubs:0};
 D.clubs.forEach(function(c){c[10].forEach(function(p){var k=fold(p[0]);(all[k]=all[k]||[]).push([c,p]);});});
 var ch=[];D.clubs.forEach(function(c){var t=files[c[9]];if(!t)return;var R=csv(t);if(!R||R.length<11)return;var S=D.snap[c[9]]||[],old={},now={};S.forEach(function(x){old[x[0]]=x[1];});R.forEach(function(r){now[r.name]=r;});
  var out=S.filter(function(x){return!now[x[0]];}),inn=R.filter(function(r){return!(r.name in old);});if(out.length>22){return;}
  if(out.length||inn.length){rep.clubs++;ch.push([c,out,inn]);}D.snap[c[9]]=S.filter(function(x){return now[x[0]];}).concat(inn.map(function(r){return[r.name,0];}));});
 ch.forEach(function(x){x[1].forEach(function(o){var nm=typeof o[1]==='string'?o[1]:o[0],i=x[0][10].findIndex(function(p){return p[0]===nm;});if(i>=0){var p=x[0][10].splice(i,1)[0];(pool[fold(o[0])]=pool[fold(o[0])]||[]).push([x[0],p]);if(fold(nm)!==fold(o[0]))(pool[fold(nm)]=pool[fold(nm)]||[]).push([x[0],p]);}});});
 ch.forEach(function(x){var c=x[0];x[2].forEach(function(r){var k=fold(r.name),q=(pool[k]||[]).find(function(z){return!z.u;}),p;if(c[10].some(function(z){return fold(z[0])===k;}))return;
   if(q){q.u=1;p=q[1];if(p._d)q=null;else{p._d=1;rep.moves.push([p[0],q[0][1],c[1]]);}}
   if(!q){var g=(all[k]||[]).filter(function(z){return GR[z[1][1]]===r.position||GR[z[1][1]]==='MF'||r.position==='MF';});if(k.split(' ').length>1&&g.length===1&&g[0][0][10].indexOf(g[0][1])>=0&&g[0][0]!==c){p=g[0][1];g[0][0][10].splice(g[0][0][10].indexOf(p),1);rep.moves.push([p[0],g[0][0][1],c[1]]);}
    else{var o=c[10].map(function(z){return z[5];}).sort(function(a,b){return b-a;}).slice(0,16),m=o.reduce(function(a,b){return a+b;},0)/Math.max(1,o.length)||62,a=+r.age||24,v=Math.round(m-(r.starter==='true'?1:5)-(a<=19?6:a<=21?3:0));if(a<=19)v=Math.min(v,66);p=[r.name,pos(r),[],(r.country||'TUR').slice(0,3),(2026-a)+'-03-15',v,Math.min(93,v+Math.max(0,(25-a)*1.4|0)),[TT[r.trait1]||'Hız',TT[r.trait2]&&TT[r.trait2]!==TT[r.trait1]?TT[r.trait2]:'Dayanıklılık'],2029];rep.news.push([p[0],c[1]]);}}
   p[8]=Math.max(p[8],2028);c[10].push(p);});});
 D.clubs.forEach(function(c){c[10].forEach(function(p){delete p._d;});});
 var seen=new Set();Object.keys(pool).forEach(function(k){pool[k].forEach(function(z){if(!z.u&&!seen.has(z[1])&&!rep.moves.some(function(m){return m[0]===z[1][0];})){seen.add(z[1]);rep.outs++;}});});
 if(rep.clubs){var d=new Date();D.date=d.getDate()+' '+['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'][d.getMonth()]+' '+d.getFullYear();}
 restr(D);return rep;}
function restr(D){D.clubs.forEach(function(c){var a=c[10].map(function(p){return p[5];}).sort(function(x,y){return y-x;}).slice(0,16);if(a.length)c[8]=+(a.reduce(function(x,y){return x+y;},0)/a.length).toFixed(1);});}
return{apply:apply,csv:csv,restr:restr,fold:fold,url:UL};})();
if(typeof module!=='undefined')module.exports=EDIT;

/* Tarayıcı sürümü: kayıtlar IndexedDB'de, kadro güncellemesi doğrudan kaynaktan */
if(!window.K27)window.K27=(function(){
var mem={},db=null,yok=false;
function ac(){return db||(db=new Promise(function(ok){try{var r=indexedDB.open('kulube27',1);r.onupgradeneeded=function(){r.result.createObjectStore('k');};r.onsuccess=function(){ok(r.result);};r.onerror=r.onblocked=function(){yok=true;ok(null);};}catch(e){yok=true;ok(null);}}));}
function is(mod,fn){return ac().then(function(d){if(!d)return null;return new Promise(function(ok,no){var t=d.transaction('k',mod),q=fn(t.objectStore('k'));t.oncomplete=function(){ok(q&&q.result);};t.onerror=t.onabort=function(){no(t.error);};});});}
return{web:true,gecici:function(){return ac().then(function(){return yok;});},
save:function(k,v){return ac().then(function(d){if(!d){mem[k]={v:v,t:Date.now()};return true;}return is('readwrite',function(s){return s.put({v:v,t:Date.now()},k);}).then(function(){return true;});}).catch(function(){return false;});},
load:function(k){return ac().then(function(d){if(!d)return mem[k]?mem[k].v:null;return is('readonly',function(s){return s.get(k);}).then(function(x){return x?x.v:null;});});},
list:function(){return ac().then(function(d){if(!d)return Object.keys(mem).map(function(k){return{k:k,t:mem[k].t};});var o=[];return is('readonly',function(s){var c=s.openCursor();c.onsuccess=function(){var z=c.result;if(z){o.push({k:z.key,t:z.value.t});z.continue();}};return null;}).then(function(){return o;});});},
del:function(k){delete mem[k];return is('readwrite',function(s){return s.delete(k);});},
squads:function(ks){var o={};return Promise.all(ks.map(function(k){return fetch('https://raw.githubusercontent.com/Brasfoot-Next/database/main/clubs/'+k+'/squad.csv',{cache:'no-store'}).then(function(r){return r.ok?r.text():null;}).then(function(t){if(t&&t.length<60000)o[k]=t;}).catch(function(){});})).then(function(){return o;});},
quit:function(){}};})();
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'&&window.kapat)window.kapat();});

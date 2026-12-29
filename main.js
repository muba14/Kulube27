'use strict';
const{app,BrowserWindow,ipcMain,session,Menu,shell}=require('electron');const fs=require('fs/promises');const path=require('path');
/* --deneme=<png>: derleme sonrası oyunu açar, bir kariyer başlatır, ekran görüntüsü alıp kapanır */
const DEN=(process.argv.find(a=>a.startsWith('--deneme='))||'').slice(9);
if(DEN)app.setPath('userData',path.join(app.getPath('temp'),'kulube27-deneme'));
if(!app.requestSingleInstanceLock())app.quit();
let win;const dir=()=>path.join(app.getPath('userData'),'kayitlar');
const ok=k=>typeof k==='string'&&k.length>0&&k.length<90&&/^[\p{L}\p{N} _-]+$/u.test(k);
const dosya=k=>path.join(dir(),k+'.json');
const sira={};
ipcMain.handle('save',(e,k,v)=>{if(!ok(k)||typeof v!=='string')return false;const is=(sira[k]||Promise.resolve()).then(async()=>{await fs.mkdir(dir(),{recursive:true});const t=dosya(k)+'.tmp';await fs.writeFile(t,v,'utf8');await fs.rename(t,dosya(k));return true;}).catch(()=>false);sira[k]=is;return is;});
ipcMain.handle('load',async(e,k)=>{if(!ok(k))return null;try{return await fs.readFile(dosya(k),'utf8');}catch{return null;}});
ipcMain.handle('list',async()=>{try{const L=(await fs.readdir(dir())).filter(f=>f.endsWith('.json'));return await Promise.all(L.map(async f=>({k:f.slice(0,-5),t:(await fs.stat(path.join(dir(),f))).mtimeMs})));}catch{return[];}});
ipcMain.handle('del',async(e,k)=>{if(ok(k))await fs.rm(dosya(k),{force:true});});
const KOK='https://raw.githubusercontent.com/Brasfoot-Next/database/main/clubs/';
ipcMain.handle('squads',async(e,ks)=>{const o={};if(!Array.isArray(ks))return o;await Promise.all(ks.slice(0,20).filter(k=>/^[a-z]{3}\/[a-z0-9-]+$/.test(k)).map(async k=>{try{const r=await session.defaultSession.fetch(KOK+k+'/squad.csv',{signal:AbortSignal.timeout(15000)});if(r.ok){const t=await r.text();if(t.length<60000)o[k]=t;}}catch{}}));return o;});
ipcMain.on('quit',()=>win?win.close():app.quit());
app.whenReady().then(()=>{Menu.setApplicationMenu(null);session.defaultSession.setPermissionRequestHandler((w,p,cb)=>cb(false));
 win=new BrowserWindow({width:1366,height:820,minWidth:1100,minHeight:680,show:false,backgroundColor:'#15112e',icon:path.join(__dirname,'icon.png'),title:'Kulübe 27',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true,spellcheck:false,backgroundThrottling:false}});
 win.loadFile(path.join(__dirname,'app','index.html'));win.once('ready-to-show',()=>{win.maximize();win.show();});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith('file:'))e.preventDefault();});
 win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11'){win.setFullScreen(!win.isFullScreen());e.preventDefault();}});
 if(DEN){win.webContents.once('did-finish-load',deneme);setTimeout(()=>app.exit(2),60000);}
 let kapan=false;win.on('close',e=>{if(kapan)return;e.preventDefault();kapan=true;Promise.race([win.webContents.executeJavaScript('window.kapat&&kapat()').catch(()=>0).then(()=>Promise.allSettled(Object.values(sira))),new Promise(r=>setTimeout(r,4000))]).then(()=>win.close());});});
async function deneme(){const bek=n=>new Promise(r=>setTimeout(r,n));try{await bek(1500);const r=await win.webContents.executeJavaScript(`(async()=>{V.ses=false;V.yk=DATA.clubs[0][0];V.yo={name:'Deneme',diff:1,win:'pencere'};await A.basla();await new Promise(r=>setTimeout(r,1500));ENG.chooseSponsor(0);kap();A.git({k:'ana'});await kaydet();return V.s+' '+ENG.myClub().n+' '+(await K27.list()).length;})()`);await bek(800);await fs.writeFile(DEN,(await win.webContents.capturePage()).toPNG());console.log('deneme',r);app.exit(/^ana .+ [1-9]/.test(r)?0:1);}catch(e){console.error(e);app.exit(1);}}
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
app.on('window-all-closed',()=>app.quit());

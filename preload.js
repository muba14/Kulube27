const{contextBridge,ipcRenderer:i}=require('electron');
contextBridge.exposeInMainWorld('K27',{save:(k,v)=>i.invoke('save',k,v),load:k=>i.invoke('load',k),list:()=>i.invoke('list'),del:k=>i.invoke('del',k),squads:k=>i.invoke('squads',k),quit:()=>i.send('quit')});

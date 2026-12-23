// NookHarvest - guscio Electron con aggiornamento automatico da GitHub.
// L'app vera e propria è app/index.html: a ogni avvio (e ogni 6 ore) il guscio
// scarica l'ultima versione dalla repo pubblica e, se è più nuova, la usa.
const {app,BrowserWindow,Menu,shell,net,dialog}=require('electron');
const fs=require('fs'),path=require('path');

const RAW='https://raw.githubusercontent.com/NookLabsDS/nookharvest/main/app/index.html';
const CHECK_EVERY=6*60*60*1000;

// Cartella dati fissa: tiene semine, prezzi e foto anche dopo il cambio di nome dell'app.
app.setPath('userData',path.join(app.getPath('appData'),'Il mio orto'));
app.setAppUserModelId('org.nooklabs.nookharvest');

const BUNDLED=path.join(__dirname,'index.html');
const CACHE_DIR=()=>path.join(app.getPath('userData'),'aggiornamenti');
const CACHED=()=>path.join(CACHE_DIR(),'index.html');

const verOf=html=>{const m=/name="nookharvest-version" content="([^"]+)"/.exec(html);return m?m[1]:'0'};
const verFile=f=>{try{return verOf(fs.readFileSync(f,'utf8'))}catch(e){return null}};
const cmp=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1}return 0};

// La versione più recente tra quella scaricata e quella dentro l'app.
function current(){const c=verFile(CACHED()),b=verFile(BUNDLED)||'0';return c&&cmp(c,b)>0?CACHED():BUNDLED}

async function download(){
  const r=await net.fetch(RAW+'?t='+Date.now(),{cache:'no-store'});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const t=await r.text();
  // Controlli di sicurezza: deve essere davvero la pagina di NookHarvest.
  if(!t.startsWith('<!DOCTYPE html>')||!t.includes('name="nookharvest-version"')||t.length<50000||!t.trimEnd().endsWith('</html>'))throw new Error('file non valido');
  return t;
}
async function check(){
  const t=await download(),nv=verOf(t),ov=verFile(current())||'0';
  if(cmp(nv,ov)<=0)return null;
  fs.mkdirSync(CACHE_DIR(),{recursive:true});
  fs.writeFileSync(CACHED()+'.tmp',t);
  fs.renameSync(CACHED()+'.tmp',CACHED());
  return nv;
}

let win=null;
function open(){
  win=new BrowserWindow({width:1200,height:860,minWidth:380,title:'NookHarvest',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,backgroundColor:'#1f5c34',webPreferences:{contextIsolation:true,sandbox:true}});
  win.loadFile(current());
  win.webContents.setWindowOpenHandler(({url})=>{if(/^https:/.test(url))shell.openExternal(url);return{action:'deny'}});
}
async function later(){
  try{const nv=await check();if(!nv||!win||win.isDestroyed())return;
    const {response}=await dialog.showMessageBox(win,{type:'info',buttons:['Aggiorna ora','Più tardi'],defaultId:0,cancelId:1,title:'NookHarvest',message:'È pronta NookHarvest '+nv,detail:'I tuoi dati e le foto restano dove sono.'});
    if(response===0)win.loadFile(current());
  }catch(e){}
}

Menu.setApplicationMenu(null);
if(!app.requestSingleInstanceLock())app.quit();
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.whenReady().then(async()=>{
  // All'avvio aspetta al massimo 4 secondi l'ultima versione, poi apre comunque.
  await Promise.race([check().catch(()=>null),new Promise(r=>setTimeout(r,4000))]);
  open();
  setInterval(later,CHECK_EVERY);
});
app.on('window-all-closed',()=>app.quit());

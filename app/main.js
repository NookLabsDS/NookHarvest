const {app,BrowserWindow,Menu,shell}=require('electron');
const path=require('path');
// Cartella dati fissa: tiene semine, prezzi e foto anche dopo il cambio di nome dell'app.
app.setPath('userData',path.join(app.getPath('appData'),'Il mio orto'));
app.setAppUserModelId('org.nooklabs.nookharvest');
function win(){
  const w=new BrowserWindow({width:1200,height:860,minWidth:380,title:'NookHarvest',icon:path.join(__dirname,'icon.png'),autoHideMenuBar:true,backgroundColor:'#1f5c34',webPreferences:{contextIsolation:true,sandbox:true}});
  w.loadFile(path.join(__dirname,'index.html'));
  w.webContents.setWindowOpenHandler(({url})=>{if(/^https:/.test(url))shell.openExternal(url);return{action:'deny'}});
}
Menu.setApplicationMenu(null);
if(!app.requestSingleInstanceLock())app.quit();
app.whenReady().then(win);
app.on('window-all-closed',()=>app.quit());

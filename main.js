const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// Portable modda calisiyorsa localStorage verilerini BLOgram.exe yanindaki
// BLOgram-Data klasorunde saklamayi dene (yazma izni yoksa varsayilan AppData kullanilir).
if (process.env.PORTABLE_EXECUTABLE_DIR) {
  const portableDataDir = path.join(process.env.PORTABLE_EXECUTABLE_DIR, 'BLOgram-Data');
  try {
    fs.mkdirSync(portableDataDir, { recursive: true });
    fs.accessSync(portableDataDir, fs.constants.W_OK);
    app.setPath('userData', portableDataDir);
  } catch (_) {
    // Yazma izni olmayan klasorde (orn. Program Files) varsayilan userData kullanilir.
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 960,
    minHeight: 600,
    title: 'BLOgram',
    backgroundColor: '#0e0c09',
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);

  // Harici baglantilari varsayilan tarayicida ac
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  // Uygulama icinden dis URL'ye yonlenmeyi engelle
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('file://')) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  win.loadFile(path.join(__dirname, 'app', 'BLOgram.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

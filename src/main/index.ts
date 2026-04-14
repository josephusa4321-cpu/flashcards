import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import { join } from 'path';
import * as fs from 'fs';
import Store from 'electron-store';
import { optimizer } from '@electron-toolkit/utils';

const store = new (Store as any)({
  defaults: {
    theme: 'dark',
    recentDecks: [],
    windowBounds: { width: 1100, height: 750 },
  },
});

interface RecentDeck {
  name: string;
  filePath: string;
  lastOpened: string;
  cardCount: number;
}

function createWindow() {
  const bounds = store.get('windowBounds') as { width: number; height: number; x?: number; y?: number };

  const win = new BrowserWindow({
    ...bounds,
    minWidth: 800,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.on('ready-to-show', () => {
    win.show();
  });

  win.on('close', () => store.set('windowBounds', win.getBounds()));

  // CSP Fix
  win.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; img-src 'self' https: data:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com"
        ],
      },
    });
  });

  // IPC: native save
  ipcMain.handle('deck:save', async (_, { name, cards }) => {
    const { filePath } = await dialog.showSaveDialog(win, {
      title: 'Guardar mazo',
      defaultPath: `${name}.json`,
      filters: [{ name: 'FlashDeck', extensions: ['json'] }],
    });
    if (!filePath) return { success: false };
    fs.writeFileSync(filePath, JSON.stringify(cards, null, 2), 'utf-8');
    addToRecent(name, filePath, cards.length);
    return { success: true, filePath };
  });

  // IPC: native open
  ipcMain.handle('deck:open', async () => {
    const { filePaths } = await dialog.showOpenDialog(win, {
      title: 'Abrir mazo',
      filters: [{ name: 'FlashDeck', extensions: ['json'] }],
      properties: ['openFile'],
    });
    if (!filePaths || filePaths.length === 0) return { success: false };
    const filePath = filePaths[0];
    const content = fs.readFileSync(filePath, 'utf-8');
    const name = filePath.split(/[\\/]/).pop()?.replace('.json', '') ?? 'Mazo';
    const cards = JSON.parse(content);
    addToRecent(name, filePath, Array.isArray(cards) ? cards.length : 0);
    return { success: true, content, filePath, name };
  });

  // IPC: local save (AppData)
  ipcMain.handle('deck:saveLocal', (_, { name, cards }) => {
    const dir = join(app.getPath('userData'), 'decks');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const filePath = join(dir, `${name}.json`);
    fs.writeFileSync(filePath, JSON.stringify(cards, null, 2), 'utf-8');
    addToRecent(name, filePath, cards.length);
    return { success: true };
  });

  ipcMain.handle('deck:getRecent',     () => store.get('recentDecks', []));
  ipcMain.handle('deck:removeRecent',  (_, fp) => {
    const list = (store.get('recentDecks') as RecentDeck[]).filter(d => d.filePath !== fp);
    store.set('recentDecks', list);
  });
  ipcMain.handle('store:get', (_, key)        => store.get(key));
  ipcMain.handle('store:set', (_, key, value) => store.set(key, value));

  // Load the app
  if (app.isPackaged) {
    win.loadFile(join(__dirname, '../renderer/index.html'));
  } else {
    win.loadURL(process.env['ELECTRON_RENDERER_URL']!);
  }
}

function addToRecent(name: string, filePath: string, cardCount: number) {
  const list = (store.get('recentDecks') as RecentDeck[])
    .filter(d => d.filePath !== filePath)
    .slice(0, 9);
  list.unshift({ name, filePath, lastOpened: new Date().toISOString(), cardCount });
  store.set('recentDecks', list);
}

app.whenReady().then(() => {

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window);
  });

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  saveDeck:     (d) => ipcRenderer.invoke('deck:save', d),
  openDeck:     ()  => ipcRenderer.invoke('deck:open'),
  saveLocal:    (d) => ipcRenderer.invoke('deck:saveLocal', d),
  getRecent:    ()  => ipcRenderer.invoke('deck:getRecent'),
  removeRecent: (fp) => ipcRenderer.invoke('deck:removeRecent', fp),
  storeGet:     (k) => ipcRenderer.invoke('store:get', k),
  storeSet:     (k, v) => ipcRenderer.invoke('store:set', k, v),
});

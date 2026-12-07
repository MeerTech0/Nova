const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('novaDesktop', { wake: {
    start: () => ipcRenderer.invoke('nova:wake-start'),
    frame: payload => ipcRenderer.invoke('nova:wake-frame', payload),
    stop: () => ipcRenderer.invoke('nova:wake-stop')
} });

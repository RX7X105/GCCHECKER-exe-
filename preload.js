const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
    onShortcut: (callback) => ipcRenderer.on("global-shortcut", (event, key) => callback(key))
});
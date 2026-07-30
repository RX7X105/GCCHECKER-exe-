const { app, BrowserWindow, globalShortcut } = require("electron");
const path = require("path");

function createWindow() {
    const win = new BrowserWindow({
        width: 430,   
        height: 530, 
        frame: false,
        transparent: true,
        alwaysOnTop: true, 
        hasShadow: false,
        resizable: true, 

        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, "preload.js")
        }
    });

    win.setAlwaysOnTop(true, "screen-saver");
    win.setAspectRatio(430 / 530);
    win.loadFile(path.join(__dirname, "index.html"));

    win.webContents.on('did-finish-load', () => {
        // 0〜9までの数字キー
        const keys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
        keys.forEach(key => {
            globalShortcut.register(`num${key}`, () => {
                win.webContents.send('global-shortcut', `num${key}`);
            });
        });
        
        // テンキー「*」（リセット）
        globalShortcut.register('nummult', () => {
            win.webContents.send('global-shortcut', 'nummult');
        });

        // 💡 【修正】テンキーの「+ (numadd)」を登録します
        globalShortcut.register('numadd', () => {
            win.webContents.send('global-shortcut', 'numenter'); // HTML側は「numenter」の処理をそのまま使い回すのでindex.htmlの書き換えは不要です！
        });
    });
}

app.whenReady().then(createWindow);

app.on('will-quit', () => {
    globalShortcut.unregisterAll();
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") { app.quit(); }
});
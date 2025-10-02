const { app, BrowserWindow, ipcMain, Worker } = require('electron');
const path = require('path');
const Tesseract = require('tesseract.js');

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
        }
    });

    mainWindow.loadFile('index.html');
}

app.whenReady().then(() => {
    createWindow();

    // Processa a imagem com o Tesseract
    ipcMain.on('ocr-request', (event, imageData) => {
        Tesseract.recognize(
            imageData, // Data URL da imagem enviada
            'eng',
            {
                logger: (m) => console.log(m),
            }
        ).then(({ data: { text } }) => {
            // Envia o texto processado de volta para o renderer
            event.reply('ocr-result', text);
            
        }).catch((error) => {
            // Em caso de erro
            event.reply('ocr-error', error.message);
        });
    });
});


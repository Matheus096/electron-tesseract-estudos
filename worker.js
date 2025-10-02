const { ipcRenderer } = require('electron');
const Tesseract = require('tesseract.js');

ipcRenderer.on('ocr-request', async (event, imageData) => {
  try {
    const worker = await Tesseract.createWorker();
    await worker.loadLanguage('eng+por');
    await worker.reinitialize();
    const { data: { text } } = await worker.recognize(imageData);

    const utf8Text = Buffer.from(text, 'latin1').toString('utf8');

    ipcRenderer.send('ocr-result', utf8Text);
    await worker.terminate();
  } catch (error) {
    ipcRenderer.send('ocr-error', error);
  }
});

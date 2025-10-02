document.getElementById('processar').addEventListener('click', () => {
    const fileInput = document.getElementById('imageUpload');
    const file = fileInput.files[0]; // Obtém o arquivo de imagem da entrada
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const image = e.target.result;
            document.getElementById('progress').textContent = 'Processando...';
            document.getElementById('output').textContent = '';
            window.electron.ipcRenderer.send('ocr-request', image);
        };
        reader.readAsDataURL(file); // Lê a imagem como Data URL
    } else {
        document.getElementById('progress').textContent = 'Por favor, selecione uma imagem.';
    }
});

// Recebe o resultado do OCR e exibe na tela
window.electron.ipcRenderer.on('ocr-result', (text) => {
    document.getElementById('progress').textContent = 'Processamento concluído!';
    document.getElementById('output').textContent = text; // Exibe o texto processado
});

// Em caso de erro
window.electron.ipcRenderer.on('ocr-error', (error) => {
    console.error(error);
    document.getElementById('progress').textContent = 'Erro durante o OCR';
});

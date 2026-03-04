const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    //1. Resolve the file path properly
    let filePath = req.url === '/' ? './index.html' : `.$(req.url)`;

    //2. Get the extension (Added the missing parenthesis!)
    const extname = path.extname(filePath).toLowerCase();

    const mineTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.png': 'text/png',
        '.jpg': 'text/jpeg',
    };

    const contentType = mineTypes[extname] || 'aplication/octet-stream';

    //3. Read and serve
    fs.readFile(filePath, (error, content) => {
        if(error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, {'Content-Type': 'text/plain'});
                res.end('Erro 404: Arquivo não encontrado');
            } else {
                res.writeHead(500);
                res.end('Erro no servidor: $(error.code)');
            }
        
        } else {
            res.writeHead(200, {'Content-Type': contentType});
            res.end(content, 'utf-8');
        }
    });

});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    // Перевірка маршруту
    if (req.method === 'GET' && parsedUrl.pathname === '/file') {
        const fileName = parsedUrl.query.fileName;

        // Якщо fileName відсутній
        if (!fileName) {
            res.statusCode = 400;
            return res.end('Bad Request');
        }

        const filePath = path.join(process.cwd(), fileName);

        // Перевірка існування файлу
        fs.access(filePath, fs.constants.F_OK, (err) => {
            if (err) {
                res.statusCode = 400;
                return res.end('Bad Request');
            }

            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');

            const readStream = fs.createReadStream(filePath);

            readStream.on('error', () => {
                res.statusCode = 400;
                res.end('Bad Request');
            });

            // Передача через pipe
            readStream.pipe(res);
        });
    } else {
        res.statusCode = 400;
        res.end('Bad Request');
    }
});

server.listen(port);
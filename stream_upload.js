const http = require('http');
const fs = require('fs');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
    // Обробка POST /upload
    if (req.method === 'POST' && req.url === '/upload') {

        const writeStream = fs.createWriteStream('upload.txt');

        // Запис тіла запиту у файл через stream
        req.pipe(writeStream);

        writeStream.on('finish', () => {
            res.statusCode = 200;
            res.end('OK');
        });

        writeStream.on('error', () => {
            res.statusCode = 500;
            res.end('Server Error');
        });

    } else {
        // Невідомий маршрут
        res.statusCode = 404;
        res.end('Not Found');
    }
});

server.listen(port);
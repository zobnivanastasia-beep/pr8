const http = require('http');
const fs = require('fs');
const url = require('url');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // GET /missing-file?fileName=<name>
  if (req.method === 'GET' && parsedUrl.pathname === '/missing-file') {
    const fileName = parsedUrl.query.fileName;

    // Якщо fileName відсутній
    if (!fileName) {
      res.statusCode = 400;
      return res.end('Bad Request');
    }

    // Створення стріму
    const readStream = fs.createReadStream(fileName);

    // Обробка помилки стріму
    readStream.on('error', () => {
      res.statusCode = 500;
      res.end('Internal Server Error');
    });

    // Успішне читання
    readStream.pipe(res);

    return;
  }

  res.statusCode = 404;
  res.end('Not Found');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
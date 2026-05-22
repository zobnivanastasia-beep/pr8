const http = require('http');
const fs = require('fs');
const { Transform } = require('stream');
const url = require('url');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  // Перевірка маршруту
  if (req.method === 'GET' && parsedUrl.pathname === '/upper') {
    const fileName = parsedUrl.query.fileName;

    // Якщо fileName відсутній
    if (!fileName) {
      res.statusCode = 400;
      return res.end('Bad Request');
    }

    // Перевірка існування файлу
    if (!fs.existsSync(fileName)) {
      res.statusCode = 400;
      return res.end('Bad Request');
    }

    // Стрім читання файлу
    const readStream = fs.createReadStream(fileName);

    // Transform stream для uppercase
    const upperCaseTransform = new Transform({
      transform(chunk, encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
      }
    });

    res.statusCode = 200;

    // Pipe: file -> transform -> response
    readStream.pipe(upperCaseTransform).pipe(res);

    return;
  }

  res.statusCode = 404;
  res.end('Not Found');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
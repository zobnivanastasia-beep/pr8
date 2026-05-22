const http = require('http');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Обробка POST /count
  if (req.method === 'POST' && req.url === '/count') {
    let bytes = 0;
    let chunks = 0;

    // Читання тіла запиту як стрім
    req.on('data', (chunk) => {
      bytes += chunk.length;
      chunks += 1;
    });

    req.on('end', () => {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');

      res.end(
        JSON.stringify({
          bytes,
          chunks
        })
      );
    });

    return;
  }

  res.statusCode = 404;
  res.end('Not Found');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
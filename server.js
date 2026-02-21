const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 5173;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = process.cwd();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function safeJoin(root, urlPath) {
  const p = path.join(root, urlPath);
  if (!p.startsWith(root)) return null;
  return p;
}

const server = http.createServer((req, res) => {
  try {
    let u = decodeURIComponent((req.url || '/').split('?')[0]);
    if (u === '/' || u === '') u = '/index.html';

    let fp = safeJoin(ROOT, u);
    if (!fp) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    fs.stat(fp, (err, st) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      if (st.isDirectory()) fp = path.join(fp, 'index.html');

      fs.readFile(fp, (err2, buf) => {
        if (err2) {
          res.writeHead(500);
          res.end('Server error');
          return;
        }

        const ext = path.extname(fp).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Cache-Control': 'no-cache'
        });
        res.end(buf);
      });
    });
  } catch {
    res.writeHead(500);
    res.end('Server error');
  }
});

server.on('error', (err) => {
  console.error('SERVER_ERROR', err.message);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Vyre server running at http://${HOST}:${PORT}`);
  console.log(`Serving from: ${ROOT}`);
});

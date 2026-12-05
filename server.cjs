const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const htmlPath = path.join(__dirname, 'public', 'index.html');
const port = Number(process.env.PORT || 3000);
http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname !== '/' && pathname !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(req.method === 'HEAD' ? undefined : fs.readFileSync(htmlPath));
}).listen(port, '0.0.0.0', () => console.log(`Thermal triage: http://localhost:${port}`));

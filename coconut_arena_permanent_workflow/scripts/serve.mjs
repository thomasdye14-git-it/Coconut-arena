import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 4173);
const mime = { '.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };

http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
  if (pathname === '/health') { res.writeHead(200, { 'content-type': 'text/plain' }); res.end('ok'); return; }
  const relative = pathname === '/' ? '/arena-current.html' : pathname;
  const target = path.resolve(root, `.${relative}`);
  if (!target.startsWith(root + path.sep) && target !== path.join(root, 'arena-current.html')) { res.writeHead(403); res.end('forbidden'); return; }
  fs.stat(target, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'content-type': mime[path.extname(target)] || 'application/octet-stream', 'content-length': stat.size, 'cache-control': 'no-store' });
    fs.createReadStream(target).pipe(res);
  });
}).listen(port, '127.0.0.1', () => process.stdout.write(`Arena test server listening on 127.0.0.1:${port}\n`));

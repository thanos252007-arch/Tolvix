const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(process.cwd());
const PORT = Number(process.env.PORT || 4173);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf'
};

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'content-type': 'text/plain; charset=utf-8' });
    return res.end('Method not allowed');
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  } catch (_) {
    res.writeHead(400);
    return res.end('Bad request');
  }

  let file = path.resolve(ROOT, '.' + pathname);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  const relative = path.relative(ROOT, file);
  if (relative.split(path.sep).some(part => ['.git', 'node_modules', '.wrangler', 'playwright-report'].includes(part))) {
    res.writeHead(404);
    return res.end('Not found');
  }

  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }

  const ext = path.extname(file).toLowerCase();
  const headers = { 'content-type': TYPES[ext] || 'application/octet-stream', 'x-content-type-options': 'nosniff' };
  let body = fs.readFileSync(file);

  // Mirror the production Worker rewrite for local browser tests:
  // hold back the static Google tag and inject the opt-in consent controller.
  if (ext === '.html' && req.method === 'GET') {
    let html = body.toString('utf8');
    html = html.replace(/<script\\b[^>]*src=["'][^"']*googletagmanager\\.com\\/gtag\\/js[^"']*["'][^>]*>\\s*<\\/script>/gi, '');
    if (!html.includes('src="/assets/consent.js"')) {
      const injection = '<script src="/assets/consent.js" defer></script>';
      html = /<\\/body>/i.test(html) ? html.replace(/<\\/body>/i, injection + '</body>') : html + injection;
    }
    body = Buffer.from(html, 'utf8');
  }

  headers['content-length'] = String(body.length);
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
});

server.listen(PORT, '127.0.0.1', () => {
  process.stdout.write('Tolvix local consent preview listening on http://127.0.0.1:' + PORT + '\\n');
});

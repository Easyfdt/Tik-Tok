// usage: node render.js <page> <outdir> <seconds> [fps] [query]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [page_, outdir, secs, fpsArg, query] = process.argv.slice(2);
const fps = +(fpsArg || 30);
const root = path.join(__dirname, 'www');
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  const ext = path.extname(f);
  const ct = { '.js': 'text/javascript', '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.otf': 'font/otf', '.ttf': 'font/ttf' }[ext] || 'application/octet-stream';
  r.writeHead(200, { 'Content-Type': ct }); fs.createReadStream(f).pipe(r);
}).listen(0, async () => {
  const port = srv.address().port;
  fs.mkdirSync(outdir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('console', m => { if (m.type() === 'error') console.log('PAGE', m.text()); });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto(`http://127.0.0.1:${port}/${page_}?${query || ''}`);
  await p.waitForFunction('window.ready===true', null, { timeout: 120000 });
  const n = Math.round(+secs * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.renderAt(t), i / fps);
    await p.screenshot({ path: path.join(outdir, String(i).padStart(4, '0') + '.png'), type: 'png' });
    if (i % 30 === 0) console.log('frame', i, '/', n);
  }
  await b.close(); srv.close(); console.log('done');
});

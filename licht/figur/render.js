// node licht/figur/render.js OUTDIR [frames] [fps]  – rendert figur.html Bild für Bild
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..', '..');
const OUT = process.argv[2]; const N = +(process.argv[3] || 210); const FPS = +(process.argv[4] || 30);
const STILLS = process.argv[5] ? process.argv[5].split(',').map(Number) : null;
const mime = { '.js': 'text/javascript', '.html': 'text/html' };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.error('PAGE', e.message));
  await pg.goto(`http://localhost:${srv.address().port}/licht/figur/${process.env.PAGE || 'figur.html'}`);
  await pg.waitForFunction('window.ready === true');
  const times = STILLS || Array.from({ length: N }, (_, i) => i / FPS);
  for (let i = 0; i < times.length; i++) {
    const url = await pg.evaluate(t => { window.renderAt(t); return document.getElementById('c').toDataURL('image/png'); }, times[i]);
    fs.writeFileSync(path.join(OUT, `f_${String(i).padStart(4, '0')}.png`), Buffer.from(url.split(',')[1], 'base64'));
  }
  await b.close(); srv.close();
})();

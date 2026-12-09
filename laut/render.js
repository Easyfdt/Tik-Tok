// node laut/render.js PAGE OUTDIR DAUER_S [FPS] [WORKER] [stills=1.0,2.5]
// Rendert eine Szene (window.renderAt(t)) Bild für Bild mit mehreren Browser-Workern parallel.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const [PAGE, OUT, DUR, FPSa, WKa, STILLS] = process.argv.slice(2);
const FPS = +(FPSa || 30), WK = +(WKa || 4);
const mime = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const srv = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); });
  await new Promise(r => srv.listen(0, r));
  const times = STILLS ? STILLS.split(',').map(Number) : Array.from({ length: Math.round(+DUR * FPS) }, (_, i) => i / FPS);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const t0 = Date.now(); let done = 0;
  const per = Math.ceil(times.length / WK);
  await Promise.all(Array.from({ length: WK }, async (_, w) => {
    const idx = times.map((t, i) => i).slice(w * per, (w + 1) * per); if (!idx.length) return;
    const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    pg.on('pageerror', e => console.error('PAGE', e.message)); pg.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
    await pg.goto(`http://localhost:${srv.address().port}/${PAGE}`);
    await pg.waitForFunction('window.ready === true', null, { timeout: 300000 });
    // gleicher Zustand in jedem Worker: erst ein Bild kurz vor dem Startpunkt (Warmlauf), dann der Reihe nach
    await pg.evaluate(t => window.renderAt(t), Math.max(0, times[idx[0]] - 0.2));
    for (const i of idx) {
      const url = await pg.evaluate(t => { window.renderAt(t); return document.getElementById('c').toDataURL('image/png'); }, times[i]);
      fs.writeFileSync(path.join(OUT, `f_${String(i).padStart(4, '0')}.png`), Buffer.from(url.split(',')[1], 'base64'));
      if (++done % 30 === 0) console.log(`Bild ${done}/${times.length} (${Math.round((Date.now() - t0) / 1000)}s)`);
    }
  }));
  await b.close(); srv.close();
  console.log(`FERTIG ${times.length} Bilder in ${Math.round((Date.now() - t0) / 1000)}s`);
})();

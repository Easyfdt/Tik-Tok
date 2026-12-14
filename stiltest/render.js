// node stiltest/render.js <style> <out-dir> [--preview t1,t2,..] [--workers N]
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = path.resolve(__dirname, '..');
const [style, outDir] = process.argv.slice(2);
const pi = process.argv.indexOf('--preview'); const PREV = pi > 0 ? process.argv[pi + 1].split(',').map(Number) : null;
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const subs = fs.existsSync(path.join(__dirname, 'subs.json')) ? fs.readFileSync(path.join(__dirname, 'subs.json'), 'utf8') : '[]';
(async () => {
  const { chromium } = require('playwright');
  const server = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise(r => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/stiltest/scene.html?style=${style}&subs=${encodeURIComponent(subs)}`;
  fs.mkdirSync(outDir, { recursive: true });
  const open = async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('[page error]', e));
    await p.goto(url); await p.waitForFunction('window.ready === true', null, { timeout: 120000 }); return { b, p }; };
  if (PREV) { const { b, p } = await open();
    for (const t of PREV) fs.writeFileSync(path.join(outDir, `prev_${t}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), Math.round(t * 30)), 'base64'));
    await b.close(); server.close(); return; }
  const F = 480, per = Math.ceil(F / N); let done = 0; const t0 = Date.now();
  await Promise.all([...Array(N)].map(async (_, w) => { const { b, p } = await open();
    for (let i = w * per; i < Math.min(F, (w + 1) * per); i++) { fs.writeFileSync(path.join(outDir, `${String(i).padStart(5, '0')}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), i), 'base64'));
      if (++done % 90 === 0) console.log(`Frame ${done}/${F} (${((Date.now() - t0) / 1000).toFixed(0)}s)`); }
    await b.close(); }));
  server.close(); console.log('FERTIG');
})();

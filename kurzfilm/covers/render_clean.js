// node clean.js <engine.html relativ zu ROOT> <timeline.json> <outdir> t1,t2,...
const path = require('path'), fs = require('fs'), http = require('http');
const ROOT = '/home/user/Tik-Tok'; const [eng, tlp, out, ts] = process.argv.slice(2);
const tl = JSON.parse(fs.readFileSync(tlp)); tl.subs = []; delete tl.title; delete tl.cta; delete tl.endText; delete tl.fades;
fs.writeFileSync(path.join(out, '_tl.json'), JSON.stringify(tl));
(async () => {
  const { chromium } = require('playwright');
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const p = u.startsWith('/__o/') ? path.join(out, u.slice(5)) : path.join(ROOT, u);
    if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error(e.message));
  await p.goto(`http://localhost:${srv.address().port}/${eng}?tl=/__o/_tl.json`); await p.waitForFunction('window.ready === true', null, { timeout: 180000 });
  for (const t of ts.split(',').map(Number)) fs.writeFileSync(path.join(out, `c_${t}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), Math.round(t * 30)), 'base64'));
  await b.close(); srv.close();
})();

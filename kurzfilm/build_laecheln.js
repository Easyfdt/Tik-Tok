// Kurzfilm 2 „Das Lächeln“ bauen: node kurzfilm/build_laecheln.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n12.mp3 (Erzähler), l03/l09/l13.mp3 (Noah), l10.mp3 (Kichern), words.json. Länge immer exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, START = 0.5, TAIL = 1.0;
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'kasse', 0], ['n01', 'e', 'kasse', 0.7], ['n02', 'e', 'rueckwaerts', 0.2], ['n03', 'e', 'passant', 0], ['l03', 'noah', 'passant', 0.3],
  ['n04', 'e', 'auto', 0.2], ['n05', 'e', 'rueckspiegel', 0.9], ['n06', 'e', 'jugendliche', 0.5], ['n07', 'e', 'haustuer', 0.6], ['n08', 'e', 'handy', 0],
  ['l09', 'noah', 'handy', -0.2], ['l10', 'kid', 'handy', -0.3], ['n09', 'e', 'handy', 1.1], ['n10', 'e', 'bad', 0.2], ['n11', 'e', 'spiegel', 0], ['l13', 'noah', 'gesicht', 0], ['n12', 'e', 'spiegel2', 0],
];
const lines = CLIPS.map(([id, who, shot, extra]) => ({ id, who, shot, extra, f: path.join(WORK, id + '.mp3'), d: dur(path.join(WORK, id + '.mp3')), w: words[id] }));
const speech = lines.reduce((a, l) => a + l.d, 0), extras = lines.slice(0, -1).reduce((a, l) => a + l.extra, 0);
const GAP = (TOTAL - START - TAIL - speech - extras) / (lines.length - 1);
let t = START; lines.forEach((l, i) => { l.t0 = t; t += l.d + (i < lines.length - 1 ? GAP + l.extra : 0); });
const L = id => lines.find(l => l.id === id);
const clean = s => s.replace(/[„“"…?.!,]/g, '');
const Wt = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[1]; };
const WtE = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; return l.t0 + x[2]; };
const marks = {
  can: WtE('n01', 'an') + 0.15, turn: Wt('n06', 'gleichzeitig'), face: Wt('n07', 'lächelte'), answer: L('l09').t0 + 0.1,
  whip: L('l10').t0 + 0.2, smile: Wt('n11', 'Spiegelbild'), hand: L('n12').t0 + 2.0,
};
// Shots: Grenzen in der Mitte der Pausen, plus Schnitte innerhalb von Sätzen
const shots = [];
lines.forEach((l, i) => {
  const s0 = i === 0 ? 0 : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last && last.name === l.shot) return;
  if (last) last.t1 = s0;
  shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('handy', marks.whip + 0.75, 'flur');
split('bad', Wt('n10', 'Sein') - 0.25, 'gesicht');
const fix = shots.find(s => s.name === 'gesicht' && s.t0 > L('n11').t0); // zweites „gesicht“ (Nein, nein …)
// Untertitel
const subs = [];
lines.forEach(l => {
  if (l.who === 'kid' || l.id === 'n12') return;
  const ws = l.w.filter(w => w[0] !== '...' && w[0] !== '…');
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => w[0]).join(' '), l.who === 'noah']); cur = []; } };
  ws.forEach((w, j) => { cur.push(w); let rest = 0; for (let q = j + 1; q < ws.length; q++) { rest++; if (/[.!?…“"]$/.test(ws[q][0])) break; }
    if (/[.!?…“"]$/.test(w[0]) || (/[,–:]$/.test(w[0]) && cur.length >= 4) || (cur.length >= 6 && rest > 2)) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 5) : TOTAL; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 - 0.01 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.35); });
const tl = { duration: TOTAL, shots, subs, marks, title: [0.3, 3.6, 'DAS LÄCHELN'], cta: [L('n12').t0 + 0.1, 'A: Zerschlagen · B: Weglaufen', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT IHM MACHT'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(12)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));

// ---------- Ton ----------
function audio() {
  const SFX = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(x)}|${ms(x)}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.5,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const vo = lines.map(l => add(l.f, `${AF},${l.who === 'kid' ? 'aecho=0.8:0.6:180:0.35,volume=0.9,' : ''}${at(l.t0)}`));
  const fx = [];
  // Atmosphären pro Ort
  fx.push(bed(OWN('laden'), 0, S('passant').t0, 0.55));
  fx.push(bed(SFX('wind'), S('passant').t0, S('auto').t0, 0.3));
  fx.push(bed(OWN('auto'), S('auto').t0, S('haustuer').t0, 0.6));
  fx.push(bed(SFX('wind'), S('haustuer').t0, S('handy').t0, 0.35));
  fx.push(bed(SFX('room'), S('handy').t0, S('bad').t0, 0.4));
  fx.push(bed(OWN('kichern'), marks.whip - 0.3, S('bad').t0 + 0.6, 0.55, ',aecho=0.8:0.5:90:0.3'));
  // Geräusche
  fx.push(add(OWN('dose'), `${AF},volume=1.1,${at(marks.can + 0.35)}`));
  fx.push(add(OWN('glocke'), `${AF},volume=0.8,${at(S('passant').t0 + 0.1)}`));
  fx.push(bed(SFX('steps'), S('rueckwaerts').t0 + 0.3, S('rueckwaerts').t1, 0.4));
  fx.push(bed(SFX('steps'), S('passant').t0 + 0.2, S('passant').t0 + 1.9, 0.4));
  fx.push(add(OWN('glas'), `${AF},volume=0.9,${at(marks.face - 0.2)}`));
  fx.push(add(OWN('handy'), `${AF},atrim=0:${marks.answer - S('handy').t0 - 0.4},afade=out:st=${marks.answer - S('handy').t0 - 0.7}:d=0.3,volume=0.7,${at(S('handy').t0)}`));
  fx.push(add(OWN('tueren'), `${AF},atrim=0:${S('bad').t0 - S('flur').t0},afade=out:st=${S('bad').t0 - S('flur').t0 - 0.5}:d=0.5,volume=0.8,${at(S('flur').t0)}`));
  fx.push(add(OWN('badtuer'), `${AF},volume=0.9,${at(S('bad').t0 + 0.05)}`));
  fx.push(bed(SFX('heartbeat'), S('spiegel').t0, TOTAL, 0.5));
  // ---------- Horror-Ebene ----------
  const hz = [];
  hz.push(add(OWN('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=2,volume='0.55+0.45*t/${TOTAL}':eval=frame`, true));
  hz.push(add(SFX('hum'), `${AF},${pitch(0.55)},lowpass=f=220,atrim=0:${TOTAL - S('handy').t0},afade=in:d=3,volume=0.5,${at(S('handy').t0)}`, true));
  const sting = (x, v = 0.9) => hz.push(add(OWN('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  hit(marks.can + 0.3, 0.85, 0.6);
  hz.push(add(SFX('riser'), `${AF},atrim=0:3,afade=out:st=2.7:d=0.3,volume=0.4,${at(Wt('n05', 'Rückbank') - 3)}`));
  sting(WtE('n05', 'Rückbank') + 0.05, 0.9);
  hz.push(add(SFX('whoosh'), `${AF},volume=0.45,${at(marks.turn - 0.4)}`)); hit(marks.turn + 0.1, 0.75, 0.8);
  sting(WtE('n07', 'jemand') + 0.05, 0.8);
  hz.push(add(SFX('whoosh'), `${AF},volume=0.35,${at(marks.whip)}`)); hit(marks.whip + 0.4, 0.8, 0.45);
  hz.push(add(SFX('drip'), `${AF},volume=0.3,aecho=0.8:0.7:200:0.4,${at(S('bad').t0 + 3)}`));
  hz.push(add(SFX('riser'), `${AF},atrim=0:5,afade=out:st=4.6:d=0.4,volume=0.45,${at(marks.smile - 1)}`));
  sting(Wt('n11', 'lächeln') + 0.1, 1.0);
  hit(fix.t0 + 0.02, 0.7, 0.7);
  hz.push(add(SFX('riser'), `${AF},atrim=0:6,afade=in:d=2,volume=0.5,${at(TOTAL - 6)}`));
  execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), '33', path.join(WORK, 'musik.wav')]);
  const mus = add(path.join(WORK, 'musik.wav'), `${AF},volume=0.85,volume='if(gt(t,${S('spiegel').t0.toFixed(2)}),0.55,1)':eval=frame`);
  chains.push(`${vo.join('')}amix=inputs=${vo.length}:normalize=0,apad=whole_dur=${TOTAL},asplit=4[v1][v2][v3][v4]`);
  chains.push(`${fx.join('')}amix=inputs=${fx.length}:normalize=0[fxr]`);
  chains.push(`[fxr][v2]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[fxd]`);
  chains.push(`${hz.join('')}amix=inputs=${hz.length}:normalize=0[hzr]`);
  chains.push(`[hzr][v4]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=350[hzd]`);
  chains.push(`${mus}[v3]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[md]`);
  chains.push(`[v1][fxd][hzd][md]amix=inputs=4:normalize=0,apad=whole_dur=${TOTAL},atrim=0:${TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[a]`);
  const script = path.join(WORK, 'mix.txt'); fs.writeFileSync(script, chains.join(';\n'));
  fs.writeFileSync(path.join(WORK, 'mix_args.json'), JSON.stringify(inputs));
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex_script', script, '-map', '[a]', '-t', String(TOTAL), '-ar', '44100', path.join(WORK, 'audio.wav')], { stdio: 'inherit' });
}

// ---------- Bild ----------
async function render() {
  const { chromium } = require('playwright');
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    const p = u.startsWith('/__work/') ? path.join(WORK, u.slice(8)) : path.join(ROOT, u);
    if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : p.endsWith('.json') ? 'application/json' : 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise(r => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/kurzfilm/laecheln.html?tl=/__work/timeline.json`;
  const open = async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('[page error]', e.message)); p.on('console', m => { if (m.type() === 'error') console.error('[console]', m.text()); });
    await p.goto(url); await p.waitForFunction('window.ready === true', null, { timeout: 180000 }); return { b, p }; };
  const shot = async (p, tt, name) => fs.writeFileSync(path.join(WORK, name), Buffer.from(await p.evaluate(f => window.renderFrame(f), Math.round(tt * FPS)), 'base64'));
  if (PREVIEW) {
    const { b, p } = await open();
    const ai = process.argv.indexOf('--at');
    if (ai > 0) for (const tt of process.argv[ai + 1].split(',').map(Number)) await shot(p, tt, `at_${tt.toFixed(2)}.jpg`);
    else for (const [i, s] of shots.entries()) for (const fr of [0.15, 0.85]) await shot(p, s.t0 + (Math.min(s.t1, TOTAL) - s.t0) * fr, `prev_${String(i).padStart(2, '0')}_${s.name}_${fr}.jpg`);
    await b.close(); server.close(); return;
  }
  const FR = path.join(WORK, 'frames'); fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR);
  const F = Math.round(TOTAL * FPS), per = Math.ceil(F / N); let done = 0; const t0 = Date.now();
  await Promise.all([...Array(N)].map(async (_, w) => { const { b, p } = await open();
    for (let i = w * per; i < Math.min(F, (w + 1) * per); i++) { fs.writeFileSync(path.join(FR, `${String(i).padStart(5, '0')}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), i), 'base64'));
      if (++done % 300 === 0) console.log(`Frame ${done}/${F} (${((Date.now() - t0) / 1000).toFixed(0)}s)`); }
    await b.close(); }));
  server.close();
  audio();
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(FR, '%05d.jpg'), '-i', path.join(WORK, 'audio.wav'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-t', String(TOTAL), path.join(WORK, 'film.mp4')], { stdio: 'inherit' });
  console.log('FERTIG', path.join(WORK, 'film.mp4'));
}
if (process.argv.includes('--audio')) audio(); else render();

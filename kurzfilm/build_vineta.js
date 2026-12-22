// Kurzfilm 28 „Vineta“ bauen: node kurzfilm/build_vineta.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), c00, c01 (Nils), s00 (Händler), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.28, PAGE = 'vineta.html', ASSETS = 'vineta';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'vineta_alt', 0], ['n01', 'e', 'glocken_grund', 0], ['n02', 'e', 'strand_nacht', 0], ['n03', 'e', 'meer_glatt', 0.3], ['c00', 'nils', 'nils_ruft', 0.2],
  ['n04', 'e', 'daecher', 0.3], ['n05', 'e', 'haendler', 0.2], ['s00', 'alt', 'haendler_spricht', 0.3], ['n06', 'e', 'taschen', 0.2], ['c01', 'nils', 'nils_panik', 0.2], ['n07', 'e', 'wasser_steigt', 0.5], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n08', EARLY = 0.0;
for (const [id, who] of CLIPS) { const o = path.join(WORK, `t_${id}.wav`); if (!fs.existsSync(o)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(WORK, id + '.mp3'), '-af', who === 'e' ? `atempo=${TEMPO}` : 'anull', '-ar', '44100', o]); }
const lines = CLIPS.map(([id, who, shot, extra]) => { const f = path.join(WORK, `t_${id}.wav`); const k = who === 'e' ? TEMPO : 1;
  return { id, who, shot, extra, f, d: dur(f), w: words[id].map(([a, b, c]) => [a, b / k, c / k]) }; });
const speech = lines.reduce((a, l) => a + l.d, 0), extras = lines.slice(0, -1).reduce((a, l) => a + l.extra, 0);
const ci = lines.findIndex(l => l.id === CTA_ID); const gw = lines.slice(0, -1).map((_, i) => i < ci ? EARLY : 1); const GAP = (TOTAL - START - TAIL - speech - extras) / gw.reduce((a, b) => a + b, 0);
let t = START; lines.forEach((l, i) => { l.t0 = t; t += l.d + (i < lines.length - 1 ? GAP * gw[i] + l.extra : 0); });
const L = id => lines.find(l => l.id === id);
const clean = s => s.replace(/[„“"…?.!,':]/g, '');
const Wt = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[1]; };
const WtE = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[2]; };
const marks = { lg1: L('n01').t0 + L('n01').d + 0.3, under0: L('n01').t0 - 0.2, under1: Wt('n01', 'Und') - 0.12, rise0: Wt('n04', 'Zuerst') - 0.3, rise1: Wt('n04', 'Und'), sink0: Wt('n07', 'Die') - 0.2, sink1: Wt('n07', 'Der') + 1.5, grab: Wt('n07', 'griff'), fast: Wt('n06', 'Und') - 0.12, hand: Wt('n05', 'hielt') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('vineta_alt', Wt('n00', 'Sie') - 0.12, 'kinder_taler'); split('kinder_taler', Wt('n00', 'Und') - 0.12, 'hochmut'); split('hochmut', Wt('n00', 'In') - 0.12, 'sturmflut');
split('glocken_grund', Wt('n01', 'Und') - 0.12, 'aufstieg_alt'); split('aufstieg_alt', Wt('n01', 'Wer') - 0.12, 'muenze_hand'); split('muenze_hand', Wt('n01', 'Wer', 2) - 0.12, 'nimmt_mit');
split('strand_nacht', Wt('n02', 'Das') - 0.12, 'meer_spiegel'); split('meer_spiegel', Wt('n02', 'Kein') - 0.12, 'nils_fuesse'); split('nils_fuesse', Wt('n02', 'Ganz') - 0.12, 'nils_lauscht'); split('nils_lauscht', Wt('n02', 'Von') - 0.12, 'draussen');
split('meer_glatt', Wt('n03', 'Folg') - 0.12, 'nils_cta'); split('nils_cta', Wt('n03', 'Denn') - 0.12, 'glocke_unter');
split('daecher', Wt('n04', 'Dann') - 0.12, 'tuerme'); split('tuerme', Wt('n04', 'Eine') - 0.12, 'stadt_steigt'); split('stadt_steigt', Wt('n04', 'Und') - 0.12, 'marktstand'); split('marktstand', Wt('n04', 'Mit') - 0.12, 'haendler_blick');
split('haendler', Wt('n05', 'Auf') - 0.12, 'tuch'); split('tuch', Wt('n05', 'Er') - 0.12, 'schiebt'); split('schiebt', Wt('n05', 'Und') - 0.12, 'hand_auf');
split('taschen', Wt('n06', 'Handy') - 0.12, 'handy'); split('handy', Wt('n06', 'Der') - 0.12, 'wartet'); split('wartet', Wt('n06', 'Und') - 0.12, 'glocke_schnell');
split('wasser_steigt', Wt('n07', 'Die') - 0.12, 'stadt_sinkt'); split('stadt_sinkt', Wt('n07', 'Erst') - 0.12, 'tuerme_sinken'); split('tuerme_sinken', Wt('n07', 'Der') - 0.12, 'griff'); split('griff', Wt('n07', 'Seine') - 0.12, 'hand_kalt'); split('hand_kalt', Wt('n07', 'Und') - 0.12, 'nicht_los');
const TITLE = 'VINETA', CTA = ['Was hätte Nils · tun sollen?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST VERPASST DU DIE AUFLÖSUNG'];
// Untertitel: max. 4 Wörter, mit Wortzeiten
const subs = [];
lines.forEach(l => {
  if (l.id === LAST) return;
  const ws = l.w.filter(w => !/^[.…?]+$/.test(w[0].replace(/[^.…?\w]/g, '')) && w[0] !== '…');
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => [w[0].replace(/…/g, ''), l.t0 + w[1]]), l.who !== 'e']); cur = []; } };
  ws.forEach(w => { cur.push(w); if (/[.!?…,:]$/.test(w[0]) || cur.length >= 4) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 4) : TOTAL; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 - 0.01 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.3); });
const tl = { duration: TOTAL, shots, subs, marks, title: [FLASH + 0.1, Math.min(L('n00').t0 + L('n00').d + 0.1, FLASH + 5.0), TITLE], cta: [L(LAST).t0 + 0.05, CTA[0], CTA[1]],
  follow: [Wt(CTA_ID, 'Folg') - 0.15, L(CTA_ID).t0 + L(CTA_ID).d + 0.6, 'DAMIT DU TEIL 2 NICHT VERPASST'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, Folg bei ${tl.follow[0].toFixed(1)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(15)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));
// ---------- Ton: gemeinsame Bausteine ----------
const SFXP = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets', ASSETS, n + '.mp3'), L2 = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
function mixer(VF, seed) {
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(Math.max(0, x))}|${ms(Math.max(0, x))}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.4,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const one = (file, x, v, extra = '') => add(file, `${AF}${extra},volume=${v},${at(x)}`);
  const vo = lines.map(l => add(l.f, `${AF},${VF[l.who] || ''}${at(l.t0)}`));
  const fx = [], hz = [];
  hz.push(add(L2('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=1,volume='0.4+0.4*t/${TOTAL}':eval=frame`, true));
  const sting = (x, v = 0.9) => hz.push(add(L2('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  const riser = (x, d, v = 0.45) => hz.push(add(SFXP('riser'), `${AF},atrim=0:${d},afade=in:d=${Math.min(1, d / 2)},afade=out:st=${d - 0.3}:d=0.3,volume=${v},${at(x - d)}`));
  const heart = (a, b, v = 0.4) => hz.push(add(SFXP('heartbeat'), `${AF},atrim=0:${b - a},afade=out:st=${b - a - 0.6}:d=0.6,volume=${v},${at(a)}`, true));
  const finish = () => {
    hz.push(add(SFXP('riser'), `${AF},atrim=0:6,afade=in:d=3,volume=0.5,${at(TOTAL - 6)}`));
    execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), String(seed), path.join(WORK, 'musik.wav')]);
    const mus = add(path.join(WORK, 'musik.wav'), `${AF},volume=0.65`);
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
  };
  return { S, add, AF, at, pitch, bed, one, fx, hz, sting, hit, riser, heart, finish };
}
function audio() {
  const X = mixer({ nils: 'volume=1.1,', alt: 'volume=1.3,' }, 228);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('meer'), 0, TOTAL, 0.5));
  fx.push(one(OWN('glocken'), 0, 0.6, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('aufstieg'), Wt('n00', 'In') - 0.2, 0.35, ',atrim=0:5,afade=out:st=4:d=1'));
  fx.push(one(OWN('glocken'), marks.under0, 0.45, ',atrim=0:9,afade=out:st=7:d=2'));
  fx.push(one(OWN('glocken'), Wt('n02', 'Und'), 0.16, ',atrim=0:12,afade=out:st=10:d=2'));
  fx.push(one(OWN('glocken'), Wt('n03', 'Denn'), 0.4, ',atrim=0:10,afade=out:st=8:d=2'));
  hit(marks.rise0, 0.6, 0.9); fx.push(one(OWN('aufstieg'), marks.rise0, 0.6, ',atrim=0:12,afade=out:st=10:d=2'));
  sting(WtE('n04', 'ansah') + 0.05, 0.75);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.3);
  hit(L('s00').t0 - 0.3, 0.55, 0.85);
  fx.push(one(OWN('glocken'), marks.fast, 0.55, ',atempo=1.5,atrim=0:14,afade=out:st=12:d=2'));
  riser(L('c01').t0 - 1.0, 1.0, 0.35);
  fx.push(one(OWN('aufstieg'), marks.sink0, 0.45, ',areverse,atrim=0:8,afade=in:d=1,afade=out:st=6:d=2'));
  hit(marks.grab, 0.7, 1.0); sting(WtE('n07', 'los') + 0.05, 0.8);
  X.finish();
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
  const url = `http://localhost:${server.address().port}/kurzfilm/${PAGE}?tl=/__work/timeline.json`;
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

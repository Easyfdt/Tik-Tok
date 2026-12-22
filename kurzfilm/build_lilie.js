// Kurzfilm 39 „Die weiße Lilie“ bauen: node kurzfilm/build_lilie.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n07 (Erzähler, n03 = Folgen-Aufruf), a00, a01 (Bruder Anselm), g00 (weißer Mönch), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.9, PAGE = 'lilie.html', ASSETS = 'lilie';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'kloster_weit', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'anselm', 0], ['n03', 'e', 'licht', 0.3], ['a00', 'ans', 'wer_da', 0.3],
  ['n04', 'e', 'kreuzgang', 0.3], ['g00', 'geist', 'moench_spricht', 0.3], ['a01', 'ans', 'anselm_angst', 0.2], ['n05', 'e', 'hand', 0.3], ['n06', 'e', 'morgen', 0.6], ['n07', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n07', EARLY = 0.0;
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
const marks = { abend: Wt('n02', 'Doch'), kerzen: Wt('n03', 'Denn'), letzte: Wt('n04', 'Und'), nahm: Wt('n05', 'Und'), lebt: Wt('n06', 'Er', 2) };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('kloster_weit', Wt('n00', 'erzählt') - 0.12, 'kirche_aussen');
split('legende', Wt('n01', 'lag') - 0.12, 'lilie_alt'); split('lilie_alt', Wt('n01', 'Niemand') - 0.12, 'niemand');
split('anselm', Wt('n02', 'Jeden') - 0.12, 'abschliessen'); split('abschliessen', Wt('n02', 'Doch') - 0.12, 'gestuehl'); split('gestuehl', Wt('n02', 'Auf') - 0.12, 'lilien'); split('lilien', Wt('n02', 'Außer') - 0.12, 'sein_platz');
split('licht', Wt('n03', 'Folg') - 0.12, 'anselm_cta'); split('anselm_cta', Wt('n03', 'Denn') - 0.12, 'kerzen');
split('kreuzgang', Wt('n04', 'Lautlos') - 0.12, 'prozession'); split('prozession', Wt('n04', 'Ohne') - 0.12, 'kapuzen'); split('kapuzen', Wt('n04', 'Und') - 0.12, 'letzter');
split('hand', Wt('n05', 'Darin') - 0.12, 'lilie_hand'); split('lilie_hand', Wt('n05', 'Und') - 0.12, 'nimmt');
split('morgen', Wt('n06', 'Er') - 0.12, 'sitzt'); split('sitzt', Wt('n06', 'Er', 2) - 0.12, 'lebt'); split('lebt', Wt('n06', 'Aber') - 0.12, 'stumm');
split('ende', Wt('n07', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n07', 'Und') - 0.12, 'ende3');
split('kirche_aussen', Wt('n00', 'von') - 0.12, 'tor'); split('lilie_alt', Wt('n01', 'auf') - 0.12, 'platz_alt'); split('anselm', Wt('n02', 'der') - 0.12, 'anselm2');
split('gestuehl', Wt('n02', 'eine') - 0.12, 'gestuehl2'); split('kerzen', Wt('n03', 'brannten') - 0.12, 'kerzen2'); split('wer_da', Wt('a00', 'Die') - 0.1, 'wer_da2');
split('kreuzgang', Wt('n04', 'zog') - 0.12, 'kreuzgang2'); split('letzter', Wt('n04', 'blieb') - 0.12, 'letzter2'); split('moench_spricht', Wt('g00', 'gewartet') - 0.1, 'moench2');
split('gestuehl', Wt('n02', 'lag') - 0.12, 'gestuehl_b'); split('anselm_angst', Wt('a01', 'Ich', 2) - 0.1, 'anselm_angst2'); split('morgen', Wt('n06', 'fanden') - 0.12, 'morgen2');
split('sitzt', Wt('n06', 'die') - 0.12, 'sitzt2'); split('stumm', Wt('n06', 'kein') - 0.12, 'stumm2');
const TITLE = 'DIE WEISSE LILIE', CTA = ['Würdest du die Lilie annehmen?', 'TEIL 2: DER LEERE PLATZ – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];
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
  const X = mixer({ ans: 'volume=1.3,', geist: 'volume=1.6,asetrate=44100*0.86,aresample=44100,atempo=1.163,aecho=0.8:0.8:140:0.5,' }, 239);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('kirche'), 0, TOTAL, 0.5));
  fx.push(bed(OWN('choral'), marks.kerzen, L('n06').t0, 0.28));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'Niemand'), 0.3, 0.8);
  fx.push(one(OWN('tuer'), Wt('n02', 'Jeden'), 0.6));
  sting(Wt('n02', 'Außer'), 0.6);
  fx.push(one(OWN('kerzen'), marks.kerzen, 0.6));
  heart(L('a00').t0, L('n06').t0, 0.2);
  hit(marks.letzte, 0.4, 0.85);
  hit(marks.nahm, 0.4, 0.85);
  hit(Wt('n06', 'Aber'), 0.3, 0.85);
  riser(L('n07').t0 - 0.2, 1.0, 0.3); sting(L('n07').t0, 0.85);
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

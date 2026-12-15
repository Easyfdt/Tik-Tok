// Kurzfilm 4 „Das Echo“ bauen: node kurzfilm/build_echo.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n13.mp3 (Erzähler), j00…j02.mp3 (Jonas), l00.mp3 (Lena), words.json. Länge immer exakt 120 s. Auf kurze Aufmerksamkeit gebaut:
// 1,4-s-Flash-Forward als Hook, Schnitt alle 2–5 s, Wendung etwa alle 10 s, offenes Ende für Teil 2.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.06;
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'abseil_oben', 0], ['n01', 'e', 'abseil_tief', 0.2], ['n02', 'e', 'unten', 0], ['j00', 'echo', 'ruf', 0.5], ['n03', 'e', 'dunkel', 0.6],
  ['n04', 'e', 'lacht', 0.3], ['n05', 'e', 'gang', 0.2], ['n06', 'e', 'eng', 0], ['l00', 'lena', 'fragt', 0], ['n07', 'e', 'ruecken', 0.3],
  ['n08', 'e', 'kammer', 0], ['j01', 'jon', 'hat', 0.3], ['n09', 'e', 'gurt', 0], ['n10', 'e', 'schacht_oben', 0], ['j02', 'far', 'oben_jonas', 0.3],
  ['n11', 'e', 'neben', 0], ['n12', 'e', 'lampe_aus', 0.4], ['n13', 'e', 'ende', 0],
];
for (const [id, who] of CLIPS) { const o = path.join(WORK, `t_${id}.wav`); if (!fs.existsSync(o)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(WORK, id + '.mp3'), '-af', who === 'e' ? `atempo=${TEMPO}` : 'anull', '-ar', '44100', o]); }
const lines = CLIPS.map(([id, who, shot, extra]) => { const f = path.join(WORK, `t_${id}.wav`); const k = who === 'e' ? TEMPO : 1;
  return { id, who, shot, extra, f, d: dur(f), w: words[id].map(([a, b, c]) => [a, b / k, c / k]) }; });
const speech = lines.reduce((a, l) => a + l.d, 0), extras = lines.slice(0, -1).reduce((a, l) => a + l.extra, 0);
const GAP = (TOTAL - START - TAIL - speech - extras) / (lines.length - 1);
let t = START; lines.forEach((l, i) => { l.t0 = t; t += l.d + (i < lines.length - 1 ? GAP + l.extra : 0); });
const L = id => lines.find(l => l.id === id);
const clean = s => s.replace(/[„“"…?.!,']/g, '');
const Wt = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[1]; };
const WtE = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[2]; };
const marks = { ruck: Wt('n09', 'ruckte') + 0.05, aus: Wt('n12', 'aus') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('abseil_oben', Wt('n00', 'die') - 0.1, 'abseil_seite');
split('abseil_tief', Wt('n01', 'Dann') - 0.15, 'lampen');
split('dunkel', Wt('n03', 'Es') - 0.15, 'lena_schreck');
split('lacht', Wt('n04', 'Aber') - 0.12, 'seil_still');
split('gang', Wt('n05', 'Kleine') - 0.15, 'striche'); split('striche', Wt('n05', 'Die') - 0.15, 'frisch');
split('eng', Wt('n06', 'Lena') - 0.15, 'atem'); split('atem', Wt('n06', 'Und') - 0.15, 'hinter');
split('kammer', Wt('n08', 'lag') - 0.1, 'rucksack'); split('rucksack', Wt('n08', 'Und') - 0.15, 'ausweis');
split('gurt', Wt('n09', 'Von') - 0.12, 'seil_zug');
split('neben', Wt('n11', 'Er', 2) - 0.12, 'starr');
split('lampe_aus', Wt('n12', 'Und') - 0.15, 'schatten');
// Untertitel: max. 4 Wörter, mit Wortzeiten
const subs = [];
lines.forEach(l => {
  if (l.id === 'n13') return;
  const ws = l.w.filter(w => !/^[.…?]+$/.test(w[0].replace(/[^.…?\w]/g, '')) && w[0] !== '…');
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => [w[0].replace(/…/g, ''), l.t0 + w[1]]), l.who !== 'e']); cur = []; } };
  ws.forEach(w => { cur.push(w); if (/[.!?…,]$/.test(w[0]) || cur.length >= 4) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 4) : TOTAL; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 - 0.01 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.3); });
const tl = { duration: TOTAL, shots, subs, marks, title: [FLASH + 0.1, L('n00').t0 + L('n00').d + 0.1, 'DAS ECHO'], cta: [L('n13').t0 + 0.05, 'A: Klettern · B: Der Spalt', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT IHR MACHT'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(13)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));

// ---------- Ton ----------
function audio() {
  const SFX = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets/echo', n + '.mp3'), L2 = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(x)}|${ms(x)}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.4,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const VF = { echo: 'aecho=0.8:0.7:380|760|1140:0.38|0.24|0.13,', far: 'highpass=f=250,lowpass=f=1900,aecho=0.8:0.6:320|640:0.35|0.2,volume=0.85,' };
  const vo = lines.map(l => add(l.f, `${AF},${VF[l.who] || ''}${at(l.t0)}`));
  // das Echo ruft „Lena“ – mit Jonas' Stimme von oben
  const lw = words.j02[0]; vo.push(add(L('j02').f, `${AF},atrim=${Math.max(0, lw[1] - 0.05)}:${lw[2] + 0.1},asetpts=PTS-STARTPTS,highpass=f=300,lowpass=f=2200,aecho=0.8:0.75:420|840|1260:0.4|0.28|0.16,volume=0.55,${at(WtE('n03', 'Lena') + 0.35)}`));
  const fx = [];
  fx.push(bed(OWN('hoehle'), FLASH, TOTAL, 0.5));
  fx.push(bed(SFX('wind'), FLASH, S('abseil_tief').t0, 0.25, ',lowpass=f=900'));
  fx.push(bed(OWN('abseilen'), FLASH, S('unten').t0 - 0.2, 0.55));
  for (const [a, b, v] of [[S('gang').t0, S('striche').t0 + 0.6, 0.6], [S('eng').t0, S('hinter').t0, 0.6], [S('ruecken').t0, S('ruecken').t1, 0.55], [S('kammer').t0, S('rucksack').t0 + 0.8, 0.55]]) fx.push(bed(OWN('schritte'), a, b, v));
  fx.push(bed(OWN('schritte'), S('ruecken').t0 + 0.6, S('ruecken').t1, 0.3, ',atempo=1.5,lowpass=f=1200'));
  fx.push(bed(OWN('atem'), S('atem').t0, S('ruecken').t0, 0.55));
  fx.push(bed(OWN('atem'), S('hinter').t0 + 0.3, S('ruecken').t0, 0.5, `,${pitch(0.82)},lowpass=f=1100`));     // der zweite Atem
  fx.push(add(OWN('kratzen'), `${AF},atrim=0:4,afade=out:st=3.4:d=0.6,volume=0.45,${at(S('striche').t0 + 0.1)}`));
  fx.push(add(OWN('seil'), `${AF},atrim=0:2.5,afade=out:st=2:d=0.5,volume=1.0,${at(marks.ruck - 0.08)}`));
  fx.push(add(OWN('lampe'), `${AF},atrim=0:1.2,volume=0.9,${at(marks.aus - 0.05)}`));
  // ---------- Horror-Ebene ----------
  const hz = [];
  hz.push(add(L2('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=1,volume='0.4+0.4*t/${TOTAL}':eval=frame`, true));
  const sting = (x, v = 0.9) => hz.push(add(L2('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  const riser = (x, d, v = 0.45) => hz.push(add(SFX('riser'), `${AF},atrim=0:${d},afade=in:d=${Math.min(1, d / 2)},afade=out:st=${d - 0.3}:d=0.3,volume=${v},${at(x - d)}`));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  riser(WtE('n03', 'Lena') + 0.3, 1.6, 0.3); sting(WtE('n03', 'Lena') + 0.05, 0.85);
  hit(WtE('n04', 'Wind', 2) + 0.02, 0.75, 0.6);
  sting(WtE('n05', 'frisch') + 0.03, 0.75);
  riser(WtE('n06', 'zweiten'), 2.0, 0.35); hit(WtE('n06', 'zweiten') + 0.02, 0.7, 0.85);
  hit(WtE('n08', 'Jonas') + 0.02, 0.75, 0.8);
  hit(marks.ruck, 0.9, 0.7);
  hit(WtE('n10', 'Stimme', 2) + 0.02, 0.7, 0.6);
  sting(WtE('n11', 'nicht') + 0.03, 0.85);
  hz.push(add(SFX('heartbeat'), `${AF},atrim=0:${L('n13').t0 - S('neben').t0},afade=out:st=${L('n13').t0 - S('neben').t0 - 0.6}:d=0.6,volume=0.42,${at(S('neben').t0)}`, true));
  riser(WtE('n12', 'Schatten'), 2.2, 0.4); sting(WtE('n12', 'Schatten') + 0.03, 1.0); hit(WtE('n12', 'Schatten') + 0.03, 0.62, 0.9);
  hz.push(add(SFX('riser'), `${AF},atrim=0:6,afade=in:d=3,volume=0.5,${at(TOTAL - 6)}`));
  execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), '53', path.join(WORK, 'musik.wav')]);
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
  const url = `http://localhost:${server.address().port}/kurzfilm/echo.html?tl=/__work/timeline.json`;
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

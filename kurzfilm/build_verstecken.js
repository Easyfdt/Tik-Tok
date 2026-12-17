// Kurzfilm 9 „Verstecken“ bauen: node kurzfilm/build_verstecken.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n12.mp3 (Erzähler), l00.mp3 (Lina), m00/m02 (das Ding mit Mamas Stimme), m01 (echte Mama), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.10;
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'lina_spielt', 0.3], ['n01', 'e', 'mama_zaehlt', 0.2], ['n02', 'e', 'klettern', 0.2], ['n03', 'e', 'tapete', 0.3], ['l00', 'lina', 'lina_ruft', 0.3],
  ['n04', 'e', 'tuer_auf', 0.2], ['n05', 'e', 'lina_lauscht', 0.1], ['m00', 'thing', 'stimme', 0.2], ['n06', 'e', 'lina_angst', 0.3], ['n07', 'e', 'saeule', 0.2],
  ['n08', 'e', 'ins_licht', 0.2], ['n09', 'e', 'bleibt', 0.3], ['n10', 'e', 'lina_dreht', 0.1], ['m01', 'mom', 'tuer_licht', 0.2], ['n11', 'e', 'zwischen', 0.2],
  ['m02', 'thing', 'ruft', 0.3], ['n12', 'e', 'ende', 0],
];
for (const [id, who] of CLIPS) { const o = path.join(WORK, `t_${id}.wav`); if (!fs.existsSync(o)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(WORK, id + '.mp3'), '-af', who === 'e' ? `atempo=${TEMPO}` : 'anull', '-ar', '44100', o]); }
const lines = CLIPS.map(([id, who, shot, extra]) => { const f = path.join(WORK, `t_${id}.wav`); const k = who === 'e' ? TEMPO : 1;
  return { id, who, shot, extra, f, d: dur(f), w: words[id].map(([a, b, c]) => [a, b / k, c / k]) }; });
const speech = lines.reduce((a, l) => a + l.d, 0), extras = lines.slice(0, -1).reduce((a, l) => a + l.extra, 0);
const GAP = (TOTAL - START - TAIL - speech - extras) / (lines.length - 1);
let t = START; lines.forEach((l, i) => { l.t0 = t; t += l.d + (i < lines.length - 1 ? GAP + l.extra : 0); });
const L = id => lines.find(l => l.id === id);
const clean = s => s.replace(/[„“"…?.!,':]/g, '');
const Wt = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[1]; };
const WtE = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[2]; };
const marks = { step: Wt('n07', 'Schritte'), stop: Wt('n09', 'blieb'), turn: Wt('n09', 'drehte'), peek: L('m02').t0 - 0.2, call: L('m01').t0 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('lina_spielt', Wt('n00', 'Und') - 0.12, 'versteck'); split('versteck', Wt('n00', 'Bis') - 0.12, 'haus_aussen');
split('mama_zaehlt', Wt('n01', 'Lina') - 0.12, 'schleichen'); split('schleichen', Wt('n01', 'Dort') - 0.12, 'schrank'); split('schrank', Wt('n01', 'Viel') - 0.12, 'schrank_gross');
split('klettern', Wt('n02', 'Und') - 0.12, 'maentel'); split('maentel', Wt('n02', 'Doch') - 0.12, 'endlos');
split('tapete', Wt('n03', 'Und') - 0.12, 'tuer'); split('tuer', Wt('n03', 'Darauf') - 0.12, 'bild'); split('bild', Wt('n03', 'Aber') - 0.12, 'lina_bild');
split('tuer_auf', Wt('n04', 'Gelb') - 0.12, 'raeume'); split('raeume', Wt('n04', 'Die') - 0.12, 'lampen'); split('lampen', Wt('n04', 'Und') - 0.12, 'teppich');
split('lina_lauscht', Wt('n05', 'Sie') - 0.12, 'raum_vorne'); split('stimme', Wt('m00', 'Ich') - 0.12, 'stimme_lina');
split('lina_angst', Wt('n06', 'Und') - 0.12, 'tuer_hinten'); split('tuer_hinten', Wt('n06', 'Sondern') - 0.12, 'raum_vorne2');
split('saeule', Wt('n07', 'Sie') - 0.12, 'atem'); split('atem', Wt('n07', 'Schritte') - 0.12, 'fuesse');
split('ins_licht', Wt('n08', 'Es', 1) - 0.12, 'jacke'); split('jacke', Wt('n08', 'Aber') - 0.12, 'gross');
split('bleibt', Wt('n09', 'Und') - 0.12, 'kopf'); split('kopf', Wt('n09', 'Viel') - 0.12, 'zuweit');
split('lina_dreht', Wt('n10', 'Durch') - 0.12, 'tuer_fern');
split('zwischen', Wt('n11', 'Und') - 0.12, 'lina_nah');
// Untertitel: max. 4 Wörter, mit Wortzeiten
const subs = [];
lines.forEach(l => {
  if (l.id === 'n12') return;
  const ws = l.w.filter(w => !/^[.…?]+$/.test(w[0].replace(/[^.…?\w]/g, '')) && w[0] !== '…');
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => [w[0].replace(/…/g, ''), l.t0 + w[1]]), l.who !== 'e']); cur = []; } };
  ws.forEach(w => { cur.push(w); if (/[.!?…,]$/.test(w[0]) || cur.length >= 4) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 4) : TOTAL; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 - 0.01 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.3); });
const tl = { duration: TOTAL, shots, subs, marks, title: [FLASH + 0.1, L('n00').t0 + L('n00').d + 0.1, 'VERSTECKEN'], cta: [L('n12').t0 + 0.05, 'A: Vorne · B: Hinten', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT LINA MACHT'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(13)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));

// ---------- Ton ----------
function audio() {
  const SFX = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets/verstecken', n + '.mp3'), L2 = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(x)}|${ms(x)}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.4,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const VF = { lina: '', thing: `${pitch(0.93)},aecho=0.8:0.6:60|140:0.25|0.12,volume=1.2,`, mom: 'lowpass=f=2200,highpass=f=250,aecho=0.8:0.7:120|260:0.35|0.2,volume=0.9,' };
  const vo = lines.map(l => add(l.f, `${AF},${VF[l.who] || ''}${at(l.t0)}`));
  const fx = [];
  const inT = S('tuer_auf').t0;
  fx.push(bed(OWN('haus'), 0, S('klettern').t0 + 0.5, 0.45));
  fx.push(bed(OWN('summen'), FLASH * 0, FLASH, 0.5));
  fx.push(bed(OWN('summen'), inT + 0.3, TOTAL, 0.42));
  fx.push(add(OWN('tapsen'), `${AF},volume=0.9,${at(S('schleichen').t0 + 0.1)}`));
  fx.push(add(OWN('schrank'), `${AF},volume=0.9,${at(S('klettern').t0)}`));
  fx.push(add(OWN('schrank'), `${AF},atrim=0:3,afade=out:st=2.4:d=0.6,volume=0.6,${at(S('maentel').t0 + 0.2)}`));
  fx.push(add(OWN('schrank'), `${AF},atrim=0:2,afade=out:st=1.5:d=0.5,highpass=f=300,volume=0.7,${at(inT + 0.1)}`));
  fx.push(add(OWN('tapsen'), `${AF},volume=0.7,${at(S('saeule').t0)}`));
  fx.push(bed(OWN('schritte'), marks.step, marks.stop + 0.3, 0.75));
  fx.push(add(OWN('knacken'), `${AF},volume=1.0,${at(marks.turn + 0.2)}`));
  fx.push(add(OWN('knacken'), `${AF},volume=0.7,${at(0.3)}`));
  // ---------- Horror-Ebene ----------
  const hz = [];
  hz.push(add(L2('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=1,volume='0.4+0.4*t/${TOTAL}':eval=frame`, true));
  const sting = (x, v = 0.9) => hz.push(add(L2('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  const riser = (x, d, v = 0.45) => hz.push(add(SFX('riser'), `${AF},atrim=0:${d},afade=in:d=${Math.min(1, d / 2)},afade=out:st=${d - 0.3}:d=0.3,volume=${v},${at(x - d)}`));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  hit(WtE('n00', 'Oma') + 0.03, 0.75, 0.75);
  riser(WtE('n02', 'auf'), 1.8, 0.3); sting(WtE('n02', 'auf') + 0.03, 0.7);
  hit(WtE('n03', 'gemalt', 1) + 0.03, 0.7, 0.85);
  sting(WtE('n04', 'Endlos') + 0.03, 0.75);
  hit(WtE('m00', 'Lina') + 0.05, 0.65, 0.8);
  sting(WtE('n06', 'ihr') + 0.03, 0.85);
  hz.push(add(SFX('heartbeat'), `${AF},atrim=0:${L('m02').t0 + L('m02').d - S('saeule').t0},afade=out:st=${L('m02').t0 + L('m02').d - S('saeule').t0 - 0.6}:d=0.6,volume=0.42,${at(S('saeule').t0)}`, true));
  hit(WtE('n08', 'bücken') + 0.03, 0.7, 0.8);
  riser(WtE('n09', 'weit'), 2.0, 0.35); hit(WtE('n09', 'weit') + 0.03, 0.62, 0.95);
  sting(WtE('n11', 'Namen') + 0.03, 0.8);
  hit(WtE('m02', 'doch') + 0.05, 0.62, 0.9);
  hz.push(add(SFX('riser'), `${AF},atrim=0:6,afade=in:d=3,volume=0.5,${at(TOTAL - 6)}`));
  execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), '79', path.join(WORK, 'musik.wav')]);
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
  const url = `http://localhost:${server.address().port}/kurzfilm/verstecken.html?tl=/__work/timeline.json`;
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

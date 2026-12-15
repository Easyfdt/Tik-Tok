// Kurzfilm 6 „Die letzte Bahn“ bauen: node kurzfilm/build_bahn.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n13.mp3 (Erzähler), j00/j01.mp3 (Jonas / der andere), d00.mp3 (Durchsage), words.json. Länge immer exakt 120 s. Auf kurze Aufmerksamkeit gebaut:
// 1,4-s-Flash-Forward als Hook, Schnitt alle 2–5 s, Wendung etwa alle 10 s, offenes Ende für Teil 2.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.0;
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'aussen', 0], ['n01', 'e', 'schlaf', 0.6], ['n02', 'e', 'aufwachen', 0], ['n03', 'e', 'strasse', 0.3], ['n04', 'e', 'anzeige', 0.4],
  ['n05', 'e', 'gang_vorne', 0], ['j00', 'jonas', 'jonas_ruft', 0.8], ['n06', 'e', 'fahrer', 0.3], ['n07', 'e', 'dreht', 0.5], ['n08', 'e', 'reihe', 0.3],
  ['n09', 'e', 'jonas_angst', 1.0], ['d00', 'pa', 'lautsprecher', 0.5], ['n10', 'e', 'tueren', 0.3], ['n11', 'e', 'aufstehen', 0.6], ['n12', 'e', 'doppel_sitzt', 0.2],
  ['j01', 'dop', 'doppel_spricht', 0.8], ['n13', 'e', 'ende', 0],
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
const marks = { brems: L('d00').t0 - 1.5, halt: L('n10').t0 - 0.3, auf: Wt('n10', 'öffneten'), raus: Wt('n11', 'standen'), anz: Wt('n04', 'nicht') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('aussen', Wt('n00', 'Linie') - 0.12, 'linie'); split('linie', Wt('n00', 'Er') - 0.12, 'allein');
split('schlaf', Wt('n01', 'Nur') - 0.12, 'vorbei');
split('aufwachen', Wt('n02', 'Draußen') - 0.12, 'stadt'); split('stadt', Wt('n02', 'Aber') - 0.12, 'fenster_dunkel');
split('strasse', Wt('n03', 'Keine', 2) - 0.12, 'ampel'); split('ampel', Wt('n03', 'Kein', 3) - 0.12, 'jonas_fenster');
split('anzeige', Wt('n04', 'Dort') - 0.12, 'jonas_blick'); split('jonas_blick', Wt('n04', 'Endstation') - 0.12, 'anzeige_nah');
split('gang_vorne', Wt('n05', 'Hinter') - 0.12, 'silhouette');
split('fahrer', Wt('n06', 'Er') - 0.12, 'hand');
split('dreht', Wt('n07', 'Der') - 0.12, 'voll_weit');
split('reihe', Wt('n08', 'Die') - 0.12, 'kopf_nah'); split('kopf_nah', Wt('n08', 'Und') - 0.12, 'tropfen');
split('jonas_angst', Wt('n09', 'saß') - 0.12, 'doppel');
split('lautsprecher', Wt('d00', 'Bitte') - 0.12, 'voll_weit2'); split('voll_weit2', Wt('d00', 'Auch') - 0.12, 'jonas_nah');
split('tueren', Wt('n10', 'Draußen') - 0.12, 'nebel_tuer'); split('nebel_tuer', Wt('n10', 'Nur') - 0.12, 'nebel_aussen');
split('aufstehen', Wt('n11', 'Ohne') - 0.12, 'hinaus');
split('doppel_sitzt', Wt('n12', 'Er', 1) - 0.12, 'doppel_kopf');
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
const tl = { duration: TOTAL, shots, subs, marks, title: [FLASH + 0.1, L('n00').t0 + L('n00').d + 0.1, 'DIE LETZTE BAHN'], cta: [L('n13').t0 + 0.05, 'Was wartet im Nebel?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST SIEHST DU NICHT, OB DU RECHT HATTEST'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(13)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));

// ---------- Ton ----------
function audio() {
  const SFX = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets/bahn', n + '.mp3'), L2 = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(x)}|${ms(x)}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.4,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const VF = { pa: 'highpass=f=350,lowpass=f=3200,aecho=0.8:0.6:60|120:0.25|0.12,volume=1.7,', dop: 'aecho=0.8:0.5:40|80:0.15|0.08,', jonas: '' };
  const vo = lines.map(l => add(l.f, `${AF},${VF[l.who] || ''}${at(l.t0)}`));
  const halt = marks.halt, fx = [];
  fx.push(bed(OWN('bahn'), FLASH, halt + 0.3, 0.55, `,volume='if(gt(t,${marks.brems - FLASH}),max(0.15,1-(t-${marks.brems - FLASH})/${halt - marks.brems}),1)':eval=frame`));
  fx.push(bed(OWN('stadt'), FLASH, halt, 0.18));
  fx.push(bed(OWN('stadt'), halt - 0.5, TOTAL, 0.5, ',lowpass=f=900'));
  fx.push(add(OWN('klingel'), `${AF},volume=0.6,${at(L('n00').t0 + 0.2)}`));
  fx.push(add(OWN('bremse'), `${AF},volume=0.55,${at(marks.brems)}`));
  fx.push(add(OWN('gong'), `${AF},volume=0.7,${at(L('d00').t0 - 1.6)}`));
  fx.push(add(OWN('tueren'), `${AF},volume=0.85,${at(marks.auf - 0.3)}`));
  for (const x of [S('reihe').t0, S('tropfen').t0]) fx.push(add(OWN('tropfen'), `${AF},volume=0.9,${at(x)}`));
  // ---------- Horror-Ebene ----------
  const hz = [];
  hz.push(add(L2('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=1,volume='0.4+0.4*t/${TOTAL}':eval=frame`, true));
  const sting = (x, v = 0.9) => hz.push(add(L2('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  const riser = (x, d, v = 0.45) => hz.push(add(SFX('riser'), `${AF},atrim=0:${d},afade=in:d=${Math.min(1, d / 2)},afade=out:st=${d - 0.3}:d=0.3,volume=${v},${at(x - d)}`));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  hit(WtE('n02', 'dunkel') + 0.03, 0.8, 0.55);
  riser(Wt('n04', 'Endstation'), 2.0, 0.35); hit(Wt('n04', 'Endstation') + 0.05, 0.7, 0.8);
  sting(WtE('n05', 'Silhouette') + 0.03, 0.7);
  hit(WtE('n06', 'hinten') + 0.03, 0.72, 0.7);
  sting(WtE('n07', 'leer') + 0.03, 0.9);
  riser(WtE('n09', 'selbst'), 2.5, 0.4); hit(WtE('n09', 'selbst') + 0.03, 0.62, 0.95);
  hz.push(add(SFX('heartbeat'), `${AF},atrim=0:${L('d00').t0 + L('d00').d - S('doppel').t0},afade=out:st=${L('d00').t0 + L('d00').d - S('doppel').t0 - 0.6}:d=0.6,volume=0.42,${at(S('doppel').t0)}`, true));
  sting(WtE('d00', 'Jonas') + 0.05, 0.85);
  hit(WtE('n10', 'Nebel') + 0.03, 0.75, 0.6);
  sting(WtE('j01', 'getan') + 0.05, 0.85);
  hz.push(add(SFX('riser'), `${AF},atrim=0:6,afade=in:d=3,volume=0.5,${at(TOTAL - 6)}`));
  execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), '67', path.join(WORK, 'musik.wav')]);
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
  const url = `http://localhost:${server.address().port}/kurzfilm/bahn.html?tl=/__work/timeline.json`;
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

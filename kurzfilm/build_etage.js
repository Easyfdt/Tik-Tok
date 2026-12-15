// Kurzfilm 3 „Etage −13“ bauen: node kurzfilm/build_etage.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n15.mp3 (Erzähler), m00…m03.mp3 (Mia), words.json. Länge immer exakt 120 s. Auf kurze Aufmerksamkeit gebaut:
// 1,4-s-Flash-Forward als Hook, Schnitt alle 2–5 s, Wendung etwa alle 10 s, offenes Ende für Teil 2.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.08;
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'aufzug', 0], ['n01', 'e', 'display', 0.3], ['n02', 'e', 'mia_lift2', 0], ['n03', 'e', 'reveal', 0], ['m00', 'mia', 'ruft', 0],
  ['n04', 'e', 'umdrehen', 0.6], ['n05', 'e', 'lauf1', 0], ['n06', 'e', 'schrift_weit', 0.3], ['n07', 'e', 'schritte', 0.2], ['n08', 'e', 'jacke', 0.3],
  ['n09', 'e', 'telefon', 0], ['m01', 'mia', 'hoerer', -0.1], ['m02', 'tel', 'hinter', 0.2], ['n10', 'e', 'stimme', 0.4], ['n11', 'e', 'tuer14', 0],
  ['n12', 'e', 'schlafzimmer', 0.3], ['m03', 'mia', 'horror', 0.1], ['n13', 'e', 'augen', 0.5], ['n14', 'e', 'ende', 0.2], ['n15', 'e', 'ende', 0],
];
// Erzähler etwas schneller (Tempo für kurze Aufmerksamkeit), Wortzeiten mitskalieren
for (const [id, who] of CLIPS) { const o = path.join(WORK, `t_${id}.wav`); if (!fs.existsSync(o)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(WORK, id + '.mp3'), '-af', who === 'e' ? `atempo=${TEMPO}` : 'anull', '-ar', '44100', o]); }
const lines = CLIPS.map(([id, who, shot, extra]) => { const f = path.join(WORK, `t_${id}.wav`); const k = who === 'e' ? TEMPO : 1;
  return { id, who, shot, extra, f, d: dur(f), w: words[id].map(([a, b, c]) => [a, b / k, c / k]) }; });
const speech = lines.reduce((a, l) => a + l.d, 0), extras = lines.slice(0, -1).reduce((a, l) => a + l.extra, 0);
const GAP = (TOTAL - START - TAIL - speech - extras) / (lines.length - 1);
let t = START; lines.forEach((l, i) => { l.t0 = t; t += l.d + (i < lines.length - 1 ? GAP + l.extra : 0); });
const L = id => lines.find(l => l.id === id);
const clean = s => s.replace(/[„“"…?.!,']/g, '');
const Wt = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[1]; };
const WtE = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; return l.t0 + x[2]; };
const marks = {
  minus1: Wt('n01', 'eins'), minus2: Wt('n01', 'zwei'), minus13: Wt('n01', 'dreizehn'), tuer: Wt('n02', 'Tür'), stop: Wt('n07', 'blieben') + 0.15,
  ring: Wt('n09', 'klingelte'), eyes: Wt('n13', 'öffnete') + 0.1, el: Wt('n14', 'ging'),
};
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('display', marks.minus2 + 0.75, 'mia_lift'); split('mia_lift', marks.minus13 - 0.2, 'display13');
split('mia_lift2', Wt('n02', 'Sie') - 0.15, 'knopf'); split('knopf', Wt('n02', 'Dann') - 0.15, 'tuer_auf');
split('reveal', Wt('n03', 'Ein') - 0.15, 'teppich'); split('teppich', Wt('n03', 'Und') - 0.15, 'endlos');
split('umdrehen', Wt('n04', 'Aber') - 0.05, 'wand'); split('wand', Wt('n04', 'Nur') - 0.12, 'wand2');
split('lauf1', Wt('n05', 'Links') - 0.08, 'lauf2'); split('lauf2', Wt('n05', 'Rechts') - 0.08, 'lauf3'); split('lauf3', Wt('n05', 'Wieder') - 0.08, 'lauf4'); split('lauf4', Wt('n05', 'Jeder') - 0.15, 'lauf5');
split('schrift_weit', Wt('n06', 'In') - 0.15, 'schrift');
split('schritte', Wt('n07', 'wenn') - 0.1, 'schritte2');
split('jacke', Wt('n08', 'Die') - 0.15, 'jacke2');
split('tuer14', Wt('n11', 'Mit') - 0.15, 'nummer');
split('schlafzimmer', Wt('n12', 'Und') - 0.15, 'bett');
// Untertitel: max. 4 Wörter, mit Wortzeiten
const subs = [];
lines.forEach(l => {
  if (l.id === 'n15') return;
  const ws = l.w.filter(w => !/^[.…?]+$/.test(w[0].replace(/[^.…?\w]/g, '')) && w[0] !== '…');
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => [w[0].replace(/…/g, ''), l.t0 + w[1]]), l.who !== 'e']); cur = []; } };
  ws.forEach(w => { cur.push(w); if (/[.!?…,]$/.test(w[0]) || cur.length >= 4) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 4) : TOTAL; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 - 0.01 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.3); });
const tl = { duration: TOTAL, shots, subs, marks, title: [FLASH + 0.1, L('n00').t0 + L('n00').d + 0.1, 'ETAGE −13'], cta: [L('n15').t0 + 0.05, 'Was wartet im Aufzug?', 'FOLG MYSTERY LOST – SONST SIEHST DU NICHT, OB DU RECHT HATTEST'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(13)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));

// ---------- Ton ----------
function audio() {
  const SFX = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets/etage', n + '.mp3'), L2 = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(x)}|${ms(x)}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.4,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const vo = lines.map(l => add(l.f, `${AF},${l.who === 'tel' ? 'highpass=f=320,lowpass=f=3200,acompressor=threshold=0.1:ratio=4,volume=1.25,' : ''}${at(l.t0)}`));
  const fx = [];
  // Aufzug: Brummen, Fahrt endet mit dem Gong kurz vor der Tür
  fx.push(bed(SFX('hum'), FLASH, marks.tuer + 1, 0.35, `,${pitch(0.8)},lowpass=f=500`));
  const aStart = Math.max(FLASH, marks.tuer - 12.6); fx.push(add(OWN('aufzug'), `${AF},atrim=${12.6 - (marks.tuer - aStart)}:14,afade=in:d=0.6,volume=1.0,${at(aStart)}`));
  fx.push(add(OWN('aufzugtuer'), `${AF},atrim=0:4,afade=out:st=3.4:d=0.6,volume=0.9,${at(marks.tuer - 0.2)}`));
  // Backrooms: Neonsummen ab der Tür
  fx.push(bed(OWN('summen'), marks.tuer, S('schlafzimmer').t0 + 0.8, 0.5));
  fx.push(bed(OWN('summen'), S('schlafzimmer').t0 + 0.8, TOTAL, 0.18, ',lowpass=f=1500'));
  // Schritte auf nassem Teppich
  fx.push(bed(OWN('teppich'), S('reveal').t0 + 0.2, S('ruft').t0, 0.7));
  fx.push(bed(OWN('teppich'), S('lauf1').t0, S('schrift_weit').t0, 0.6, ',atempo=1.9'));
  fx.push(bed(OWN('teppich'), S('schrift_weit').t0, S('schrift_weit').t0 + 1.9, 0.6));
  fx.push(bed(OWN('teppich'), S('schritte').t0, marks.stop, 0.65));
  fx.push(bed(OWN('teppich'), S('schritte').t0 + 0.22, marks.stop + 0.02, 0.4, ',lowpass=f=900,aecho=0.8:0.6:140:0.35'));   // die Schritte dahinter
  fx.push(bed(OWN('teppich'), S('jacke').t0, S('jacke').t0 + 3.2, 0.55));
  fx.push(bed(OWN('teppich'), S('tuer14').t0, S('nummer').t0, 0.6));
  // Telefon
  const pick = L('m01').t0 - 0.25;
  fx.push(add(OWN('telefon'), `${AF},atrim=0:${Math.min(3.2, pick - marks.ring)},afade=out:st=${Math.min(3.2, pick - marks.ring) - 0.15}:d=0.15,volume=0.75,${at(marks.ring - 0.1)}`));
  if (pick - marks.ring > 3.3) fx.push(add(OWN('telefon'), `${AF},atrim=0:${pick - marks.ring - 3.2},afade=out:st=${Math.max(0, pick - marks.ring - 3.35)}:d=0.15,volume=0.75,${at(marks.ring + 3.2)}`));
  fx.push(add(SFX('static'), `${AF},atrim=0:${L('m02').t0 + L('m02').d - pick + 0.3},afade=in:d=0.2,afade=out:st=${L('m02').t0 + L('m02').d - pick}:d=0.3,volume=0.12,${at(pick)}`, true));
  // Tür 14
  fx.push(add(LSFX('knacken'), `${AF},volume=0.6,${at(S('schlafzimmer').t0 + 0.3)}`));
  // Aufzugtür am Ende, leise
  fx.push(add(OWN('aufzugtuer'), `${AF},atrim=0:5,afade=out:st=4.3:d=0.7,volume=0.7,${at(marks.el - 0.15)}`));
  // ---------- Horror-Ebene ----------
  const hz = [];
  hz.push(add(L2('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=1,volume='0.4+0.4*t/${TOTAL}':eval=frame`, true));
  const sting = (x, v = 0.9) => hz.push(add(L2('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  const riser = (x, d, v = 0.45) => hz.push(add(SFX('riser'), `${AF},atrim=0:${d},afade=in:d=${Math.min(1, d / 2)},afade=out:st=${d - 0.3}:d=0.3,volume=${v},${at(x - d)}`));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);                                   // Hook
  hit(marks.minus13 + 0.05, 0.75, 0.7);                                      // Minus dreizehn
  riser(WtE('n04', 'Wand'), 2.4); hit(WtE('n04', 'Wand') + 0.02, 0.7, 0.9);         // Nur Wand
  hz.push(add(SFX('heartbeat'), `${AF},atrim=0:${S('schrift_weit').t0 - S('lauf1').t0},afade=out:st=${S('schrift_weit').t0 - S('lauf1').t0 - 0.5}:d=0.5,volume=0.38,${at(S('lauf1').t0)}`, true));
  sting(WtE('n06', 'Schrift') + 0.05, 0.75);                                     // Dreh dich nicht um
  hit(WtE('n07', 'Schritte') + 0.02, 0.85, 0.5);
  hit(WtE('n08', 'Jacke', 2) + 0.02, 0.75, 0.7);                                   // Ihre Jacke
  riser(L('m02').t0 + L('m02').d, 1.8, 0.35); sting(L('m02').t0 + L('m02').d, 0.9);           // Ich stehe direkt hinter dir
  hit(L('n10').t0 + L('n10').d, 0.7, 0.8);
  hz.push(add(SFX('heartbeat'), `${AF},atrim=0:${S('horror').t0 - S('nummer').t0},volume=0.5,${at(S('nummer').t0)}`, true));
  riser(WtE('n12', 'selbst'), 2.0, 0.35); sting(WtE('n12', 'selbst'), 0.95);             // lag sie selbst
  hit(WtE('n13', 'schwarz') + 0.02, 0.65, 1.0);              // schwarze Augen
  hz.push(add(SFX('riser'), `${AF},atrim=0:6,afade=in:d=3,volume=0.5,${at(TOTAL - 6)}`));
  execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), '47', path.join(WORK, 'musik.wav')]);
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
  const url = `http://localhost:${server.address().port}/kurzfilm/etage.html?tl=/__work/timeline.json`;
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

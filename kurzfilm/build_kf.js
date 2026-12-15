// Kurzfilm bauen: node kurzfilm/build_kf.js <arbeitsordner> [--preview] [--workers N]
// Arbeitsordner enthält l00.mp3 … l11.mp3 und words.json (Wortzeiten von ElevenLabs)
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, GAP = 0.65, START = 0.6, END_HOLD = 3.4;
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
const names = ['hook', 'parkplatz', 'zettel', 'scherz', 'aufbruch', 'schritte', 'takt', 'auto', 'atem', 'flucht', 'tagebuch', 'stadt'];
const lines = []; let t = START;
for (let i = 0; i < 12; i++) { const f = path.join(WORK, `l${String(i).padStart(2, '0')}.mp3`); const d = dur(f); lines.push({ i, f, t0: t, d }); t += d + GAP; }
const R = lines[11].t0 + lines[11].d + 0.5;          // er bleibt stehen und dreht sich um
const endT = R + 3.9, total = endT + END_HOLD;
const shots = [];
lines.forEach((l, i) => {
  const s0 = i === 0 ? 0 : l.t0 - GAP / 2, s1 = i === 11 ? R : lines[i + 1].t0 - GAP / 2;
  if (names[i] === 'takt') {   // „Was immer da war …“ → Blick von oben
    const w = words[i].find(x => x[0].startsWith('Was')); const cut = l.t0 + (w ? w[1] : l.d * 0.55) - 0.15;
    shots.push({ name: 'takt', t0: s0, t1: cut }, { name: 'spiegel', t0: cut, t1: s1 });
  } else shots.push({ name: names[i], t0: s0, t1: s1 });
});
shots.push({ name: 'umdrehen', t0: R, t1: total + 1 });
const fades = ['parkplatz', 'zettel', 'aufbruch', 'tagebuch', 'stadt'].map(n => shots.find(s => s.name === n).t0);
// Untertitel: Satzstücke aus den Wortzeiten
const subs = [];
lines.forEach((l, i) => {
  const ws = words[i].filter((w, j) => w[0] !== '...' && w[0] !== '…' && !(j === 0 && /^(slightly|then|quietly)$/i.test(w[0])));
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => w[0]).join(' ')]); cur = []; } };
  ws.forEach((w, j) => { cur.push(w); let rest = 0; for (let q = j + 1; q < ws.length; q++) { rest++; if (/[.!?…“"]$/.test(ws[q][0])) break; } const end = /[.!?…“"]$/.test(w[0]) || (/[,–:]$/.test(w[0]) && cur.length >= 4) || (cur.length >= 7 && rest > 2); if (end) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 6) : endT; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.35); });
const tl = { duration: total, endT, shots, fades, subs, title: [shots[1].t0 + 0.4, shots[1].t0 + 3.4, 'DIE REGEL'], endText: 'Wärst du stehen geblieben?' };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${total.toFixed(1)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(10)} ${s.t0.toFixed(2)}–${s.t1.toFixed(2)}`));

// ---------- Ton ----------
function audio() {
  const SFX = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3');
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const vo = lines.map(l => add(l.f, `aformat=sample_rates=44100:channel_layouts=stereo,adelay=${ms(l.t0)}|${ms(l.t0)}`));
  const fx = [];
  // Wald-Atmosphäre in allen Wald-Shots, leiser Raumklang innen
  const forest = [['hook', 'hook'], ['aufbruch', 'flucht']];
  for (const [a, b] of forest) { const t0 = S(a).t0, t1 = S(b).t1; fx.push(add(SFX('forest'), `aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${t1 - t0},afade=in:d=0.6,afade=out:st=${t1 - t0 - 0.6}:d=0.6,volume=0.45,adelay=${ms(t0)}|${ms(t0)}`, true)); }
  { const t0 = S('parkplatz').t0, t1 = S('parkplatz').t1; fx.push(add(SFX('wind'), `aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${t1 - t0},afade=in:d=0.6,afade=out:st=${t1 - t0 - 0.6}:d=0.6,volume=0.35,adelay=${ms(t0)}|${ms(t0)}`, true)); }
  { const t0 = S('stadt').t0, t1 = R + 3.75; fx.push(add(SFX('wind'), `aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${t1 - t0},afade=in:d=0.6,afade=out:st=${t1 - t0 - 0.15}:d=0.15,volume=0.25,adelay=${ms(t0)}|${ms(t0)}`, true)); }
  // eigene Schritte
  const steps = (t0, t1, vol, extra = '') => fx.push(add(SFX('steps'), `aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${t1 - t0},afade=in:d=0.2,afade=out:st=${Math.max(0, t1 - t0 - 0.3)}:d=0.3,volume=${vol}${extra},adelay=${ms(t0)}|${ms(t0)}`, true));
  steps(S('parkplatz').t0 + 0.2, S('parkplatz').t1, 0.35);
  steps(S('aufbruch').t0 + 0.2, S('spiegel').t1, 0.45);
  steps(S('auto').t0, S('auto').t0 + 3.3, 0.45);
  steps(S('stadt').t0, S('stadt').t1 > total ? total - 1 : S('stadt').t1, 0.4);
  // die ANDEREN Schritte: links, dumpfer, leicht versetzt
  steps(S('schritte').t0 + 2.2, S('spiegel').t1, 0.55, ',lowpass=f=700,aecho=0.8:0.5:120:0.35,pan=stereo|c0=c0|c1=0.25*c1,volume=1.4,adelay=180|180');
  steps(S('auto').t0 + 0.1, S('auto').t0 + 3.5, 0.5, ',lowpass=f=700,aecho=0.8:0.5:120:0.35,pan=stereo|c0=c0|c1=0.25*c1,volume=1.4,adelay=180|180');
  steps(S('stadt').t0 + 3.2, R + 0.35, 0.5, ',lowpass=f=700,aecho=0.8:0.5:120:0.35,pan=stereo|c0=c0|c1=0.25*c1,volume=1.5,adelay=200|200');
  // Atmen über ihm, Herzschlag, Auto
  fx.push(add(LSFX('monster_nah'), `aformat=sample_rates=44100:channel_layouts=stereo,volume=0.9,adelay=${ms(S('atem').t0 + 4.2)}|${ms(S('atem').t0 + 4.2)}`));
  fx.push(add(SFX('heartbeat'), `aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:7,afade=in:d=1,afade=out:st=6:d=1,volume=0.6,adelay=${ms(S('atem').t0 + 3)}|${ms(S('atem').t0 + 3)}`, true));
  fx.push(add(SFX('car'), `aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${S('flucht').t1 - S('flucht').t0 - 3.8},afade=out:st=${S('flucht').t1 - S('flucht').t0 - 4.8}:d=1,volume=0.7,adelay=${ms(S('flucht').t0 + 3.8)}|${ms(S('flucht').t0 + 3.8)}`));
  // ---------- Horror-Ebene (wird nur leicht unter die Stimme geduckt) ----------
  const hz = [];
  const Wt = (i, w) => { const x = words[i].find(q => q[0].replace(/[„“"]/g, '').startsWith(w)); return lines[i].t0 + (x ? x[1] : 0); };
  const WtE = (i, w) => { const x = words[i].find(q => q[0].replace(/[„“"]/g, '').startsWith(w)); return lines[i].t0 + (x ? x[2] : 0); };
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = (t) => `adelay=${ms(t)}|${ms(t)}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  // tiefes Grollen unter allen Nachtszenen
  for (const [a, b, v] of [[S('aufbruch').t0 + 3, S('flucht').t0 + 4, 0.55], [S('stadt').t0, R + 3.75, 0.45]]) {
    hz.push(add(SFX('hum'), `${AF},${pitch(0.55)},lowpass=f=220,atrim=0:${b - a},afade=in:d=3,afade=out:st=${b - a - 2}:d=2,volume=${v},${at(a)}`, true));
  }
  // Krähen am Parkplatz, Dielenknarzen in der Hütte, Tropfen
  hz.push(add(SFX('crows'), `${AF},volume=0.35,aecho=0.8:0.6:400:0.3,${at(S('parkplatz').t0 + 1)}`));
  hz.push(add(LSFX('diele'), `${AF},volume=0.7,${at(S('scherz').t0 + 0.6)}`));
  hz.push(add(SFX('drip'), `${AF},volume=0.35,aecho=0.8:0.7:300:0.4,${at(S('zettel').t0 + 2)}`));
  // „Und dann hörte ich es.“ – Schlag + Ästeknacken links
  hz.push(add(LSFX('hit'), `${AF},${pitch(0.8)},atrim=0:2,afade=out:st=0.8:d=1.2,volume=0.9,${at(WtE(5, 'es') - 0.05)}`));
  hz.push(add(LSFX('knacken'), `${AF},pan=stereo|c0=c0+c1|c1=0.15*c1,volume=0.4,atrim=0:${S('spiegel').t1 - S('schritte').t0 - 4},${at(S('schritte').t0 + 4)}`, true));
  // fremdes Grollen/Atmen links während des Mitgehens
  hz.push(add(LSFX('monster_nah'), `${AF},${pitch(0.6)},lowpass=f=600,pan=stereo|c0=c0+c1|c1=0.2*c1,atrim=0:${S('spiegel').t1 - S('takt').t0},afade=in:d=2,afade=out:st=${S('spiegel').t1 - S('takt').t0 - 1}:d=1,volume=0.45,${at(S('takt').t0)}`, true));
  // Stille-Moment am Auto: Riser bis „Atmen.“, dann Schlag + tiefes Atmen über ihm
  const tAt = Wt(8, 'Atmen');
  hz.push(add(SFX('riser'), `${AF},atrim=0:5,afade=out:st=4.4:d=0.6,volume=0.45,${at(tAt - 5.2)}`));
  hz.push(add(SFX('whoosh'), `${AF},volume=0.35,${at(tAt - 0.6)}`));
  hz.push(add(LSFX('hit'), `${AF},volume=1.0,${at(WtE(8, 'Atmen') + 0.05)}`));
  hz.push(add(LSFX('monster_nah'), `${AF},${pitch(0.72)},volume=0.8,atrim=0:${S('flucht').t0 + 3 - tAt},afade=out:st=${S('flucht').t0 + 2 - tAt}:d=1,${at(tAt + 0.1)}`));
  hz.push(add(SFX('hit'), `${AF},${pitch(0.7)},volume=0.9,${at(Wt(8, 'Menschen'))}`));
  // Tagebuch: „Heute bin ich stehen geblieben.“
  hz.push(add(SFX('riser'), `${AF},atrim=0:4,volume=0.55,${at(Wt(10, 'Heute') - 4)}`));
  hz.push(add(LSFX('hit'), `${AF},${pitch(0.85)},volume=1.0,${at(WtE(10, 'geblieben') + 0.05)}`));
  // Stadt: die Schritte kommen näher – „Hier.“ … „In der Stadt.“ – Atmen direkt am Ohr
  hz.push(add(SFX('whoosh'), `${AF},volume=0.5,${at(Wt(11, 'Hier') - 0.5)}`));
  // Ende: er bleibt stehen – Atmen am Ohr – er dreht sich um – es ist da – das Maul – Schwarz
  hz.push(add(LSFX('monster_nah'), `${AF},${pitch(0.72)},pan=stereo|c0=0.3*c0|c1=c0+c1,volume=1.1,atrim=0:1.6,afade=out:st=1.2:d=0.4,${at(R - 0.3)}`));
  hz.push(add(SFX('whoosh'), `${AF},volume=0.7,${at(R + 0.55)}`));
  hz.push(add(LSFX('hit'), `${AF},${pitch(0.8)},atrim=0:2.4,afade=out:st=2.2:d=0.2,volume=1.0,${at(R + 1.3)}`));
  hz.push(add(LSFX('monster_nah'), `${AF},${pitch(0.55)},atrim=0:2.45,afade=in:d=0.3,afade=out:st=2.3:d=0.15,volume=1.5,${at(R + 1.3)}`));
  hz.push(add(SFX('riser'), `${AF},atrim=0:1.4,afade=out:st=1.25:d=0.15,volume=0.8,${at(R + 2.35)}`));
  hz.push(add(SFX('hit'), `${AF},${pitch(0.6)},atrim=0:0.9,afade=out:st=0.75:d=0.15,volume=1.2,${at(R + 2.85)}`));
  hz.push(add(LSFX('monster_nah'), `${AF},${pitch(0.45)},atrim=0:0.9,afade=out:st=0.75:d=0.15,volume=1.8,${at(R + 2.85)}`));
  hz.push(add(LSFX('hit'), `${AF},${pitch(0.75)},volume=0.35,${at(endT + 0.1)}`));
  // Musik fällt weg, wenn er stehen bleibt (Stille vor dem Atmen)
  const quiet = [WtE(7, 'blieb') + 0.2, tAt + 0.3];
  const quiet2 = R - 0.2;
  execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(total), '21', path.join(WORK, 'musik.wav')]);
  const mus = add(path.join(WORK, 'musik.wav'), `aformat=sample_rates=44100:channel_layouts=stereo,volume=0.85,volume='if(between(t,${quiet[0].toFixed(2)},${quiet[1].toFixed(2)}),0.2,if(gt(t,${quiet2.toFixed(2)}),0.12,1))':eval=frame`);
  chains.push(`${vo.join('')}amix=inputs=${vo.length}:normalize=0,apad=whole_dur=${total},asplit=4[v1][v2][v3][v4]`);
  chains.push(`${fx.join('')}amix=inputs=${fx.length}:normalize=0[fxr]`);
  chains.push(`[fxr][v2]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[fxd]`);
  chains.push(`${hz.join('')}amix=inputs=${hz.length}:normalize=0[hzr]`);
  chains.push(`[hzr][v4]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=350[hzd]`);
  chains.push(`${mus}[v3]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[md]`);
  chains.push(`[v1][fxd][hzd][md]amix=inputs=4:normalize=0,apad=whole_dur=${total},atrim=0:${total},afade=out:st=${total - 1.2}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=11[a]`);
  const script = path.join(WORK, 'mix.txt'); fs.writeFileSync(script, chains.join(';\n'));
  fs.writeFileSync(path.join(WORK, 'mix_args.json'), JSON.stringify(inputs));
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex_script', script, '-map', '[a]', '-t', String(total), '-ar', '44100', path.join(WORK, 'audio.wav')], { stdio: 'inherit' });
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
  const url = `http://localhost:${server.address().port}/kurzfilm/film.html?tl=/__work/timeline.json`;
  const open = async () => { const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.error('[page error]', e.message));
    await p.goto(url); await p.waitForFunction('window.ready === true', null, { timeout: 180000 }); return { b, p }; };
  if (PREVIEW) {
    const { b, p } = await open();
    const ai = process.argv.indexOf('--at');
    if (ai > 0) { for (const tt of process.argv[ai + 1].split(',').map(Number)) fs.writeFileSync(path.join(WORK, `at_${tt.toFixed(2)}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), Math.round(tt * FPS)), 'base64')); await b.close(); server.close(); return; }
    for (const [i, s] of shots.entries()) for (const fr of [0.25, 0.75]) {
      const tt = s.t0 + (Math.min(s.t1, total) - s.t0) * fr;
      fs.writeFileSync(path.join(WORK, `prev_${String(i).padStart(2, '0')}_${fr}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), Math.round(tt * FPS)), 'base64'));
    }
    await b.close(); server.close(); return;
  }
  const FR = path.join(WORK, 'frames'); fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR);
  const F = Math.round(total * FPS), per = Math.ceil(F / N); let done = 0; const t0 = Date.now();
  await Promise.all([...Array(N)].map(async (_, w) => { const { b, p } = await open();
    for (let i = w * per; i < Math.min(F, (w + 1) * per); i++) { fs.writeFileSync(path.join(FR, `${String(i).padStart(5, '0')}.jpg`), Buffer.from(await p.evaluate(f => window.renderFrame(f), i), 'base64'));
      if (++done % 300 === 0) console.log(`Frame ${done}/${F} (${((Date.now() - t0) / 1000).toFixed(0)}s)`); }
    await b.close(); }));
  server.close();
  audio();
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(FR, '%05d.jpg'), '-i', path.join(WORK, 'audio.wav'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-shortest', path.join(WORK, 'film.mp4')], { stdio: 'inherit' });
  console.log('FERTIG', path.join(WORK, 'film.mp4'));
}
if (process.argv.includes('--audio')) audio(); else render();

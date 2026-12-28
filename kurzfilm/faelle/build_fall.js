// Baut einen echten Fall: node faelle/build_fall.js 01 <arbeitsordner>
// Eingang: faelle/fall01.js (Angaben), faelle/fall01_szene.js (3D-Szenen), <arbeitsordner>/raw.mp3 + words_dl.json (Erzähler)
// Ausgang: ../fall01.html, ../41-….timeline.json, <arbeitsordner>/audio.wav und eine schwarze Trägerdatei ../41-….mp4 (nur Ton) für hd/render_hd.js
const fs = require('fs'), path = require('path'), { execFileSync, spawnSync } = require('child_process');
const NR = process.argv[2], WORK = path.resolve(process.argv[3]), C = require(`./fall${NR}.js`), KF = path.join(__dirname, '..'), TT = '/home/user/Tik-Tok';
const ff = a => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a], { stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1e9 });
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
// ---------- Stimme: Pausen kürzen, leicht straffen ----------
const raw = path.join(WORK, 'raw.mp3'), D = dur(raw), TEMPO = C.tempo || 1.06, P = C.pause || 0.3;
const log = spawnSync('ffmpeg', ['-i', raw, '-af', 'silencedetect=n=-38dB:d=0.3', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const st = [...log.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), en = [...log.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
let j = JSON.parse(fs.readFileSync(path.join(WORK, 'words_dl.json'))); j = j.words || j; let inTag = false; const W0 = [];
for (const w of j) { if (w.type && w.type !== 'word') continue; if (w.text.startsWith('[')) inTag = true; if (inTag) { if (w.text.endsWith(']')) inTag = false; continue; } W0.push([w.text, w.start, w.end]); }
const keep = []; let p = 0; st.forEach((a, i) => { const b = en[i] ?? D; if (a < 0.05 || i === 0 && a < 0.6) { p = Math.max(0, b - 0.04); return; } if (b >= D - 0.02) { keep.push([p, a + 0.2]); p = D; return; }
  const extra = (C.stille || []).reduce((q, [txt, s]) => { const k = W0.find(w => w[1] > a - 0.1 && w[0].startsWith(txt)); return k && k[1] < b + 0.5 ? s : q; }, 0), want = P + extra; if (b - a > want) { keep.push([p, a + want * 0.6]); p = b - want * 0.4; } });
if (p < D - 0.02) keep.push([p, D]);
// ganze Sätze weglassen (C.raus): von der Pause davor bis zur Pause danach
for (const satz of C.raus || []) { const q = satz.split(' '), i = W0.findIndex((_, i) => q.every((x, k) => W0[i + k] && W0[i + k][0] === x)); if (i < 0) throw new Error('raus fehlt: ' + satz); const sil = w => { const vor = W0[W0.indexOf(w) - 1], s = Math.max(...st.filter(x => x < w[2] - 0.05)); if (vor && s < vor[1]) { console.log(`Achtung: keine Pause vor „${w[0]}“ (${satz}), schneide am Wort`); return w[1] - 0.14; } return s; };
  const a = sil(W0[i]) + 0.1, b = i + q.length < W0.length ? sil(W0[i + q.length]) + 0.1 : D; W0.splice(i, q.length); for (let k = keep.length - 1; k >= 0; k--) { const [x, y] = keep[k]; if (y <= a || x >= b) continue; keep.splice(k, 1, ...[[x, a], [b, y]].filter(r => r[1] - r[0] > 0.02)); } }
ff(['-i', raw, '-af', `aselect='${keep.map(([a, b]) => `between(t,${a.toFixed(3)},${b.toFixed(3)})`).join('+')}',asetpts=N/SR/TB,atempo=${TEMPO}`, '-ar', '44100', path.join(WORK, 'stimme.wav')]);
const T0 = C.start ?? 0.15, map = t => { let acc = 0; for (const [a, b] of keep) { if (t < a) break; if (t <= b) { acc += t - a; break; } acc += b - a; } return T0 + acc / TEMPO; };
const words = W0.map(([t, a, b]) => [t, map(a), map(b)]); const VEND = T0 + dur(path.join(WORK, 'stimme.wav')), TOTAL = Math.ceil((VEND + (C.nach ?? 1.2)) * 30) / 30;
// ---------- Einstellungen: Anker = Wortfolge im Text, der Reihe nach gesucht ----------
const cl = s => s.toLowerCase().replace(/[^a-zäöüß0-9]/g, ''); let ix = 0;
const find = ph => { const q = ph.split(' ').map(cl); for (let i = ix; i < words.length; i++) if (q.every((x, k) => words[i + k] && cl(words[i + k][0]) === x)) { ix = i; return words[i][1]; } throw new Error('Anker fehlt: ' + ph); };
const shots = C.shots.map(([name, ph], i) => ({ name, t0: i ? +(find(ph) - 0.1).toFixed(3) : 0 })); shots.forEach((s, i) => { s.t1 = shots[i + 1] ? shots[i + 1].t0 : TOTAL + 1; });
const at = (ph, end) => { ix = 0; const t = find(ph); return end ? words[ix + ph.split(' ').length - 1][2] : t; }; const marks = {}; for (const k in C.marks || {}) marks[k] = at(...[].concat(C.marks[k]));
marks.folg = shots[shots.length - 1].t0 + 0.1;
// ---------- Untertitel ----------
const subs = []; let cur = []; const flush = () => { if (cur.length) subs.push([cur[0][1], cur[cur.length - 1][2] + 0.35, cur.map(w => [C.zahlen?.[cl(w[0])] ? w[0].replace(/[A-Za-zÄÖÜäöüß]+/, C.zahlen[cl(w[0])]) : w[0], w[1]]), false]); cur = []; };
words.forEach(w => { cur.push(w); if (/[.!?…,:]$/.test(w[0]) || cur.length >= 4) flush(); }); flush(); subs.forEach((s, i) => { if (subs[i + 1]) s[1] = Math.min(s[1], subs[i + 1][0]); });
const tl = { duration: TOTAL, shots, subs, marks, title: [C.titelVon ?? 0, at(...[].concat(C.titelBis)), C.titelZeilen, C.akte], wisch: C.wisch || {} };
const NAME = `${C.nn}-${C.slug}`; fs.writeFileSync(path.join(KF, NAME + '.timeline.json'), JSON.stringify(tl, null, 1));
// Ab Akte 14: Haltungen aus koerper.js ersetzen die alten aus orte.js
function orte(nr) { let o = fs.readFileSync(path.join(__dirname, 'orte.js'), 'utf8'); if (+nr < 14) return o; for (const k of ['steh', 'sitz', 'geh', 'arme', 'auftisch', 'inHand', 'NACH']) { const a = `const ${k} = `; if (!o.includes(a)) throw new Error('orte.js: ' + k); o = o.replace(a, `const ${k}Alt = `); } return o + fs.readFileSync(path.join(__dirname, 'koerper.js'), 'utf8'); }
fs.writeFileSync(path.join(KF, `fall${NR}.html`), fs.readFileSync(path.join(__dirname, 'kopf.html'), 'utf8') + fs.readFileSync(path.join(__dirname, 'baukasten.js'), 'utf8') + fs.readFileSync(path.join(__dirname, 'film.js'), 'utf8') + orte(NR) + fs.readFileSync(path.join(__dirname, `fall${NR}_szene.js`), 'utf8') + fs.readFileSync(path.join(__dirname, 'detail.js'), 'utf8') + fs.readFileSync(path.join(__dirname, 'fuss.js'), 'utf8'));
console.log(`Länge ${TOTAL.toFixed(2)} s, ${shots.length} Einstellungen`); shots.forEach(s => console.log(`  ${s.name.padEnd(12)} ${s.t0.toFixed(2)}  ${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s`));
// ---------- Ton ----------
const LIB = { ...Object.fromEntries(['drip', 'heartbeat', 'hit', 'hum', 'klopfen', 'radio', 'riser', 'room', 'steps', 'whoosh', 'wind', 'rain', 'car', 'crowd', 'crows', 'clock', 'forest', 'thunder'].map(k => [k, `${TT}/echo/assets/sfx/${k}.mp3`])), drone: `${KF}/assets/laecheln/drone.mp3`, stinger: `${KF}/assets/laecheln/stinger.mp3`, nacht: `${KF}/assets/nachbar/nacht.mp3`, stadt: `${KF}/assets/bahn/stadt.mp3`, tropfen: `${KF}/assets/bahn/tropfen.mp3`, stollen: `${KF}/assets/stollen/stollen.mp3`, schritte: `${KF}/assets/stollen/schritte.mp3`, gitter: `${KF}/assets/stollen/gitter.mp3`, keller: `${KF}/assets/aufzug/keller.mp3`, see: `${KF}/assets/stausee/see.mp3` };
LIB.klopfen = `${KF}/assets/stollen/klopfen.mp3`; const heli = path.join(WORK, 'heli.wav'); ff(['-f', 'lavfi', '-i', 'anoisesrc=color=brown:d=6:a=0.8', '-af', 'lowpass=f=500,tremolo=f=11:d=0.9,volume=2', heli]); LIB.heli = heli;
const inp = ['-i', path.join(WORK, 'stimme.wav')], ch = [], AF = 'aformat=sample_rates=44100:channel_layouts=stereo', ms = x => Math.max(0, Math.round(x * 1000)); let k = 1;
ch.push(`[0:a]${AF},adelay=${ms(T0)}|${ms(T0)},apad=whole_dur=${TOTAL},asplit=3[v1][v2][v3]`);
const S = n => { const s = shots.find(q => q.name === n); if (!s) throw new Error('Einstellung ' + n); return s; }, fx = [], add = (f, filt, loop) => { inp.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', LIB[f] || f); ch.push(`[${k}:a]${filt}[s${k}]`); return `[s${k++}]`; };
const API = { S, at, marks, TOTAL, bed: (f, a, b, v, extra = '') => fx.push(add(f, `${AF}${extra},atrim=0:${(b - a).toFixed(3)},afade=in:d=0.3,afade=out:st=${Math.max(0, b - a - 0.4).toFixed(3)}:d=0.4,volume=${v},adelay=${ms(a)}|${ms(a)}`, true)),
  one: (f, t, v = 0.8, extra = '') => fx.push(add(f, `${AF}${extra},volume=${v},adelay=${ms(t)}|${ms(t)}`)), hit: (t, r = 0.75, v = 0.8) => fx.push(add('hit', `${AF},asetrate=${Math.round(44100 * r)},aresample=44100,atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},adelay=${ms(t)}|${ms(t)}`)),
  riser: (t, d = 2, v = 0.4) => fx.push(add('riser', `${AF},atrim=0:${d},afade=in:d=${d / 2},afade=out:st=${d - 0.25}:d=0.25,volume=${v},adelay=${ms(t - d)}|${ms(t - d)}`)) };
for (const n in C.wisch || {}) API.one('whoosh', S(n).t0 - 0.28, 0.5); C.ton(API); execFileSync('python3', [path.join(KF, 'grusel_musik.py'), String(TOTAL), String(C.musik || 61), path.join(WORK, 'musik.wav')]);
const mus = add(path.join(WORK, 'musik.wav'), `${AF},volume=${C.musikLaut ?? 0.6}`);
ch.push(`${fx.join('')}amix=inputs=${fx.length}:normalize=0[f0]`, `[f0][v2]sidechaincompress=threshold=0.035:ratio=4:attack=12:release=350[f1]`, `${mus}[v3]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[m1]`, `[v1][f1][m1]amix=inputs=3:normalize=0,apad=whole_dur=${TOTAL},atrim=0:${TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11,afade=out:st=${TOTAL - 0.35}:d=0.35[a]`);
fs.writeFileSync(path.join(WORK, 'mix.txt'), ch.join(';\n')); ff([...inp, '-filter_complex_script', path.join(WORK, 'mix.txt'), '-map', '[a]', '-t', String(TOTAL), '-ar', '44100', path.join(WORK, 'audio.wav')]);
fs.mkdirSync(path.join(WORK, 'traeger'), { recursive: true }); ff(['-f', 'lavfi', '-i', `color=black:s=108x192:r=30:d=${TOTAL}`, '-i', path.join(WORK, 'audio.wav'), '-c:v', 'libx264', '-preset', 'ultrafast', '-c:a', 'aac', '-b:a', '192k', '-shortest', path.join(WORK, 'traeger', NAME + '.mp4')]);
const lw = path.join(process.env.HDWORK || path.dirname(WORK), 'hd' + C.nn + 'p2'); for (const d of [lw, lw.replace(/p2$/, 'z1')]) { fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'lift.json'), JSON.stringify(shots.map(s => (C.licht || {})[s.name] ?? 1))); }

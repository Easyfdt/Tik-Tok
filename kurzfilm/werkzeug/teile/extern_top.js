// Kurzfilm 20 „Die Externsteine“ bauen: node kurzfilm/build_externsteine.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), p00/p01 (Paul), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.2, PAGE = 'externsteine.html', ASSETS = 'externsteine';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'teich_weit', 0], ['n01', 'e', 'krallen', 0], ['p00', 'paul', 'paul_ankunft', 0], ['n02', 'e', 'paul_weg', 0], ['n03', 'e', 'grab_nah', 0.5], ['n04', 'e', 'laub_atmet', 0.4],
  ['p01', 'paul', 'paul_wackel', 0.3], ['n05', 'e', 'lampe_hoch', 0.4], ['n06', 'e', 'relief', 0.4], ['n07', 'e', 'stein_neigt', 0.6], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n08', EARLY = 0.2;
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
const marks = { atem: L('n04').t0, wisch: Wt('n04', 'Paul') + 0.8, lift: L('n05').t0, kreuzweg: Wt('n06', 'Wo'), tilt: Wt('n07', 'Der') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('teich_weit', Wt('n00', 'Die') - 0.12, 'felsen_weit'); split('felsen_weit', Wt('n00', 'Man') - 0.12, 'moenche'); split('moenche', Wt('n00', 'Er') - 0.12, 'teufel_drueckt'); split('teufel_drueckt', Wt('n00', 'Doch') - 0.12, 'kreuz_haelt');
split('krallen', Wt('n01', 'Die') - 0.12, 'felsengrab'); split('felsengrab', Wt('n01', 'Und') - 0.12, 'wackelstein'); split('wackelstein', Wt('n01', 'Der') - 0.12, 'wackel_nah');
split('paul_weg', Wt('n02', 'Der') - 0.12, 'teich'); split('teich', Wt('n02', 'Im') - 0.12, 'grab_laub');
split('grab_nah', Wt('n03', 'Folg') - 0.12, 'paul_cta'); split('paul_cta', Wt('n03', 'Denn') - 0.12, 'sarg_dunkel');
split('laub_atmet', Wt('n04', 'Paul') - 0.12, 'wischt'); split('wischt', Wt('n04', 'Der') - 0.12, 'sarg_leer'); split('sarg_leer', Wt('n04', 'Nur') - 0.12, 'rillen');
split('lampe_hoch', Wt('n05', 'Oben') - 0.12, 'gestalt'); split('gestalt', Wt('n05', 'Sie') - 0.12, 'schaukelt'); split('schaukelt', Wt('n05', 'Und') - 0.12, 'blick_kreuz');
split('relief', Wt('n06', 'Wo') - 0.12, 'kreuz_weg'); split('kreuz_weg', Wt('n06', 'Und') - 0.12, 'felsen_frei');
split('stein_neigt', Wt('n07', 'Und') - 0.12, 'sarg_stimme'); split('sarg_stimme', Wt('n07', 'Leg') - 0.12, 'paul_ende');
const TITLE = 'DIE EXTERNSTEINE', CTA = ['A: In den Sarg · B: Rennen', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT PAUL MACHT'];

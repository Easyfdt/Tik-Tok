// Kurzfilm 36 „Der Wassermann der Saale“ bauen: node kurzfilm/build_wassermann.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), j00, j01 (Jonas), w00 (Wassermann), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.055, PAGE = 'wassermann.html', ASSETS = 'wassermann';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'halle_weit', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'jonas_angelt', 0], ['n03', 'e', 'jonas_blick', 0.3], ['j00', 'jon', 'topf_hoch', 0.2],
  ['n04', 'e', 'topf_nah', 0.3], ['w00', 'wm', 'mann_stimme', 0.3], ['n05', 'e', 'mann_steht', 0.2], ['j01', 'jon', 'jonas_frage', 0.2], ['n06', 'e', 'hand_aus', 0.3], ['n07', 'e', 'kalt', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { haken: Wt('n02', 'Und'), klopf: Wt('n04', 'Dreimal'), bruch: Wt('n06', 'Und') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('halle_weit', Wt('n00', 'Die') - 0.12, 'saale_nacht');
split('legende', Wt('n01', 'Wer') - 0.12, 'hand'); split('hand', Wt('n01', 'Und') - 0.12, 'toepfe');
split('jonas_angelt', Wt('n02', 'Der') - 0.12, 'fluss_still'); split('fluss_still', Wt('n02', 'Und') - 0.12, 'schnur'); split('schnur', Wt('n02', 'Etwas') - 0.12, 'rute');
split('jonas_blick', Wt('n03', 'Folg') - 0.12, 'jonas_cta'); split('jonas_cta', Wt('n03', 'Denn') - 0.12, 'wasser_dunkel');
split('topf_nah', Wt('n04', 'Jonas') - 0.12, 'ohr'); split('ohr', Wt('n04', 'Und') - 0.12, 'klopf');
split('mann_steht', Wt('n05', 'Sein') - 0.12, 'mantel'); split('mantel', Wt('n05', 'Sein', 2) - 0.12, 'hut'); split('hut', Wt('n05', 'Und') - 0.12, 'pfuetze');
split('hand_aus', Wt('n06', 'Jonas') - 0.12, 'zurueck'); split('zurueck', Wt('n06', 'Da') - 0.12, 'faellt'); split('faellt', Wt('n06', 'Und') - 0.12, 'scherben');
split('kalt', Wt('n07', 'Der') - 0.12, 'mann_ernst'); split('mann_ernst', Wt('n07', 'Und') - 0.12, 'haus'); split('haus', Wt('n07', 'Mitten') - 0.12, 'pfuetze_tuer');
split('ende', Wt('n08', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Und') - 0.12, 'ende3');
split('legende', Wt('n01', 'Ein') - 0.12, 'mann_legende'); split('topf_hoch', Wt('j00', 'Ein') - 0.12, 'topf_jonas'); split('topf_nah', Wt('n04', 'mit') - 0.12, 'wachs');
split('mann_stimme', Wt('w00', 'Gib') - 0.1, 'jonas_angst'); split('pfuetze', Wt('n05', 'die') - 0.12, 'pfuetze2'); split('kalt', Wt('n07', 'hinaus') - 0.12, 'kalt2');
const TITLE = 'DER WASSERMANN', CTA = ['Würdest du den Topf zurückgeben?', 'TEIL 2: WAS AUS DEM TOPF KAM – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

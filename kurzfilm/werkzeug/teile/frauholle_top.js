// Kurzfilm 34 „Frau Holle“ bauen: node kurzfilm/build_frauholle.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), m00, m01 (Mira), h00 (Frau Holle), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.07, PAGE = 'frauholle.html', ASSETS = 'frauholle';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'meissner_weit', 0], ['n01', 'e', 'betten', 0], ['n02', 'e', 'mira_wandert', 0], ['n03', 'e', 'mira_blick', 0.3], ['m00', 'mira', 'mira_ufer', 0.2],
  ['n04', 'e', 'knien', 0.3], ['h00', 'holle', 'wasser_stimme', 0.3], ['n05', 'e', 'hand_zurueck', 0.2], ['m01', 'mira', 'mira_frage', 0.2], ['n06', 'e', 'schnee_beginnt', 0.3], ['n07', 'e', 'flucht', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { platsch: Wt('n02', 'Direkt'), steigt: Wt('n06', 'Aber'), nachricht: Wt('n07', 'Und') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('meissner_weit', Wt('n00', 'liegt') - 0.12, 'teich_weit'); split('teich_weit', Wt('n00', 'Man') - 0.12, 'teich_nah'); split('teich_nah', Wt('n00', 'Frau') - 0.12, 'holle_fenster');
split('betten', Wt('n01', 'Den') - 0.12, 'gold'); split('gold', Wt('n01', 'Aber') - 0.12, 'hinab'); split('hinab', Wt('n01', 'der', 2) - 0.12, 'teich_still');
split('mira_wandert', Wt('n02', 'Kein') - 0.12, 'stille'); split('stille', Wt('n02', 'Und') - 0.12, 'handy_faellt'); split('handy_faellt', Wt('n02', 'Direkt') - 0.12, 'ringe');
split('mira_blick', Wt('n03', 'Folg') - 0.12, 'mira_cta'); split('mira_cta', Wt('n03', 'Denn') - 0.12, 'teich_dunkel');
split('knien', Wt('n04', 'Aber') - 0.12, 'display'); split('display', Wt('n04', 'Und') - 0.12, 'klingeln');
split('hand_zurueck', Wt('n05', 'Ihr') - 0.12, 'spiegel'); split('spiegel', Wt('n05', 'Aber') - 0.12, 'spiegel_laecheln'); split('spiegel_laecheln', Wt('n05', 'Und', 2) - 0.12, 'mira_ernst');
split('schnee_beginnt', Wt('n06', 'Aber') - 0.12, 'flocken_teich'); split('flocken_teich', Wt('n06', 'Sie') - 0.12, 'flocken_hoch');
split('flucht', Wt('n07', 'Im') - 0.12, 'auto'); split('auto', Wt('n07', 'Ihr') - 0.12, 'beifahrer'); split('beifahrer', Wt('n07', 'Und') - 0.12, 'nachricht'); split('nachricht', Wt('n07', 'Von') - 0.12, 'mira_auto');
split('ende', Wt('n08', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Die') - 0.12, 'ende3');
split('teich_nah', Wt('n00', 'Und') - 0.12, 'teich_tief'); split('teich_dunkel', Wt('n03', 'gibt') - 0.12, 'ufer_leer'); split('wasser_stimme', Wt('h00', 'Hier') - 0.1, 'wasser_nah');
const TITLE = 'FRAU HOLLE', CTA = ['Die beste Theorie wird Teil 2', 'FOLG MYSTERY LOST – SONST VERPASST DU, WER AUS DEM TEICH KAM'];

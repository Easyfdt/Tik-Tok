// Kurzfilm 38 „Der Blautopf“ bauen: node kurzfilm/build_blautopf.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n07 (Erzähler, n03 = Folgen-Aufruf), s00, s01 (Sandra), t00 (Tom), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.96, PAGE = 'blautopf.html', ASSETS = 'blautopf';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'topf_weit', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'sandra_ufer', 0], ['n03', 'e', 'sandra_blick', 0.3], ['s00', 'san', 'sandra_funk', 0.3],
  ['t00', 'tom', 'tom_antwort', 0.2], ['n04', 'e', 'lampe', 0.3], ['s01', 'san', 'panik', 0.2], ['n05', 'e', 'tom_zieht', 0.2], ['n06', 'e', 'morgen', 0.6], ['n07', 'e', 'ende', 0],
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
const marks = { spannt: Wt('n02', 'Dann'), gesicht: Wt('n04', 'Und'), leer: Wt('n05', 'Doch'), lachen: Wt('n05', 'Ein'), nie: Wt('n06', 'Und') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('topf_weit', Wt('n00', 'Der') - 0.12, 'topf_nah'); split('topf_nah', Wt('n00', 'Niemand') - 0.12, 'tiefe');
split('legende', Wt('n01', 'Eine') - 0.12, 'lau_haare'); split('lau_haare', Wt('n01', 'Sie') - 0.12, 'lau_ernst'); split('lau_ernst', Wt('n01', 'Und') - 0.12, 'lau_fern');
split('sandra_ufer', Wt('n02', 'Ihr') - 0.12, 'tom_funk'); split('tom_funk', Wt('n02', 'Zwanzig') - 0.12, 'abtauchen'); split('abtauchen', Wt('n02', 'Dann') - 0.12, 'leine_spannt');
split('sandra_blick', Wt('n03', 'Folg') - 0.12, 'sandra_cta'); split('sandra_cta', Wt('n03', 'Denn') - 0.12, 'leine_locker');
split('tom_antwort', Wt('t00', 'Die') - 0.1, 'leine_oben');
split('lampe', Wt('n04', 'Am') - 0.12, 'haare'); split('haare', Wt('n04', 'Und') - 0.12, 'gesicht'); split('gesicht', Wt('n04', 'Ohne') - 0.12, 'keine_blasen');
split('tom_zieht', Wt('n05', 'Doch') - 0.12, 'leine_leer'); split('leine_leer', Wt('n05', 'Am') - 0.12, 'knoten'); split('knoten', Wt('n05', 'Und') - 0.12, 'funkgeraet'); split('funkgeraet', Wt('n05', 'Ein') - 0.12, 'lachen');
split('morgen', Wt('n06', 'Nass') - 0.12, 'sandra_nass'); split('sandra_nass', Wt('n06', 'Sie') - 0.12, 'sandra_leer'); split('sandra_leer', Wt('n06', 'Und') - 0.12, 'nie_lachen');
split('ende', Wt('n07', 'Oder') - 0.12, 'ende2'); split('ende2', Wt('n07', 'Schreib') - 0.12, 'ende3');
split('lau_haare', Wt('n01', 'die') - 0.12, 'lau_unten'); split('panik', Wt('s01', 'Zieh') - 0.1, 'panik2'); split('nie_lachen', Wt('n06', 'hat') - 0.12, 'nie2'); split('ende3', Wt('n07', 'Die') - 0.12, 'ende4');
const TITLE = 'DER BLAUTOPF', CTA = ['A oder B? Mehrheit entscheidet', 'A: GERETTET · B: GESTOHLEN'];

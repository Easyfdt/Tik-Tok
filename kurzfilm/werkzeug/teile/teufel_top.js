// Kurzfilm 19 „Die Teufelsmauer“ bauen: node kurzfilm/build_teufelsmauer.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), m00/m01 (Mila), d00 (Teufel), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.18, PAGE = 'teufelsmauer.html', ASSETS = 'teufelsmauer';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'land_weit', 0], ['n01', 'e', 'teufel_baut2', 0], ['m00', 'mila', 'mila_selfie', 0], ['n02a', 'e', 'mila_weg', 0], ['n03', 'e', 'grat_dunkel', 0.3], ['n02b', 'e', 'stein_auf_stein', 0.5],
  ['n04', 'e', 'luecke_zu', 0.3], ['m01', 'mila', 'mila_ruft', 0.3], ['n05', 'e', 'luecke_stimme', 0.2], ['d00', 'teufel', 'stimme', 0.5], ['n06', 'e', 'mila_denkt', 0.3], ['n07', 'e', 'druecken', 0.6], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n08', EARLY = 0.2;
for (const [id, who] of CLIPS) { const o = path.join(WORK, `t_${id}.wav`); if (!fs.existsSync(o)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(WORK, id + '.mp3'), '-af', who === 'e' ? `atempo=${TEMPO}` : who === 'teufel' ? 'asetrate=36162,aresample=44100,atempo=1.22' : 'anull', '-ar', '44100', o]); }
const lines = CLIPS.map(([id, who, shot, extra]) => { const f = path.join(WORK, `t_${id}.wav`); const k = who === 'e' ? TEMPO : 1;
  return { id, who, shot, extra, f, d: dur(f), w: words[id].map(([a, b, c]) => [a, b / k, c / k]) }; });
const speech = lines.reduce((a, l) => a + l.d, 0), extras = lines.slice(0, -1).reduce((a, l) => a + l.extra, 0);
const ci = lines.findIndex(l => l.id === CTA_ID); const gw = lines.slice(0, -1).map((_, i) => i < ci ? EARLY : 1); const GAP = (TOTAL - START - TAIL - speech - extras) / gw.reduce((a, b) => a + b, 0);
let t = START; lines.forEach((l, i) => { l.t0 = t; t += l.d + (i < lines.length - 1 ? GAP * gw[i] + l.extra : 0); });
const L = id => lines.find(l => l.id === id);
const clean = s => s.replace(/[„“"…?.!,':]/g, '');
const Wt = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[1]; };
const WtE = (id, w, n = 1) => { const l = L(id); const x = l.w.filter(q => clean(q[0]).startsWith(w))[n - 1]; if (!x) throw new Error(`Wort ${w} in ${id}`); return l.t0 + x[2]; };
const marks = { grow: Wt('n04', 'Hinter'), close: L('n04').t0 - 0.6, push: Wt('n07', 'Und') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('land_weit', Wt('n00', 'Man') - 0.12, 'streit'); split('streit', Wt('n00', 'Der') - 0.12, 'teufel_baut'); split('teufel_baut', Wt('n00', 'Bis') - 0.12, 'hahn_nah');
split('teufel_baut2', Wt('n01', 'Doch') - 0.12, 'hahn_kraeht'); split('hahn_kraeht', Wt('n01', 'Der') - 0.12, 'korb_faellt'); split('korb_faellt', Wt('n01', 'Vor') - 0.12, 'teufel_wut'); split('teufel_wut', Wt('n01', 'Die') - 0.12, 'luecken_heute');
split('mila_weg', Wt('n02a', 'Sie') - 0.12, 'mila_klettert'); split('mila_klettert', Wt('n02a', 'Oben') - 0.12, 'grat_horcht');
split('grat_dunkel', Wt('n03', 'Folg') - 0.12, 'mila_cta'); split('mila_cta', Wt('n03', 'Denn') - 0.12, 'steine_dunkel');
split('luecke_zu', Wt('n04', 'Hinter') - 0.12, 'mauer_waechst'); split('mauer_waechst', Wt('n04', 'Mila') - 0.12, 'eingemauert'); split('eingemauert', Wt('n04', 'Nur') - 0.12, 'letzte_luecke');
split('mila_denkt', Wt('n06', 'Sie') - 0.12, 'handy_raus'); split('handy_raus', Wt('n06', 'Der') - 0.12, 'akku'); split('akku', Wt('n06', 'Ihr') - 0.12, 'wecker');
split('druecken', Wt('n07', 'Der') - 0.12, 'schwarz'); split('schwarz', Wt('n07', 'Und') - 0.12, 'stein_schiebt'); split('stein_schiebt', Wt('n07', 'Gehalten') - 0.12, 'kralle');
const TITLE = 'DIE TEUFELSMAUER', CTA = ['Wie ersetzt du · den Hahn?', 'DIE BESTE IDEE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST SIEHST DU NICHT, OB SIE FUNKTIONIERT'];

// Kurzfilm 17 „Das Brockengespenst“ bauen: node kurzfilm/build_brocken.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), h00/h01 (Hanna), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.15, PAGE = 'brocken.html', ASSETS = 'brocken';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'brocken_weit', 0], ['n01', 'e', 'hanna_aufstieg', 0], ['h00', 'hanna', 'hanna_nebel', 0.1], ['n02a', 'e', 'schatten_erscheint', 0.3], ['n03', 'e', 'cta_weit', 0.5], ['n02b', 'e', 'hanna_lacht', 0.4],
  ['n04', 'e', 'hand_sinkt', 0.3], ['h01', 'hanna', 'hanna_ruft', 0.3], ['n05', 'e', 'altar', 0.3], ['n06', 'e', 'stock_fels', 0.4], ['n07', 'e', 'ruf', 0.6], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n08', EARLY = 0.3;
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
const marks = { erst: L('n02a').t0, cta: L('n03').t0, hebt: Wt('n02b', 'hob'), sinkt: Wt('n04', 'ließ'), winkt: Wt('n04', 'winkte'), stock: L('n06').t0, leer: Wt('n06', 'Hanna'), zwei: Wt('n07', 'zwei'), dreht: Wt('n07', 'drehte') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('brocken_weit', Wt('n00', 'tanzen') - 0.12, 'hexentanz'); split('hexentanz', Wt('n00', 'Und') - 0.12, 'gespenst0'); split('gespenst0', Wt('n00', 'Die') - 0.12, 'gespenst_name');
split('hanna_aufstieg', Wt('n01', 'Sie') - 0.12, 'hanna_foto'); split('hanna_foto', Wt('n01', 'Dann') - 0.12, 'nebel_kommt');
split('schatten_erscheint', Wt('n02a', 'Mit') - 0.12, 'ring_nah');
split('cta_weit', Wt('n03', 'Folg') - 0.12, 'cta_nah'); split('cta_nah', Wt('n03', 'Denn') - 0.12, 'nebel_figuren');
split('hanna_lacht', Wt('n02b', 'Sie') - 0.12, 'hand_hoch'); split('hand_hoch', Wt('n02b', 'Der') - 0.12, 'schatten_spaet');
split('hand_sinkt', Wt('n04', 'Und') - 0.12, 'schatten_winkt'); split('schatten_winkt', Wt('n04', 'Irgendwo') - 0.12, 'nebel_gesang'); split('nebel_gesang', Wt('n04', 'Und', 2) - 0.12, 'hanna_horcht');
split('altar', Wt('n05', 'Dem') - 0.12, 'hanna_altar'); split('hanna_altar', Wt('n05', 'Rundherum') - 0.12, 'kreis'); split('kreis', Wt('n05', 'Als') - 0.12, 'kreis_tief');
split('stock_fels', Wt('n06', 'Den') - 0.12, 'hanna_stock'); split('hanna_stock', Wt('n06', 'Hanna') - 0.12, 'blick_runter'); split('blick_runter', Wt('n06', 'Ihre') - 0.12, 'hand_leer');
split('ruf', Wt('n07', 'Im') - 0.12, 'zwei_schatten'); split('zwei_schatten', Wt('n07', 'Einer') - 0.12, 'zwei_nah'); split('zwei_nah', Wt('n07', 'Der') - 0.12, 'kopf_dreht');
const TITLE = 'DAS BROCKENGESPENST', CTA = ['A: Weglaufen · B: Umdrehen', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT HANNA MACHT'];

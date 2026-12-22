// Kurzfilm 37 „Kobold Hinzelmann“ bauen: node kurzfilm/build_hinzelmann.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), l00, l01 (Lotta), h00 (Hinzelmann), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.11, PAGE = 'hinzelmann.html', ASSETS = 'hinzelmann';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'burg_weit', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'klasse', 0], ['n03', 'e', 'teller_leer', 0.3], ['l00', 'lot', 'zettel', 0.2],
  ['n04', 'e', 'schrift', 0.3], ['h00', 'hin', 'stimme', 0.3], ['n05', 'e', 'keller_gang', 0.2], ['l01', 'lot', 'lotta_ruft', 0.2], ['n06', 'e', 'hand', 0.3], ['n07', 'e', 'bus', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { weg: Wt('n02', 'Und'), ohr: Wt('n05', 'Dann'), hand: Wt('n06', 'Eine'), zaehne: Wt('n07', 'Angebissen') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('burg_weit', Wt('n00', 'lebte') - 0.12, 'burg_nah'); split('burg_nah', Wt('n00', 'Er') - 0.12, 'name');
split('legende', Wt('n01', 'sang') - 0.12, 'lieder'); split('lieder', Wt('n01', 'bekam') - 0.12, 'teller_alt'); split('teller_alt', Wt('n01', 'Nur') - 0.12, 'zeigte'); split('zeigte', Wt('n01', 'Als') - 0.12, 'kinderhand');
split('klasse', Wt('n02', 'Beim') - 0.12, 'picknick'); split('picknick', Wt('n02', 'Und') - 0.12, 'zurueck'); split('zurueck', Wt('n02', 'war') - 0.12, 'brot_weg');
split('teller_leer', Wt('n03', 'Folg') - 0.12, 'lotta_cta'); split('lotta_cta', Wt('n03', 'Denn') - 0.12, 'zettel_liegt');
split('schrift', Wt('n04', 'Lotta') - 0.12, 'umdrehen'); split('umdrehen', Wt('n04', 'Niemand') - 0.12, 'niemand'); split('niemand', Wt('n04', 'Aber') - 0.12, 'moos');
split('keller_gang', Wt('n05', 'Lotta') - 0.12, 'treppe'); split('treppe', Wt('n05', 'Es') - 0.12, 'gewoelbe'); split('gewoelbe', Wt('n05', 'Dann') - 0.12, 'ohr');
split('hand', Wt('n06', 'Lotta') - 0.12, 'runter'); split('runter', Wt('n06', 'Aber') - 0.12, 'haelt'); split('haelt', Wt('n06', 'Und') - 0.12, 'tiefer');
split('bus', Wt('n07', 'Sie') - 0.12, 'lotta_bus'); split('lotta_bus', Wt('n07', 'Und') - 0.12, 'sitz'); split('sitz', Wt('n07', 'Angebissen') - 0.12, 'zaehne');
split('ende', Wt('n08', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Die') - 0.12, 'ende3');
split('burg_nah', Wt('n00', 'den') - 0.12, 'gast'); split('zettel', Wt('l00', 'Spielst') - 0.12, 'zettel2'); split('moos', Wt('n04', 'drückten') - 0.12, 'fuesse');
split('stimme', Wt('h00', 'Du') - 0.1, 'stimme2'); split('ohr', Wt('n05', 'direkt') - 0.12, 'ohr2');
const TITLE = 'HINZELMANN', CTA = ['Die beste Theorie wird Teil 2', 'FOLG MYSTERY LOST – SONST VERPASST DU, WER NEBEN LOTTA SITZT'];

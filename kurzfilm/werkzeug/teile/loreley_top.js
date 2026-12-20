// Kurzfilm 22 „Die Loreley“ bauen: node kurzfilm/build_loreley.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), l00/l01 (Lukas), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.12, PAGE = 'loreley.html', ASSETS = 'loreley';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'rhein_weit', 0], ['n01', 'e', 'schiffer', 0], ['l00', 'lukas', 'lukas_funk', 0], ['n02', 'e', 'schiff_nacht', 0], ['n03', 'e', 'lukas_blick', 0.3],
  ['n04', 'e', 'fenster', 0.3], ['n05', 'e', 'lukas_starr', 0.3], ['l01', 'lukas', 'lukas_schreit', 0.4], ['n06', 'e', 'frau_steht', 0.4], ['n07', 'e', 'hinter_lukas', 0.6], ['n08', 'e', 'ende', 0],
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
const marks = { echo: Wt('n05', 'Echolot'), sing: Wt('n00', 'Und'), stop: Wt('n06', 'auf'), weg: Wt('n06', 'Und'), drip: Wt('n06', 'tropfte'), stand: Wt('n06', 'Die') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('rhein_weit', Wt('n00', 'Die') - 0.12, 'fels_unten'); split('fels_unten', Wt('n00', 'Man') - 0.12, 'frau_oben'); split('frau_oben', Wt('n00', 'Sie') - 0.12, 'kamm'); split('kamm', Wt('n00', 'Und') - 0.12, 'singt');
split('schiffer', Wt('n01', 'Nicht') - 0.12, 'boot_fels'); split('boot_fels', Wt('n01', 'Und') - 0.12, 'boot_sinkt'); split('boot_sinkt', Wt('n01', 'An') - 0.12, 'rhein_heute');
split('schiff_nacht', Wt('n02', 'Der') - 0.12, 'kapitaen'); split('kapitaen', Wt('n02', 'Lukas', 2) - 0.12, 'steuer'); split('steuer', Wt('n02', 'Und') - 0.12, 'fels_kommt');
split('lukas_blick', Wt('n03', 'Folg') - 0.12, 'lukas_cta'); split('lukas_cta', Wt('n03', 'Denn') - 0.12, 'fels_nacht');
split('fenster', Wt('n04', 'Lukas') - 0.12, 'lukas_hebt'); split('lukas_hebt', Wt('n04', 'Oben') - 0.12, 'frau_fels'); split('frau_fels', Wt('n04', 'Ihr') - 0.12, 'haar_gold'); split('haar_gold', Wt('n04', 'Und') - 0.12, 'kaemmt');
split('lukas_starr', Wt('n05', 'Das') - 0.12, 'funk'); split('funk', Wt('n05', 'Das', 2) - 0.12, 'echolot'); split('echolot', Wt('n05', 'Unter') - 0.12, 'unterwasser');
split('frau_steht', Wt('n06', 'Und') - 0.12, 'fels_leer'); split('fels_leer', Wt('n06', 'Auf') - 0.12, 'deck_tropf');
split('hinter_lukas', Wt('n07', 'Auf') - 0.12, 'pfuetze'); split('pfuetze', Wt('n07', 'Und') - 0.12, 'bug_fels');
const TITLE = 'DIE LORELEY', CTA = ['Wer ist sie · wirklich?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST VERPASST DU DIE AUFLÖSUNG'];

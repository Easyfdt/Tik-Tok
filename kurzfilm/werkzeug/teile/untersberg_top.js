// Kurzfilm 31 „Der Untersberg“ bauen: node kurzfilm/build_untersberg.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), l00, l01 (Lena), m00 (Mandl), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.15, PAGE = 'untersberg.html', ASSETS = 'untersberg';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'berg_weit', 0], ['n01', 'e', 'holzfaeller', 0], ['n02', 'e', 'lena_steig', 0], ['n03', 'e', 'lena_blick', 0.3], ['l00', 'lena', 'lena_fragt', 0.2],
  ['n04', 'e', 'zeigt', 0.3], ['n05', 'e', 'halle', 0.3], ['m00', 'mandl', 'mandl_spricht', 0.3], ['n06', 'e', 'umdrehen', 0.2], ['l01', 'lena', 'lena_schnee', 0.3], ['n07', 'e', 'handy', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { door: Wt('n04', 'Und') - 0.12, close: Wt('n07', 'Hinter') - 0.12, snow: Wt('n06', 'Draußen') - 0.12, knock: Wt('n07', 'klopfte') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('berg_weit', Wt('n00', 'Man') - 0.12, 'kaiser'); split('kaiser', Wt('n00', 'Und') - 0.12, 'zeit');
split('holzfaeller', Wt('n01', 'Als') - 0.12, 'jahr'); split('jahr', Wt('n01', 'Und') - 0.12, 'nie_zurueck');
split('lena_steig', Wt('n02', 'Der') - 0.12, 'weg_leer'); split('weg_leer', Wt('n02', 'Nur') - 0.12, 'mandl_oben'); split('mandl_oben', Wt('n02', 'Und') - 0.12, 'mandl_sieht');
split('lena_blick', Wt('n03', 'Folg') - 0.12, 'lena_cta'); split('lena_cta', Wt('n03', 'Denn') - 0.12, 'mandl_nah'); split('mandl_nah', Wt('n03', 'kommt') - 0.12, 'berg_dunkel');
split('mandl_spricht', Wt('m00', 'Und') - 0.12, 'mandl_augen'); split('ende', Wt('n08', 'Und') - 0.12, 'fels_nah'); split('fels_nah', Wt('n08', 'Schreib') - 0.12, 'ende2');
split('zeigt', Wt('n04', 'Und') - 0.12, 'tuer'); split('tuer', Wt('n04', 'Drinnen') - 0.12, 'kerzen');
split('halle', Wt('n05', 'Und') - 0.12, 'sitzende'); split('sitzende', Wt('n05', 'Mit') - 0.12, 'staub');
split('umdrehen', Wt('n06', 'Sie') - 0.12, 'rennt'); split('rennt', Wt('n06', 'Draußen') - 0.12, 'schnee');
split('handy', Wt('n07', 'Der') - 0.12, 'datum'); split('datum', Wt('n07', 'Hinter') - 0.12, 'fels_zu'); split('fels_zu', Wt('n07', 'Und') - 0.12, 'klopfen');
const TITLE = 'DER UNTERSBERG', CTA = ['Wie lange · war Lena im Berg?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST'];

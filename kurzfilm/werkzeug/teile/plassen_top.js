// Kurzfilm 18 „Die Weiße Frau“ bauen: node kurzfilm/build_plassenburg.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00c…n08 (Erzähler, n03 = Folgen-Aufruf), g00 (Gerd), w00 (Weiße Frau), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.15, PAGE = 'plassenburg.html', ASSETS = 'plassenburg';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'burg_berg', 0], ['n01', 'e', 'gaenge', 0], ['g00', 'gerd', 'gerd_rundgang', 0.1], ['n02a', 'e', 'hof_schnee', 0], ['n03', 'e', 'turm_unten', 0.5], ['n02b', 'e', 'spur_ende', 0.5],
  ['n04', 'e', 'turm_treppe', 0.3], ['w00', 'frau', 'frau_stimme', 0.4], ['n05', 'e', 'tuer_zu', 0.4], ['n06', 'e', 'frau_zeigt', 0.4], ['n07', 'e', 'licht_aus', 0.6], ['n08', 'e', 'ende', 0],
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
const marks = { aus0: Wt('n04', 'zählte'), alle: L('n06').t0, dreht: Wt('n05', 'drehte'), zeigt: Wt('n06', 'hob'), gerdaus: Wt('n07', 'ging') + 0.2 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('burg_berg', Wt('n00', 'Gräfin') - 0.12, 'kuni'); split('kuni', Wt('n00', 'Sie') - 0.12, 'albrecht'); split('albrecht', Wt('n00', 'Sie', 2) - 0.12, 'kinder');
split('gaenge', Wt('n01', 'Und') - 0.12, 'frau_fern'); split('frau_fern', Wt('n01', 'Gerd') - 0.12, 'gerd_tor'); split('gerd_tor', Wt('n01', 'Er') - 0.12, 'gerd_nah'); split('gerd_nah', Wt('n01', 'Bis') - 0.12, 'burg_nacht');
split('hof_schnee', Wt('n02a', 'Bis') - 0.12, 'spur'); split('spur', Wt('n02a', 'Kleine') - 0.12, 'fuss_nah'); split('fuss_nah', Wt('n02a', 'Sie') - 0.12, 'spur_turm');
split('turm_unten', Wt('n03', 'Folg') - 0.12, 'gerd_cta'); split('gerd_cta', Wt('n03', 'Denn') - 0.12, 'turm_fenster');
split('turm_treppe', Wt('n04', 'Oben') - 0.12, 'frau_fenster'); split('frau_fenster', Wt('n04', 'Weißes') - 0.12, 'frau_nah'); split('frau_nah', Wt('n04', 'Sie') - 0.12, 'stadt'); split('stadt', Wt('n04', 'Jedes') - 0.12, 'lichter_aus');
split('tuer_zu', Wt('n05', 'Die') - 0.12, 'frau_dreht'); split('frau_dreht', Wt('n05', 'Unter') - 0.12, 'schleier'); split('schleier', Wt('n05', 'Und') - 0.12, 'gerd_angst');
split('frau_zeigt', Wt('n06', 'Auf') - 0.12, 'fenster_licht'); split('fenster_licht', Wt('n06', 'Gerd') - 0.12, 'gerd_erkennt'); split('gerd_erkennt', Wt('n06', 'Dort') - 0.12, 'frau_wartet');
split('licht_aus', Wt('n07', 'Und') - 0.12, 'treppe_unten'); split('treppe_unten', Wt('n07', 'Und', 2) - 0.12, 'gerd_ende');
const TITLE = 'DIE WEISSE FRAU', CTA = ['Würdest du · nach Hause gehen?', 'TEIL 2: DIE WEISSE FRAU – FOLG, AUF DER FYP FINDEST DU SIE NICHT WIEDER'];

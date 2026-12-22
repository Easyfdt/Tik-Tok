// Kurzfilm 32 „König Goldemar“ bauen: node kurzfilm/build_goldemar.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), e00, e01 (Emre), g00 (Goldemar), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.2, PAGE = 'goldemar.html', ASSETS = 'goldemar';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'ruine_weit', 0], ['n01', 'e', 'tisch', 0], ['n02', 'e', 'emre_rad', 0], ['n03', 'e', 'emre_blick', 0.3], ['e00', 'emre', 'emre_ruft', 0.2],
  ['n04', 'e', 'niemand', 0.3], ['g00', 'gold', 'fuesse', 0.3], ['n05', 'e', 'emre_springt', 0.2], ['e01', 'emre', 'emre_bitte', 0.2], ['n06', 'e', 'emre_rennt', 0.3], ['n07', 'e', 'flur', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { hand: Wt('n06', 'Doch') - 0.12 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('ruine_weit', Wt('n00', 'Man') - 0.12, 'ruine_mauer'); split('ruine_mauer', Wt('n00', 'König') - 0.12, 'gast');
split('tisch', Wt('n01', 'Er', 2) - 0.12, 'harfe'); split('harfe', Wt('n01', 'Er', 3) - 0.12, 'geheimnis'); split('geheimnis', Wt('n01', 'Bis') - 0.12, 'junge'); split('junge', Wt('n01', 'um') - 0.12, 'mehlspuren'); split('mehlspuren', Wt('n01', 'Am') - 0.12, 'kueche_leer');
split('emre_rad', Wt('n02', 'Er') - 0.12, 'emre_sitzt'); split('emre_sitzt', Wt('n02', 'Aber') - 0.12, 'dunkel'); split('dunkel', Wt('n02', 'Und') - 0.12, 'musik');
split('emre_blick', Wt('n03', 'Folg') - 0.12, 'emre_cta'); split('emre_cta', Wt('n03', 'Denn') - 0.12, 'ruine_fenster');
split('niemand', Wt('n04', 'Aber') - 0.12, 'staub'); split('staub', Wt('n04', 'Und') - 0.12, 'spuren'); split('spuren', Wt('n04', 'Direkt') - 0.12, 'spuren_nah');
split('emre_springt', Wt('n05', 'Die') - 0.12, 'spuren_stehen'); split('spuren_stehen', Wt('n05', 'Und') - 0.12, 'atem');
split('emre_rennt', Wt('n06', 'Hinter') - 0.12, 'harfe_hinten'); split('harfe_hinten', Wt('n06', 'Doch') - 0.12, 'sattel'); split('sattel', Wt('n06', 'Und') - 0.12, 'hand');
split('flur', Wt('n07', 'Er') - 0.12, 'abschliessen'); split('abschliessen', Wt('n07', 'Und') - 0.12, 'rieseln'); split('rieseln', Wt('n07', 'Und', 2) - 0.12, 'schritte_tuer');
split('ende', Wt('n08', 'Oder') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Die', 2) - 0.12, 'ende3');
split('ruine_mauer', Wt('n00', 'den') - 0.12, 'ruine_tor'); split('ruine_fenster', Wt('n03', 'ist') - 0.12, 'fenster_nah'); split('staub', Wt('n04', 'Wie') - 0.12, 'staub_nah');
split('fuesse', Wt('g00', 'Du') - 0.1, 'emre_hoert'); split('atem', Wt('n05', 'Einen') - 0.12, 'atem_nah');
const TITLE = 'KÖNIG GOLDEMAR', CTA = ['A: Tür aufmachen · B: Mehl streuen', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT EMRE MACHT'];

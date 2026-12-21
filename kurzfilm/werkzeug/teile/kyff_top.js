// Kurzfilm 26 „Der Kyffhäuser“ bauen: node kurzfilm/build_kyff.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), t00 (Tobias), s00 (Kaiser), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.25, PAGE = 'kyff.html', ASSETS = 'kyffhaeuser';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'berg_weit', 0], ['n01', 'e', 'kaiser_wacht', 0], ['t00', 'tobias', 'tobias_ruft', 0], ['n02', 'e', 'tobias_weg', 0], ['n03', 'e', 'tobias_blick', 0.3],
  ['n04', 'e', 'spalt', 0.3], ['n05', 'e', 'kaiser', 0.2], ['s00', 'kaiser', 'kaiser_fragt', 0.4], ['n06', 'e', 'augen', 0.3], ['n07', 'e', 'draussen', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { legend: Wt('n00', 'Man'), legend2: L('n01').t0 + L('n01').d + 0.3, wach: L('s00').t0 - 0.4, hand: Wt('n07', 'legte'), grow: Wt('n07', 'bewegte'), uhr: Wt('n06', 'Uhr'), halle: Wt('n04', 'Dann'), gang: L('n04').t0, zwerg: Wt('n02', 'Und'), seite: Wt('n06', 'trat') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('berg_weit', Wt('n00', 'Man') - 0.12, 'halle_tief'); split('halle_tief', Wt('n00', 'Und') - 0.12, 'bart_tisch');
split('kaiser_wacht', Wt('n01', 'Dann') - 0.12, 'zwerg_raus'); split('zwerg_raus', Wt('n01', 'Und') - 0.12, 'raben'); split('raben', Wt('n01', 'Wenn') - 0.12, 'kaiser_schlaeft'); split('kaiser_schlaeft', Wt('n01', 'Doch') - 0.12, 'bart_rund');
split('tobias_weg', Wt('n02', 'Aber') - 0.12, 'himmel_leer'); split('himmel_leer', Wt('n02', 'Und') - 0.12, 'zwerg_felsen');
split('tobias_blick', Wt('n03', 'Folg') - 0.12, 'tobias_cta'); split('tobias_cta', Wt('n03', 'Denn') - 0.12, 'zwerg_dreht');
split('spalt', Wt('n04', 'Der', 2) - 0.12, 'gang'); split('gang', Wt('n04', 'Dann') - 0.12, 'halle'); split('halle', Wt('n04', 'Und') - 0.12, 'tisch');
split('kaiser', Wt('n05', 'Sein') - 0.12, 'kopf_arme'); split('kopf_arme', Wt('n05', 'Sein', 2) - 0.12, 'bart'); split('bart', Wt('n05', 'Einmal') - 0.12, 'bart_runde');
split('augen', Wt('n06', 'Er') - 0.12, 'tobias_starr'); split('tobias_starr', Wt('n06', 'Der', 2) - 0.12, 'zwerg_seite'); split('zwerg_seite', Wt('n06', 'Und') - 0.12, 'uhr');
split('draussen', Wt('n07', 'Der') - 0.12, 'hand_tisch'); split('hand_tisch', Wt('n07', 'Und') - 0.12, 'bart_waechst'); split('bart_waechst', Wt('n07', 'Das') - 0.12, 'bart_ende');
const TITLE = 'DER KYFFHÄUSER', CTA = ['A: Lügen · B: Wahrheit sagen', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT TOBIAS MACHT'];

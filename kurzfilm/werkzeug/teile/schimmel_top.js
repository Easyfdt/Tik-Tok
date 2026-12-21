// Kurzfilm 27 „Der Schimmelreiter“ bauen: node kurzfilm/build_schimmel.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), m00, m01 (Merle), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.2, PAGE = 'schimmel.html', ASSETS = 'schimmelreiter';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'deich_weit', 0], ['n01', 'e', 'reiter_legende', 0], ['m00', 'merle', 'merle_fenster', 0], ['n02', 'e', 'haus_aussen', 0], ['n03', 'e', 'merle_tuer', 0.3],
  ['n04', 'e', 'licht', 0.3], ['n05', 'e', 'rauschen', 0.2], ['m01', 'merle', 'merle_bitte', 0.3], ['n06', 'e', 'reiter_dreht', 0.3], ['n07', 'e', 'deichbauer', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { lg0: Wt('n00', 'Von') - 0.12, lg1: L('n00').t0 + L('n00').d + 0.3, db0: Wt('n07', 'Man') - 0.2, db1: Wt('n07', 'Merle') - 0.12, licht: Wt('n02', 'Und') - 0.12, halt: Wt('n04', 'hielt'), dreh: L('n06').t0 - 0.2, arm: Wt('n06', 'hob'), wasser: Wt('n05', 'Rauschen'), davon: Wt('n07', 'Und') - 0.12, stiefel: Wt('n07', 'Die') - 0.12, tuer: Wt('n08', 'Würdest') - 0.3 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('deich_weit', Wt('n00', 'Von') - 0.12, 'hauke'); split('hauke', Wt('n00', 'In', 2) - 0.12, 'flut_bruch'); split('flut_bruch', Wt('n00', 'Und') - 0.12, 'sturz');
split('reiter_legende', Wt('n01', 'Ein') - 0.12, 'schimmel_nah'); split('schimmel_nah', Wt('n01', 'Wer') - 0.12, 'deich_sturm'); split('deich_sturm', Wt('n01', 'Und') - 0.12, 'reiter_weg');
split('haus_aussen', Wt('n02', 'Draußen') - 0.12, 'sturm_fenster'); split('sturm_fenster', Wt('n02', 'Der') - 0.12, 'stube_dunkel'); split('stube_dunkel', Wt('n02', 'Und') - 0.12, 'licht_deich');
split('merle_tuer', Wt('n03', 'Folg') - 0.12, 'merle_cta'); split('merle_cta', Wt('n03', 'Denn') - 0.12, 'tuer_spalt');
split('licht', Wt('n04', 'Ein') - 0.12, 'schimmel_glow'); split('schimmel_glow', Wt('n04', 'Darauf') - 0.12, 'mantel'); split('mantel', Wt('n04', 'Er') - 0.12, 'ritt'); split('ritt', Wt('n04', 'Und') - 0.12, 'hielt');
split('rauschen', Wt('n05', 'Wasser') - 0.12, 'wasser_durch'); split('wasser_durch', Wt('n05', 'Irgendwo') - 0.12, 'sicker');
split('reiter_dreht', Wt('n06', 'Er') - 0.12, 'reiter_blick'); split('reiter_blick', Wt('n06', 'Zu') - 0.12, 'merle_blick'); split('merle_blick', Wt('n06', 'Dann') - 0.12, 'arm'); split('arm', Wt('n06', 'Genau') - 0.12, 'stelle');
split('deichbauer', Wt('n07', 'Merle') - 0.12, 'merle_dreht'); split('merle_dreht', Wt('n07', 'Die') - 0.12, 'stiefel_weg'); split('stiefel_weg', Wt('n07', 'Und') - 0.12, 'schimmel_davon'); split('schimmel_davon', Wt('n07', 'Zum') - 0.12, 'bruch');
const TITLE = 'DER SCHIMMELREITER', CTA = ['Würdest du · rausgehen?', 'TEIL 2: DER SCHIMMELREITER – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

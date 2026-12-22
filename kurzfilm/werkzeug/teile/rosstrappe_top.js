// Kurzfilm 30 „Die Rosstrappe“ bauen: node kurzfilm/build_rosstrappe.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), d00, d01 (Daniel), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.27, PAGE = 'rosstrappe.html', ASSETS = 'rosstrappe';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'bodetal_weit', 0], ['n01', 'e', 'sprung', 0], ['n02', 'e', 'daniel_oben', 0], ['n03', 'e', 'daniel_blick', 0.3], ['d00', 'daniel', 'daniel_ruft', 0.2],
  ['n04', 'e', 'zoom', 0.3], ['n05', 'e', 'kamera_runter', 0.3], ['d01', 'daniel', 'daniel_ruhig', 0.4], ['n06', 'e', 'hund_weg', 0.3], ['n07', 'e', 'display', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { lg1: L('n01').t0 + L('n01').d + 0.3, gone: Wt('n05', 'Unten') - 0.12, breath: Wt('n05', 'Und') - 0.12, path: L('n06').t0 - 0.2, rise: Wt('n07', 'Und') - 0.12, leap: Wt('n01', 'Ihr'), fall: Wt('n01', 'Bodo') - 0.12 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('bodetal_weit', Wt('n00', 'Die') - 0.12, 'rosstrappe_fels'); split('rosstrappe_fels', Wt('n00', 'Man') - 0.12, 'flucht'); split('flucht', Wt('n00', 'Auf') - 0.12, 'pferd'); split('pferd', Wt('n00', 'Bis') - 0.12, 'abgrund');
split('sprung', Wt('n01', 'So') - 0.12, 'huf'); split('huf', Wt('n01', 'Bodo') - 0.12, 'bodo_faellt'); split('bodo_faellt', Wt('n01', 'Und') - 0.12, 'krone_faellt'); split('krone_faellt', Wt('n01', 'Seitdem') - 0.12, 'fluss_legende'); split('fluss_legende', Wt('n01', 'Als') - 0.12, 'hund_legende');
split('daniel_oben', Wt('n02', 'Er') - 0.12, 'gegenueber'); split('gegenueber', Wt('n02', 'Aber') - 0.12, 'schlucht'); split('schlucht', Wt('n02', 'Golden') - 0.12, 'gold');
split('daniel_blick', Wt('n03', 'Folg') - 0.12, 'daniel_cta'); split('daniel_cta', Wt('n03', 'Denn') - 0.12, 'krone_glanz');
split('zoom', Wt('n04', 'Eine') - 0.12, 'sucher_krone'); split('sucher_krone', Wt('n04', 'Und') - 0.12, 'sucher_hund'); split('sucher_hund', Wt('n04', 'Er') - 0.12, 'hund_blick'); split('hund_blick', Wt('n04', 'Zu') - 0.12, 'hund_augen');
split('kamera_runter', Wt('n05', 'Unten') - 0.12, 'stein_leer'); split('stein_leer', Wt('n05', 'Und') - 0.12, 'daniel_hoert');
split('hund_weg', Wt('n06', 'Dem') - 0.12, 'weg_zurueck'); split('weg_zurueck', Wt('n06', 'Er') - 0.12, 'hund_still'); split('hund_still', Wt('n06', 'Und') - 0.12, 'abgrund_hinten');
split('display', Wt('n07', 'Auf') - 0.12, 'foto'); split('foto', Wt('n07', 'Sie') - 0.12, 'foto_fels'); split('foto_fels', Wt('n07', 'Direkt') - 0.12, 'fuesse_krone'); split('fuesse_krone', Wt('n07', 'Und') - 0.12, 'hund_steht');
const TITLE = 'DIE ROSSTRAPPE', CTA = ['Würdest du · vorbeigehen?', 'TEIL 2: DIE ROSSTRAPPE – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

// Kurzfilm 28 „Vineta“ bauen: node kurzfilm/build_vineta.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), c00, c01 (Nils), s00 (Händler), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.28, PAGE = 'vineta.html', ASSETS = 'vineta';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'vineta_alt', 0], ['n01', 'e', 'glocken_grund', 0], ['n02', 'e', 'strand_nacht', 0], ['n03', 'e', 'meer_glatt', 0.3], ['c00', 'nils', 'nils_ruft', 0.2],
  ['n04', 'e', 'daecher', 0.3], ['n05', 'e', 'haendler', 0.2], ['s00', 'alt', 'haendler_spricht', 0.3], ['n06', 'e', 'taschen', 0.2], ['c01', 'nils', 'nils_panik', 0.2], ['n07', 'e', 'wasser_steigt', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { lg1: L('n01').t0 + L('n01').d + 0.3, under0: L('n01').t0 - 0.2, under1: Wt('n01', 'Und') - 0.12, rise0: Wt('n04', 'Zuerst') - 0.3, rise1: Wt('n04', 'Und'), sink0: Wt('n07', 'Die') - 0.2, sink1: Wt('n07', 'Der') + 1.5, grab: Wt('n07', 'griff'), fast: Wt('n06', 'Und') - 0.12, hand: Wt('n05', 'hielt') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('vineta_alt', Wt('n00', 'Sie') - 0.12, 'kinder_taler'); split('kinder_taler', Wt('n00', 'Und') - 0.12, 'hochmut'); split('hochmut', Wt('n00', 'In') - 0.12, 'sturmflut');
split('glocken_grund', Wt('n01', 'Und') - 0.12, 'aufstieg_alt'); split('aufstieg_alt', Wt('n01', 'Wer') - 0.12, 'muenze_hand'); split('muenze_hand', Wt('n01', 'Wer', 2) - 0.12, 'nimmt_mit');
split('strand_nacht', Wt('n02', 'Das') - 0.12, 'meer_spiegel'); split('meer_spiegel', Wt('n02', 'Kein') - 0.12, 'nils_fuesse'); split('nils_fuesse', Wt('n02', 'Ganz') - 0.12, 'nils_lauscht'); split('nils_lauscht', Wt('n02', 'Von') - 0.12, 'draussen');
split('meer_glatt', Wt('n03', 'Folg') - 0.12, 'nils_cta'); split('nils_cta', Wt('n03', 'Denn') - 0.12, 'glocke_unter');
split('daecher', Wt('n04', 'Dann') - 0.12, 'tuerme'); split('tuerme', Wt('n04', 'Eine') - 0.12, 'stadt_steigt'); split('stadt_steigt', Wt('n04', 'Und') - 0.12, 'marktstand'); split('marktstand', Wt('n04', 'Mit') - 0.12, 'haendler_blick');
split('haendler', Wt('n05', 'Auf') - 0.12, 'tuch'); split('tuch', Wt('n05', 'Er') - 0.12, 'schiebt'); split('schiebt', Wt('n05', 'Und') - 0.12, 'hand_auf');
split('taschen', Wt('n06', 'Handy') - 0.12, 'handy'); split('handy', Wt('n06', 'Der') - 0.12, 'wartet'); split('wartet', Wt('n06', 'Und') - 0.12, 'glocke_schnell');
split('wasser_steigt', Wt('n07', 'Die') - 0.12, 'stadt_sinkt'); split('stadt_sinkt', Wt('n07', 'Erst') - 0.12, 'tuerme_sinken'); split('tuerme_sinken', Wt('n07', 'Der') - 0.12, 'griff'); split('griff', Wt('n07', 'Seine') - 0.12, 'hand_kalt'); split('hand_kalt', Wt('n07', 'Und') - 0.12, 'nicht_los');
const TITLE = 'VINETA', CTA = ['Was hätte Nils · tun sollen?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST VERPASST DU DIE AUFLÖSUNG'];

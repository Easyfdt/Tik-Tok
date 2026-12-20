// Kurzfilm 24 „Der Mäuseturm“ bauen: node kurzfilm/build_maeuse.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), j00/j01 (Jana), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.22, PAGE = 'maeuse.html', ASSETS = 'maeuseturm';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'turm_weit', 0], ['n01', 'e', 'scheune_alt', 0], ['j00', 'jana', 'jana_tuer', 0], ['n02', 'e', 'haus_ufer', 0], ['n03', 'e', 'jana_blick', 0.3],
  ['n04', 'e', 'tuer_offen', 0.3], ['n05', 'e', 'turm_licht', 0.2], ['j01', 'jana', 'jana_ruft', 0.4], ['n06', 'e', 'kueche', 0.3], ['n07', 'e', 'wasser_stimme', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { licht: Wt('n05', 'Licht'), dreh: Wt('n05', 'drehten'), kratz: Wt('n02', 'kratzte'), auf: L('n04').t0 - 0.4, dosen: Wt('n06', 'fielen'), still: Wt('n07', 'Dann'), schnauze: Wt('n07', 'schob'), pfeif: Wt('n04', 'Pfeifen'), maeuse: Wt('n04', 'Unten'), lauter: Wt('n06', 'Das'), abend: Wt('n02', 'Am') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('turm_weit', Wt('n00', 'Der') - 0.12, 'turm_nah'); split('turm_nah', Wt('n00', 'Man') - 0.12, 'hatto'); split('hatto', Wt('n00', 'In', 2) - 0.12, 'korn'); split('korn', Wt('n00', 'Und') - 0.12, 'arme');
split('scheune_alt', Wt('n01', 'Und') - 0.12, 'brand'); split('brand', Wt('n01', 'Hatto') - 0.12, 'hatto_sagt'); split('hatto_sagt', Wt('n01', 'Dann') - 0.12, 'maeuse_kommen'); split('maeuse_kommen', Wt('n01', 'Er') - 0.12, 'turm_flucht'); split('turm_flucht', Wt('n01', 'Und', 2) - 0.12, 'schwimmen');
split('haus_ufer', Wt('n02', 'Am') - 0.12, 'frau_klopft'); split('frau_klopft', Wt('n02', 'Jana', 2) - 0.12, 'jana_innen'); split('jana_innen', Wt('n02', 'Jetzt') - 0.12, 'tuer_kratzt');
split('jana_blick', Wt('n03', 'Folg') - 0.12, 'jana_cta'); split('jana_cta', Wt('n03', 'Denn') - 0.12, 'tuer_nacht');
split('tuer_offen', Wt('n04', 'Nur') - 0.12, 'wand'); split('wand', Wt('n04', 'Unten') - 0.12, 'ufer_maeuse'); split('ufer_maeuse', Wt('n04', 'Und') - 0.12, 'maeuse_turm');
split('turm_licht', Wt('n05', 'Die') - 0.12, 'maeuse_drehen'); split('maeuse_drehen', Wt('n05', 'Und') - 0.12, 'jana_starr');
split('kueche', Wt('n06', 'Die') - 0.12, 'vorrat'); split('vorrat', Wt('n06', 'Viel') - 0.12, 'jana_vorrat'); split('jana_vorrat', Wt('n06', 'Das') - 0.12, 'pfeifen');
split('wasser_stimme', Wt('n07', 'Dann') - 0.12, 'flur_still'); split('flur_still', Wt('n07', 'Und', 2) - 0.12, 'schnauze');
const TITLE = 'DER MÄUSETURM', CTA = ['Würdest du · aufmachen?', 'TEIL 2: DER MÄUSETURM – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

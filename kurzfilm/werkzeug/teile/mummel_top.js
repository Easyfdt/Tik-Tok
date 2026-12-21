// Kurzfilm 25 „Der Mummelsee“ bauen: node kurzfilm/build_mummel.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), f00/f01 (Felix), s00 (Stimme aus dem See), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.31, PAGE = 'mummel.html', ASSETS = 'mummelsee';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'see_weit', 0], ['n01', 'e', 'boot_alt', 0], ['s00', 'stimme', 'grund_stimme', 0], ['n02', 'e', 'felix_steg', 0], ['f00', 'felix', 'felix_grinst', 0], ['n03', 'e', 'felix_blick', 0.3],
  ['n04', 'e', 'seil_laeuft', 0.3], ['n05', 'e', 'seil_spannt', 0.2], ['f01', 'felix', 'felix_schreit', 0.3], ['n06', 'e', 'gestalt_kommt', 0.3], ['n07', 'e', 'maedchen_spricht', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { seil: L('n04').t0, still: Wt('n04', 'Dann'), gestalt: Wt('n04', 'Und'), spann: Wt('n05', 'spannte'), rutsch: Wt('n05', 'Aber'), nah: L('n06').t0, blick: Wt('n06', 'Und'), locker: Wt('n07', 'Dann'), klopf: Wt('n07', 'klopfte'), riss: Wt('n01', 'Dann') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('see_weit', Wt('n00', 'Der') - 0.12, 'see_nah'); split('see_nah', Wt('n00', 'Man') - 0.12, 'grund'); split('grund', Wt('n00', 'Und') - 0.12, 'weiblein'); split('weiblein', Wt('n00', 'Die') - 0.12, 'weiblein_nah');
split('boot_alt', Wt('n01', 'Sie') - 0.12, 'seil_alt'); split('seil_alt', Wt('n01', 'Dann') - 0.12, 'riss'); split('riss', Wt('n01', 'Und') - 0.12, 'wasser_alt');
split('felix_steg', Wt('n02', 'In', 2) - 0.12, 'steg_nacht'); split('steg_nacht', Wt('n02', 'Mit') - 0.12, 'seil_hand');
split('felix_blick', Wt('n03', 'Folg') - 0.12, 'felix_cta'); split('felix_cta', Wt('n03', 'Denn') - 0.12, 'see_dunkel');
split('seil_laeuft', Wt('n04', 'Es') - 0.12, 'seil_tief'); split('seil_tief', Wt('n04', 'Dann') - 0.12, 'see_still'); split('see_still', Wt('n04', 'Und') - 0.12, 'gestalt_fern');
split('seil_spannt', Wt('n05', 'Felix') - 0.12, 'felix_zieht'); split('felix_zieht', Wt('n05', 'Aber') - 0.12, 'steg_rand');
split('gestalt_kommt', Wt('n06', 'Ein') - 0.12, 'maedchen'); split('maedchen', Wt('n06', 'Ihr') - 0.12, 'saum'); split('saum', Wt('n06', 'Und') - 0.12, 'blick_seil');
split('maedchen_spricht', Wt('n07', 'Dann') - 0.12, 'seil_locker'); split('seil_locker', Wt('n07', 'Und') - 0.12, 'unter_steg');
const TITLE = 'DER MUMMELSEE', CTA = ['Was wohnt · auf dem Grund?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST VERPASST DU DIE AUFLÖSUNG'];

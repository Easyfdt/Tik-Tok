// Kurzfilm 23 „Die Wilde Jagd“ bauen: node kurzfilm/build_wildejagd.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), e00/e01 (Elif), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.06, PAGE = 'wildejagd.html', ASSETS = 'wildejagd';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'wald_weit', 0], ['n01', 'e', 'dorf_alt', 0], ['e00', 'elif', 'elif_fahrt', 0], ['n02', 'e', 'auto_wald', 0], ['n03', 'e', 'elif_blick', 0.3],
  ['n04', 'e', 'motor', 0.3], ['n05', 'e', 'anfuehrer', 0.2], ['e01', 'elif', 'elif_fragt', 0.4], ['n06', 'e', 'hand', 0.3], ['n07', 'e', 'stimme', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { aus: WtE('n04', 'aus'), licht: WtE('n04', 'auch'), nebel: Wt('n04', 'Nebel'), reiter: Wt('n04', 'Reiter'), halt: Wt('n05', 'hielt'), dreht: Wt('n05', 'drehte'), hand: Wt('n06', 'hob'), pferd: Wt('n06', 'Ein') - 0.2, tuer: Wt('n07', 'ging'), drums: Wt('n07', 'Trommeln'), barn: Wt('n02', 'Zwischen'), hufe: Wt('n02', 'Dann') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('wald_weit', Wt('n00', 'Wenn') - 0.12, 'schnellerts'); split('schnellerts', Wt('n00', 'Durch') - 0.12, 'heer_luft'); split('heer_luft', Wt('n00', 'Mit') - 0.12, 'trommel');
split('dorf_alt', Wt('n01', 'Man') - 0.12, 'akten'); split('akten', Wt('n01', 'Und') - 0.12, 'weg_steht');
split('auto_wald', Wt('n02', 'Zwischen') - 0.12, 'ruinen_strasse'); split('ruinen_strasse', Wt('n02', 'Das') - 0.12, 'radio'); split('radio', Wt('n02', 'Dann') - 0.12, 'elif_hoch'); split('elif_hoch', Wt('n02', 'Wie') - 0.12, 'dach');
split('elif_blick', Wt('n03', 'Folg') - 0.12, 'elif_cta'); split('elif_cta', Wt('n03', 'Denn') - 0.12, 'heer_himmel');
split('motor', Wt('n04', 'Im') - 0.12, 'wald_still'); split('wald_still', Wt('n04', 'Dann') - 0.12, 'nebel_strasse'); split('nebel_strasse', Wt('n04', 'Und') - 0.12, 'reiter_nebel'); split('reiter_nebel', Wt('n04', 'Ohne') - 0.12, 'reiter_nah');
split('anfuehrer', Wt('n05', 'Er') - 0.12, 'vor_auto'); split('vor_auto', Wt('n05', 'Er', 2) - 0.12, 'kopf_dreht'); split('kopf_dreht', Wt('n05', 'Und') - 0.12, 'elif_starr');
split('hand', Wt('n06', 'Hinter') - 0.12, 'heer_halt'); split('heer_halt', Wt('n06', 'Ein') - 0.12, 'pferd_leer'); split('pferd_leer', Wt('n06', 'Es') - 0.12, 'pferd_wartet');
split('stimme', Wt('n07', 'Die') - 0.12, 'trommeln'); split('trommeln', Wt('n07', 'Und', 2) - 0.12, 'tuer');
const TITLE = 'DIE WILDE JAGD', CTA = ['A: Aussteigen · B: Gas geben', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT ELIF MACHT'];

// Kurzfilm 39 „Die weiße Lilie“ bauen: node kurzfilm/build_lilie.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n07 (Erzähler, n03 = Folgen-Aufruf), a00, a01 (Bruder Anselm), g00 (weißer Mönch), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.9, PAGE = 'lilie.html', ASSETS = 'lilie';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'kloster_weit', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'anselm', 0], ['n03', 'e', 'licht', 0.3], ['a00', 'ans', 'wer_da', 0.3],
  ['n04', 'e', 'kreuzgang', 0.3], ['g00', 'geist', 'moench_spricht', 0.3], ['a01', 'ans', 'anselm_angst', 0.2], ['n05', 'e', 'hand', 0.3], ['n06', 'e', 'morgen', 0.6], ['n07', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n07', EARLY = 0.0;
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
const marks = { abend: Wt('n02', 'Doch'), kerzen: Wt('n03', 'Denn'), letzte: Wt('n04', 'Und'), nahm: Wt('n05', 'Und'), lebt: Wt('n06', 'Er', 2) };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('kloster_weit', Wt('n00', 'erzählt') - 0.12, 'kirche_aussen');
split('legende', Wt('n01', 'lag') - 0.12, 'lilie_alt'); split('lilie_alt', Wt('n01', 'Niemand') - 0.12, 'niemand');
split('anselm', Wt('n02', 'Jeden') - 0.12, 'abschliessen'); split('abschliessen', Wt('n02', 'Doch') - 0.12, 'gestuehl'); split('gestuehl', Wt('n02', 'Auf') - 0.12, 'lilien'); split('lilien', Wt('n02', 'Außer') - 0.12, 'sein_platz');
split('licht', Wt('n03', 'Folg') - 0.12, 'anselm_cta'); split('anselm_cta', Wt('n03', 'Denn') - 0.12, 'kerzen');
split('kreuzgang', Wt('n04', 'Lautlos') - 0.12, 'prozession'); split('prozession', Wt('n04', 'Ohne') - 0.12, 'kapuzen'); split('kapuzen', Wt('n04', 'Und') - 0.12, 'letzter');
split('hand', Wt('n05', 'Darin') - 0.12, 'lilie_hand'); split('lilie_hand', Wt('n05', 'Und') - 0.12, 'nimmt');
split('morgen', Wt('n06', 'Er') - 0.12, 'sitzt'); split('sitzt', Wt('n06', 'Er', 2) - 0.12, 'lebt'); split('lebt', Wt('n06', 'Aber') - 0.12, 'stumm');
split('ende', Wt('n07', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n07', 'Und') - 0.12, 'ende3');
split('kirche_aussen', Wt('n00', 'von') - 0.12, 'tor'); split('lilie_alt', Wt('n01', 'auf') - 0.12, 'platz_alt'); split('anselm', Wt('n02', 'der') - 0.12, 'anselm2');
split('gestuehl', Wt('n02', 'eine') - 0.12, 'gestuehl2'); split('kerzen', Wt('n03', 'brannten') - 0.12, 'kerzen2'); split('wer_da', Wt('a00', 'Die') - 0.1, 'wer_da2');
split('kreuzgang', Wt('n04', 'zog') - 0.12, 'kreuzgang2'); split('letzter', Wt('n04', 'blieb') - 0.12, 'letzter2'); split('moench_spricht', Wt('g00', 'gewartet') - 0.1, 'moench2');
split('gestuehl', Wt('n02', 'lag') - 0.12, 'gestuehl_b'); split('anselm_angst', Wt('a01', 'Ich', 2) - 0.1, 'anselm_angst2'); split('morgen', Wt('n06', 'fanden') - 0.12, 'morgen2');
split('sitzt', Wt('n06', 'die') - 0.12, 'sitzt2'); split('stumm', Wt('n06', 'kein') - 0.12, 'stumm2');
const TITLE = 'DIE WEISSE LILIE', CTA = ['Würdest du die Lilie annehmen?', 'TEIL 2: DER LEERE PLATZ – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

// Kurzfilm 33 „Der Bergmönch“ bauen: node kurzfilm/build_bergmoench.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), k00, k01 (Katrin), m00 (Bergmönch), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.05, PAGE = 'bergmoench.html', ASSETS = 'bergmoench';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'harz_weit', 0], ['n01', 'e', 'moench_legende', 0], ['n02', 'e', 'fuehrung', 0], ['n03', 'e', 'katrin_blick', 0.3], ['k00', 'kat', 'katrin_ruft', 0.2],
  ['n04', 'e', 'stille', 0.3], ['m00', 'moench', 'moench_spricht', 0.3], ['n05', 'e', 'licht_naeher', 0.2], ['k01', 'kat', 'katrin_bitte', 0.2], ['n06', 'e', 'riese_steht', 0.3], ['n07', 'e', 'schwarz', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { aus: Wt('n04', 'Dann') + 0.35, helm: Wt('n06', 'Ein') - 0.12 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('harz_weit', Wt('n00', 'Und') - 0.12, 'stollen_alt');
split('moench_legende', Wt('n01', 'Den') - 0.12, 'bergmann_hilfe'); split('bergmann_hilfe', Wt('n01', 'Aber') - 0.12, 'bergmann_pfeift'); split('bergmann_pfeift', Wt('n01', 'den') - 0.12, 'stollen_leer');
split('fuehrung', Wt('n02', 'Nach') - 0.12, 'helme'); split('helme', Wt('n02', 'Zwölf') - 0.12, 'ausgang'); split('ausgang', Wt('n02', 'Aber') - 0.12, 'haken_leer');
split('katrin_blick', Wt('n03', 'Folg') - 0.12, 'katrin_cta'); split('katrin_cta', Wt('n03', 'Denn') - 0.12, 'stollen_dunkel');
split('stille', Wt('n04', 'Dann') - 0.12, 'lampe_aus'); split('lampe_aus', Wt('n04', 'Und') - 0.12, 'licht_fern'); split('licht_fern', Wt('n04', 'Viel') - 0.12, 'licht_hoch');
split('licht_naeher', Wt('n05', 'Katrin') - 0.12, 'kutte'); split('kutte', Wt('n05', 'Und') - 0.12, 'stiefel');
split('riese_steht', Wt('n06', 'Er') - 0.12, 'lampe_hoch'); split('lampe_hoch', Wt('n06', 'Und') - 0.12, 'boden_licht'); split('boden_licht', Wt('n06', 'Ein') - 0.12, 'helm_boden');
split('schwarz', Wt('n07', 'Und') - 0.12, 'leer'); split('leer', Wt('n07', 'Und', 2) - 0.12, 'helm_weg'); split('helm_weg', Wt('n07', 'Aber') - 0.12, 'tiefe'); split('tiefe', Wt('n07', 'Ein') - 0.12, 'tiefe2');
split('ende', Wt('n08', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Und') - 0.12, 'ende3');
split('harz_weit', Wt('n00', 'gruben') - 0.12, 'schacht'); split('moench_legende', Wt('n01', 'mit') - 0.12, 'kessel'); split('stollen_dunkel', Wt('n03', 'jemand') - 0.12, 'stollen_tief');
split('katrin_ruft', Wt('k00', 'Die') - 0.1, 'katrin_ruft2'); split('katrin_bitte', Wt('k01', 'Ich') - 0.1, 'bitte_weit');
const TITLE = 'DER BERGMÖNCH', CTA = ['Würdest du weitergehen?', 'TEIL 2: DER JUNGE IM BERG – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

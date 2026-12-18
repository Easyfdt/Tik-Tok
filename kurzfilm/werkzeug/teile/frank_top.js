// Kurzfilm 16 „Burg Frankenstein“ bauen: node kurzfilm/build_frankenstein.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), t00–t02 (Tarek), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.14, PAGE = 'frankenstein.html', ASSETS = 'frankenstein';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'burg_nacht', 0], ['n01', 'e', 'tarek_ruine', 0], ['t00', 'tarek', 'tarek_live', 0.1], ['c00', 'e', 'cta_hof', 0.5], ['n02', 'e', 'chat_hud', 0.3], ['n04', 'e', 'tuer_offen', 0.3],
  ['t01', 'tarek', 'tarek_keller', 0.2], ['n05', 'e', 'tisch_weit', 0.4], ['n06', 'e', 'handy_summt', 0.2], ['t02', 'tarek', 'tarek_frage', 0.2], ['n07', 'e', 'tuch_hand', 0.6], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'c00', LAST = 'n08', EARLY = 0.4;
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
const marks = { chat: Wt('n02', 'Hinter'), ring: L('n07').t0 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('burg_nacht', Wt('n00', 'Johann') - 0.12, 'dippel_labor'); split('dippel_labor', Wt('n00', 'Man') - 0.12, 'friedhof'); split('friedhof', Wt('n00', 'Und') - 0.12, 'turm_licht0');
split('tarek_ruine', Wt('n01', 'Er') - 0.12, 'tarek_handy'); split('tarek_handy', Wt('n01', 'Zehn') - 0.12, 'burghof');
split('chat_hud', Wt('n02', 'Tarek') - 0.12, 'tarek_dreht'); split('tarek_dreht', Wt('n02', 'Oben') - 0.12, 'turm_licht'); split('turm_licht', Wt('n02', 'In') - 0.12, 'turm_oben');
split('cta_hof', Wt('c00', 'Folg') - 0.12, 'cta_nah'); split('cta_nah', Wt('c00', 'Denn') - 0.12, 'turm_dunkel');
split('tuer_offen', Wt('n04', 'Dahinter') - 0.12, 'treppe'); split('treppe', Wt('n04', 'Es') - 0.12, 'keller_weit'); split('keller_weit', Wt('n04', 'Auf') - 0.12, 'regale'); split('regale', Wt('n04', 'Und') - 0.12, 'flasche_nah');
split('tisch_weit', Wt('n05', 'Darauf') - 0.12, 'tuch'); split('tuch', Wt('n05', 'Und') - 0.12, 'tuch_atmet');
split('handy_summt', Wt('n06', 'Aber') - 0.12, 'hud_zuschauer'); split('hud_zuschauer', Wt('n06', 'Und') - 0.12, 'hud_name');
split('tuch_hand', Wt('n07', 'Und') - 0.12, 'ring_nah'); split('ring_nah', Wt('n07', 'Tareks') - 0.12, 'tarek_hand');
const TITLE = 'BURG FRANKENSTEIN', CTA = ['Was hat Dippel · da unten gebaut?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST SIEHST DU NICHT, OB DU RECHT HATTEST'];

// Kurzfilm 40 „Der Klabautermann“ bauen: node kurzfilm/build_klabautermann.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), m00, m01 (Malte), k00 (Klabautermann), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.99, PAGE = 'klabautermann.html', ASSETS = 'klabautermann';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'hafen_weit', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'malte', 0], ['n03', 'e', 'deck', 0.3], ['m00', 'mal', 'hallo', 0.3],
  ['n04', 'e', 'laderaum', 0.3], ['k00', 'kla', 'stimme', 0.3], ['n05', 'e', 'umdrehen', 0.3], ['m01', 'mal', 'malte_angst', 0.3], ['n06', 'e', 'knarren', 0.3], ['n07', 'e', 'morgen', 0.6], ['n08', 'e', 'ende', 0],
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
const marks = { klopfen: Wt('n02', 'Ein'), hinter: Wt('n04', 'Und'), stopp: Wt('n05', 'Und'), knarr: L('n06').t0, leer: Wt('n07', 'Das') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('hafen_weit', Wt('n00', 'von') - 0.12, 'hafen2'); split('hafen2', Wt('n00', 'Dem') - 0.12, 'titel_mann');
split('legende', Wt('n01', 'Solange') - 0.12, 'hammer'); split('hammer', Wt('n01', 'Doch') - 0.12, 'warnung');
split('malte', Wt('n02', 'Mitten') - 0.12, 'nacht'); split('nacht', Wt('n02', 'Ein') - 0.12, 'klopfen'); split('klopfen', Wt('n02', 'Immer') - 0.12, 'takt');
split('deck', Wt('n03', 'Folg') - 0.12, 'malte_cta'); split('malte_cta', Wt('n03', 'Denn') - 0.12, 'leer_deck');
split('hallo', Wt('m00', 'Das') - 0.1, 'hallo2');
split('laderaum', Wt('n04', 'steckten') - 0.12, 'naegel'); split('naegel', Wt('n04', 'Noch') - 0.12, 'warm'); split('warm', Wt('n04', 'Und') - 0.12, 'hinter');
split('stimme', Wt('k00', 'Nicht', 2) - 0.1, 'stimme2');
split('umdrehen', Wt('n05', 'Auf') - 0.12, 'balken'); split('balken', Wt('n05', 'Und') - 0.12, 'hammer_stopp');
split('knarren', Wt('n06', 'Die') - 0.12, 'leinen'); split('leinen', Wt('n06', 'Und') - 0.12, 'still');
split('morgen', Wt('n07', 'Das') - 0.12, 'weg'); split('weg', Wt('n07', 'Und') - 0.12, 'malte_weg'); split('malte_weg', Wt('n07', 'Auf') - 0.12, 'handy'); split('handy', Wt('n07', 'Das', 2) - 0.12, 'video'); split('video', Wt('n07', 'Man') - 0.12, 'video2');
split('ende', Wt('n08', 'Schreib') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Die') - 0.12, 'ende3');
split('warnung', Wt('n01', 'dessen') - 0.12, 'warnung2'); split('leer_deck', Wt('n03', 'außer') - 0.12, 'leer_deck2'); split('hinter', Wt('n04', 'direkt') - 0.12, 'hinter2'); split('hammer_stopp', Wt('n05', 'hörte') - 0.12, 'hammer_stopp2');
split('malte_angst', Wt('m01', 'Wirklich') - 0.1, 'malte_angst2');
const TITLE = 'DER KLABAUTERMANN', CTA = ['Die beste Theorie wird Teil 2', 'FOLG MYSTERY LOST – SONST VERPASST DU, WOHIN DAS SCHIFF FUHR'];

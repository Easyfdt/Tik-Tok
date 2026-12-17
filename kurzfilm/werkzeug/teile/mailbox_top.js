// Kurzfilm 13 „Die dritte Stimme“ bauen: node kurzfilm/build_mailbox.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08, c00 (Folgen-Aufruf), n04b (Erzähler), m00/m01 (Mutter am Telefon), x00 (Vater), z00/z01 (Zählstimme), l00 (Lea), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.97, PAGE = 'mailbox.html', ASSETS = 'mailbox';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'zimmer_weit', 0], ['m00', 'mama', 'handy_ui', 0], ['n01', 'e', 'lea_laechelt', 0], ['x00', 'vater', 'flur_dunkel', 0.2], ['n02', 'e', 'lea_angst', 0.2],
  ['c00', 'e', 'cta_lea', 0], ['m01', 'mama', 'handy_ui2', 0.4], ['n03', 'e', 'handy_over', 0.3], ['z00', 'zahl', 'lea_nah', 0.8], ['n04b', 'e', 'lea_steht', 0.5],
  ['n05', 'e', 'fuesse_stop', 0.4], ['z01', 'zahl', 'lea_nah2', 1.0], ['n06', 'e', 'zimmer_still', 0.8], ['l00', 'lea', 'lea_fragt', 0.9], ['n07', 'e', 'daumen', 0.8], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'c00', LAST = 'n08', EARLY = 0.55; // Pausen vor dem Folgen-Aufruf kürzer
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
const marks = { msg0: L('m00').t0, msg1: L('m01').t0 + L('m01').d, over: L('n03').t0 + 0.2, klopf: WtE('n06', 'es') + 0.05, vib: Wt('n00', 'kam') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('zimmer_weit', Wt('n00', 'Ihre') - 0.12, 'flur_leer'); split('flur_leer', Wt('n00', 'Kurz') - 0.12, 'handy_bett');
split('handy_ui', Wt('m00', 'Ich') - 0.12, 'lea_hoert');
split('lea_laechelt', Wt('n01', 'Doch') - 0.12, 'handy_wave'); split('handy_wave', Wt('n01', 'Immer') - 0.12, 'lea_stirn');
split('lea_angst', Wt('n02', 'Es') - 0.12, 'foto_vater'); split('foto_vater', Wt('n02', 'Und') - 0.12, 'foto_nah');
split('cta_lea', Wt('c00', 'Folg') - 0.12, 'tuer_spalt'); split('tuer_spalt', Wt('c00', 'Denn') - 0.12, 'handy_ui2a'); split('handy_ui2', Wt('m01', 'Egal') - 0.12, 'lea_blick_tuer');
split('handy_over', Wt('n03', 'Und') - 0.12, 'lea_handy'); split('lea_handy', Wt('n03', 'Rückwärts') - 0.12, 'zimmer_dunkel');
split('lea_steht', Wt('n04b', 'Die') - 0.12, 'fuesse'); split('fuesse', Wt('n04b', 'Sie') - 0.12, 'lea_dreht');
split('fuesse_stop', Wt('n05', 'Die') - 0.12, 'lea_front'); split('lea_front', Wt('n05', 'Sie') - 0.12, 'schritt_zurueck');
split('zimmer_still', Wt('n06', 'Nicht') - 0.12, 'handy_nah'); split('handy_nah', Wt('n06', 'Hinter') - 0.12, 'lea_schrank'); split('lea_schrank', Wt('n06', 'Und') - 0.12, 'schrank_nah'); split('schrank_nah', Wt('n06', 'An') - 0.12, 'lea_augen');
split('daumen', Wt('n07', 'Doch') - 0.12, 'handy_over2'); split('handy_over2', Wt('n07', 'Auf') - 0.12, 'handy_live'); split('handy_live', Wt('n07', 'Aus') - 0.12, 'schrank_spalt');
const TITLE = 'DIE DRITTE STIMME', CTA = ['Wer zählt da?', 'DIE BESTE THEORIE WIRD TEIL 2 – FOLG MYSTERY LOST, SONST SIEHST DU NICHT, OB DU RECHT HATTEST'];

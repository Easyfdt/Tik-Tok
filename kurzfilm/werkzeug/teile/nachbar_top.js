// Kurzfilm 15 „Der Nachbar“ bauen: node kurzfilm/build_nachbar.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), b00/b01 (Ben), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.95, PAGE = 'nachbar.html', ASSETS = 'nachbar';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'haus_nacht', 0], ['n01', 'e', 'ben_desk', 0], ['b00', 'ben', 'ben_nah', 0.2], ['n02', 'e', 'ben_beugt', 0.2], ['n03', 'e', 'nacken', 1.0], ['n04', 'e', 'zimmer_still', 2.4],
  ['n05', 'e', 'handy_tisch', 2.8], ['b01', 'ben', 'ben_angst', 1.6], ['n06', 'e', 'nachbar_stop', 1.8], ['n07', 'e', 'ben_scheibe', 2.6], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n08', EARLY = 0.35; // Pausen vor dem Folgen-Aufruf kürzer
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
const marks = { stop: Wt('n06', 'hörte'), hebt: Wt('n06', 'hob'), zeigt: Wt('n06', 'zeigte'), vib: Wt('n05', 'vibrierte') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('haus_nacht', Wt('n00', 'Gegenüber') - 0.12, 'fenster_gegenueber'); split('fenster_gegenueber', Wt('n00', 'Nur') - 0.12, 'regen'); split('regen', Wt('n00', 'Und') - 0.12, 'winken_regen'); split('winken_regen', Wt('n00', 'Immer') - 0.12, 'ben_schaut');
split('ben_desk', Wt('n01', 'Der') - 0.12, 'himmel'); split('himmel', Wt('n01', 'Und') - 0.12, 'nachbar_fenster'); split('nachbar_fenster', Wt('n01', 'Und', 2) - 0.12, 'winken_nah');
split('ben_beugt', Wt('n02', 'Der') - 0.12, 'nachbar_augen'); split('nachbar_augen', Wt('n02', 'Er') - 0.12, 'nachbar_blick'); split('nachbar_blick', Wt('n02', 'Auf') - 0.12, 'stuhl_hinten');
split('nacken', Wt('n03', 'Folg') - 0.12, 'ben_weit'); split('ben_weit', Wt('n03', 'Denn') - 0.12, 'ben_starr');
split('zimmer_still', Wt('n04', 'Doch') - 0.12, 'ben_ohr'); split('ben_ohr', Wt('n04', 'Im') - 0.12, 'ben_atmet');
split('handy_tisch', Wt('n05', 'Eine') - 0.12, 'handy_screen'); split('handy_screen', Wt('n05', 'Dreh') - 0.12, 'handy_text');
split('nachbar_stop', Wt('n06', 'Ganz') - 0.12, 'finger'); split('finger', Wt('n06', 'Und') - 0.12, 'zeigt');
split('ben_scheibe', Wt('n07', 'Und') - 0.12, 'spiegel'); split('spiegel', Wt('n07', 'Und', 2) - 0.12, 'spiegel_nah');
const TITLE = 'DER NACHBAR', CTA = ['Würdest du · dich umdrehen?', 'TEIL 2: DER NACHBAR – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

// Kurzfilm 21 „Der Rattenfänger“ bauen: node kurzfilm/build_hameln.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), s00/s01 (Sabine), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.2, PAGE = 'hameln.html', ASSETS = 'hameln';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'stadt_weit', 0], ['n01', 'e', 'kinder_folgen', 0], ['s00', 'sabine', 'sabine_tuer', 0], ['n02', 'e', 'altstadt_nacht', 0], ['n03', 'e', 'sabine_flur', 0.3],
  ['n04', 'e', 'fenster_offen', 0.3], ['n05', 'e', 'reihe_weit', 0.4], ['s01', 'sabine', 'sabine_ruft', 0.4], ['n06', 'e', 'tim_ruecken', 0.4], ['n07', 'e', 'pfeifer_stimme', 0.6], ['n08', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n08', EARLY = 0.2;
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
const marks = { lips: Wt('n06', 'nahm') + 0.1, stop: WtE('n06', 'auf') + 0.1, go: Wt('n07', 'Die'), walk: Wt('n07', 'Und'), leer: Wt('n02', 'Tims') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('stadt_weit', Wt('n00', 'Im') - 0.12, 'pfeifer_ratten'); split('pfeifer_ratten', Wt('n00', 'Doch') - 0.12, 'buerger'); split('buerger', Wt('n00', 'Am') - 0.12, 'pfeifer_tor'); split('pfeifer_tor', Wt('n00', 'Und') - 0.12, 'floete_nah');
split('kinder_folgen', Wt('n01', 'Hinaus') - 0.12, 'berg'); split('berg', Wt('n01', 'Und') - 0.12, 'berg_leer'); split('berg_leer', Wt('n01', 'In') - 0.12, 'gasse_heute'); split('gasse_heute', Wt('n01', 'Bungelosen') - 0.55, 'schild');
split('altstadt_nacht', Wt('n02', 'Tim') - 0.12, 'tim_schlaf'); split('tim_schlaf', Wt('n02', 'In') - 0.12, 'sabine_hoert'); split('sabine_hoert', Wt('n02', 'Eine') - 0.12, 'fenster_musik'); split('fenster_musik', Wt('n02', 'Tims') - 0.12, 'bett_leer');
split('sabine_flur', Wt('n03', 'Folg') - 0.12, 'sabine_cta'); split('sabine_cta', Wt('n03', 'Denn') - 0.12, 'gasse_dunkel');
split('fenster_offen', Wt('n04', 'Sabine') - 0.12, 'sabine_rennt'); split('sabine_rennt', Wt('n04', 'Die') - 0.12, 'gassen_still'); split('gassen_still', Wt('n04', 'Nur') - 0.12, 'sabine_lauscht'); split('sabine_lauscht', Wt('n04', 'Der') - 0.12, 'gasse_eingang'); split('gasse_eingang', Wt('n04', 'Und') - 0.12, 'kinder_dunkel');
split('reihe_weit', Wt('n05', 'Sie') - 0.12, 'reihe_seite'); split('reihe_seite', Wt('n05', 'Ganz', 2) - 0.12, 'tim_hinten'); split('tim_hinten', Wt('n05', 'Barfuß') - 0.12, 'tim_fuesse'); split('tim_fuesse', Wt('n05', 'Er') - 0.12, 'haende');
split('tim_ruecken', Wt('n06', 'Keines') - 0.12, 'reihe_ruecken'); split('reihe_ruecken', Wt('n06', 'Doch') - 0.12, 'reihe_vorne'); split('reihe_vorne', Wt('n06', 'Er') - 0.12, 'pfeifer'); split('pfeifer', Wt('n06', 'Und') - 0.12, 'stille');
split('pfeifer_stimme', Wt('n07', 'Mit') - 0.12, 'sabine_angst'); split('sabine_angst', Wt('n07', 'Dann') - 0.12, 'floete_wieder'); split('floete_wieder', Wt('n07', 'Die') - 0.12, 'reihe_laeuft'); split('reihe_laeuft', Wt('n07', 'Und') - 0.12, 'fuesse');
const TITLE = 'DER RATTENFÄNGER', CTA = ['Würdest du · hinterhergehen?', 'TEIL 2: DER RATTENFÄNGER – FOLG, AUF DER FYP FINDEST DU IHN NICHT WIEDER'];

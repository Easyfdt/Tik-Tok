// Kurzfilm 14 „Das falsche Stockwerk“ bauen: node kurzfilm/build_aufzug.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n09 (Erzähler, n03 = Folgen-Aufruf), o00/o01 (Nora), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 0.97, PAGE = 'aufzug.html', ASSETS = 'aufzug';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'haus_aussen', 0], ['n01', 'e', 'schacht', 0], ['o00', 'nora', 'nora_nervoes', 0], ['n02', 'e', 'anzeige', 0], ['n03', 'e', 'cta_tuer', 0.3], ['n04', 'e', 'anzeige2', 0.4],
  ['n05', 'e', 'anzeige3', 0.7], ['n06', 'e', 'raum_weit', 0.6], ['o01', 'nora', 'nora_ruft', 0.6], ['n07', 'e', 'raum_leer', 0.9], ['n08', 'e', 'zurueck', 0.9], ['n09', 'e', 'ende', 0],
];
const CTA_ID = 'n03', LAST = 'n09', EARLY = 0.6; // Pausen vor dem Folgen-Aufruf kürzer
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
const marks = { f0: Wt('n02', 'null'), fm1: Wt('n02', 'minus'), fm2: Wt('n04', 'Minus'), fm3: Wt('n04', 'Minus', 2), fm4: Wt('n05', 'Minus'), fm5: L('n09').t0 + 2.0, knopf2: Wt('n01', 'gedrückt'), los: WtE('n01', 'Zwei') + 0.3,
  aus: WtE('n02', 'aus'), stop: WtE('n05', 'hielt'), tuer: Wt('n05', 'Tür'), stuhl: Wt('n07', 'rückte'), zu: WtE('n08', 'Schließen'), weg: L('n09').t0 - 0.2 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('haus_aussen', Wt('n00', 'Ein') - 0.12, 'treppenhaus'); split('treppenhaus', Wt('n00', 'Und') - 0.12, 'knoepfe');
split('schacht', Wt('n01', 'Tiefer') - 0.12, 'schacht_tief'); split('schacht_tief', Wt('n01', 'In') - 0.12, 'kabine_nora'); split('kabine_nora', Wt('n01', 'Sie') - 0.12, 'knopf_zwei');
split('nora_nervoes', Wt('o00', 'Nicht') - 0.12, 'anzeige0');
split('anzeige', Wt('n02', 'Das') - 0.12, 'licht_aus'); split('licht_aus', Wt('n02', 'Nur') - 0.12, 'seile');
split('cta_tuer', Wt('n03', 'Folg') - 0.12, 'kabine_oben'); split('kabine_oben', Wt('n03', 'Denn') - 0.12, 'tisch_teaser');
split('anzeige2', Wt('n04', 'Nora') - 0.12, 'nora_denkt'); split('nora_denkt', Wt('n04', 'Das') - 0.12, 'haus_aussen2');
split('anzeige3', Wt('n05', 'Der') - 0.12, 'nora_halt'); split('nora_halt', Wt('n05', 'Und') - 0.12, 'tuer_auf');
split('raum_weit', Wt('n06', 'Ein', 2) - 0.12, 'tisch'); split('tisch', Wt('n06', 'Auf') - 0.12, 'teller'); split('teller', Wt('n06', 'Darauf') - 0.12, 'karte'); split('karte', Wt('n06', 'Die') - 0.12, 'tinte');
split('raum_leer', Wt('n07', 'Aber') - 0.12, 'stuhl'); split('stuhl', Wt('n07', 'Als') - 0.12, 'nora_stuhl');
split('zurueck', Wt('n08', 'Und') - 0.12, 'knopf_schliessen'); split('knopf_schliessen', Wt('n08', 'Doch') - 0.12, 'kabine_allein');
const TITLE = 'DAS FALSCHE STOCKWERK', CTA = ['A: Aussteigen · B: Drinbleiben', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT NORA MACHT'];

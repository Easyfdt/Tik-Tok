// Kurzfilm 35 „Die Mittagsfrau“ bauen: node kurzfilm/build_mittagsfrau.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), w00, w01 (Wilhelm), f00 (Mittagsfrau), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.1, PAGE = 'mittagsfrau.html', ASSETS = 'mittagsfrau';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'spreewald', 0], ['n01', 'e', 'legende', 0], ['n02', 'e', 'wiese', 0], ['n03', 'e', 'wil_ruecken', 0.3], ['w00', 'wil', 'wil_dreht', 0.2],
  ['n04', 'e', 'frau_steht', 0.3], ['f00', 'mf', 'frau_spricht', 0.3], ['n05', 'e', 'erzaehlt', 0.2], ['w01', 'wil', 'wil_bitte', 0.2], ['n06', 'e', 'sichel', 0.3], ['n07', 'e', 'heim', 0.5], ['n08', 'e', 'ende', 0],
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
const marks = { still: Wt('n02', 'Und'), glocke: Wt('n06', 'Da'), tuer: Wt('n07', 'Seine') };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('spreewald', Wt('n00', 'erzählen') - 0.12, 'fliess'); split('fliess', Wt('n00', 'von') - 0.12, 'feld_weit');
split('legende', Wt('n01', 'Sie') - 0.12, 'sonne'); split('sonne', Wt('n01', 'Und') - 0.12, 'bauer_alt'); split('bauer_alt', Wt('n01', 'Bis') - 0.12, 'kirchturm');
split('wiese', Wt('n02', 'Das') - 0.12, 'dorf'); split('dorf', Wt('n02', 'Nur') - 0.12, 'wil_allein'); split('wil_allein', Wt('n02', 'Und') - 0.12, 'wil_stockt'); split('wil_stockt', Wt('n02', 'Keine') - 0.12, 'gras_still');
split('wil_ruecken', Wt('n03', 'Folg') - 0.12, 'wil_cta'); split('wil_cta', Wt('n03', 'Denn') - 0.12, 'gras_hinter');
split('frau_steht', Wt('n04', 'Ihr') - 0.12, 'tuch'); split('tuch', Wt('n04', 'Und') - 0.12, 'schatten'); split('schatten', Wt('n04', 'Zur') - 0.12, 'sonne2');
split('frau_spricht', Wt('f00', 'Und') - 0.12, 'frau_nah');
split('erzaehlt', Wt('n05', 'Seine') - 0.12, 'wil_heiser'); split('wil_heiser', Wt('n05', 'Und') - 0.12, 'turm_still');
split('sichel', Wt('n06', 'Da') - 0.12, 'glocke'); split('glocke', Wt('n06', 'Und') - 0.12, 'leer'); split('leer', Wt('n06', 'Nur') - 0.12, 'gras_schwarz');
split('heim', Wt('n07', 'Seine') - 0.12, 'tuer'); split('tuer', Wt('n07', 'Sie') - 0.12, 'frau_haus'); split('frau_haus', Wt('n07', 'Und') - 0.12, 'turm_nacht');
split('ende', Wt('n08', 'Ein') - 0.12, 'ende2'); split('ende2', Wt('n08', 'Schreib') - 0.12, 'ende3');
split('erzaehlt', Wt('n05', 'Vom') - 0.12, 'flachs'); split('gras_schwarz', Wt('n06', 'war', 2) - 0.12, 'gras_nah'); split('turm_nacht', Wt('n07', 'niemand') - 0.12, 'seil'); split('ende3', Wt('n08', 'Die') - 0.12, 'ende4');
const TITLE = 'DIE MITTAGSFRAU', CTA = ['A oder B? Mehrheit entscheidet', 'A: EIN MENSCH · B: DIE MITTAGSFRAU'];

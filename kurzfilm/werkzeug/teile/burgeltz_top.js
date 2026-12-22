// Kurzfilm 29 „Burg Eltz“ bauen: node kurzfilm/build_burgeltz.js <arbeitsordner> [--preview] [--at t1,t2] [--workers N] [--audio]
// Arbeitsordner: n00…n08 (Erzähler, n03 = Folgen-Aufruf), c00, c01 (Sophie), a00 (Agnes), words.json. Länge exakt 120 s.
const path = require('path'), fs = require('fs'), http = require('http'), { execFileSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const WORK = path.resolve(process.argv[2]);
const PREVIEW = process.argv.includes('--preview');
const wi = process.argv.indexOf('--workers'); const N = wi > 0 ? +process.argv[wi + 1] : 4;
const FPS = 30, TOTAL = 120.0, FLASH = 1.4, START = 1.55, TAIL = 0.5, TEMPO = 1.2, PAGE = 'burgeltz.html', ASSETS = 'burgeltz';
const sh = (c, a) => execFileSync(c, a, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();
const dur = f => +sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

// ---------- Zeitachse ----------
const words = JSON.parse(fs.readFileSync(path.join(WORK, 'words.json'), 'utf8'));
// [Datei, Sprecher, Shot, Extra-Pause danach]
const CLIPS = [
  ['n00', 'e', 'eltz_weit', 0], ['n01', 'e', 'kampf', 0], ['n02', 'e', 'sophie_weg', 0], ['n03', 'e', 'sophie_blick', 0.3], ['c00', 'sophie', 'sophie_ruft', 0.2],
  ['n04', 'e', 'bruecke', 0.3], ['n05', 'e', 'gestalt_still', 0.2], ['a00', 'agnes', 'agnes_spricht', 0.3], ['n06', 'e', 'kopf', 0.2], ['c01', 'sophie', 'sophie_bitte', 0.2], ['n07', 'e', 'hand_hebt', 0.4], ['n08', 'e', 'ende', 0],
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
const marks = { lg1: L('n01').t0 + L('n01').d + 0.3, appear: Wt('n04', 'Dann') - 0.12, behind: Wt('n06', 'Aber') - 0.12, hand0: L('n07').t0, visor: Wt('n07', 'Zum'), stop: Wt('n07', 'Hinter') - 0.12, step0: Wt('n04', 'Metall') - 0.12 };
const shots = [{ name: 'flash', t0: 0, t1: FLASH }];
lines.forEach((l, i) => {
  const s0 = i === 0 ? FLASH : (lines[i - 1].t0 + lines[i - 1].d + l.t0) / 2;
  const last = shots[shots.length - 1];
  if (last.name === l.shot) return;
  last.t1 = s0; shots.push({ name: l.shot, t0: s0, t1: TOTAL + 1 });
});
const split = (name, at, next) => { const i = shots.findIndex(s => s.name === name); const s = shots[i]; if (!(at > s.t0 && at < s.t1)) throw new Error('split ' + next); shots.splice(i + 1, 0, { name: next, t0: at, t1: s.t1 }); s.t1 = at; };
split('eltz_weit', Wt('n00', 'Seit') - 0.12, 'jahre'); split('jahre', Wt('n00', 'Man') - 0.12, 'agnes_tochter'); split('agnes_tochter', Wt('n00', 'Als') - 0.12, 'ritter'); split('ritter', Wt('n00', 'zog') - 0.12, 'ruestung_an');
split('kampf', Wt('n01', 'Seitdem') - 0.12, 'nachts_gang'); split('nachts_gang', Wt('n01', 'In') - 0.12, 'volle_ruestung'); split('volle_ruestung', Wt('n01', 'Und') - 0.12, 'bewacht');
split('sophie_weg', Wt('n02', 'Es') - 0.12, 'dunkel'); split('dunkel', Wt('n02', 'Nebel') - 0.12, 'nebel_tal'); split('nebel_tal', Wt('n02', 'Und') - 0.12, 'burg_auf'); split('burg_auf', Wt('n02', 'In') - 0.12, 'fenster');
split('sophie_blick', Wt('n03', 'Folg') - 0.12, 'sophie_cta'); split('sophie_cta', Wt('n03', 'Denn') - 0.12, 'bruecke_leer');
split('bruecke', Wt('n04', 'Metall') - 0.12, 'metall'); split('metall', Wt('n04', 'Schritt') - 0.12, 'schritt'); split('schritt', Wt('n04', 'Dann') - 0.12, 'gestalt'); split('gestalt', Wt('n04', 'Klein') - 0.12, 'klein'); split('klein', Wt('n04', 'Das') - 0.12, 'visier'); split('visier', Wt('n04', 'Ein') - 0.12, 'schwert');
split('gestalt_still', Wt('n05', 'Nur') - 0.12, 'schlitze'); split('schlitze', Wt('n05', 'Als') - 0.12, 'kein_gesicht');
split('kopf', Wt('n06', 'Sie') - 0.12, 'rueckwaerts'); split('rueckwaerts', Wt('n06', 'Aber') - 0.12, 'hinter'); split('hinter', Wt('n06', 'Langsam') - 0.12, 'langsam');
split('hand_hebt', Wt('n07', 'Zum') - 0.12, 'zum_visier'); split('zum_visier', Wt('n07', 'Und') - 0.12, 'sophie_versteht'); split('sophie_versteht', Wt('n07', 'Hinter') - 0.12, 'schritte_stop'); split('schritte_stop', Wt('n07', 'Ganz') - 0.12, 'ganz_nah');
const TITLE = 'BURG ELTZ', CTA = ['A: Wegrennen · B: Ins Visier schauen', 'FOLG MYSTERY LOST – SONST VERPASST DU, WAS EURE WAHL MIT SOPHIE MACHT'];

// Untertitel: max. 4 Wörter, mit Wortzeiten
const subs = [];
lines.forEach(l => {
  if (l.id === LAST) return;
  const ws = l.w.filter(w => !/^[.…?]+$/.test(w[0].replace(/[^.…?\w]/g, '')) && w[0] !== '…');
  let cur = [];
  const flush = () => { if (cur.length) { subs.push([l.t0 + cur[0][1], 0, cur.map(w => [w[0].replace(/…/g, ''), l.t0 + w[1]]), l.who !== 'e']); cur = []; } };
  ws.forEach(w => { cur.push(w); if (/[.!?…,:]$/.test(w[0]) || cur.length >= 4) flush(); });
  flush();
});
subs.forEach((s, k) => { s[1] = k + 1 < subs.length ? Math.min(subs[k + 1][0], s[0] + 4) : TOTAL; });
lines.forEach(l => { const last = subs.filter(s => s[0] >= l.t0 - 0.01 && s[0] < l.t0 + l.d).pop(); if (last) last[1] = Math.min(last[1], l.t0 + l.d + 0.3); });
const tl = { duration: TOTAL, shots, subs, marks, title: [FLASH + 0.1, Math.min(L('n00').t0 + L('n00').d + 0.1, FLASH + 5.0), TITLE], cta: [L(LAST).t0 + 0.05, CTA[0], CTA[1]],
  follow: [Wt(CTA_ID, 'Folg') - 0.15, L(CTA_ID).t0 + L(CTA_ID).d + 0.6, 'DAMIT DU TEIL 2 NICHT VERPASST'] };
fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl, null, 1));
console.log(`Länge ${TOTAL} s, Pause ${GAP.toFixed(2)} s, Folg bei ${tl.follow[0].toFixed(1)} s, ${shots.length} Shots, ${subs.length} Untertitel`);
shots.forEach(s => console.log(`  ${s.name.padEnd(15)} ${s.t0.toFixed(2)}–${Math.min(s.t1, TOTAL).toFixed(2)}  (${(Math.min(s.t1, TOTAL) - s.t0).toFixed(1)} s)`));
console.log('  Marken', Object.entries(marks).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' '));
// ---------- Ton: gemeinsame Bausteine ----------
const SFXP = n => path.join(ROOT, 'echo/assets/sfx', n + '.mp3'), LSFX = n => path.join(ROOT, 'laut/assets/sfx', n + '.mp3'), OWN = n => path.join(__dirname, 'assets', ASSETS, n + '.mp3'), L2 = n => path.join(__dirname, 'assets/laecheln', n + '.mp3');
function mixer(VF, seed) {
  const S = n => shots.find(s => s.name === n);
  const inputs = [], chains = []; let k = 0;
  const add = (file, filt, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); const lab = `s${k}`; chains.push(`[${k}:a]${filt}[${lab}]`); k++; return `[${lab}]`; };
  const ms = x => Math.round(x * 1000);
  const AF = 'aformat=sample_rates=44100:channel_layouts=stereo';
  const at = x => `adelay=${ms(Math.max(0, x))}|${ms(Math.max(0, x))}`;
  const pitch = r => `asetrate=${Math.round(44100 * r)},aresample=44100`;
  const bed = (file, a, b, v, extra = '') => add(file, `${AF}${extra},atrim=0:${b - a},afade=in:d=0.4,afade=out:st=${Math.max(0, b - a - 0.4)}:d=0.4,volume=${v},${at(a)}`, true);
  const one = (file, x, v, extra = '') => add(file, `${AF}${extra},volume=${v},${at(x)}`);
  const vo = lines.map(l => add(l.f, `${AF},${VF[l.who] || ''}${at(l.t0)}`));
  const fx = [], hz = [];
  hz.push(add(L2('drone'), `${AF},lowpass=f=400,atrim=0:${TOTAL},afade=in:d=1,volume='0.4+0.4*t/${TOTAL}':eval=frame`, true));
  const sting = (x, v = 0.9) => hz.push(add(L2('stinger'), `${AF},volume=${v},${at(x)}`));
  const hit = (x, r = 0.8, v = 0.9) => hz.push(add(LSFX('hit'), `${AF},${pitch(r)},atrim=0:2.2,afade=out:st=1.2:d=1,volume=${v},${at(x)}`));
  const riser = (x, d, v = 0.45) => hz.push(add(SFXP('riser'), `${AF},atrim=0:${d},afade=in:d=${Math.min(1, d / 2)},afade=out:st=${d - 0.3}:d=0.3,volume=${v},${at(x - d)}`));
  const heart = (a, b, v = 0.4) => hz.push(add(SFXP('heartbeat'), `${AF},atrim=0:${b - a},afade=out:st=${b - a - 0.6}:d=0.6,volume=${v},${at(a)}`, true));
  const finish = () => {
    hz.push(add(SFXP('riser'), `${AF},atrim=0:6,afade=in:d=3,volume=0.5,${at(TOTAL - 6)}`));
    execFileSync('python3', [path.join(__dirname, 'grusel_musik.py'), String(TOTAL), String(seed), path.join(WORK, 'musik.wav')]);
    const mus = add(path.join(WORK, 'musik.wav'), `${AF},volume=0.65`);
    chains.push(`${vo.join('')}amix=inputs=${vo.length}:normalize=0,apad=whole_dur=${TOTAL},asplit=4[v1][v2][v3][v4]`);
    chains.push(`${fx.join('')}amix=inputs=${fx.length}:normalize=0[fxr]`);
    chains.push(`[fxr][v2]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[fxd]`);
    chains.push(`${hz.join('')}amix=inputs=${hz.length}:normalize=0[hzr]`);
    chains.push(`[hzr][v4]sidechaincompress=threshold=0.04:ratio=4:attack=10:release=350[hzd]`);
    chains.push(`${mus}[v3]sidechaincompress=threshold=0.05:ratio=3:attack=20:release=400[md]`);
    chains.push(`[v1][fxd][hzd][md]amix=inputs=4:normalize=0,apad=whole_dur=${TOTAL},atrim=0:${TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[a]`);
    const script = path.join(WORK, 'mix.txt'); fs.writeFileSync(script, chains.join(';\n'));
    fs.writeFileSync(path.join(WORK, 'mix_args.json'), JSON.stringify(inputs));
    execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex_script', script, '-map', '[a]', '-t', String(TOTAL), '-ar', '44100', path.join(WORK, 'audio.wav')], { stdio: 'inherit' });
  };
  return { S, add, AF, at, pitch, bed, one, fx, hz, sting, hit, riser, heart, finish };
}

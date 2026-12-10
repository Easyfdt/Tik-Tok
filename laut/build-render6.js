// ECHO – baut eine komplette Folge: Stimmen (Piper TTS) -> Timeline -> 3D-Render -> Sounddesign -> MP4
// Nutzung: node echo/build.js 1            (Folge 1)
//          node echo/build.js 1 --preview  (nur Stimmen + Vorschaubilder)
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
const { execFileSync, spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const nr = parseInt(process.argv[2] || '1', 10);
const preview = process.argv.includes('--preview');
const clipArg = process.argv.indexOf('--clip'); const CLIP = clipArg > 0 ? { start: +process.argv[clipArg + 1], dur: +process.argv[clipArg + 2] } : null;
const id = String(nr).padStart(2, '0');
const SERIE = process.env.SERIE || 'echo';
const ep = JSON.parse(fs.readFileSync(path.join(ROOT, SERIE, 'folgen', `${id}.json`), 'utf8'));
const FPS = ep.look2 ? 30 : 24;
const WORK = path.join(ROOT, 'out', `${SERIE}-${id}`); fs.mkdirSync(WORK, { recursive: true });
const sh = (cmd, args, opt = {}) => execFileSync(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: 1 << 26, ...opt });

// ---------- 1. Stimmen ----------
const VOICE_DIR = path.join(os.homedir(), '.cache', 'echo-voices');
const VOICES = { unten: 'de-kerstin-low', mira: 'de-kerstin-low', viktor: 'de-thorsten-low', clara: 'de-kerstin-low', thomas: 'de-thorsten-low', sabine: 'de-kerstin-low', leon: 'de-pavoque-low', mara: 'de-kerstin-low', finn: 'de-kerstin-low', finn2: 'de-kerstin-low', unbekannt: 'de-thorsten-low', marta: 'de-kerstin-low', jonas: 'de-pavoque-low', ben: 'de-pavoque-low', tim: 'de-kerstin-low', mia: 'de-kerstin-low', lara: 'de-kerstin-low', larakind: 'de-kerstin-low', sechster: 'de-thorsten-low', wirt: 'de-thorsten-low', jakob: 'de-pavoque-low', erz: 'de-thorsten-low', uhrmacher: 'de-thorsten-low', lena: 'de-kerstin-low', maedchen: 'de-kerstin-low', altmats: 'de-thorsten-low', stimme: 'de-thorsten-low', mats: 'de-pavoque-low', leo: 'de-kerstin-low', arthur: 'de-thorsten-low', jonas4: 'de-pavoque-low', talia: 'de-kerstin-low', elias: 'de-pavoque-low', lena4: 'de-kerstin-low', jonasvo: 'de-pavoque-low' };
function ensureVoices() {
  try { sh('python3', ['-c', 'import piper']); } catch { sh('pip', ['install', '-q', 'piper-tts']); }
  for (const v of new Set(Object.values(VOICES))) {
    const onnx = path.join(VOICE_DIR, v, `${v}.onnx`);
    if (fs.existsSync(onnx)) continue;
    fs.mkdirSync(path.join(VOICE_DIR, v), { recursive: true });
    const tgz = path.join(VOICE_DIR, `${v}.tgz`);
    sh('curl', ['-sSfL', '-o', tgz, `https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-${v}.tar.gz`]);
    sh('tar', ['xzf', tgz, '-C', path.join(VOICE_DIR, v)]); fs.unlinkSync(tgz);
  }
}
// Stimmfarbe pro Figur (ffmpeg-Filter, Ausgabe 44,1 kHz Stereo)
const VOICE_FX = {
  erz: 'aresample=44100,highpass=f=70,equalizer=f=180:t=q:w=1:g=3,aecho=0.8:0.6:45:0.12,volume=1.25',
  lena: 'aresample=44100,highpass=f=120,equalizer=f=3000:t=q:w=1:g=2,aecho=0.8:0.5:30:0.1,volume=1.2',
  mats: 'aresample=44100,highpass=f=90,aecho=0.8:0.5:30:0.1,volume=1.2',
  uhrmacher: 'asetrate=16000*0.8,aresample=44100,atempo=1.12,lowpass=f=5000,aecho=0.8:0.85:70|140:0.35|0.22,volume=1.6',
  radio: 'aresample=44100,highpass=f=400,lowpass=f=3000,acrusher=bits=10:mix=0.35,aecho=0.6:0.4:20:0.2,volume=1.6',
};
// Nachbearbeitung für ElevenLabs-Aufnahmen (schon 44,1 kHz, nur Raum/Charakter)
const CLEAN = 'aresample=44100' + (process.env.VOICE_TEMPO ? `,atempo=${process.env.VOICE_TEMPO}` : '') + (process.env.VOICE_CLEAR === '1' ? ',highpass=f=80,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=150:makeup=2' : '');
const EL_FX = { // saubere Stimmen: kein Hall, keine Tonhöhen-Verschiebung
  erz: CLEAN, lena: CLEAN, maedchen: CLEAN, altmats: CLEAN, stimme: CLEAN, mats: CLEAN, jakob: CLEAN,
  uhrmacher: CLEAN, jonas: CLEAN, mia: CLEAN, ben: CLEAN, lara: CLEAN, tim: CLEAN, larakind: CLEAN, wirt: CLEAN, leo: CLEAN, arthur: CLEAN, thomas: CLEAN, sabine: CLEAN, leon: CLEAN, mara: CLEAN, finn2: CLEAN, unbekannt: CLEAN, finn: CLEAN, marta: CLEAN, viktor: CLEAN, clara: CLEAN,
  sechster: 'asetrate=44100*0.82,aresample=44100,atempo=1.1,lowpass=f=4200,aecho=0.8:0.8:60|120:0.3|0.2,volume=1.5',
  radio: 'aresample=44100',
};
if (process.env.SERIE === 'stille') for (const w of ['jonas4', 'talia', 'elias', 'lena4', 'jonasvo', 'erz', 'unten', 'mira']) EL_FX[w] = 'aresample=44100,highpass=f=95,equalizer=f=250:t=q:w=1.2:g=-2.5,equalizer=f=3400:t=q:w=1.3:g=2.5,treble=g=2:f=7000';
const SPEED = { erz: 1.12, lena: 1.0, mats: 0.98, uhrmacher: 1.1 };
// Echte Mundformen (Viseme, Lippenschluss bei M/B/P, Blinzeln, Emotion) mit lipsync.py aus dem 3d-animator-Skill
const LIPSYNC = [path.join(ROOT, 'tools', 'lipsync.py'), '/home/user/claude/.claude/skills/3d-animator/scripts/lipsync.py'].find(f => fs.existsSync(f));
function faceCurves(file, line, k) {
  if (!LIPSYNC) return null;
  const out = path.join(WORK, `face${k}.json`);
  try { sh('python3', [LIPSYNC, '--audio', file, '--text', `${line.tone || ''} ${line.say || line.text}`.trim(), '--lang', 'de', '--whisper', 'none', '--out', out]); }
  catch (e) { if (!fs.existsSync(out)) { console.warn('lipsync fehlgeschlagen', k); return null; } }
  const d = JSON.parse(fs.readFileSync(out, 'utf8')), c = d.curves, lead = d.lead_in || 0, fps = d.fps || 60;
  const avg = (a, b) => (c[a] || []).map((v, i) => (v + ((c[b] || [])[i] || 0)) / 2);
  const src = { jaw: c.jawOpen, close: c.mouthClose, funnel: c.mouthFunnel, pucker: c.mouthPucker, stretch: avg('mouthStretchLeft', 'mouthStretchRight'),
    smile: avg('mouthSmileLeft', 'mouthSmileRight'), frown: avg('mouthFrownLeft', 'mouthFrownRight'), blink: avg('eyeBlinkLeft', 'eyeBlinkRight'),
    browUp: c.browInnerUp, browDown: avg('browDownLeft', 'browDownRight'), wide: avg('eyeWideLeft', 'eyeWideRight') };
  const n = Math.ceil(d.duration * FPS), res = {};
  for (const [key, arr] of Object.entries(src)) { if (!arr) continue; res[key] = []; for (let j = 0; j < n; j++) { const i = Math.min(arr.length - 1, Math.round((j / FPS + lead) * fps)); res[key].push(+(arr[i] || 0).toFixed(3)); } }
  return res;
}
// Lautstärke-Hüllkurve pro Videobild (0..1) für die Lippenbewegung
function envelope(f) {
  const raw = sh('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', '9600', '-f', 's16le', '-']);
  const per = 9600 / FPS, n = Math.floor(raw.length / 2 / per), env = [];
  for (let i = 0; i < n; i++) { let sum = 0; for (let j = 0; j < per; j++) { const v = raw.readInt16LE((i * per + j) * 2) / 32768; sum += v * v; } env.push(Math.sqrt(sum / per)); }
  const mx = Math.max(...env, 1e-4); return env.map((v, i) => +Math.min(1, (0.6 * v + 0.4 * (env[i - 1] || 0)) / mx * 1.3).toFixed(3));
}
function dur(f) { return parseFloat(sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString()); }
// ElevenLabs-Stimmen (API-Key wird vom Netzwerk-Proxy eingesetzt). Fällt bei Fehlern auf Piper zurück.
const EL_MODEL = process.env.ECHO_EL_MODEL || 'eleven_v3';
const EL_VOICES = { thomas: 'NBqeXKdZHweef6y0B67V', sabine: 'tdbqNkYMFJCvhVJZWpBa', leon: 'KJGvwDt0zADAAvDmMQEN', mara: '19XBIXVDTRBpMrO8uObd', finn: 'Fftx7E5hQ0N8c7dfdNpd', finn2: 'Fftx7E5hQ0N8c7dfdNpd', unbekannt: 'vYm4B0DErmDBF04R0grX', marta: 'unl85AAi5i5f2nJ9TD1L', jonas: 'hE5g948a43gbyxPuk4qh', mia: 'Jpm0FNvrnzdW3k4rnWVH', ben: 'KJGvwDt0zADAAvDmMQEN', lara: '60AkIxCFeI9yJsEdAuaf', tim: 'yWJ7hVkexxVG70fCINyw', larakind: 'yWJ7hVkexxVG70fCINyw', sechster: '6t8LORFSPwBBPJsBLSYZ', wirt: '6t8LORFSPwBBPJsBLSYZ', erz: 'DoHz70qrC3ss60PDk9cg', lena: 'h5v6xrdIQqGLrT6nHNdj', maedchen: 'h5v6xrdIQqGLrT6nHNdj', altmats: '6t8LORFSPwBBPJsBLSYZ', stimme: '6t8LORFSPwBBPJsBLSYZ', mats: 'IjnA9kwZJHJ20Fp7Vmy6', jakob: 'IjnA9kwZJHJ20Fp7Vmy6', uhrmacher: '6t8LORFSPwBBPJsBLSYZ', leo: 'yWJ7hVkexxVG70fCINyw', jonas4: 'hE5g948a43gbyxPuk4qh', talia: '60AkIxCFeI9yJsEdAuaf', elias: 'Fftx7E5hQ0N8c7dfdNpd', lena4: 'h5v6xrdIQqGLrT6nHNdj', jonasvo: 'hE5g948a43gbyxPuk4qh', arthur: '6t8LORFSPwBBPJsBLSYZ', viktor: 'w8zzplIG5KnYGXA7aAGK', clara: 'Ny7r2ffG0v2p3DYyFvhb', unten: '19XBIXVDTRBpMrO8uObd', mira: '19XBIXVDTRBpMrO8uObd' };
const EL_CACHE = path.join(ROOT, 'out', 'el-cache'); fs.mkdirSync(EL_CACHE, { recursive: true });
let elOk = process.env.ECHO_TTS !== 'piper', usedEL = 0, usedPiper = 0;
const elKey = (line, text) => require('crypto').createHash('sha1').update((line.model || EL_MODEL) + '|' + EL_VOICES[line.who] + '|' + line.who + '|' + (line.tone || '') + '|' + text).digest('hex').slice(0, 16);
function elevenLabs(line, text) {
  const key = elKey(line, text); const _unused = require('crypto').createHash('sha1').update(EL_MODEL + '|' + EL_VOICES[line.who] + '|' + line.who + '|' + (line.tone || '') + '|' + text).digest('hex').slice(0, 16);
  const mp3 = path.join(EL_CACHE, `${key}.mp3`);
  if (fs.existsSync(mp3)) return mp3; // nie doppelt Credits ausgeben
  const body = JSON.stringify({ text: (line.tone ? line.tone + ' ' : '') + text, model_id: line.model || EL_MODEL, language_code: 'de' });
  const code = sh('curl', ['-sS', '-o', mp3 + '.tmp', '-w', '%{http_code}', '-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${EL_VOICES[line.who]}?output_format=mp3_44100_128`,
    '-H', 'xi-api-key: sk_proxy_injected', '-H', 'Content-Type: application/json', '-d', body]).toString();
  if (code !== '200') { console.warn('ElevenLabs fehlgeschlagen (' + code + '): ' + fs.readFileSync(mp3 + '.tmp', 'utf8').slice(0, 200)); fs.rmSync(mp3 + '.tmp', { force: true }); return null; }
  fs.renameSync(mp3 + '.tmp', mp3); return mp3;
}
function voiceLine(line, k) {
  const raw = path.join(WORK, `v${k}.raw.wav`), fin = path.join(WORK, `v${k}.wav`);
  const text = line.say || line.text; // "say" = Aussprache-Variante (z.B. Zahlen ausgeschrieben)
  // Eigene Aufnahmen haben Vorrang: echo/stimmen/<Folge>/<NN>.mp3 – werden unverändert übernommen
  const own = path.join(__dirname, 'stimmen', id, `${String(k + 1).padStart(2, '0')}.mp3`);
  if (fs.existsSync(own)) { sh('ffmpeg', ['-y', '-v', 'error', '-i', own, '-af', 'aresample=44100', '-ac', '2', fin]); usedEL++; return { file: fin, d: dur(fin) }; }
  let src = elOk ? elevenLabs(line, text) : null;
  if (!src) { elOk = false; usedPiper++;
    const v = VOICES[line.who]; const model = path.join(VOICE_DIR, v, `${v}.onnx`);
    sh('python3', ['-m', 'piper', '-m', model, '-f', raw, '--length-scale', String(SPEED[line.who] || 1), '--noise-scale', '0.6', '--sentence-silence', '0.25'], { input: text });
    src = raw;
  } else usedEL++;
  const fx = src === raw ? (line.radio ? VOICE_FX.radio : (VOICE_FX[line.who] || VOICE_FX.mats)) : (line.radio ? EL_FX.radio : (EL_FX[line.who] || CLEAN));
  sh('ffmpeg', ['-y', '-v', 'error', '-i', src, '-af', `${fx},silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.05`, '-ac', '2', fin]);
  return { file: fin, d: dur(fin) };
}

// ---------- 2. Timeline ----------
function buildTimeline() {
  let t = 0, k = 0; const shots = [], subs = [], voices = [], mouth = [];
  for (const s of ep.shots) {
    const t0 = t; let cur = t + (s.pre ?? 0.45);
    for (const line of s.lines || []) {
      const v = voiceLine(line, k++);
      voices.push({ file: v.file, at: cur, vol: line.vol ?? 1 });
      if (!line.radio) mouth.push({ who: line.who, t0: cur, env: envelope(v.file), face: faceCurves(v.file, line, k - 1) });
      subs.push({ t0: cur, t1: cur + v.d + 0.15, who: line.who, text: line.text, tone: line.tone || '' });
      cur += v.d + (line.gap ?? 0.3);
    }
    const t1 = Math.max(cur + (s.post ?? 0.5), t0 + (s.min ?? 2.2));
    shots.push({ ...s, lines: undefined, t0, t1 });
    t = t1;
  }
  return { serie: SERIE, nr, titel: ep.titel, anzeige: ep.anzeige, serieName: ep.serieName, hud: ep.hud, look2: process.env.LOOK2 === '1' || !!ep.look2, fps: FPS, duration: t, shots, subs, voices, mouth };
}

// ---------- 3. Sounddesign ----------
const SFX = {
  wind: d => `anoisesrc=c=brown:a=0.5:d=${d},lowpass=f=500,tremolo=f=0.2:d=0.6,volume=0.55`,
  rain: d => `anoisesrc=c=pink:a=0.35:d=${d},highpass=f=800,lowpass=f=7000,volume=0.45`,
  radio: d => `anoisesrc=c=white:a=0.25:d=${d},bandpass=f=2500:w=1800,tremolo=f=7:d=0.7,volume=0.22`,
  clock: d => `aevalsrc='0.45*sin(2*PI*2100*t)*exp(-90*mod(t\\,1))+0.3*sin(2*PI*1400*t)*exp(-90*mod(t+0.5\\,1))':d=${d}:s=44100`,
  heartbeat: d => `aevalsrc='0.9*sin(2*PI*48*t)*(exp(-22*mod(t\\,0.85))+0.7*exp(-22*mod(t+0.6\\,0.85)))':d=${d}:s=44100,lowpass=f=160,volume=1.3`,
  drip: d => `aevalsrc='0.35*sin(2*PI*(900+700*exp(-30*mod(t\\,1.7)))*t)*exp(-25*mod(t\\,1.7))':d=${d}:s=44100,aecho=0.8:0.8:120|260:0.4|0.25`,
  hum: d => `aevalsrc='0.18*sin(2*PI*55*t)+0.08*sin(2*PI*110*t)+0.06*sin(2*PI*165*t)*sin(2*PI*0.4*t)':d=${d}:s=44100`,
  steps: d => `anoisesrc=c=brown:a=0.9:d=${d},lowpass=f=350,volume='exp(-28*mod(t\\,0.55))':eval=frame,volume=1.2`,
  crowd: d => `anoisesrc=c=pink:a=0.2:d=${d},bandpass=f=600:w=500,tremolo=f=1.3:d=0.4,volume=0.4`,
  // Einzel-Effekte (am Shot-Anfang, "riser" endet am Shot-Ende)
  thunder: () => `anoisesrc=c=brown:a=1:d=4.5,lowpass=f=170,volume='min(1\\,t*10)*exp(-1.0*t)':eval=frame,volume=2.4`,
  hit: () => `aevalsrc='(sin(2*PI*42*t)+0.7*sin(2*PI*84*t)+0.3*sin(2*PI*63*t))*exp(-1.8*t)':d=3:s=44100,volume=0.9`,
  whoosh: () => `anoisesrc=c=pink:a=0.7:d=1.1,bandpass=f=1200:w=900,volume='sin(PI*t/1.1)':eval=frame,volume=0.8`,
  static: () => `anoisesrc=c=white:a=0.6:d=0.7,highpass=f=1500,volume='exp(-4*t)':eval=frame,volume=0.7`,
  riser: d => `aevalsrc='0.3*sin(2*PI*(80*t+60*t*t))*(t/${d})*(t/${d})+0.15*sin(2*PI*(160*t+120*t*t))*(t/${d})':d=${d}:s=44100`,
};
const ONE_SHOT = new Set(['thunder', 'hit', 'whoosh', 'static', 'riser', 'klopfen']);
// Musik-Teppich: dunkler Drone, der in der zweiten Hälfte anzieht
const musicBed = (D) => `aevalsrc='0.16*sin(2*PI*36.7*t)*(0.7+0.3*sin(2*PI*0.08*t))+0.1*sin(2*PI*55*t+2*sin(2*PI*0.11*t))+0.05*sin(2*PI*82.4*t)*(0.5+0.5*sin(2*PI*0.05*t))+0.04*sin(2*PI*110*t)*min(1\\,t/${D})|0.16*sin(2*PI*36.9*t)*(0.7+0.3*sin(2*PI*0.07*t))+0.1*sin(2*PI*55.3*t+2*sin(2*PI*0.1*t))+0.05*sin(2*PI*82.9*t)*(0.5+0.5*sin(2*PI*0.06*t))+0.04*sin(2*PI*110.4*t)*min(1\\,t/${D})':d=${D}:s=44100:c=stereo`;

// Nur die Original-Stimmen, unbearbeitet, an ihren Zeitpunkten – kein Geräusch, keine Musik, keine Lautheitsanpassung
function mixVoicesOnly(tl) {
  const inputs = [], chains = [];
  tl.voices.forEach((v, i) => { inputs.push('-i', v.file); chains.push(`[${i}:a]adelay=${Math.round(v.at * 1000)}:all=1[v${i}]`); });
  chains.push(`${tl.voices.map((_, i) => `[v${i}]`).join('')}amix=inputs=${tl.voices.length}:normalize=0,apad=whole_dur=${tl.duration.toFixed(2)}[a]`);
  const script = path.join(WORK, 'mix.txt'); fs.writeFileSync(script, chains.join(';\n'));
  const outA = path.join(WORK, 'audio.wav');
  sh('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex_script', script, '-map', '[a]', '-t', tl.duration.toFixed(2), '-ar', '44100', outA]);
  return outA;
}
// Echte Sounds (ElevenLabs, echo/assets/sfx) – Ambiences werden geloopt, Einzel-Effekte einmal abgespielt
const SFX_DIR = path.join(__dirname, 'assets', 'sfx'), THEME = path.join(ROOT, process.env.SERIE || 'echo', 'assets', 'music', 'theme.mp3');
const SFX_VOL = { rain: 0.55, wind: 0.5, forest: 0.6, crowd: 0.45, room: 0.6, radio: 0.4, clock: 0.45, heartbeat: 0.8, drip: 0.6, hum: 0.5, steps: 0.6, crows: 0.6, car: 0.6, thunder: 0.9, hit: 0.85, whoosh: 0.6, static: 0.5, riser: 0.6, klopfen: 1.0 };
function mixAudio(tl) {
  if (process.env.ECHO_SFX !== '1' && process.env.ECHO_MUSIC !== '1') return mixVoicesOnly(tl);
  const inputs = [], chains = [], fx = []; let n = 0;
  const D = tl.duration.toFixed(2);
  const addIn = (file, loop) => { inputs.push(...(loop ? ['-stream_loop', '-1'] : []), '-i', file); return inputs.filter(x => x === '-i').length - 1; };
  for (const s of tl.shots) {
    const d = s.t1 - s.t0;
    for (const name of (s.sfx || []).filter(x => !(process.env.VOICE_CLEAR === '1' && x === 'room'))) {
      const file = path.join(SFX_DIR, `${name}.mp3`), one = ONE_SHOT.has(name) || ['thunder', 'crows', 'car'].includes(name);
      const L = `s${n++}`, vol = SFX_VOL[name] ?? 0.6;
      if (fs.existsSync(file)) {
        const idx = addIn(file, !one); const fd = dur(file);
        const at = name === 'riser' ? Math.max(s.t0, s.t1 - fd) : s.t0;
        const len = one ? fd : d;
        chains.push(`[${idx}:a]aformat=channel_layouts=stereo:sample_rates=44100,atrim=0:${len.toFixed(2)},asetpts=PTS-STARTPTS${one ? '' : `,afade=in:d=0.5,afade=out:st=${Math.max(0, len - 0.5).toFixed(2)}:d=0.5`},volume=${vol},adelay=${Math.round(at * 1000)}:all=1[${L}]`);
      } else if (SFX[name]) {
        const rd = Math.min(4, d).toFixed(2), at = name === 'riser' ? s.t1 - rd : s.t0;
        chains.push(`${name === 'riser' ? SFX.riser(rd) : SFX[name](d.toFixed(2))},aformat=channel_layouts=stereo:sample_rates=44100${one ? '' : `,afade=in:d=0.4,afade=out:st=${Math.max(0, d - 0.4)}:d=0.4`},adelay=${Math.round(at * 1000)}:all=1[${L}]`);
      } else continue;
      fx.push(`[${L}]`);
    }
  }
  const vo = tl.voices.map((v, i) => { const idx = addIn(v.file, false); chains.push(`[${idx}:a]aformat=channel_layouts=stereo:sample_rates=44100,volume=${v.vol},adelay=${Math.round(v.at * 1000)}:all=1[v${i}]`); return `[v${i}]`; });
  // Musik: Titelthema (oder synthetischer Teppich), wird unter der Stimme automatisch leiser
  if (fs.existsSync(THEME)) { const idx = addIn(THEME, true); chains.push(`[${idx}:a]aformat=channel_layouts=stereo:sample_rates=44100,atrim=0:${D},volume=0.3[mraw]`); }
  else chains.push(`${musicBed(D)},volume=0.9[mraw]`);
  chains.push(`${vo.join('')}amix=inputs=${vo.length}:normalize=0,asplit=3[vom][vsc][vsc2]`);
  chains.push(`[mraw][vsc]sidechaincompress=threshold=0.02:ratio=10:attack=60:release=700[mduck]`);
  chains.push(`${fx.join('')}amix=inputs=${fx.length}:normalize=0,volume=0.35[fxraw]`);
  chains.push(`[fxraw][vsc2]sidechaincompress=threshold=0.02:ratio=10:attack=40:release=500[fxm]`);
  chains.push(`[mduck][fxm][vom]amix=inputs=3:normalize=0,apad=whole_dur=${D},atrim=0:${D},afade=out:st=${(tl.duration - 1.5).toFixed(2)}:d=1.5,loudnorm=I=-14:TP=-1.5:LRA=11[a]`);
  const script = path.join(WORK, 'mix.txt'); fs.writeFileSync(script, chains.join(';\n'));
  const outA = path.join(WORK, 'audio.wav');
  sh('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex_script', script, '-map', '[a]', '-t', D, '-ar', '44100', outA]);
  return outA;
}

// ---------- 4. Rendern ----------
async function render(tl, audio) {
  const { chromium } = require('playwright');
  fs.writeFileSync(path.join(WORK, 'timeline.json'), JSON.stringify(tl));
  const server = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise(r => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/echo/engine.html?tl=/out/${SERIE}-${id}/timeline.json`;
  const openPage = async () => {
    const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    page.on('pageerror', e => console.error('[page error]', e));
    await page.goto(url); await page.waitForFunction('window.ready === true', null, { timeout: 180000 });
    if (process.env.ECHO_EVAL) { page.on('console', m => console.log('[con]', m.text())); await page.evaluate(process.env.ECHO_EVAL); }
    return { browser, page };
  };
  const frames = Math.round(tl.duration * FPS);
  if (preview) {
    const { browser, page } = await openPage();
    const ONLY = process.env.ECHO_SHOTS ? process.env.ECHO_SHOTS.split(',').map(Number) : null;
    for (const [i, s] of tl.shots.entries()) {
      if (ONLY && !ONLY.includes(i)) continue;
      const b64 = await page.evaluate(f => window.renderFrame(f), Math.round((process.env.ECHO_PREV_DT ? s.t0 + +process.env.ECHO_PREV_DT : (s.t0 + s.t1) / 2) * FPS));
      fs.writeFileSync(path.join(WORK, `shot${String(i).padStart(2, '0')}.jpg`), Buffer.from(b64, 'base64'));
    }
    await browser.close();
  } else {
    const FR = path.join(WORK, 'frames'); fs.rmSync(FR, { recursive: true, force: true }); fs.mkdirSync(FR, { recursive: true });
    const f0 = CLIP ? Math.round(CLIP.start * FPS) : 0, f1 = CLIP ? f0 + Math.round(CLIP.dur * FPS) : frames;
    const N = Math.max(1, Math.min(+(process.env.ECHO_WORKERS || 3), f1 - f0)), per = Math.ceil((f1 - f0) / N), t0 = Date.now();
    let done = 0;
    await Promise.all([...Array(N)].map(async (_, w) => {
      const { browser, page } = await openPage();
      for (let i = f0 + w * per; i < Math.min(f1, f0 + (w + 1) * per); i++) {
        const b64 = await page.evaluate(f => window.renderFrame(f), i);
        fs.writeFileSync(path.join(FR, `${String(i - f0).padStart(5, '0')}.jpg`), Buffer.from(b64, 'base64'));
        if (++done % 120 === 0) console.log(`Frame ${done}/${f1 - f0} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
      }
      await browser.close();
    }));
    const outFile = path.join(ROOT, 'out', CLIP ? `${SERIE}-folge-${id}-ausschnitt.mp4` : `${SERIE}-folge-${id}.mp4`);
    sh('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(FR, '%05d.jpg'), ...(CLIP ? ['-ss', String(CLIP.start), '-t', String(CLIP.dur)] : []), '-i', audio,
      ...(ep.look2 ? ['-vf', "curves=r='0/0.075 0.5/0.53 1/1':g='0/0.095 0.5/0.54 1/1':b='0/0.15 0.5/0.58 1/1'"] : []), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', outFile]);
    fs.rmSync(FR, { recursive: true, force: true });
    console.log('FERTIG', outFile, `${((Date.now() - t0) / 60000).toFixed(1)} min`);
  }
  server.close();
}

// --lines: listet fehlende Sprechzeilen (für den ElevenLabs-Connector)
if (process.argv.includes('--lines')) {
  const out = [];
  for (const sh of ep.shots) for (const line of sh.lines || []) { const text = line.say || line.text; const file = path.join(EL_CACHE, `${elKey(line, text)}.mp3`);
    if (!fs.existsSync(file)) out.push({ file, model: line.model || EL_MODEL, voice_id: EL_VOICES[line.who], prompt: (line.tone ? line.tone + ' ' : '') + text }); }
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
}
(async () => {
  ensureVoices();
  const tl = buildTimeline();
  console.log(`Folge ${nr} „${ep.titel}“: ${tl.duration.toFixed(1)} s, ${tl.shots.length} Shots – Stimmen: ${usedEL}x ElevenLabs, ${usedPiper}x Piper`);
  const audio = mixAudio(tl);
  if (process.argv.includes('--audio')) { sh('ffmpeg', ['-y', '-v', 'error', '-i', audio, '-b:a', '192k', path.join(ROOT, 'out', `${SERIE}-folge-${id}-ton.mp3`)]); console.log('TON FERTIG'); return; }
  await render(tl, audio);
})().catch(e => { console.error(e.stderr ? e.stderr.toString() : e); process.exit(1); });

// Bruchgrund: Ladenruine „Eisenwaren Krüger" an der Hauptstraße + zerstörte Straße davor
// Innen: z < 0 (Laden 8 x 7 m), Schaufensterfront bei z = 0, Straße z = 0 … 18
import * as THREE from 'three';
import { canvasTex, noise, heightCanvas, heightToNormal, rnd, reseed, rep, softTex } from './tex.js';

export function buildRuin(scene, opts = {}) {
  reseed(9001);
  const G = new THREE.Group(); (opts.parent || scene).add(G);
  const upd = [];
  const mesh = (geo, mat, parent = G, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d, mat, pos, rot, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat, parent, pos, rot);

  // ---------------- Texturen ----------------
  const crackPath = (g, x, y, len, ang, wdt, col) => { g.strokeStyle = col; g.lineCap = 'round'; for (let i = 0; i < len; i++) { const nx = x + Math.cos(ang) * 6, ny = y + Math.sin(ang) * 6; g.lineWidth = Math.max(0.6, wdt * (1 - i / len)); g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; ang += (rnd() - 0.5) * 0.8; if (rnd() < 0.08) crackPath(g, x, y, len * 0.4, ang + (rnd() - 0.5) * 2, wdt * 0.6, col); } };
  // Asphalt: grob, Flicken, Risse, Ölflecken
  const asphH = heightCanvas(1024, 1024, (g, w, h) => { for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.15 + rnd() * 0.3})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } for (let i = 0; i < 16; i++) crackPath(g, rnd() * w, rnd() * h, 50 + rnd() * 70, rnd() * 6.28, 5, 'rgba(0,0,0,0.9)'); });
  const asphN = heightToNormal(asphH, 2.2, [3, 6]);
  const asphC = canvasTex(1024, 1024, (g, w, h) => { noise(g, w, h, 30, '#4a4c50'); for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,72,76' : '38,40,44'},0.55)`; g.fillRect(rnd() * w, rnd() * h, 120 + rnd() * 220, 80 + rnd() * 160); } for (let i = 0; i < 10; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 60); gr.addColorStop(0, 'rgba(20,18,16,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 60, y - 60, 120, 120); } for (let i = 0; i < 16; i++) crackPath(g, rnd() * w, rnd() * h, 50 + rnd() * 70, rnd() * 6.28, 4, 'rgba(14,14,14,0.85)'); for (let i = 0; i < 12; i++) crackPath(g, rnd() * w, rnd() * h, 30, rnd() * 6.28, 6, 'rgba(60,80,40,0.5)'); }, [3, 6]);
  // Putz mit Wasserflecken, abgeplatzten Stellen (Ziegel darunter)
  const plasterC = canvasTex(1024, 1024, (g, w, h) => { noise(g, w, h, 22, '#8a8478'); for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * h * 0.5, gr = g.createLinearGradient(0, y, 0, y + 300 + rnd() * 400); gr.addColorStop(0, 'rgba(50,46,38,0.35)'); gr.addColorStop(1, 'rgba(50,46,38,0)'); g.fillStyle = gr; g.fillRect(x, y, 20 + rnd() * 60, 700); }
    for (let i = 0; i < 4; i++) { const x = rnd() * w, y = rnd() * h, rw = 40 + rnd() * 70, rh = 30 + rnd() * 50; g.save(); g.beginPath(); for (let a = 0; a < 6.28; a += 0.4) { const r = 0.7 + rnd() * 0.3; g.lineTo(x + Math.cos(a) * rw * r, y + Math.sin(a) * rh * r); } g.closePath(); g.clip(); g.fillStyle = '#5e3a2c'; g.fillRect(x - rw, y - rh, rw * 2, rh * 2); g.fillStyle = '#3e2a22'; for (let yy = y - rh; yy < y + rh; yy += 12) g.fillRect(x - rw, yy, rw * 2, 2); for (let yy = y - rh, r = 0; yy < y + rh; yy += 12, r++) for (let xx = x - rw + (r % 2) * 16; xx < x + rw; xx += 32) g.fillRect(xx, yy, 2, 12); g.strokeStyle = 'rgba(200,190,170,0.6)'; g.lineWidth = 3; g.stroke(); g.restore(); }
    for (let i = 0; i < 20; i++) crackPath(g, rnd() * w, rnd() * h, 25 + rnd() * 30, rnd() * 6.28, 2.5, 'rgba(30,26,22,0.7)');
    g.globalAlpha = 0.5; for (let i = 0; i < 14; i++) { const x = rnd() * w, y = h - rnd() * 200, gr = g.createRadialGradient(x, y, 4, x, y, 90); gr.addColorStop(0, 'rgba(50,70,30,0.8)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 90, y - 90, 180, 180); } });
  const plasterH = heightCanvas(512, 512, (g, w, h) => { for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},0.25)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } for (let i = 0; i < 12; i++) crackPath(g, rnd() * w, rnd() * h, 20, rnd() * 6.28, 3, 'rgba(0,0,0,0.8)'); });
  const plasterN = heightToNormal(plasterH, 2, [1, 1]);
  // Holzdielen mit Fugen, Kratzern, Staub
  const woodC = canvasTex(1024, 1024, (g, w, h) => { const pw = 64; for (let x = 0; x < w; x += pw) { const v = 0.75 + rnd() * 0.3; g.fillStyle = `rgb(${Math.round(92 * v)},${Math.round(70 * v)},${Math.round(50 * v)})`; g.fillRect(x, 0, pw, h); g.globalAlpha = 0.25; for (let k = 0; k < 40; k++) { g.strokeStyle = rnd() < 0.5 ? '#3a2a1a' : '#9a7a5a'; g.lineWidth = 1; const yy = rnd() * h; g.beginPath(); g.moveTo(x + 2, yy); g.bezierCurveTo(x + pw * 0.3, yy + 40, x + pw * 0.7, yy - 40, x + pw - 2, yy + rnd() * 60); g.stroke(); } g.globalAlpha = 1; g.fillStyle = '#1a120c'; g.fillRect(x, 0, 3, h); for (let y = rnd() * 400; y < h; y += 380 + rnd() * 300) g.fillRect(x, y, pw, 3); }
    g.globalAlpha = 0.35; for (let i = 0; i < 14; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 10, x, y, 160); gr.addColorStop(0, '#8a8478'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 160, y - 160, 320, 320); } }, [2, 2]);
  const woodH = heightCanvas(512, 512, (g, w, h) => { for (let x = 0; x < w; x += 32) { g.fillStyle = '#000'; g.fillRect(x, 0, 2, h); } for (let i = 0; i < 400; i++) { g.strokeStyle = 'rgba(255,255,255,0.15)'; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y + 30); g.stroke(); } });
  const woodN = heightToNormal(woodH, 2.5, [2, 2]);
  // Rost
  const rustC = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 40, '#6a3a22'); for (let i = 0; i < 60; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 20 + rnd() * 50); gr.addColorStop(0, rnd() < 0.5 ? 'rgba(140,70,30,0.7)' : 'rgba(40,24,16,0.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
  const paintRust = (base) => canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 16, base); for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, r = 10 + rnd() * 50; g.fillStyle = rnd() < 0.6 ? 'rgba(110,56,26,0.85)' : 'rgba(60,32,20,0.8)'; g.beginPath(); for (let a = 0; a < 6.28; a += 0.5) g.lineTo(x + Math.cos(a) * r * (0.6 + rnd() * 0.4), y + Math.sin(a) * r * (0.6 + rnd() * 0.4)); g.fill(); } g.globalAlpha = 0.4; for (let i = 0; i < 30; i++) { const x = rnd() * w; const gr = g.createLinearGradient(0, h * 0.3, 0, h); gr.addColorStop(0, 'rgba(100,50,20,0)'); gr.addColorStop(1, 'rgba(100,50,20,0.8)'); g.fillStyle = gr; g.fillRect(x, h * 0.3, 4 + rnd() * 8, h); } });
  const mossC = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, 40, '#3a4a22'); for (let i = 0; i < 400; i++) { g.fillStyle = rnd() < 0.5 ? '#5a6a30' : '#24301a'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 4, 0, 7); g.fill(); } }, [1, 1]);
  const concreteC = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 24, '#76746e'); for (let i = 0; i < 10; i++) crackPath(g, rnd() * w, rnd() * h, 30, rnd() * 6.28, 3, 'rgba(30,30,30,0.7)'); g.globalAlpha = 0.4; for (let i = 0; i < 10; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 50); gr.addColorStop(0, 'rgba(60,80,40,0.8)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 50, y - 50, 100, 100); } }, [1, 1]);
  // Schrift-Texturen (Schilder klar lesbar)
  const signTex = (w, h, draw) => canvasTex(w, h, draw, [1, 1]);
  const shopSign = signTex(2048, 360, (g, w, h) => { g.fillStyle = '#23384a'; g.fillRect(0, 0, w, h); g.globalAlpha = 0.5; noise(g, w, h, 30, '#23384a'); g.globalAlpha = 1; g.strokeStyle = '#c8b890'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36);
    g.fillStyle = '#e8dcc0'; g.font = 'bold 190px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EISENWAREN KRÜGER', w / 2, h * 0.47); g.font = 'bold 54px "DejaVu Sans", sans-serif'; g.fillStyle = '#c8b890'; g.fillText('WERKZEUG · SCHRAUBEN · HAUSHALT', w / 2, h * 0.84);
    for (let i = 0; i < 30; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createLinearGradient(0, y, 0, y + 200); gr.addColorStop(0, 'rgba(90,50,24,0.6)'); gr.addColorStop(1, 'rgba(90,50,24,0)'); g.fillStyle = gr; g.fillRect(x, y, 6 + rnd() * 10, 200); }
    g.fillStyle = 'rgba(20,16,14,0.85)'; g.beginPath(); g.moveTo(w * 0.78, 0); g.lineTo(w * 0.86, 0); g.lineTo(w * 0.83, h * 0.6); g.lineTo(w * 0.8, h); g.lineTo(w * 0.77, h * 0.4); g.fill(); });
  const sprayTex = signTex(1024, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(170,30,26,0.92)'; g.font = 'bold 150px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(w / 2, h * 0.42); g.rotate(-0.05); g.fillText('SEID LEISE', 0, 0); g.restore(); g.font = 'bold 76px "DejaVu Sans", sans-serif'; g.fillText('SIE HÖREN ALLES', w / 2, h * 0.78); for (let i = 0; i < 24; i++) { const x = 120 + rnd() * (w - 240), y = h * 0.5 + rnd() * 40; g.fillRect(x, y, 4, 30 + rnd() * 60); } });
  const townSign = signTex(1024, 512, (g, w, h) => { g.fillStyle = '#e0c040'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1a1a1a'; g.lineWidth = 22; g.strokeRect(30, 30, w - 60, h - 60); g.fillStyle = '#1a1a1a'; g.font = 'bold 150px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Bruchgrund', w / 2, h * 0.42); g.font = 'bold 60px "DejaVu Sans", sans-serif'; g.fillText('Landkreis Talheim', w / 2, h * 0.74); for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, r = 6 + rnd() * 22; g.fillStyle = rnd() < 0.5 ? 'rgba(120,60,24,0.85)' : 'rgba(60,34,20,0.8)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.strokeStyle = 'rgba(20,16,14,0.9)'; g.lineWidth = 9; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(w * 0.55 + k * 30, h * 0.1); g.quadraticCurveTo(w * 0.62 + k * 30, h * 0.5, w * 0.6 + k * 34, h * 0.95); g.stroke(); } });
  const openSign = signTex(512, 256, (g, w, h) => { g.fillStyle = '#e8e2d4'; g.fillRect(0, 0, w, h); g.fillStyle = '#a02020'; g.font = 'bold 92px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GESCHLOSSEN', w / 2, h / 2); g.globalAlpha = 0.3; noise(g, w, h, 40, '#8a8070'); });
  const stdM = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    asph: stdM({ map: asphC, normalMap: asphN, normalScale: new THREE.Vector2(1, 1), roughness: 0.92 }),
    plaster: stdM({ map: plasterC, normalMap: plasterN, roughness: 0.95 }),
    plasterOut: stdM({ map: rep(plasterC, 2, 1), normalMap: rep(plasterN, 2, 1), color: 0xb8b0a0, roughness: 0.95 }),
    wood: stdM({ map: woodC, normalMap: woodN, roughness: 0.85 }),
    woodDark: stdM({ map: rep(woodC, 1, 1), color: 0x7a6a5a, roughness: 0.85 }),
    rust: stdM({ map: rustC, roughness: 0.85, metalness: 0.35 }),
    carPaint: stdM({ map: paintRust('#5a6a72'), roughness: 0.75, metalness: 0.25 }),
    steel: stdM({ color: 0x8a8e94, roughness: 0.72, metalness: 0.45 }),
    darkSteel: stdM({ color: 0x3a3c40, roughness: 0.6, metalness: 0.5 }),
    concrete: stdM({ map: concreteC, roughness: 0.95 }),
    moss: stdM({ map: mossC, roughness: 1 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x8a9aa8, roughness: 0.25, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
    rubble: stdM({ map: concreteC, color: 0x9a948a, roughness: 1, flatShading: true }),
    brick: stdM({ color: 0x7a4030, roughness: 0.95, flatShading: true }),
    black: stdM({ color: 0x141416, roughness: 0.9 }),
    tire: stdM({ color: 0x1a1a1c, roughness: 0.95 }),
    weed: stdM({ color: 0x4a5a2a, roughness: 0.9, side: THREE.DoubleSide, flatShading: true }),
    weedDry: stdM({ color: 0x7a7040, roughness: 0.95, side: THREE.DoubleSide, flatShading: true }),
    sign: stdM({ map: shopSign, roughness: 0.75 }),
    spray: stdM({ map: sprayTex, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
    town: stdM({ map: townSign, roughness: 0.6, metalness: 0.2 }),
    open: stdM({ map: openSign, roughness: 0.8 }),
    cardboard: stdM({ color: 0x8a6a44, roughness: 0.95 }),
    can: stdM({ color: 0x9aa0a4, roughness: 0.78, metalness: 0.3 }),
    cup: stdM({ color: 0xa8acb2, roughness: 0.38, metalness: 0.8 }),
    clawMark: stdM({ color: 0x1a1612, roughness: 1, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false }),
  };

  // ---------------- Boden ----------------
  // Laden-Dielen (eine Diele lose, für den Cliffhanger)
  const floor = mesh(new THREE.PlaneGeometry(8, 7), M.wood, G, [0, 0, -3.5], [-Math.PI / 2, 0, 0]); floor.material.map.repeat.set(2, 2);
  const loosePlank = box(0.16, 0.025, 1.1, M.woodDark, [1.15, 0.006, -2.3], [0, 0, 0.0]);
  // Straße + Gehweg + Bordstein
  const street = mesh(new THREE.PlaneGeometry(40, 30), M.asph, G, [0, -0.15, 15], [-Math.PI / 2, 0, 0]);
  const walk = mesh(new THREE.BoxGeometry(40, 0.15, 3.2), M.concrete, G, [0, -0.075, 1.6]); walk.material = stdM({ map: rep(concreteC, 16, 1.3), roughness: 0.95 });
  for (let x = -20; x < 20; x += 1.25) mesh(new THREE.BoxGeometry(1.23, 0.02, 3.18), walk.material, G, [x, 0.001 + (rnd() - 0.5) * 0.01, 1.6], [(rnd() - 0.5) * 0.02, 0, (rnd() - 0.5) * 0.02]); // Gehwegplatten, leicht versetzt
  box(40, 0.18, 0.22, M.concrete, [0, -0.06, 3.25]);
  // Schlaglöcher (dunkle Mulden mit Wasserrest)
  for (const [x, z, r] of [[1.2, 6.5, 0.5], [-3.5, 9, 0.8], [3.8, 11.5, 0.6], [-1, 13, 0.45], [5, 7.5, 0.35]]) {
    const ph = mesh(new THREE.CircleGeometry(r, 24), stdM({ color: 0x1e1e20, roughness: 0.95 }), G, [x, -0.148, z], [-Math.PI / 2, 0, 0], [1, 0.7, 1]);
    for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28; mesh(new THREE.DodecahedronGeometry(0.05 + rnd() * 0.06, 0), M.rubble, G, [x + Math.cos(a) * r * 1.05, -0.13, z + Math.sin(a) * r * 0.75]); }
    mesh(new THREE.CircleGeometry(r * 0.6, 20), stdM({ color: 0x2a3036, roughness: 0.3, metalness: 0.2 }), G, [x + 0.05, -0.145, z], [-Math.PI / 2, 0, 0], [1, 0.6, 1]);
  }
  // Fahrbahnmarkierung (verblasst, unterbrochen)
  for (let x = -18; x < 18; x += 3) if (rnd() > 0.25) mesh(new THREE.PlaneGeometry(1.5, 0.12), stdM({ color: 0xb8b4a0, roughness: 0.9, transparent: true, opacity: 0.55, polygonOffset: true, polygonOffsetFactor: -1, depthWrite: false }), G, [x, -0.149, 9.5], [-Math.PI / 2, 0, 0]);

  // ---------------- Unkraut, Moos ----------------
  const bladeGeo = new THREE.ConeGeometry(0.018, 0.35, 3, 1, true); bladeGeo.translate(0, 0.175, 0);
  const tufts = [];
  function weedTuft(x, y, z, n = 14, s = 1, dry = false) { const t = new THREE.Group(); t.position.set(x, y, z); G.add(t); for (let i = 0; i < n; i++) { const b = new THREE.Mesh(bladeGeo, dry && rnd() < 0.6 ? M.weedDry : M.weed); b.position.set((rnd() - 0.5) * 0.15 * s, 0, (rnd() - 0.5) * 0.15 * s); b.rotation.set((rnd() - 0.5) * 0.8, rnd() * 6, (rnd() - 0.5) * 0.8); b.scale.setScalar(s * (0.5 + rnd() * 0.8)); b.castShadow = true; t.add(b); } tufts.push(t); return t; }
  for (let x = -18; x < 18; x += 0.55 + rnd() * 0.8) weedTuft(x, 0.0, 3.1 + rnd() * 0.15, 10, 0.9, rnd() < 0.5);
  for (let x = -18; x < 18; x += 1.25) if (rnd() < 0.6) weedTuft(x + 0.6, 0.0, 0.3 + rnd() * 2.6, 6, 0.6, true);
  for (let i = 0; i < 40; i++) weedTuft(-10 + rnd() * 20, -0.15, 4 + rnd() * 12, 8, 0.8 + rnd() * 0.6, rnd() < 0.4);
  for (let i = 0; i < 10; i++) weedTuft(-3.6 + rnd() * 7, 0.0, -6.6 + rnd() * 6, 6, 0.7, true); // auch drinnen durch die Dielen
  upd.push(t => tufts.forEach((tf, i) => { tf.rotation.z = Math.sin(t * 0.8 + i) * 0.04; tf.rotation.x = Math.cos(t * 0.6 + i * 1.3) * 0.03; }));
  // Moos an Bordstein und Mauerfuß
  for (let i = 0; i < 26; i++) mesh(new THREE.SphereGeometry(0.12 + rnd() * 0.12, 10, 6, 0, 6.28, 0, 1.4), M.moss, G, [-12 + rnd() * 24, -0.02, 3.3], [0, 0, 0], [1.6, 0.3, 0.7]);

  // ---------------- Laden: Wände, Decke, Schaufenster ----------------
  const H = 3.4;
  // Rückwand mit Hintertür (x 2.1 … 3.1)
  box(5.0, H, 0.25, M.plaster, [-0.5 - 0.5, H / 2, -7]); box(0.9, H, 0.25, M.plaster, [3.55, H / 2, -7]); box(1.0, 1.1, 0.25, M.plaster, [2.6, H - 0.55, -7]);
  const backDoor = mesh(new THREE.BoxGeometry(0.95, 2.25, 0.05), stdM({ map: paintRust('#3a4a3a'), roughness: 0.8, metalness: 0.3 }), G, [2.6, 1.13, -6.9]);
  box(0.04, 0.14, 0.03, M.steel, [2.25, 1.1, -6.86]); // Klinke
  mesh(new THREE.PlaneGeometry(0.62, 0.3), M.open, G, [2.6, 1.7, -6.865]).material = stdM({ map: canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#d8d0c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a6a2a'; g.font = 'bold 70px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NOTAUSGANG', w / 2, h / 2); }), roughness: 0.8 });
  // Seitenwände
  box(0.25, H, 7, M.plaster, [-4, H / 2, -3.5]); box(0.25, H, 7, M.plaster, [4, H / 2, -3.5]);
  // Frontwand: Pfeiler, Brüstung, Sturz; großes Schaufenster links (x -3.6 … -0.4), Tür (x 0.6 … 1.7), kleines Fenster rechts
  box(0.4, H, 0.3, M.plasterOut, [-3.85, H / 2, 0]); box(1.0, H, 0.3, M.plasterOut, [0.1, H / 2, 0]); box(0.5, H, 0.3, M.plasterOut, [1.95, H / 2, 0]); box(1.85, H, 0.3, M.plasterOut, [3.1, H / 2, 0]);
  box(3.25, 0.55, 0.3, M.plasterOut, [-2.0, 0.275, 0]); box(8.2, 0.75, 0.3, M.plasterOut, [0, H - 0.375, 0]);
  // Schaufenster: Rahmen + zerbrochenes Glas (Splitter-Reste am Rand)
  const frameM = stdM({ map: paintRust('#2a3a2a'), roughness: 0.7, metalness: 0.4 });
  box(3.25, 0.06, 0.08, frameM, [-2.0, 0.58, 0.05]); box(3.25, 0.06, 0.08, frameM, [-2.0, H - 0.78, 0.05]); box(0.06, H - 1.36, 0.08, frameM, [-0.42, (H - 0.2) / 2 + 0.1, 0.05]); box(0.06, H - 1.36, 0.08, frameM, [-3.6, (H - 0.2) / 2 + 0.1, 0.05]);
  const shard = (pts, z = 0.05) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => s.lineTo(p[0], p[1])); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), M.glass); m.position.z = z; G.add(m); return m; };
  shard([[-3.6, 0.6], [-2.6, 0.6], [-3.2, 1.2], [-3.6, 1.9]]); shard([[-3.6, 2.62], [-2.3, 2.62], [-3.0, 2.2], [-3.6, 2.3]]); shard([[-0.42, 2.62], [-1.5, 2.62], [-0.9, 1.8], [-0.42, 1.6]]); shard([[-0.42, 0.6], [-1.1, 0.6], [-0.6, 1.0]]);
  // Schild über dem Fenster (außen, lesbar)
  mesh(new THREE.PlaneGeometry(5.6, 0.98), M.sign, G, [-0.9, H - 0.4, 0.17]);
  mesh(new THREE.PlaneGeometry(0.42, 0.21), M.open, G, [1.15, 1.6, 0.12]);
  // Tür: aus den Angeln, schräg nach innen gekippt
  const door = new THREE.Group(); door.position.set(0.62, 0, -0.1); door.rotation.set(0, -1.15, 0.05); G.add(door);
  box(1.05, 2.3, 0.05, frameM, [0.52, 1.15, 0], [0, 0, 0], door); shard([[0.1, 1.2], [0.95, 1.2], [0.95, 2.1], [0.5, 1.7], [0.1, 2.1]]).parent = door;
  // Krallenspuren an Tür und Wand
  const claw = (parent, x, y, z, ry = 0, s = 1) => { for (let k = 0; k < 4; k++) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(0.03 * s, -0.35 * s, 0.01 * s, -0.7 * s); sh.lineTo(-0.005 * s, -0.7 * s); sh.quadraticCurveTo(0.012 * s, -0.35 * s, -0.012 * s, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), M.clawMark); m.position.set(x + k * 0.07 * s, y - k * 0.03 * s, z); m.rotation.y = ry; parent.add(m); } };
  claw(G, 2.5, 2.3, 0.152, 0, 1.2); claw(G, -3.9, 2.0, -1.6, Math.PI / 2, 1); claw(G, 2.8, 2.2, -6.86, 0, 0.9);
  // Decke mit eingestürztem Loch (Licht fällt herein) + herunterhängende Balken
  const ceil = new THREE.Shape(); ceil.moveTo(-4, 0); ceil.lineTo(4, 0); ceil.lineTo(4, -7); ceil.lineTo(-4, -7); ceil.lineTo(-4, 0);
  const hole = new THREE.Path(); hole.moveTo(-1.6, -2.6); hole.lineTo(0.2, -2.2); hole.lineTo(1.4, -3.4); hole.lineTo(0.6, -4.8); hole.lineTo(-1.1, -4.6); hole.lineTo(-2.0, -3.6); hole.lineTo(-1.6, -2.6); ceil.holes.push(hole);
  const hole2 = new THREE.Path(); hole2.moveTo(2.4, -5.4); hole2.lineTo(3.4, -5.6); hole2.lineTo(3.2, -6.4); hole2.lineTo(2.3, -6.2); hole2.lineTo(2.4, -5.4); ceil.holes.push(hole2);
  const cg = new THREE.ExtrudeGeometry(ceil, { depth: 0.2, bevelEnabled: false }); const ce = mesh(cg, M.plaster, G, [0, H, 0], [Math.PI / 2, 0, 0]);
  for (const [x1, z1, x2, y2, z2] of [[-1.8, -2.4, -0.4, 1.4, -3.6], [1.2, -3.0, 0.4, 0.05, -4.9], [-1.0, -4.8, -2.2, 2.0, -4.2]]) { const a = new THREE.Vector3(x1, H, z1), b = new THREE.Vector3(x2, y2, z2), L = a.distanceTo(b); const bm = box(0.16, 0.18, L, M.woodDark, [(x1 + x2) / 2, (H + y2) / 2, (z1 + z2) / 2]); bm.lookAt(b); }
  // Schutt unter dem Loch
  for (let i = 0; i < 70; i++) { const r = rnd() * 1.0, a = rnd() * 6.28; mesh(new THREE.DodecahedronGeometry(0.04 + rnd() * 0.12, 0), rnd() < 0.3 ? M.brick : M.rubble, G, [-0.7 + Math.cos(a) * r, 0.03 + rnd() * 0.06 * (1.0 - r), -3.9 + Math.sin(a) * r * 0.8], [rnd() * 3, rnd() * 3, rnd() * 3]); }
  for (let i = 0; i < 8; i++) box(0.5 + rnd() * 0.8, 0.03, 0.12 + rnd() * 0.1, M.woodDark, [-0.8 + (rnd() - 0.5) * 1.6, 0.05 + rnd() * 0.12, -3.9 + (rnd() - 0.5) * 1.4], [(rnd() - 0.5) * 0.3, rnd() * 3, (rnd() - 0.5) * 0.4]);
  // Graffiti-Warnung an der Seitenwand
  mesh(new THREE.PlaneGeometry(2.4, 1.2), M.spray, G, [3.86, 2.0, -3.4], [0, -Math.PI / 2, 0]);

  // ---------------- Laden: Einrichtung ----------------
  // Werkbank links (Becher-Szene): Platte, Beine, Schraubstock, Werkzeuge, Lochwand
  const bench = new THREE.Group(); bench.position.set(-3.35, 0, -3.2); G.add(bench);
  box(0.75, 0.07, 2.6, M.woodDark, [0, 0.92, 0], [0, 0, 0], bench); for (const z of [-1.2, 1.2]) for (const x of [-0.3, 0.3]) box(0.07, 0.9, 0.07, M.darkSteel, [x, 0.45, z], [0, 0, 0], bench); box(0.65, 0.04, 2.4, M.woodDark, [0, 0.25, 0], [0, 0, 0], bench);
  const vise = new THREE.Group(); vise.position.set(0.2, 0.96, -0.9); bench.add(vise); box(0.18, 0.12, 0.22, stdM({ color: 0x3a5a7a, roughness: 0.6, metalness: 0.4 }), [0, 0.06, 0], [0, 0, 0], vise); box(0.06, 0.1, 0.24, M.steel, [0.1, 0.08, 0], [0, 0, 0], vise); mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 10), M.steel, vise, [0.18, 0.05, 0], [0, 0, Math.PI / 2]);
  box(0.03, 1.1, 2.6, stdM({ map: canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#9a8a6a'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3020'; for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } }), roughness: 0.9 }), [-0.35, 1.55, 0], [0, 0, 0], bench);
  // Werkzeuge an der Lochwand: Hammer, Schraubenschlüssel, Säge, Zangen
  for (let i = 0; i < 6; i++) { const z = -1.0 + i * 0.38; const tg = new THREE.Group(); tg.position.set(-0.31, 1.6 + (i % 2) * 0.2, z); bench.add(tg); if (i % 3 === 0) { box(0.02, 0.32, 0.03, M.woodDark, [0, 0, 0], [0, 0, 0], tg); box(0.03, 0.05, 0.12, M.darkSteel, [0, 0.16, 0], [0, 0, 0], tg); } else if (i % 3 === 1) { box(0.01, 0.3, 0.035, M.steel, [0, 0, 0], [0, 0, 0], tg); mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 12, 4.5), M.steel, tg, [0, 0.17, 0], [0, Math.PI / 2, 0]); } else { box(0.01, 0.4, 0.12, M.steel, [0, 0, 0], [0, 0, 0], tg); box(0.03, 0.12, 0.04, stdM({ color: 0x8a2a1a, roughness: 0.6 }), [0, 0.24, 0], [0, 0, 0], tg); } }
  // Kleinteile auf der Werkbank: Schraubendosen, Lappen, Taschenlampe (aus), Kiste
  for (let i = 0; i < 5; i++) mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.08, 14), M.can, bench, [-0.15 + rnd() * 0.25, 0.995, 0.3 + i * 0.13]);
  box(0.3, 0.16, 0.25, M.cardboard, [0.05, 1.04, 0.95], [0, 0.2, 0], bench); mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.2, 12), stdM({ color: 0x1a1a1a, roughness: 0.6 }), bench, [0.15, 0.98, -0.3], [0, 0, Math.PI / 2]);
  // DER METALLBECHER (rollt zur Kante) – Position wird von der Szene gesteuert
  const cup = new THREE.Group(); cup.rotation.order = 'ZYX'; G.add(cup);
  { const prof = [[0, 0], [0.04, 0], [0.045, 0.005], [0.046, 0.1], [0.05, 0.105], [0.044, 0.105], [0.04, 0.01], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)); const cm = mesh(new THREE.LatheGeometry(prof, 32), M.cup, cup, [0, -0.0525, 0]); const hd = mesh(new THREE.TorusGeometry(0.03, 0.006, 8, 16, Math.PI), M.cup, cup, [0.046, 0.0, 0], [0, 0, -Math.PI / 2]); }
  // Theke in der Mitte mit Kasse
  const counter = new THREE.Group(); counter.position.set(1.3, 0, -3.6); counter.rotation.y = 0.1; G.add(counter);
  box(2.4, 1.0, 0.7, M.woodDark, [0, 0.5, 0], [0, 0, 0], counter); box(2.5, 0.05, 0.8, M.wood, [0, 1.02, 0], [0, 0, 0], counter);
  const reg = new THREE.Group(); reg.position.set(-0.6, 1.05, 0); counter.add(reg); box(0.38, 0.18, 0.35, stdM({ color: 0x5a5a52, roughness: 0.5, metalness: 0.5 }), [0, 0.09, 0], [0, 0, 0], reg); box(0.3, 0.12, 0.05, M.black, [0, 0.24, -0.1], [-0.3, 0, 0], reg); box(0.4, 0.06, 0.42, M.darkSteel, [0, -0.02, 0.05], [0, 0, 0], reg);
  for (let i = 0; i < 12; i++) box(0.04, 0.02, 0.04, stdM({ color: 0xd8d0c0, roughness: 0.6 }), [-0.12 + (i % 4) * 0.08, 0.19, 0.02 + Math.floor(i / 4) * 0.06], [0.2, 0, 0], reg);
  // Regale: eins steht (Dosen, Kisten), eins umgestürzt
  const shelfM = stdM({ map: paintRust('#6a6e70'), roughness: 0.7, metalness: 0.4 });
  const shelf = (x, z, ry, fallen) => { const s = new THREE.Group(); s.position.set(x, fallen ? 0.22 : 0, z); s.rotation.set(fallen ? -1.35 : 0, ry, fallen ? 0.1 : 0); G.add(s); for (const xx of [-0.9, 0.9]) for (const zz of [-0.22, 0.22]) box(0.04, 2.2, 0.04, shelfM, [xx, 1.1, zz], [0, 0, 0], s); for (let y = 0.15; y < 2.2; y += 0.5) { box(1.84, 0.03, 0.46, shelfM, [0, y, 0], [0, 0, 0], s); if (!fallen) for (let k = 0; k < 7; k++) { if (rnd() < 0.3) continue; const it = rnd(); if (it < 0.5) mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), M.can, s, [-0.8 + k * 0.26, y + 0.075, (rnd() - 0.5) * 0.2], [0, 0, rnd() < 0.15 ? Math.PI / 2 : 0]); else box(0.2, 0.15, 0.2, M.cardboard, [-0.8 + k * 0.26, y + 0.09, 0], [0, rnd(), 0], s); } } return s; };
  shelf(3.5, -5.2, -Math.PI / 2, false); shelf(-1.6, -6.0, 0.15, true);
  for (let i = 0; i < 14; i++) mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), M.can, G, [-2.6 + rnd() * 2.4, 0.045, -5.0 + rnd() * 1.2], [Math.PI / 2, rnd() * 3, 0]);
  for (let i = 0; i < 5; i++) box(0.3 + rnd() * 0.2, 0.2 + rnd() * 0.15, 0.3, M.cardboard, [2.0 + rnd() * 1.6, 0.12, -1.0 - rnd() * 1.5], [0, rnd() * 2, (rnd() - 0.5) * 0.2]);
  // Glasscherben am Boden vor dem Schaufenster (matt, damit nichts glitzert)
  const shardM = new THREE.MeshStandardMaterial({ color: 0x9aa8b0, roughness: 0.55, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
  for (let i = 0; i < 40; i++) { const s = new THREE.Shape(); const r = 0.03 + rnd() * 0.08; s.moveTo(0, 0); s.lineTo(r, rnd() * r * 0.4); s.lineTo(rnd() * r, r); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), shardM); m.rotation.set(-Math.PI / 2, 0, rnd() * 6); m.position.set(-3.4 + rnd() * 3, 0.004 + i * 0.0002, -0.2 - rnd() * 1.4); G.add(m); }
  // Spinnweben in der Ecke, Staubschicht
  // ---------------- Straße: Auto, Laterne, Gegenüber ----------------
  // rostiges Auto (Kombi), Scheiben kaputt, platter Reifen, Krallenspuren auf dem Dach
  const car = new THREE.Group(); car.position.set(-6.2, -0.15, 6.6); car.rotation.y = 0.28; G.add(car);
  { const body = new THREE.Shape(); body.moveTo(-2.2, 0.3); body.lineTo(2.2, 0.3); body.lineTo(2.25, 0.75); body.lineTo(1.4, 0.82); body.lineTo(0.9, 1.35); body.lineTo(-1.9, 1.38); body.lineTo(-2.2, 0.85); body.lineTo(-2.2, 0.3);
    const bg = new THREE.ExtrudeGeometry(body, { depth: 1.6, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3 }); bg.translate(0, 0, -0.8); const cb = mesh(bg, M.carPaint, car);
    for (const [x, z] of [[-1.4, 0.82], [1.4, 0.82], [-1.4, -0.82], [1.4, -0.82]]) { const w = new THREE.Group(); w.position.set(x, 0.32, z); car.add(w); mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 24), M.tire, w, [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, x > 0 && z > 0 ? 0.8 : 1]).scale.set(1, 1, 1); mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.25, 16), M.rust, w, [0, 0, 0], [Math.PI / 2, 0, 0]); }
    car.children[1].position.y = 0.24; // platter Reifen vorn rechts
    const winM = stdM({ color: 0x1a2026, roughness: 0.35, metalness: 0.2, transparent: true, opacity: 0.85 });
    for (const z of [-0.86, 0.86]) { mesh(new THREE.PlaneGeometry(0.9, 0.42), winM, car, [0.0, 1.1, z * 1.001], [0, z > 0 ? 0 : Math.PI, 0]); mesh(new THREE.PlaneGeometry(1.0, 0.42), winM, car, [-1.2, 1.1, z * 1.001], [0, z > 0 ? 0 : Math.PI, 0]); }
    const ws = mesh(new THREE.PlaneGeometry(1.5, 0.62), stdM({ color: 0x2a3036, roughness: 0.6, transparent: true, opacity: 0.6 }), car, [1.16, 1.08, 0], [0, Math.PI / 2, 0.82]);
    for (const z of [-0.6, 0.6]) mesh(new THREE.CircleGeometry(0.11, 16), stdM({ color: 0x8a8a80, roughness: 0.5 }), car, [2.28, 0.62, z], [0, Math.PI / 2, 0]);
    box(0.06, 0.12, 1.5, M.rust, [2.3, 0.38, 0], [0, 0, 0], car); box(0.06, 0.12, 1.5, M.rust, [-2.28, 0.38, 0], [0, 0, 0], car);
    mesh(new THREE.PlaneGeometry(0.5, 0.12), stdM({ map: canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#e8e4d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#1a1a1a'; g.font = 'bold 40px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TH-BG 461', w / 2 + 10, h / 2 + 2); g.fillStyle = '#2a4aa0'; g.fillRect(0, 0, 22, h); }), roughness: 0.6 }), car, [2.315, 0.42, 0], [0, Math.PI / 2, 0]);
    claw(car, -0.6, 1.4, 0.87, 0, 0.8);
    for (let i = 0; i < 8; i++) weedTuft(-6.2 + (rnd() - 0.5) * 4, -0.15, 6.6 + (rnd() - 0.5) * 2.4, 10, 1.1);
  }
  // umgestürzte Laterne quer über dem Gehweg
  const lamp = new THREE.Group(); lamp.position.set(3.2, -0.05, 3.6); lamp.rotation.set(0, 0.4, Math.PI / 2 - 0.12); G.add(lamp);
  mesh(new THREE.CylinderGeometry(0.06, 0.09, 4.8, 12), shelfM, lamp, [0, 2.4, 0]); mesh(new THREE.CylinderGeometry(0.15, 0.3, 0.3, 12), M.darkSteel, lamp, [0, 4.85, 0]);
  box(0.4, 0.25, 0.4, M.concrete, [3.3, 0.0, 3.6], [0, 0.3, 0.2]); // abgebrochener Sockel
  // Ortsschild
  const ts = new THREE.Group(); ts.position.set(6.2, -0.15, 3.9); ts.rotation.set(0, -0.35, 0.09); G.add(ts); mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.6, 10), shelfM, ts, [0, 1.3, 0]); mesh(new THREE.PlaneGeometry(1.25, 0.62), M.town, ts, [0, 2.15, 0.04]); box(1.28, 0.65, 0.02, M.rust, [0, 2.15, 0.02], [0, 0, 0], ts);
  // Gegenüberliegende Häuserzeile: Fassaden mit leeren Fenstern, eine eingestürzt mit Schuttberg
  const facade = (x, w, hgt, collapsed, tint) => { const f = new THREE.Group(); f.position.set(x, -0.15, 17); G.add(f); const mat = stdM({ map: rep(plasterC, w / 4, hgt / 4), normalMap: rep(plasterN, w / 4, hgt / 4), color: tint, roughness: 0.95 });
    if (!collapsed) { box(w, hgt, 0.4, mat, [0, hgt / 2, 0], [0, 0, 0], f); for (let fy = 0; fy < hgt / 3 - 0.5; fy++) for (let fx = -w / 2 + 1; fx < w / 2 - 0.6; fx += 1.6) { box(0.9, 1.3, 0.42, M.black, [fx + 0.45, 1.2 + fy * 3, 0.01], [0, 0, 0], f); box(1.0, 0.08, 0.25, M.concrete, [fx + 0.45, 0.52 + fy * 3, -0.2], [0, 0, 0], f); if (rnd() < 0.4) box(0.4, 1.25, 0.04, frameM, [fx + 0.25, 1.2 + fy * 3, -0.22], [0, 0.4, 0], f); } }
    else { box(w * 0.4, hgt * 0.55, 0.4, mat, [-w * 0.3, hgt * 0.275, 0], [0, 0, 0.04], f); box(0.4, hgt * 0.3, 0.4, mat, [w * 0.4, hgt * 0.15, 0], [0, 0, -0.1], f); for (let i = 0; i < 90; i++) { const r = rnd(); mesh(new THREE.DodecahedronGeometry(0.15 + rnd() * 0.4, 0), rnd() < 0.4 ? M.brick : M.rubble, f, [(rnd() - 0.5) * w, 0.2 + (1 - r) * 1.6 * rnd(), -0.6 - r * 2.5], [rnd() * 3, rnd() * 3, rnd() * 3]); } for (let i = 0; i < 6; i++) box(0.15, 0.15, 2 + rnd() * 2, M.woodDark, [(rnd() - 0.5) * w, 1 + rnd() * 2, -1.5], [rnd(), rnd() * 3, rnd()], f); }
    return f; };
  facade(-9, 6, 9, false, 0xa8a090); facade(-3, 5.5, 7.5, true, 0x9a9488); facade(2.5, 5, 9.5, false, 0x8a8478); facade(8, 6, 8, false, 0xa0988a);
  // Strommast schief + hängende Leitung
  const pole = new THREE.Group(); pole.position.set(-5.5, -0.15, 12); pole.rotation.z = 0.14; G.add(pole); mesh(new THREE.CylinderGeometry(0.1, 0.13, 8, 10), M.woodDark, pole, [0, 4, 0]); box(1.6, 0.1, 0.1, M.woodDark, [0, 7.6, 0], [0, 0, 0], pole);
  { const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-6.6, 7.5, 12), new THREE.Vector3(-2, 4.2, 11), new THREE.Vector3(1.5, 1.2, 10.5), new THREE.Vector3(2.2, -0.12, 10)]); mesh(new THREE.TubeGeometry(c, 40, 0.018, 6), M.black, G); }

  // ---------------- Zusatz-Details (lebendiger, kaputter) ----------------
  // Plakate an der Innenwand (lesbar, vergilbt, eingerissen)
  const poster = (txt, sub, col, x, y, z, ry, w = 0.7, h = 0.95) => { const tx = canvasTex(512, 700, (g, W2, H2) => { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, W2, H2); g.globalAlpha = 0.35; noise(g, W2, H2, 40, '#c0b090'); g.globalAlpha = 1; g.fillStyle = col; g.fillRect(30, 30, W2 - 60, 220); g.fillStyle = '#f0e8d8'; g.font = 'bold 76px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.fillText(txt, W2 / 2, 170); g.fillStyle = '#2a2420'; g.font = 'bold 40px "DejaVu Sans", sans-serif'; sub.forEach((l, i) => g.fillText(l, W2 / 2, 330 + i * 60)); g.fillStyle = 'rgba(80,60,30,0.35)'; for (let i = 0; i < 6; i++) { const gx = rnd() * W2, gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, 'rgba(90,70,40,0)'); gr.addColorStop(1, 'rgba(90,70,40,0.5)'); g.fillStyle = gr; g.fillRect(gx, 0, 10 + rnd() * 20, H2); } g.clearRect(W2 - 140, H2 - 120, 140, 120); g.beginPath(); g.moveTo(W2 - 140, H2); g.lineTo(W2, H2 - 160); g.lineTo(W2, H2); g.fillStyle = 'rgba(0,0,0,0)'; });
    const m = mesh(new THREE.PlaneGeometry(w, h), stdM({ map: tx, roughness: 0.95, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }), G, [x, y, z], [0, ry, 0.02 * (rnd() - 0.5)]); m.castShadow = false; return m; };
  poster('VERMISST', ['Familie Brandt', 'zuletzt gesehen', 'am Marktplatz', 'Bitte melden!'], '#8a2a22', -3.86, 1.75, -5.6, Math.PI / 2);
  poster('EVAKUIERUNG', ['Sammelpunkt:', 'Funkstation', 'am Felshügel', 'KEIN LÄRM!'], '#2a4a6a', 3.86, 1.6, -1.4, -Math.PI / 2, 0.75, 1.0);
  poster('ANGEBOT', ['Schrauben-Set', 'nur 4,99 €', 'Eisenwaren', 'Krüger'], '#c08a20', 0.9, 1.85, -6.86, 0, 0.6, 0.8);
  // Hängende Deckenlampe (aus) an zwei Ketten, eine gerissen – pendelt kaum merklich
  const hl = new THREE.Group(); hl.position.set(1.4, H - 0.02, -2.0); G.add(hl);
  const chainM = M.darkSteel; mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.9, 6), chainM, hl, [-0.25, -0.45, 0]); mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 6), chainM, hl, [0.25, -0.25, 0]);
  const shade = new THREE.Group(); shade.position.set(0, -0.9, 0); shade.rotation.z = 0.35; hl.add(shade); box(0.9, 0.08, 0.22, stdM({ color: 0xd8d8d0, roughness: 0.6 }), [0, 0, 0], [0, 0, 0], shade); box(0.86, 0.03, 0.18, stdM({ color: 0x3a3a3a, roughness: 0.9 }), [0, -0.05, 0], [0, 0, 0], shade);
  upd.push(t => { hl.rotation.z = Math.sin(t * 0.5) * 0.015; });
  // Herabhängende Kabel aus dem Deckenloch
  for (let i = 0; i < 4; i++) { const x = -1.4 + i * 0.7, z = -2.7 - rnd() * 1.5, L = 0.6 + rnd() * 1.2; const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, H, z), new THREE.Vector3(x + 0.1, H - L * 0.5, z + 0.05), new THREE.Vector3(x + 0.05 + rnd() * 0.2, H - L, z + 0.1)]); mesh(new THREE.TubeGeometry(c, 16, 0.008, 5), M.black, G); }
  // Papiere/Zettel und Laub auf dem Boden
  const paperM = stdM({ color: 0xd8d0bc, roughness: 0.95, side: THREE.DoubleSide }), leafM = stdM({ color: 0x6a4a28, roughness: 0.95, side: THREE.DoubleSide });
  for (let i = 0; i < 26; i++) { const m = mesh(new THREE.PlaneGeometry(0.21, 0.29), paperM, G, [-3.5 + rnd() * 7, 0.004 + i * 0.0003, -6.5 + rnd() * 6.2], [-Math.PI / 2 + (rnd() - 0.5) * 0.1, 0, rnd() * 6]); m.castShadow = false; }
  for (let i = 0; i < 60; i++) { const m = mesh(new THREE.PlaneGeometry(0.07, 0.05), leafM, G, [-3.6 + rnd() * 7.2, 0.003 + i * 0.0001, -1.8 + rnd() * 1.7], [-Math.PI / 2, 0, rnd() * 6]); m.castShadow = false; }
  for (let i = 0; i < 80; i++) { const m = mesh(new THREE.PlaneGeometry(0.07, 0.05), leafM, G, [-10 + rnd() * 20, 0.002 + (i % 9) * 0.0002, 0.2 + rnd() * 2.9], [-Math.PI / 2, 0, rnd() * 6]); m.castShadow = false; }
  // Einkaufswagen, umgekippt
  const cart = new THREE.Group(); cart.position.set(2.6, 0.3, -1.4); cart.rotation.set(0, 0.7, Math.PI / 2 - 0.1); G.add(cart);
  for (let i = 0; i <= 6; i++) { box(0.012, 0.5, 0.012, M.steel, [-0.3 + i * 0.1, 0.25, 0.25], [0, 0, 0], cart); box(0.012, 0.5, 0.012, M.steel, [-0.3 + i * 0.1, 0.25, -0.25], [0, 0, 0], cart); }
  for (let i = 0; i <= 5; i++) box(0.012, 0.5, 0.012, M.steel, [0.3, 0.25, -0.25 + i * 0.1], [0, 0, 0], cart);
  for (const y of [0.02, 0.5]) { box(0.62, 0.015, 0.015, M.steel, [0, y, 0.25], [0, 0, 0], cart); box(0.62, 0.015, 0.015, M.steel, [0, y, -0.25], [0, 0, 0], cart); box(0.015, 0.015, 0.5, M.steel, [0.3, y, 0], [0, 0, 0], cart); box(0.015, 0.015, 0.5, M.steel, [-0.3, y, 0], [0, 0, 0], cart); }
  for (const z of [-0.22, 0.22]) mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12), M.tire, cart, [-0.28, -0.05, z], [Math.PI / 2, 0, 0]);
  // Spinnweben in den Ecken (dünne, matte Fäden)
  const webM = new THREE.MeshBasicMaterial({ color: 0xc8c8c0, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  for (const [cx, cz, sx, sz] of [[-3.87, -6.87, 1, 1], [3.87, -6.87, -1, 1], [-3.87, -0.2, 1, -1]]) { const web = new THREE.Group(); web.position.set(cx, H - 0.02, cz); G.add(web); for (let k = 0; k < 7; k++) { const a = k / 6 * Math.PI / 2; const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(sx * Math.cos(a) * 0.3, -Math.sin(a) * 0.3 - 0.05, sz * Math.cos(a) * 0.15), new THREE.Vector3(sx * Math.cos(a) * 0.55, -Math.sin(a) * 0.55, sz * Math.cos(a) * 0.3)]); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 8, 0.002, 3), webM); web.add(m); } }
  // Pfütze im Laden (Regenwasser durch das Deckenloch) – matt spiegelnd
  mesh(new THREE.CircleGeometry(0.7, 28), stdM({ color: 0x1e2226, roughness: 0.25, metalness: 0.3, transparent: true, opacity: 0.7, polygonOffset: true, polygonOffsetFactor: -1, depthWrite: false }), G, [0.2, 0.003, -4.4], [-Math.PI / 2, 0, 0], [1, 0.6, 1]).castShadow = false;
  // zweites Auto weiter hinten (umgekippt) + Mülltonnen + Absperrbake
  const car2 = new THREE.Group(); car2.position.set(6.5, 0.6, 12.5); car2.rotation.set(0, -0.5, Math.PI - 0.08); G.add(car2); box(3.8, 0.9, 1.7, M.carPaint, [0, 0, 0], [0, 0, 0], car2); box(2.0, 0.6, 1.5, M.carPaint, [-0.3, 0.7, 0], [0, 0, 0], car2); for (const x of [-1.2, 1.2]) for (const z of [-0.85, 0.85]) mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 18), M.tire, car2, [x, -0.45, z], [Math.PI / 2, 0, 0]);
  for (const [x, z, r] of [[4.6, 2.4, 0.2], [5.2, 2.6, -1.5]]) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.set(r < 0 ? Math.PI / 2 : 0, r, 0); if (r < 0) b.position.y = 0.32; G.add(b); mesh(new THREE.CylinderGeometry(0.3, 0.27, 0.95, 16), stdM({ map: paintRust('#2a4a3a'), roughness: 0.75, metalness: 0.3 }), b, [0, 0.48, 0]); mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 16), M.darkSteel, b, [0, 0.98, 0]); }
  const bake = new THREE.Group(); bake.position.set(-1.0, -0.15, 5.0); bake.rotation.set(0, 0.3, 1.45); G.add(bake); box(0.25, 1.0, 0.1, stdM({ map: canvasTex(64, 256, (g, w, h) => { for (let y = -h; y < h; y += 40) { g.fillStyle = (y / 40) % 2 ? '#c82a1a' : '#e8e0d0'; g.save(); g.translate(0, y); g.transform(1, 0.5, 0, 1, 0, 0); g.fillRect(0, 0, w, 40); g.restore(); } }), roughness: 0.7 }), [0, 0.5, 0], [0, 0, 0], bake);
  // Vögel (Krähen) auf der Hausfassade gegenüber – bewegen nur den Kopf
  const crowM = stdM({ color: 0x0c0c0e, roughness: 0.7 }); const crows = [];
  for (const [x, y] of [[2.0, 6.62], [2.5, 6.62], [-8.2, 3.62]]) { const c = new THREE.Group(); c.position.set(x, y - 0.15, 16.7); c.rotation.y = Math.PI; G.add(c); box(0.12, 0.12, 0.26, crowM, [0, 0.08, 0], [0.3, 0, 0], c); const hd = new THREE.Group(); hd.position.set(0, 0.18, 0.12); c.add(hd); box(0.08, 0.08, 0.1, crowM, [0, 0, 0], [0, 0, 0], hd); box(0.02, 0.02, 0.07, stdM({ color: 0x2a2a2a }), [0, -0.01, 0.07], [0, 0, 0], hd); crows.push(hd); }
  upd.push(t => crows.forEach((h, i) => { h.rotation.y = Math.sin(t * 0.7 + i * 2) * 0.6; }));
  // ---------------- Licht, Nebel, Staub ----------------
  if (!opts.engine) { scene.background = new THREE.Color(0x6e7884); scene.fog = new THREE.FogExp2(0x6e7884, 0.075); }
  const hemi = new THREE.HemisphereLight(0x9aa8b8, 0x3a3430, 1.1); G.add(hemi);
  // ================= Zusatz-Details: maximale Zerstörung (Teeküche, Schutt, Staub, zerbrochene Dielen) =================
  const rubDustM = stdM({ color: 0x9a9488, roughness: 1, flatShading: true });
  const plateM = stdM({ color: 0xe8e4da, roughness: 0.6 }); const potM = stdM({ color: 0x4a4c50, roughness: 0.55, metalness: 0.5 });
  const grimeTex = (base) => canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 14, base); for (let i = 0; i < 9; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 8 + rnd() * 18); gr.addColorStop(0, 'rgba(110,62,30,0.7)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    const gr2 = g.createLinearGradient(0, 0, 0, h); gr2.addColorStop(0, 'rgba(40,34,26,0.05)'); gr2.addColorStop(1, 'rgba(40,34,26,0.45)'); g.fillStyle = gr2; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 14; i++) { const x = rnd() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(70,56,36,0.35)'); gr.addColorStop(1, 'rgba(70,56,36,0)'); g.fillStyle = gr; g.fillRect(x, rnd() * h * 0.3, 2 + rnd() * 5, h); }
    g.strokeStyle = 'rgba(30,26,22,0.5)'; for (let i = 0; i < 25; i++) { g.lineWidth = 1 + rnd() * 1.5; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 60, y + (rnd() - 0.5) * 20); g.stroke(); } });
  const cabM = stdM({ map: grimeTex('#bdb5a0'), roughness: 0.82 }); const cabIn = stdM({ color: 0x5a5244, roughness: 0.95 });
  // Fliesenspiegel: Fliesen gesprungen, einige herausgebrochen (Putz/Ziegel dahinter), Fettflecken
  const tileTex = canvasTex(1024, 512, (g, w, h) => { const ts = 64; for (let y = 0; y < h; y += ts) for (let x = 0; x < w; x += ts) { const gone = rnd() < 0.16; g.fillStyle = gone ? (rnd() < 0.5 ? '#7a4a36' : '#8a8274') : `rgb(${200 + rnd() * 20 | 0},${200 + rnd() * 18 | 0},${190 + rnd() * 15 | 0})`; g.fillRect(x + 2, y + 2, ts - 4, ts - 4);
      if (!gone && rnd() < 0.3) { g.strokeStyle = 'rgba(40,36,30,0.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + rnd() * ts, y); g.lineTo(x + rnd() * ts, y + ts * 0.6); g.lineTo(x + rnd() * ts, y + ts); g.stroke(); } }
    g.fillStyle = '#4a463e'; for (let x = 0; x <= w; x += ts) g.fillRect(x - 2, 0, 4, h); for (let y = 0; y <= h; y += ts) g.fillRect(0, y - 2, w, 4);
    for (let i = 0; i < 10; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 4, x, y, 60 + rnd() * 90); gr.addColorStop(0, 'rgba(90,70,40,0.55)'); gr.addColorStop(1, 'rgba(90,70,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 6; i++) { const x = rnd() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(60,50,30,0.5)'); gr.addColorStop(1, 'rgba(60,50,30,0)'); g.fillStyle = gr; g.fillRect(x, 0, 4 + rnd() * 10, h); } });
  mesh(new THREE.PlaneGeometry(2.0, 1.0), stdM({ map: tileTex, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }), G, [-2.85, 1.42, -6.86]);
  const kit = new THREE.Group(); kit.position.set(-2.85, 0, -6.55); G.add(kit);
  box(1.95, 0.82, 0.58, cabM, [0, 0.41, 0], [0, 0, 0], kit); box(1.9, 0.76, 0.02, cabIn, [0, 0.42, 0.312], [0, 0, 0], kit);
  // Arbeitsplatte gebrochen: ein Teil abgesackt
  box(1.1, 0.04, 0.62, stdM({ color: 0x6a645a, roughness: 0.7 }), [-0.42, 0.84, 0], [0, 0, 0], kit); box(0.85, 0.04, 0.62, stdM({ color: 0x6a645a, roughness: 0.7 }), [0.55, 0.78, 0.02], [0.05, 0, -0.16], kit);
  // Spüle (verbeult) + Wasserhahn, Rohr abgerissen
  box(0.5, 0.16, 0.4, potM, [-0.45, 0.78, 0], [0, 0, 0], kit); mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 8), M.steel, kit, [-0.45, 1.0, -0.22], [0.3, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 8), M.rust, kit, [-0.75, 0.25, 0.32], [0.9, 0, 0.4]);
  // Schranktüren: eine hängt schief an einem Scharnier, eine liegt am Boden
  box(0.46, 0.7, 0.02, cabM, [-0.95, 0.4, 0.42], [0, -1.0, 0.12], kit); box(0.46, 0.7, 0.02, cabM, [0.6, 0.012, 0.75], [-Math.PI / 2, 0, 0.4], kit);
  // Hängeschränke: einer noch oben (Tür offen), einer heruntergekracht auf die Platte
  box(0.9, 0.6, 0.32, cabM, [-0.5, 1.95, -0.12], [0, 0, 0], kit); box(0.44, 0.58, 0.02, cabM, [-0.95, 1.95, 0.2], [0, -1.6, 0], kit);
  box(0.9, 0.6, 0.32, cabM, [0.55, 1.0, 0.1], [0.3, 0.2, -0.35], kit);
  // Kühlschrank umgekippt, Tür offen, Inhalt verstreut
  const fr = new THREE.Group(); fr.position.set(-3.25, 0.33, -5.45); fr.rotation.set(0, 0.35, Math.PI / 2); G.add(fr);
  box(1.6, 0.66, 0.64, stdM({ map: grimeTex('#cfcbbf'), roughness: 0.65 }), [0, 0, 0], [0, 0, 0], fr); box(1.5, 0.6, 0.02, cabIn, [0, 0, 0.342], [0, 0, 0], fr);
  const frd = new THREE.Group(); frd.position.set(0, 0.33, 0.33); fr.add(frd); frd.rotation.x = -1.2; box(1.6, 0.02, 0.62, stdM({ map: grimeTex('#cfcbbf'), roughness: 0.65 }), [0, 0, 0.31], [0, 0, 0], frd);
  // zerbrochene Teller, Tassen, Töpfe, Besteck
  for (let i = 0; i < 26; i++) { const r = 0.03 + rnd() * 0.06, a = rnd() * 6.28; const sh2 = new THREE.Shape(); sh2.moveTo(0, 0); sh2.absarc(0, 0, r, a, a + 0.6 + rnd() * 1.6, false); sh2.lineTo(0, 0);
    const m = mesh(new THREE.ExtrudeGeometry(sh2, { depth: 0.006, bevelEnabled: false }), plateM, G, [-3.4 + rnd() * 1.8, 0.004 + rnd() * 0.004, -6.2 + rnd() * 1.2], [-Math.PI / 2, 0, rnd() * 6.28]); m.castShadow = false; }
  for (const [x, z, r] of [[-2.2, -5.9, 0.4], [-3.0, -6.1, 1.2], [-2.6, -5.5, 2.4]]) { const pt = new THREE.Group(); pt.position.set(x, 0.09, z); pt.rotation.set(Math.PI / 2 - 0.1, r, 0); G.add(pt); mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.16, 16, 1, true), potM, pt); mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.01, 16), potM, pt, [0, -0.08, 0]); box(0.18, 0.02, 0.03, potM, [0.18, 0.04, 0], [0, 0, 0], pt); }
  for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.08, 12, 1, true), plateM, G, [-3.0 + rnd() * 1.2, 0.04, -5.0 - rnd() * 1.2], [Math.PI / 2, 0, rnd() * 6]);
  // umgestürzter Tisch + Stühle (einer mit gebrochenem Bein)
  const tb = new THREE.Group(); tb.position.set(-1.0, 0.38, -5.6); tb.rotation.set(Math.PI / 2 - 0.15, 0.6, 0); G.add(tb); box(1.0, 0.04, 0.7, M.wood, [0, 0.38, 0], [0, 0, 0], tb); for (const x of [-0.42, 0.42]) for (const z of [-0.28, 0.28]) box(0.05, 0.74, 0.05, M.woodDark, [x, 0, z], [0, 0, 0], tb);
  for (const [x, z, ry, fall] of [[-1.9, -5.0, 0.8, true], [-0.3, -4.95, -0.5, false]]) { const ch = new THREE.Group(); ch.position.set(x, fall ? 0.22 : 0, z); ch.rotation.set(fall ? Math.PI / 2 : 0, ry, fall ? 0.2 : 0.08); G.add(ch);
    box(0.42, 0.04, 0.42, M.wood, [0, 0.45, 0], [0, 0, 0], ch); box(0.42, 0.45, 0.04, M.wood, [0, 0.7, -0.2], [0, 0, fall ? 0 : 0.1], ch); for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) box(0.035, (lx > 0 && lz > 0) ? 0.22 : 0.45, 0.035, M.woodDark, [lx, (lx > 0 && lz > 0) ? 0.34 : 0.22, lz], [0, 0, 0], ch); }
  // ---------- Schutt überall: Steine, Ziegelbrocken, Putzplatten, Staubhaufen ----------
  const rubbleSpots = [[-0.7, -3.9, 1.3, 140], [2.9, -6.0, 0.6, 50], [-3.6, -1.0, 0.5, 40], [3.6, -0.6, 0.6, 50], [-2.0, 0.6, 1.4, 80], [0.5, -6.6, 0.8, 50], [-3.7, -4.0, 0.3, 30]];
  for (const [cx, cz, rr, n] of rubbleSpots) for (let i = 0; i < n; i++) { const r = Math.sqrt(rnd()) * rr, a = rnd() * 6.28, sz = 0.015 + rnd() * rnd() * 0.12;
    const m = mesh(new THREE.DodecahedronGeometry(sz, 0), rnd() < 0.25 ? M.brick : (rnd() < 0.5 ? M.rubble : rubDustM), G, [cx + Math.cos(a) * r, sz * 0.55, cz + Math.sin(a) * r], [rnd() * 3, rnd() * 3, rnd() * 3], [1, 0.6 + rnd() * 0.5, 1]); if (sz < 0.04) m.castShadow = false; }
  for (const [cx, cz, n] of [[-0.6, -3.7, 9], [3.3, -5.8, 4], [-2.4, 0.9, 6]]) for (let i = 0; i < n; i++) { const b = box(0.22, 0.07, 0.11, M.brick, [cx + (rnd() - 0.5) * 1.4, 0.04 + rnd() * 0.05, cz + (rnd() - 0.5) * 1.0], [(rnd() - 0.5) * 0.6, rnd() * 3, (rnd() - 0.5) * 0.5]); if (rnd() < 0.4) b.scale.x = 0.5; }
  // Putzplatten (von der Decke gefallen), unregelmäßig
  for (let i = 0; i < 22; i++) { const sh3 = new THREE.Shape(), rr = 0.08 + rnd() * 0.22; for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28, r = rr * (0.6 + rnd() * 0.5); k ? sh3.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh3.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    mesh(new THREE.ExtrudeGeometry(sh3, { depth: 0.025, bevelEnabled: false }), M.plaster, G, [-3.2 + rnd() * 6.6, 0.02 + rnd() * 0.03, -6.4 + rnd() * 6.0], [-Math.PI / 2 + (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.2, rnd() * 6]); }
  // weiche Staubhaufen
  for (const [x, z, r] of [[-0.8, -3.9, 0.7], [-0.2, -4.4, 0.4], [3.0, -6.0, 0.35], [-2.2, 0.4, 0.5], [3.7, -2.5, 0.3], [-3.7, -6.6, 0.4]]) mesh(new THREE.SphereGeometry(r, 18, 10, 0, 6.28, 0, Math.PI / 2), rubDustM, G, [x, -0.005, z], [0, rnd() * 3, 0], [1, 0.22, 0.8 + rnd() * 0.3]).castShadow = false;
  // Staubschleier auf den Dielen (weich, ohne Flimmern: polygonOffset, keine Tiefenschreibung)
  const dustDecal = canvasTex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 30 + rnd() * 110); gr.addColorStop(0, 'rgba(170,164,150,0.55)'); gr.addColorStop(1, 'rgba(170,164,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 18; i++) { g.strokeStyle = 'rgba(60,54,46,0.35)'; g.lineWidth = 3 + rnd() * 6; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.quadraticCurveTo(x + (rnd() - 0.5) * 200, y + (rnd() - 0.5) * 200, x + (rnd() - 0.5) * 300, y + (rnd() - 0.5) * 300); g.stroke(); } }, [1, 1]);
  const dd = mesh(new THREE.PlaneGeometry(8, 7), stdM({ map: dustDecal, transparent: true, roughness: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), G, [0, 0.002, -3.5], [-Math.PI / 2, 0, 0]); dd.castShadow = false; dd.userData.noAO = true;
  // zerbrochene, hochstehende Dielen am Schaufenster + Loch im Boden
  box(0.5, 0.02, 0.4, M.black, [-1.2, 0.001, -1.0], [0, 0, 0]);
  for (const [x, rz, ry, l] of [[-1.38, 0.5, 0.1, 0.8], [-1.2, -0.25, -0.05, 0.6], [-1.02, 0.35, 0.2, 0.7]]) box(0.15, 0.022, l, M.wood, [x, 0.08 + rz * 0.1, -1.0], [rz, ry, 0.15 * Math.sign(rz)]);
  for (let i = 0; i < 10; i++) box(0.012, 0.012, 0.05 + rnd() * 0.1, M.wood, [-1.2 + (rnd() - 0.5) * 0.8, 0.01, -1.0 + (rnd() - 0.5) * 0.7], [0, rnd() * 3, 0]);
  // herabhängende Putzlappen/Latten am Deckenloch + Bewehrungsstahl
  for (const [x, z, ry] of [[-1.5, -2.7, 0.3], [0.1, -2.35, -0.6], [1.2, -3.4, 1.2], [-1.85, -3.6, 1.6], [0.5, -4.7, -0.2]]) { const fl = new THREE.Group(); fl.position.set(x, H, z); fl.rotation.y = ry; G.add(fl);
    box(0.5 + rnd() * 0.3, 0.025, 0.25, M.plaster, [0, -0.12, 0.1], [1.0 + rnd() * 0.4, 0, 0], fl); for (let k = 0; k < 3; k++) box(0.03, 0.4 + rnd() * 0.5, 0.02, M.woodDark, [-0.2 + k * 0.18, -0.25, 0.05], [0.3 * rnd(), 0, (rnd() - 0.5) * 0.4], fl); }
  for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.6 + rnd() * 0.6, 6), M.rust, G, [-1.4 + rnd() * 2.6, H - 0.25, -2.6 - rnd() * 2], [(rnd() - 0.5) * 1.2, 0, (rnd() - 0.5) * 1.2]);
  // Wand-Ausbrüche: herausgebrochene Ziegel als echte Geometrie (Seitenwände)
  for (const [x, y, z, ry] of [[-3.86, 1.6, -5.2, Math.PI / 2], [3.86, 2.2, -2.2, -Math.PI / 2], [-3.86, 0.5, -2.0, Math.PI / 2]]) { const wg = new THREE.Group(); wg.position.set(x, y, z); wg.rotation.y = ry; G.add(wg);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { if (Math.hypot(c - 2.5, r - 2) > 2.6 || rnd() < 0.2) continue; box(0.2, 0.065, 0.06, M.brick, [(c - 2.5) * 0.215 + (r % 2) * 0.1, (r - 2) * 0.075, -0.01 - rnd() * 0.03], [0, 0, 0], wg); } }
  // ---------- Straße: Ziegelhaufen vor der eingestürzten Fassade, Glas und Papier am Gehweg ----------
  for (const [cx, cz, rr, n] of [[5.5, 15.4, 2.2, 160], [-2.6, 2.2, 0.9, 50], [2.4, 4.6, 0.7, 40], [-7.5, 9.5, 1.0, 50]]) for (let i = 0; i < n; i++) { const r = Math.sqrt(rnd()) * rr, a = rnd() * 6.28, sz = 0.03 + rnd() * rnd() * 0.22, hgt = (1 - r / rr) * (cx > 4 ? 0.9 : 0.15);
    const m = rnd() < 0.5 ? box(0.22, 0.07, 0.11, M.brick, [cx + Math.cos(a) * r, -0.12 + hgt * rnd() + 0.04, cz + Math.sin(a) * r * 0.6], [rnd() * 3, rnd() * 3, rnd() * 3]) : mesh(new THREE.DodecahedronGeometry(sz, 0), rnd() < 0.5 ? M.rubble : rubDustM, G, [cx + Math.cos(a) * r, -0.12 + hgt * rnd() + sz * 0.5, cz + Math.sin(a) * r * 0.6], [rnd() * 3, rnd() * 3, rnd() * 3]); }
  mesh(new THREE.SphereGeometry(2.0, 20, 10, 0, 6.28, 0, Math.PI / 2), rubDustM, G, [5.5, -0.15, 15.6], [0, 0, 0], [1.1, 0.35, 0.5]);
  for (let i = 0; i < 40; i++) { const sh4 = new THREE.Shape(); sh4.moveTo(0, 0); sh4.lineTo(0.04 + rnd() * 0.08, 0.01); sh4.lineTo(0.02, 0.05 + rnd() * 0.08); mesh(new THREE.ShapeGeometry(sh4), M.glass, G, [-3.4 + rnd() * 3.2, 0.03, 0.3 + rnd() * 1.6], [-Math.PI / 2, 0, rnd() * 6]).castShadow = false; }
  // kaltes, diffuses Tageslicht von oben (fällt durch das Deckenloch und die Front) – konstant, keine Bewegung
  const sun = new THREE.DirectionalLight(0xc8d4e0, 2.4); sun.position.set(-3, 14, 6); sun.target.position.set(0, 0, -2); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 14, bottom: -10, near: 1, far: 40 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3; G.add(sun, sun.target);
  // weiches Fülllicht innen (warm-grau, wie Licht von Staub reflektiert)
  const fillIn = new THREE.PointLight(0xb8b0a0, 14, 10, 1.4); fillIn.position.set(0.5, 2.7, -2.2); G.add(fillIn);
  // Lichtschacht unter dem Deckenloch (statische, weiche Volumen-Ebenen)
  const shaftM = new THREE.MeshBasicMaterial({ map: canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, w, h); }), color: 0xc8d4e0, transparent: true, opacity: 0.11, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const shafts = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6 + i * 0.25, H), shaftM.clone()); m.userData.hw = (1.6 + i * 0.25) / 2; shafts.push(m); m.position.set(-0.35 - 0.12 * i, H / 2, -3.5 + (i - 2) * 0.12); m.rotation.set(0, i * 0.6, -0.18); m.userData.noAO = true; G.add(m); }
  // Staubpartikel, die langsam im Licht schweben (groß genug, kein Pixel-Glitzern)
  const dustM = new THREE.SpriteMaterial({ map: softTex, color: 0xe0e4e8, transparent: true, opacity: 0.32, depthWrite: false });
  const dust = []; for (let i = 0; i < 160; i++) { const s = new THREE.Sprite(dustM); const x = -2.2 + rnd() * 3.6, y = 0.3 + rnd() * 3, z = -5 + rnd() * 3; s.position.set(x, y, z); s.scale.setScalar(0.012 + rnd() * 0.012); s.userData = { x, y, z, ph: rnd() * 6.28, v: 0.02 + rnd() * 0.03 }; G.add(s); dust.push(s); }
  // Nebelschwaden auf der Straße (weich, langsam, nahe der Kamera ausgeblendet)
  const fogM = new THREE.MeshBasicMaterial({ map: softTex, color: 0xa8b0b8, transparent: true, opacity: 0.18, depthWrite: false });
  const wisps = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.8), fogM.clone()); m.position.set(-12 + rnd() * 24, 0.5 + rnd() * 0.9, 4 + rnd() * 11); m.userData = { x0: m.position.x, v: 0.08 + rnd() * 0.08 }; G.add(m); wisps.push(m); }
  upd.push((t, cam) => {
    dust.forEach(d => { const u = d.userData; d.position.set(u.x + Math.sin(t * 0.3 + u.ph) * 0.15, u.y + ((t * u.v + u.ph) % 1) * 0.3 - 0.15 + Math.sin(t * 0.5 + u.ph) * 0.05, u.z + Math.cos(t * 0.25 + u.ph) * 0.15); d.visible = !cam || !cam.isCamera || d.position.distanceTo(cam.position) > 1.2; }); // nahe der Kamera ausblenden (sonst weißer Unschärfe-Fleck)
    if (cam && cam.isCamera) { const lp = new THREE.Vector3(); shafts.forEach(m => { m.updateMatrixWorld(); m.worldToLocal(lp.copy(cam.position)); const dx = Math.max(0, Math.abs(lp.x) - m.userData.hw), dy = Math.max(0, Math.abs(lp.y) - H / 2), dd = Math.hypot(dx, dy, lp.z); const k = Math.min(1, Math.max(0, (dd - 0.6) / 1.6)); m.material.opacity = shaftM.opacity * k * k * (3 - 2 * k); }); } // Lichtschacht nahe der Kamera weich ausblenden (sonst wandernde Kante = Helligkeitssprung)
    wisps.forEach(w => { const u = w.userData; w.position.x = ((u.x0 + 12 + t * u.v) % 24) - 12; w.quaternion.copy(cam.quaternion); const d = w.position.distanceTo(cam.position); const edge = Math.min(1, (12 - Math.abs(w.position.x)) / 3); w.material.opacity = 0.18 * Math.min(1, Math.max(0, (d - 2.5) / 3)) * Math.max(0, edge); });
  });

  // ================= HINTERHOF (Folge 2+): hinter der Hintertür, z = -7 … -17 =================
  reseed(9100);
  // Hintertür an Scharnier (x 2.125) – shot.backOpen öffnet sie nach außen
  const backPivot = new THREE.Group(); backPivot.position.set(2.125, 0, -6.9); G.add(backPivot); backPivot.updateMatrixWorld();
  G.children.filter(o => o !== backPivot && o.isMesh && o.position.x > 2.1 && o.position.x < 3.1 && o.position.z > -6.93 && o.position.z < -6.84 && o.position.y < 2.3).forEach(o => backPivot.attach(o));
  const cobC = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 18, '#5e5c58'); for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 ? -16 : 0; x < w; x += 32) { const c = 70 + rnd() * 30 | 0; g.fillStyle = `rgb(${c},${c - 2},${c - 6})`; g.beginPath(); g.roundRect?.(x + 2, y + 2, 28, 28, 6); g.fill(); }
    g.strokeStyle = 'rgba(20,20,18,0.6)'; for (let i = 0; i < 8; i++) crackPath(g, rnd() * w, rnd() * h, 24, rnd() * 6.28, 2, 'rgba(25,25,22,0.7)'); }, [4, 4]);
  const yard = mesh(new THREE.PlaneGeometry(18, 10.5), stdM({ map: cobC, roughness: 0.93 }), G, [0, 0.0, -12.2], [-Math.PI / 2, 0, 0]); yard.castShadow = false;
  // Schicht: nasse Stellen / Moos zwischen den Steinen
  const wetT = canvasTex(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 4, x, y, 20 + rnd() * 70); const moss = rnd() < 0.4; gr.addColorStop(0, moss ? 'rgba(50,66,30,0.6)' : 'rgba(18,20,22,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
  const wy = mesh(new THREE.PlaneGeometry(18, 10.5), stdM({ map: wetT, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), G, [0, 0.003, -12.2], [-Math.PI / 2, 0, 0]); wy.castShadow = false; wy.userData.noAO = true;
  box(0.62, H, 0.25, M.plaster, [1.8, H / 2, -7]); // Lücke links der Hintertür schließen (sonst Blick in den Hof)
  // Rückfassade des Ladens: Obergeschoss mit leeren Fenstern + Regenrinne
  box(8.5, 3.2, 0.25, M.plasterOut, [0, H + 1.6, -7.0]); for (const x of [-2.6, 0, 2.6]) { box(1.0, 1.3, 0.27, M.black, [x, H + 1.6, -7.0]); box(1.15, 0.08, 0.3, M.concrete, [x, H + 0.9, -7.12]); }
  mesh(new THREE.CylinderGeometry(0.05, 0.05, H + 3.2, 10), M.rust, G, [-3.9, (H + 3.2) / 2, -7.2]); box(8.4, 0.1, 0.14, M.rust, [0, H + 3.15, -7.2]);
  claw(G, 3.3, 2.0, -7.14, Math.PI, 1.0);
  // Nachbargebäude links (hohe Brandwand, Fenster vernagelt) und rechts (Ziegelmauer, halb eingestürzt)
  const wallL = stdM({ map: rep(plasterC, 3, 2), normalMap: rep(plasterN, 3, 2), color: 0x9a9286, roughness: 0.95 });
  box(0.4, 7, 11, wallL, [-7.6, 3.5, -12.5]); for (const z of [-9.5, -13, -16]) for (const y of [1.6, 4.6]) { box(0.42, 1.3, 0.9, M.black, [-7.6, y, z]); for (let k = 0; k < 3; k++) box(0.05, 0.14, 1.05, M.woodDark, [-7.36, y - 0.4 + k * 0.4, z], [0.2 * (rnd() - 0.5), 0, 0]); }
  const brickC = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#3a3430'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 22) for (let x = (y / 22) % 2 ? -24 : 0; x < w; x += 48) { const r = 110 + rnd() * 40 | 0; g.fillStyle = `rgb(${r},${r * 0.5 | 0},${r * 0.38 | 0})`; g.fillRect(x + 2, y + 2, 44, 18); } }, [3, 1.5]);
  const brickW = stdM({ map: brickC, roughness: 0.95 });
  box(0.4, 2.6, 6, brickW, [6.8, 1.3, -10.5]); box(0.4, 1.2, 3.5, brickW, [6.8, 0.6, -15.2], [0, 0, 0.05]);
  for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 1.4; box(0.22, 0.07, 0.11, M.brick, [6.2 + Math.cos(a) * r * 0.6, 0.04 + rnd() * 0.35 * (1 - r / 1.4), -13.6 + Math.sin(a) * r], [rnd() * 3, rnd() * 3, rnd() * 3]); }
  // Holzzaun hinten mit Tor-Lücke (x 2.6 … 4.2) – Ausgang zur Gasse
  for (let x = -7.3; x < 6.6; x += 0.17) { if (x > 2.6 && x < 4.2) continue; const tilt = (rnd() - 0.5) * 0.08, hh = 1.9 + rnd() * 0.25; if (rnd() < 0.06) continue; box(0.14, hh, 0.035, M.woodDark, [x, hh / 2, -17.2], [0, 0, tilt]); }
  box(14, 0.09, 0.05, M.woodDark, [-0.4, 0.5, -17.15]); box(14, 0.09, 0.05, M.woodDark, [-0.4, 1.5, -17.15]);
  const gate = new THREE.Group(); gate.position.set(4.2, 0, -17.2); gate.rotation.y = 1.1; G.add(gate); for (let k = 0; k < 9; k++) box(0.15, 1.9, 0.035, M.woodDark, [-0.1 - k * 0.17, 0.98, 0], [0, 0, 0], gate); box(1.5, 0.09, 0.05, M.woodDark, [-0.75, 0.5, 0.03], [0, 0, 0.4], gate);
  // GROSSER MÜLLCONTAINER (Versteck): grün, rostig, Deckel halb offen, Krallenspuren
  const dump = new THREE.Group(); dump.position.set(-2.4, 0, -10.6); dump.rotation.y = 0.12; G.add(dump); const dM = stdM({ map: paintRust('#2e5a3a'), roughness: 0.75, metalness: 0.35 });
  box(2.0, 1.15, 1.15, dM, [0, 0.72, 0], [0, 0, 0], dump); box(2.08, 0.06, 1.2, M.darkSteel, [0, 1.32, 0], [0, 0, 0], dump);
  const lid1 = box(0.98, 0.05, 1.2, dM, [-0.5, 1.37, 0.0], [0, 0, 0], dump); const lid2 = box(0.98, 0.05, 1.2, dM, [0.5, 1.55, -0.45], [-0.75, 0, 0], dump);
  for (const [x, z] of [[-0.85, 0.45], [0.85, 0.45], [-0.85, -0.45], [0.85, -0.45]]) mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 14), M.tire, dump, [x, 0.08, z], [Math.PI / 2, 0, 0]);
  claw(dump, -0.4, 1.05, 0.58, 0, 0.7); claw(dump, 0.3, 1.0, 0.58, 0, 0.6);
  for (let i = 0; i < 9; i++) mesh(new THREE.DodecahedronGeometry(0.1 + rnd() * 0.12, 0), stdM({ color: [0x2a2a2c, 0x3a3020, 0x5a5048][i % 3], roughness: 0.8, flatShading: true }), G, [-2.4 + (rnd() - 0.5) * 2.4, 0.08, -9.7 + rnd() * 0.5], [rnd() * 3, rnd() * 3, rnd() * 3], [1, 0.7, 1]); // Müllsäcke
  // Mülltonnen (eine umgekippt, Inhalt verstreut)
  for (const [x, z, fall] of [[5.4, -8.0, 0], [5.95, -8.3, 0], [4.9, -8.9, 1]]) { const b = new THREE.Group(); b.position.set(x, fall ? 0.32 : 0, z); b.rotation.set(fall ? Math.PI / 2 : 0, fall ? 0.7 : rnd(), 0); G.add(b); mesh(new THREE.CylinderGeometry(0.3, 0.27, 0.95, 16), stdM({ map: paintRust(fall ? '#3a3a3c' : '#4a4a30'), roughness: 0.75, metalness: 0.3 }), b, [0, 0.48, 0]); mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 16), M.darkSteel, b, [0, fall ? -0.25 : 0.98, fall ? 0.4 : 0]); }
  for (let i = 0; i < 14; i++) mesh(new THREE.PlaneGeometry(0.12 + rnd() * 0.15, 0.1 + rnd() * 0.12), stdM({ color: [0xd8d0c0, 0xb0a890, 0x8a7a60][i % 3], roughness: 0.9, side: THREE.DoubleSide }), G, [4.4 + (rnd() - 0.5) * 1.8, 0.012, -9.4 + (rnd() - 0.5) * 1.4], [-Math.PI / 2, 0, rnd() * 6]).castShadow = false;
  // Paletten-Stapel + lose Bretter
  for (let k = 0; k < 4; k++) { const pg = new THREE.Group(); pg.position.set(1.4 + (rnd() - 0.5) * 0.1, k * 0.15, -13.4); pg.rotation.y = 0.3 + (rnd() - 0.5) * 0.15; G.add(pg); for (let s = 0; s < 5; s++) box(0.12, 0.025, 1.2, M.wood, [-0.5 + s * 0.25, 0.135, 0], [0, 0, 0], pg); for (const x of [-0.5, 0, 0.5]) box(0.1, 0.1, 1.2, M.woodDark, [x, 0.07, 0], [0, 0, 0], pg); }
  for (let i = 0; i < 5; i++) box(0.14, 0.025, 1.0 + rnd() * 0.6, M.wood, [0.2 + rnd() * 1.4, 0.015, -12.0 - rnd() * 0.8], [0, rnd() * 3, 0]);
  // Wäscheleine mit vergessener Wäsche (bewegt sich kaum merklich)
  const poleM = stdM({ map: paintRust('#6a6a60'), roughness: 0.7, metalness: 0.4 }); for (const x of [-6.6, -1.2]) mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.3, 10), poleM, G, [x, 1.15, -14.6]);
  mesh(new THREE.CylinderGeometry(0.006, 0.006, 5.4, 4), M.darkSteel, G, [-3.9, 2.1, -14.6], [0, 0, Math.PI / 2]).castShadow = false;
  const grime2 = (col) => canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#' + col.toString(16).padStart(6, '0'); g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 1, x, y, 8 + rnd() * 20); gr.addColorStop(0, 'rgba(60,50,40,0.45)'); gr.addColorStop(1, 'rgba(60,50,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(40,30,20,0.4)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const cloths = []; for (const [x, w, hh, col] of [[-5.9, 0.7, 0.9, 0xb04030], [-4.9, 0.55, 0.6, 0xd8d4c8], [-3.9, 0.9, 1.1, 0x405a80], [-2.6, 0.5, 0.75, 0xc8b060], [-1.9, 0.45, 0.5, 0xd8d4c8]]) { const m = mesh(new THREE.PlaneGeometry(w, hh, 4, 4), stdM({ map: grime2(col), roughness: 0.95, side: THREE.DoubleSide }), G, [x, 2.1 - hh / 2, -14.6]); m.geometry.translate(0, -0.0, 0); m.userData.x = x; cloths.push(m); }
  upd.push((t) => cloths.forEach((c, i) => { c.rotation.x = Math.sin(t * 0.6 + i * 1.7) * 0.06; }));
  // alter Lieferwagen (Kastenwagen), Hecktür offen, Reifen platt, Krallenspuren
  const van = new THREE.Group(); van.position.set(4.6, 0, -14.4); van.rotation.y = -0.35; G.add(van); const vM = stdM({ map: paintRust('#c8c4b4'), roughness: 0.75, metalness: 0.2 });
  box(1.9, 1.9, 3.6, vM, [0, 1.25, -0.3], [0, 0, 0], van); box(1.9, 1.3, 1.2, vM, [0, 0.95, 2.0], [0, 0, 0], van); box(1.8, 0.6, 0.05, stdM({ color: 0x1a2026, roughness: 0.4 }), [0, 1.35, 2.58], [-0.35, 0, 0], van);
  for (const [x, z, fl] of [[-0.95, 1.8, 0], [0.95, 1.8, 1], [-0.95, -1.3, 0], [0.95, -1.3, 0]]) mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 20), M.tire, van, [x, fl ? 0.26 : 0.36, z], [0, 0, Math.PI / 2], [1, 1, fl ? 0.75 : 1]);
  const vd = new THREE.Group(); vd.position.set(0.95, 0.3, -2.1); vd.rotation.y = -1.9; van.add(vd); box(0.92, 1.85, 0.04, vM, [-0.46, 0.93, 0], [0, 0, 0], vd);
  box(1.8, 1.8, 0.02, M.black, [0, 1.25, -2.08], [0, 0, 0], van); claw(van, 0.96, 1.9, 0.6, Math.PI / 2, 1.1);
  mesh(new THREE.PlaneGeometry(1.4, 0.4), stdM({ map: canvasTex(512, 128, (g, w, h) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, w, h); g.fillStyle = '#2a4a7a'; g.font = 'bold 64px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BÄCKEREI HAHN', w / 2, h / 2); }), transparent: true, roughness: 0.8 }), van, [0.955, 1.6, 0.0], [0, Math.PI / 2, 0]);
  // KELLERLUKE (zwei Stahlklappen im Boden) – für später
  const hatch = new THREE.Group(); hatch.position.set(-5.4, 0, -9.0); G.add(hatch); box(1.5, 0.18, 1.2, M.concrete, [0, 0.09, 0], [0, 0, 0], hatch); const hatchDoors = [-0.36, 0.36].map(x => box(0.7, 0.03, 1.05, stdM({ map: paintRust('#4a4a48'), roughness: 0.7, metalness: 0.5 }), [x, 0.195, 0], [0, 0, 0], hatch));
  box(1.56, 0.06, 0.06, M.rust, [0, 0.2, 0.6], [0, 0, 0], hatch); box(1.56, 0.06, 0.06, M.rust, [0, 0.2, -0.6], [0, 0, 0], hatch); for (const x of [-0.5, 0.5]) mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 14), M.rust, hatch, [x * 0.7, 0.22, 0.25], [Math.PI / 2, 0, 0]);
  for (let k = 0; k < 7; k++) mesh(new THREE.TorusGeometry(0.035, 0.009, 5, 10), M.darkSteel, hatch, [-0.1 + k * 0.035, 0.215, 0.25 + (k % 2) * 0.01], [k % 2 ? Math.PI / 2 : 0, 0, 0]); // Kette
  box(0.05, 0.05, 0.3, M.rust, [0, 0.23, 0], [0, 0, 0], hatch).name = 'hatchBolt'; mesh(new THREE.PlaneGeometry(1.36, 1.06), M.black, hatch, [0, 0.183, 0], [-Math.PI / 2, 0, 0]).castShadow = false;
  // Hoflaterne (aus), schief; Pfützen; Unkraut und Schutt
  const hofL = new THREE.Group(); hofL.position.set(-6.8, 0, -12.0); hofL.rotation.z = 0.08; G.add(hofL); mesh(new THREE.CylinderGeometry(0.05, 0.07, 3.6, 10), poleM, hofL, [0, 1.8, 0]); box(0.5, 0.05, 0.05, poleM, [0.25, 3.55, 0], [0, 0, 0], hofL); mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.18, 10), M.darkSteel, hofL, [0.48, 3.45, 0]);
  for (const [x, z, r] of [[0.6, -9.6, 0.9], [-4.2, -12.4, 0.7], [3.2, -11.4, 0.6]]) { const p = mesh(new THREE.CircleGeometry(r, 24), stdM({ color: 0x1c2024, roughness: 0.12, metalness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), G, [x, 0.006, z], [-Math.PI / 2, 0, 0], [1, 0.6 + rnd() * 0.3, 1]); p.castShadow = false; }
  for (let i = 0; i < 26; i++) weedTuft(-7.2 + rnd() * 13.8, 0, -7.4 - rnd() * 9.6, 8, 0.8, rnd() < 0.5);
  for (let i = 0; i < 18; i++) weedTuft(-7.0 + rnd() * 13.5, 0, -17.0 + rnd() * 0.3, 10, 1.2, rnd() < 0.5);
  for (let i = 0; i < 90; i++) { const sz = 0.03 + rnd() * rnd() * 0.18; mesh(new THREE.DodecahedronGeometry(sz, 0), rnd() < 0.5 ? M.rubble : M.brick, G, [-7 + rnd() * 13.5, sz * 0.4, -7.5 - rnd() * 9.4], [rnd() * 3, rnd() * 3, rnd() * 3]); }
  // Nebel im Hof (weich, langsam, nahe der Kamera ausgeblendet)
  const hofWisps = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.4), fogM.clone()); m.position.set(-7 + rnd() * 14, 0.4 + rnd() * 0.7, -9 - rnd() * 8); m.userData = { x0: m.position.x, v: 0.06 + rnd() * 0.06 }; G.add(m); hofWisps.push(m); }
  upd.push((t, cam) => { if (!cam || !cam.isCamera) return; hofWisps.forEach(w => { const u = w.userData; w.position.x = ((u.x0 + 8 + t * u.v) % 16) - 8; w.quaternion.copy(cam.quaternion); const d = w.position.distanceTo(cam.position); const edge = Math.min(1, (8 - Math.abs(w.position.x)) / 2.5); w.material.opacity = 0.16 * Math.min(1, Math.max(0, (d - 2.5) / 3)) * Math.max(0, edge); }); });
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 20, bottom: -20, near: 1, far: 50 }); sun.shadow.camera.updateProjectionMatrix();
  return { G, cup, loosePlank, door, backDoor, backPivot, hatchDoors, sun, hemi, fillIn, shaftM, dustM, update: (t, cam) => upd.forEach(f => f(t, cam)), benchTop: new THREE.Vector3(-3.35, 0.955, -3.2) };
}

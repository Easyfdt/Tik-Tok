// KEIN EINZIGER LAUT – Kanalkammer hinter dem Kellertunnel (Folge 4+).
// Lokales System: Tunnel mündet bei z = 0 (x -0.65 … 0.65), Kammer x -5 … 5, z 0 … -9.
// Vorderer Steg z 0 … -2.2, Kanal (Wasser) z -2.2 … -4.6, hinterer Steg z -4.6 … -9.
// Planken-Brücke bei x -2.6. Leiter an der Rückwand bei x -3.6 hoch zum Lichtschacht.
// Miras Nest auf dem hinteren Steg bei x 2.6, z -7.4. Alle Lichter konstant (kein Flackern).
import * as THREE from 'three';
import { canvasTex, noise, rnd, reseed, softTex } from './tex.js';

export function buildKanal(parent, at = [40, 0, -11]) {
  reseed(9500);
  const G = new THREE.Group(); G.position.set(...at); parent.add(G);
  const std = o => new THREE.MeshStandardMaterial(o);
  const mesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1], par = G) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; };
  const box = (w, h, d, mat, pos, rot = [0, 0, 0], par) => mesh(new THREE.BoxGeometry(w, h, d), mat, pos, rot, [1, 1, 1], par);
  const W = 2.0; // Wandhöhe bis Gewölbeansatz
  // ---------- Texturen ----------
  const brickT = (rx, ry, moss) => canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#26211c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) for (let x = (y / 24) % 2 ? -26 : 0; x < w; x += 52) { const r = 80 + rnd() * 38 | 0; g.fillStyle = `rgb(${r},${r * 0.55 | 0},${r * 0.42 | 0})`; g.fillRect(x + 2, y + 2, 48, 20); }
    for (let i = 0; i < 14; i++) { const x = rnd() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(16,22,16,0)'); gr.addColorStop(1, 'rgba(16,22,16,0.8)'); g.fillStyle = gr; g.fillRect(x, rnd() * h * 0.3, 16 + rnd() * 50, h); }
    if (moss) { const gr = g.createLinearGradient(0, h * 0.6, 0, h); gr.addColorStop(0, 'rgba(40,60,30,0)'); gr.addColorStop(1, 'rgba(40,60,30,0.85)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  }, [rx, ry]);
  const floorT = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 24, '#3e3a36'); g.strokeStyle = 'rgba(15,14,12,0.6)'; g.lineWidth = 3; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 20 + rnd() * 50); gr.addColorStop(0, 'rgba(12,16,12,0.6)'); gr.addColorStop(1, 'rgba(12,16,12,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, [3, 3]);
  const woodT = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, 20, '#4e3c2a'); g.strokeStyle = 'rgba(25,18,10,0.55)'; for (let i = 0; i < 30; i++) { g.lineWidth = 1 + rnd() * 2; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 20, w * 0.6, y + (rnd() - 0.5) * 20, w, y); g.stroke(); } });
  const waterT = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},0.18)`; g.lineWidth = 1 + rnd() * 3; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.ellipse(x, y, 10 + rnd() * 30, 3 + rnd() * 6, 0, 0, 7); g.stroke(); } }, [4, 2]);
  const M = { brick: std({ map: brickT(3, 1, true), roughness: 0.92 }), brickV: std({ map: brickT(4, 2, false), roughness: 0.95, side: THREE.BackSide }), floor: std({ map: floorT, roughness: 0.9 }), wood: std({ map: woodT, roughness: 0.85 }),
    iron: std({ color: 0x2a2a2c, roughness: 0.55, metalness: 0.6 }), rust: std({ color: 0x5a3020, roughness: 0.85, metalness: 0.35 }), black: std({ color: 0x030303, roughness: 1 }),
    cloth: std({ color: 0x6a5a7a, roughness: 1 }), cloth2: std({ color: 0x9a6a3a, roughness: 1 }), cloth3: std({ color: 0x3a5a4a, roughness: 1 }), fur: std({ color: 0x8a6440, roughness: 1 }), wax: std({ color: 0xe8dcc0, roughness: 0.6 }), can: std({ color: 0x8a8e92, roughness: 0.4, metalness: 0.8 }) };

  // ---------- Kammer ----------
  // Stirnwand mit Tunnelmündung
  box(4.35, W + 2.4, 0.3, M.brick, [-2.825, (W + 2.4) / 2, 0.15]); box(4.35, W + 2.4, 0.3, M.brick, [2.825, (W + 2.4) / 2, 0.15]); box(1.3, W + 2.4 - 1.6, 0.3, M.brick, [0, 1.6 + (W + 2.4 - 1.6) / 2, 0.15]);
  // Rückwand, Seitenwände (mit dunklen Kanal-Bögen links/rechts)
  box(10, W + 2.4, 0.3, M.brick, [0, (W + 2.4) / 2, -9.15]);
  for (const s of [-1, 1]) {
    box(0.3, W, 2.2, M.brick, [s * 5.15, W / 2, -1.1]); box(0.3, W, 4.4, M.brick, [s * 5.15, W / 2, -6.8]);
    box(0.3, 0.6, 2.4, M.brick, [s * 5.15, W - 0.3 + 0.0, -3.4]); // Sturz über Kanalbogen
    mesh(new THREE.PlaneGeometry(2.4, 3.2), M.black, [s * 5.05, -0.4, -3.4], [0, -s * Math.PI / 2, 0]).castShadow = false; // Bogen ins Dunkel
  }
  // Gewölbe (halber Zylinder, gestaucht)
  const vaultGeo = new THREE.CylinderGeometry(5.0, 5.0, 9.3, 40, 1, true, Math.PI / 2, Math.PI); vaultGeo.rotateX(Math.PI / 2);
  const vault = mesh(vaultGeo, M.brickV, [0, W, -4.5], [0, 0, 0], [1, 0.45, 1]);
  // Gurtbögen aus Ziegel (flach, damit sie nicht ins Bild schneiden)
  for (const z of [-1.4, -4.5, -7.6]) { const arc = mesh(new THREE.TorusGeometry(5.0, 0.14, 6, 32, Math.PI), M.brick, [0, W, z], [0, 0, 0], [1, 0.45, 1]); arc.castShadow = false; }
  // Stege
  mesh(new THREE.PlaneGeometry(10, 2.2), M.floor, [0, 0, -1.1], [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(10, 4.4), M.floor, [0, 0, -6.8], [-Math.PI / 2, 0, 0]);
  // Kanalrinne
  for (const z of [-2.2, -4.6]) { mesh(new THREE.PlaneGeometry(10, 1.4), M.brick, [0, -0.7, z], [0, z > -3 ? Math.PI : 0, 0]); box(10, 0.1, 0.14, std({ color: 0x4a4440, roughness: 0.9 }), [0, -0.02, z]); }
  mesh(new THREE.PlaneGeometry(10, 2.4), M.floor, [0, -1.4, -3.4], [-Math.PI / 2, 0, 0]);
  const waterM = new THREE.MeshStandardMaterial({ color: 0x04070a, roughness: 1, metalness: 0, envMapIntensity: 0, bumpMap: waterT, bumpScale: 0.5 });
  const water = mesh(new THREE.PlaneGeometry(10.4, 2.4), waterM, [0, -0.55, -3.4], [-Math.PI / 2, 0, 0]); water.castShadow = false;
  // Brücke aus Planken
  for (let i = 0; i < 5; i++) box(0.16, 0.05, 2.7, M.wood, [-2.9 + i * 0.15, 0.03, -3.4], [0, (rnd() - 0.5) * 0.04, (rnd() - 0.5) * 0.03]);
  box(0.7, 0.06, 0.08, M.wood, [-2.6, 0.07, -2.6]); box(0.7, 0.06, 0.08, M.wood, [-2.6, 0.07, -4.2]);
  // Rohre an den Wänden
  for (const [x, y, z, len, rx, rz] of [[-4.85, 1.6, -4.5, 9, Math.PI / 2, 0], [-4.8, 1.3, -4.5, 9, Math.PI / 2, 0], [4.85, 1.7, -4.5, 9, Math.PI / 2, 0], [0, 2.3, -8.85, 10, 0, Math.PI / 2]]) mesh(new THREE.CylinderGeometry(0.08, 0.08, len, 10), x > 0 ? M.rust : M.iron, [x, y, z], [rx, 0, rz]);
  for (const z of [-1, -4, -7]) box(0.12, 0.3, 0.06, M.iron, [-4.92, 1.45, z]);
  // ---------- Leiter + Lichtschacht ----------
  for (const x of [-3.85, -3.35]) box(0.05, 3.8, 0.05, M.iron, [x, 1.9, -8.85]);
  for (let i = 0; i < 12; i++) box(0.5, 0.035, 0.035, M.iron, [-3.6, 0.3 + i * 0.3, -8.85]);
  const shaftDisk = mesh(new THREE.CircleGeometry(0.55, 24), new THREE.MeshBasicMaterial({ color: 0x9aa8b8 }), [-3.6, 3.48, -8.5], [Math.PI / 2, 0, 0]); shaftDisk.castShadow = false; shaftDisk.receiveShadow = false;
  const shaftCyl = mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.6, 20, 1, true), std({ color: 0x1a1c1e, roughness: 1, side: THREE.BackSide }), [-3.6, 4.3, -8.5]);
  const shaftM = new THREE.MeshBasicMaterial({ map: canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, w, h); }), color: 0xb8c8dc, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const shafts = []; for (let i = 0; i < 3; i++) { const m = mesh(new THREE.PlaneGeometry(1.1, 3.4), shaftM.clone(), [-3.6 + i * 0.05, 1.75, -8.4 + i * 0.05], [0, i * 1.0, 0]); m.castShadow = false; m.receiveShadow = false; shafts.push(m); }
  const shaftSpot = new THREE.SpotLight(0xc0cce0, 0, 9, 0.5, 0.7, 1.2); shaftSpot.position.set(-3.6, 5.5, -8.4); shaftSpot.target.position.set(-3.2, 0, -7.6); shaftSpot.castShadow = true; shaftSpot.shadow.mapSize.set(1024, 1024); G.add(shaftSpot, shaftSpot.target);
  // ---------- Miras Nest ----------
  box(1.6, 0.12, 1.2, M.wood, [2.6, 0.06, -7.6], [0, 0.1, 0]); // Palette
  box(1.4, 0.1, 1.0, std({ color: 0x7a7060, roughness: 1 }), [2.6, 0.17, -7.6], [0, 0.1, 0]); // Matratze
  box(1.0, 0.05, 0.9, M.cloth, [2.4, 0.245, -7.5], [0.03, 0.3, 0.02]); box(0.7, 0.05, 0.6, M.cloth2, [3.0, 0.25, -7.8], [0, -0.4, 0.03]);
  // Teddy
  const ted = new THREE.Group(); ted.position.set(3.15, 0.25, -7.25); ted.rotation.y = -0.6; G.add(ted);
  mesh(new THREE.SphereGeometry(0.11, 14, 10), M.fur, [0, 0.11, 0], [0, 0, 0], [1, 1.15, 0.9], ted); mesh(new THREE.SphereGeometry(0.08, 14, 10), M.fur, [0, 0.29, 0], [0, 0, 0], [1, 1, 1], ted);
  for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(0.03, 8, 6), M.fur, [s * 0.06, 0.36, 0], [0, 0, 0], [1, 1, 1], ted); mesh(new THREE.SphereGeometry(0.04, 8, 6), M.fur, [s * 0.1, 0.03, 0.05], [0, 0, 0], [1, 1, 1], ted); }
  // Dosen, Kiste, Kerzenlaterne
  for (let i = 0; i < 7; i++) mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 12), M.can, [1.6 + rnd() * 0.5, 0.05, -8.4 + rnd() * 0.6], rnd() < 0.3 ? [Math.PI / 2, rnd() * 3, 0] : [0, 0, 0]);
  box(0.5, 0.4, 0.4, M.wood, [1.65, 0.2, -6.9], [0, 0.3, 0]);
  const nestLan = new THREE.Group(); nestLan.position.set(1.65, 0.4, -6.9); G.add(nestLan); box(0.12, 0.18, 0.12, M.iron, [0, 0.09, 0], [0, 0.2, 0], nestLan);
  const nestFlame = mesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffc070 }), [0, 0.12, 0], [0, 0, 0], [1, 1.4, 1], nestLan); nestFlame.castShadow = false;
  const nestL = new THREE.PointLight(0xffa850, 0, 7, 1.4); nestL.position.set(1.65, 0.85, -6.8); nestL.castShadow = true; nestL.shadow.mapSize.set(512, 512); G.add(nestL);
  // Zeichnungen an der Rückwand: Kirche, Monster, vier Kinder, Pfeile
  const pages = [
    g => { g.strokeStyle = '#2a2420'; g.lineWidth = 5; g.beginPath(); g.moveTo(60, 230); g.lineTo(60, 120); g.lineTo(128, 50); g.lineTo(196, 120); g.lineTo(196, 230); g.closePath(); g.stroke(); g.beginPath(); g.moveTo(128, 50); g.lineTo(128, 10); g.moveTo(110, 25); g.lineTo(146, 25); g.stroke(); g.font = 'bold 26px "DejaVu Sans"'; g.fillStyle = '#2a2420'; g.textAlign = 'center'; g.fillText('SICHER?', 128, 250); },
    g => { g.fillStyle = '#141210'; g.beginPath(); g.ellipse(128, 90, 34, 50, 0, 0, 7); g.fill(); g.strokeStyle = '#141210'; g.lineWidth = 7; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(128, 130 + k * 12); g.bezierCurveTo(60 - k * 8, 150, 40, 200, 30 + k * 10, 250); g.stroke(); g.beginPath(); g.moveTo(128, 130 + k * 12); g.bezierCurveTo(196 + k * 8, 150, 216, 200, 226 - k * 10, 250); g.stroke(); } },
    g => { g.fillStyle = '#141210'; g.beginPath(); g.ellipse(80, 120, 26, 40, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(180, 140, 26, 40, 0, 0, 7); g.fill(); g.font = 'bold 60px "DejaVu Sans"'; g.textAlign = 'center'; g.fillStyle = '#8a1a14'; g.fillText('2', 128, 240); },
  ];
  pages.forEach((fn, i) => { const tex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d8d0bc'; g.fillRect(0, 0, w, h); for (let k = 0; k < 400; k++) { g.fillStyle = `rgba(90,70,40,${rnd() * 0.08})`; g.fillRect(rnd() * w, rnd() * h, 3, 3); } fn(g); });
    const m = mesh(new THREE.PlaneGeometry(0.42, 0.42), std({ map: tex, roughness: 0.95 }), [2.0 + i * 0.5, 1.05 + (i % 2) * 0.12, -8.98], [0, 0, (rnd() - 0.5) * 0.2]); m.castShadow = false; });
  // ---------- Kleinkram: Schutt, Pfützen, Gitter ----------
  for (let i = 0; i < 50; i++) box(0.18, 0.06, 0.09, M.brick, [(rnd() - 0.5) * 9, 0.03 + rnd() * 0.04, -0.3 - rnd() * 1.6 - (rnd() < 0.5 ? 0 : 5.6)], [rnd() * 3, rnd() * 3, rnd() * 3]);
  const grate = new THREE.Group(); grate.position.set(4.9, 0.6, -3.4); G.add(grate); for (let k = 0; k < 8; k++) box(0.04, 1.4, 0.04, M.rust, [0, -0.3, -1.0 + k * 0.28], [0, 0, 0], grate); box(0.05, 0.05, 2.2, M.rust, [0, 0.35, 0], [0, 0, 0], grate);
  for (const [x, z] of [[1.2, -1.2], [-1.6, -6.2]]) { const p = mesh(new THREE.CircleGeometry(0.5, 20), std({ color: 0x10141a, roughness: 0.08, metalness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), [x, 0.004, z], [-Math.PI / 2, 0, 0], [1, 0.6, 1]); p.castShadow = false; }
  const fill = new THREE.HemisphereLight(0x8098b4, 0x2a241a, 0); G.add(fill);
  const waterL = new THREE.PointLight(0x9ab4d0, 0, 7, 1.4); waterL.position.set(-1.4, 2.5, -1.5); G.add(waterL);

  // ---------- Steuerung: shot.kanal = { schacht, nest, fill, wasser } (Werte oder [a, b, t0, t1]) ----------
  const ramp = (v, lt, d = 0) => Array.isArray(v) ? (() => { const q = Math.min(1, Math.max(0, (lt - v[2]) / (v[3] - v[2]))); return v[0] + (v[1] - v[0]) * q * q * (3 - 2 * q); })() : (v ?? d);
  function update(t, lt, shot, cam) {
    const k = shot.kanal || {}; const on = !!shot.kanal;
    const sc = on ? ramp(k.schacht, lt, 1) : 0, ne = on ? ramp(k.nest, lt, 1) : 0;
    shaftSpot.intensity = 18 * sc; shaftDisk.material.color.setRGB(0.08 + 0.32 * sc, 0.09 + 0.35 * sc, 0.1 + 0.4 * sc);
    shafts.forEach(m => { m.material.opacity = 0.1 * sc; if (cam && cam.isCamera) { const d = m.getWorldPosition(new THREE.Vector3()).distanceTo(cam.position); m.material.opacity *= Math.min(1, Math.max(0, (d - 1.2) / 1.5)); } });
    nestL.intensity = 7 * ne; nestFlame.visible = ne > 0.05; fill.intensity = on ? (k.fill ?? 1.1) : 0; waterL.intensity = on ? ramp(k.rim, lt, 0) : 0;
    waterT.offset.set(t * 0.03, Math.sin(t * 0.4) * 0.01);
  }
  return { G, update, at: new THREE.Vector3(...at) };
}

// Bruchgrund: Keller unter der Bäckerei (Folge 3+). Liegt als eigener, geschlossener Raum bei x = 40
// (lokal: x -3 … 3, z -4 … 4, Decke 2.5 m). Treppe hoch zur Luke (lokal x -2.2, z 3.4), Tunnel-Loch in der Rückwand.
// Licht nur aus: Lichtspalt der Luke, drei Kerzen, ferne Laterne im Tunnel – alles konstant (kein Flackern).
import * as THREE from 'three';
import { canvasTex, noise, rnd, reseed, softTex } from './tex.js';

export function buildKeller(parent, at = [40, 0, 0]) {
  reseed(9300);
  const G = new THREE.Group(); G.position.set(...at); parent.add(G);
  const std = o => new THREE.MeshStandardMaterial(o);
  const mesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1], par = G) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; };
  const box = (w, h, d, mat, pos, rot, par) => mesh(new THREE.BoxGeometry(w, h, d), mat, pos, rot, [1, 1, 1], par);
  const H = 2.5;
  // ---------- Texturen ----------
  const brickT = (rx, ry) => canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#2e2620'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) for (let x = (y / 24) % 2 ? -26 : 0; x < w; x += 52) { const r = 92 + rnd() * 40 | 0; g.fillStyle = `rgb(${r},${r * 0.52 | 0},${r * 0.4 | 0})`; g.fillRect(x + 2, y + 2, 48, 20); }
    for (let i = 0; i < 10; i++) { const x = rnd() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(20,24,18,0)'); gr.addColorStop(1, 'rgba(20,24,18,0.75)'); g.fillStyle = gr; g.fillRect(x, rnd() * h * 0.4, 20 + rnd() * 60, h); } // Feuchtigkeit
    for (let i = 0; i < 25; i++) { g.fillStyle = 'rgba(200,200,180,0.18)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 4 + rnd() * 14, 0, 7); g.fill(); } // Salpeter
  }, [rx, ry]);
  const floorT = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 26, '#4a4440'); for (let i = 0; i < 30; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 20 + rnd() * 60); gr.addColorStop(0, 'rgba(20,18,16,0.6)'); gr.addColorStop(1, 'rgba(20,18,16,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, [3, 3]);
  const woodT = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, 20, '#5a4430'); g.strokeStyle = 'rgba(30,20,12,0.5)'; for (let i = 0; i < 30; i++) { g.lineWidth = 1 + rnd() * 2; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 20, w * 0.6, y + (rnd() - 0.5) * 20, w, y); g.stroke(); } });
  const M = { brick: std({ map: brickT(3, 1.2), roughness: 0.95 }), brickC: std({ map: brickT(3, 3), roughness: 0.95 }), floor: std({ map: floorT, roughness: 0.92 }), wood: std({ map: woodT, roughness: 0.85 }),
    rust: std({ color: 0x5a3020, roughness: 0.85, metalness: 0.4 }), iron: std({ color: 0x2a2a2c, roughness: 0.6, metalness: 0.6 }), black: std({ color: 0x050505, roughness: 1 }), cloth: std({ color: 0x5a6a7a, roughness: 1 }), cloth2: std({ color: 0x8a4a3a, roughness: 1 }), wax: std({ color: 0xe8dcc0, roughness: 0.6 }), coal: std({ color: 0x141414, roughness: 0.7, flatShading: true }), glass: std({ color: 0x9ab08a, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.6 }) };
  // ---------- Raum ----------
  mesh(new THREE.PlaneGeometry(6, 8), M.floor, [0, 0, 0], [-Math.PI / 2, 0, 0]);
  for (const [x, z, ry, w] of [[-3, 0, Math.PI / 2, 8], [3, 0, -Math.PI / 2, 8], [0, 4, Math.PI, 6]]) mesh(new THREE.PlaneGeometry(w, H), M.brick, [x, H / 2, z], [0, ry, 0]);
  // Rückwand mit Tunnel-Loch (x -0.6 … 0.6, y 0 … 1.5)
  box(2.4, H, 0.3, M.brick, [-1.8, H / 2, -4]); box(2.4, H, 0.3, M.brick, [1.8, H / 2, -4]); box(1.2, H - 1.5, 0.3, M.brick, [0, 1.5 + (H - 1.5) / 2, -4]);
  for (let i = 0; i < 60; i++) { const a = rnd() * Math.PI, r = 0.62 + rnd() * 0.25; box(0.2, 0.065, 0.1, M.brick, [Math.cos(a) * r * 0.9, Math.min(1.6, Math.sin(a) * r * 1.6 + 0.1), -3.86 + rnd() * 0.05], [rnd() * 0.3, rnd() * 0.3, rnd() * 3]); } // ausgebrochene Ziegel am Lochrand
  for (let i = 0; i < 40; i++) box(0.2, 0.065, 0.1, M.brick, [(rnd() - 0.5) * 1.6, 0.04 + rnd() * 0.12, -3.5 + rnd() * 0.6], [rnd() * 3, rnd() * 3, rnd() * 3]); // Schutt davor
  // Tunnel dahinter (dunkel, 7 m) mit ferner Laterne
  mesh(new THREE.PlaneGeometry(1.3, 7), M.floor, [0, 0.01, -7.5], [-Math.PI / 2, 0, 0]); for (const x of [-0.65, 0.65]) mesh(new THREE.PlaneGeometry(7, 1.6), M.brickC, [x, 0.8, -7.5], [0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]);
  mesh(new THREE.PlaneGeometry(1.3, 7), M.brickC, [0, 1.6, -7.5], [Math.PI / 2, 0, 0]);
  const lantern = new THREE.Group(); lantern.position.set(0.25, 0, -9.6); G.add(lantern); box(0.14, 0.2, 0.14, M.iron, [0, 0.1, 0], [0, 0.3, 0], lantern);
  const flame = mesh(new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffc070 }), [0, 0.14, 0], [0, 0, 0], [1, 1.4, 1], lantern); flame.castShadow = false;
  const lanternL = new THREE.PointLight(0xffa850, 0, 5, 1.6); lanternL.position.set(0.25, 0.35, -9.4); G.add(lanternL);
  // Gewölbedecke: Ziegelbögen + flache Kappen
  mesh(new THREE.PlaneGeometry(6, 8), M.brickC, [0, H, 0], [Math.PI / 2, 0, 0]).castShadow = true;
  for (let z = -3.2; z <= 3.2; z += 1.6) box(6, 0.16, 0.22, M.wood, [0, H - 0.08, z], [0, 0, 0]); // Deckenbalken
  // Lukenöffnung in der Decke + Treppe hoch
  const slit = mesh(new THREE.PlaneGeometry(1.2, 0.9), new THREE.MeshBasicMaterial({ color: 0xb8c4d0 }), [-2.2, H - 0.01, 3.35], [Math.PI / 2, 0, 0]); slit.castShadow = false; slit.receiveShadow = false;
  const hatchIn = new THREE.Group(); hatchIn.position.set(-2.2, H + 0.02, 3.35); G.add(hatchIn); const hatchLid = box(1.25, 0.04, 0.95, std({ color: 0x3a3a38, roughness: 0.7, metalness: 0.5 }), [0, 0, 0], [0, 0, 0], hatchIn);
  for (let i = 0; i < 8; i++) { const y = 0.15 + i * 0.3; box(1.0, 0.08, 0.32, M.wood, [-2.2, y, 3.9 - (8 - i) * 0.0 - 0.0 + (i - 8) * 0.0, ], [0, 0, 0]).position.set(-2.2, y, 1.4 + i * 0.28); }
  for (const x of [-2.73, -1.67]) box(0.06, 0.28, 3.3, M.wood, [x, 1.15, 2.42], [-Math.atan2(0.3, 0.28), 0, 0]); // Treppenwangen
  // Lichtstrahl aus der Luke (weiche Ebenen) + Spot
  const shaftM = new THREE.MeshBasicMaterial({ map: canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, w, h); }), color: 0xc8d4e0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const shafts = []; for (let i = 0; i < 3; i++) { const m = mesh(new THREE.PlaneGeometry(1.1, H), shaftM.clone(), [-2.2 + i * 0.1, H / 2, 3.2 - i * 0.12], [0, i * 0.9, 0.12]); m.castShadow = false; m.receiveShadow = false; m.userData.noAO = true; shafts.push(m); }
  const hatchSpot = new THREE.SpotLight(0xc8d4e8, 0, 8, 0.6, 0.6, 1.2); hatchSpot.position.set(-2.2, H + 1.5, 3.4); hatchSpot.target.position.set(-1.6, 0, 2.2); hatchSpot.castShadow = true; hatchSpot.shadow.mapSize.set(1024, 1024); G.add(hatchSpot, hatchSpot.target);
  // ---------- Einrichtung: hier hat jemand gelebt ----------
  // Matratze, Decken, Kissen
  box(1.9, 0.16, 0.9, std({ color: 0x8a8070, roughness: 1 }), [1.9, 0.08, 1.6], [0, 0.08, 0]); box(1.3, 0.06, 0.95, M.cloth, [1.7, 0.19, 1.62], [0.03, 0.15, 0.02]); box(0.5, 0.12, 0.35, std({ color: 0xc8c0b0, roughness: 1 }), [2.55, 0.22, 1.55], [0, 0.2, 0.1]);
  box(0.9, 0.04, 0.7, M.cloth2, [1.2, 0.02, 2.5], [0, 0.6, 0]); // Decke am Boden
  // Kiste mit drei Kerzen (warmes, konstantes Licht)
  box(0.6, 0.45, 0.45, M.wood, [0.6, 0.225, 2.2], [0, 0.2, 0]);
  const candleL = new THREE.PointLight(0xffb060, 0, 9, 1.3); candleL.position.set(0.6, 0.75, 2.2); candleL.castShadow = true; candleL.shadow.mapSize.set(512, 512); G.add(candleL);
  const flames = []; for (const [dx, hh] of [[-0.15, 0.18], [0.02, 0.12], [0.16, 0.22]]) { mesh(new THREE.CylinderGeometry(0.025, 0.028, hh, 10), M.wax, [0.6 + dx, 0.45 + hh / 2, 2.2], [0, 0, 0]); const f = mesh(new THREE.SphereGeometry(0.016, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd080 }), [0.6 + dx, 0.47 + hh, 2.2], [0, 0, 0], [1, 1.8, 1]); f.castShadow = false; flames.push(f); }
  // Regal mit Einmachgläsern links
  for (const y of [0.4, 0.95, 1.5]) box(0.4, 0.04, 2.4, M.wood, [-2.75, y, -1.0], [0, 0, 0]); for (const z of [-2.15, 0.15]) box(0.4, 1.6, 0.05, M.wood, [-2.75, 0.8, z], [0, 0, 0]);
  for (let i = 0; i < 22; i++) { const y = [0.4, 0.95, 1.5][i % 3]; if (rnd() < 0.2) continue; const hh = 0.14 + rnd() * 0.1; mesh(new THREE.CylinderGeometry(0.05, 0.05, hh, 12), M.glass, [-2.75 + (rnd() - 0.5) * 0.2, y + 0.02 + hh / 2, -2.0 + rnd() * 2.0], [0, 0, 0]); }
  for (let i = 0; i < 6; i++) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.05 + rnd() * 0.06, 0.01); sh.lineTo(0.02, 0.05 + rnd() * 0.05); const m = mesh(new THREE.ShapeGeometry(sh), M.glass, [-2.2 + rnd() * 0.5, 0.01, -1.5 + rnd() * 1.4], [-Math.PI / 2, 0, rnd() * 6]); m.castShadow = false; } // Scherben
  // alter Heizkessel + Rohre unter der Decke
  mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.5, 20), M.rust, [2.35, 0.75, -2.9]); mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 10), M.iron, [2.35, 1.95, -2.9]);
  for (const [x, z, len, ry] of [[2.35, 0, 6.5, 0], [0, -3.6, 4.6, Math.PI / 2]]) mesh(new THREE.CylinderGeometry(0.06, 0.06, len, 10), M.iron, [x, H - 0.25, z], [Math.PI / 2, ry, 0]);
  // Kohlehaufen in der Ecke
  for (let i = 0; i < 70; i++) { const r = Math.sqrt(rnd()) * 0.8, a = rnd() * 6.28, sz = 0.04 + rnd() * 0.06; mesh(new THREE.DodecahedronGeometry(sz, 0), M.coal, [-2.3 + Math.cos(a) * r, sz + (0.8 - r) * 0.4 * rnd(), -3.3 + Math.sin(a) * r * 0.6], [rnd() * 3, rnd() * 3, rnd() * 3]); }
  // Zeichnungen an der rechten Wand (Kreide): vier Figuren, ein Schatten mit langen Armen, Text
  const draw = canvasTex(1024, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(235,230,215,0.85)'; g.fillStyle = 'rgba(235,230,215,0.85)'; g.lineCap = 'round'; g.lineWidth = 6;
    const fig = (x, y, s) => { g.beginPath(); g.arc(x, y, 16 * s, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y + 16 * s); g.lineTo(x, y + 80 * s); g.moveTo(x - 30 * s, y + 40 * s); g.lineTo(x + 30 * s, y + 40 * s); g.moveTo(x, y + 80 * s); g.lineTo(x - 22 * s, y + 130 * s); g.moveTo(x, y + 80 * s); g.lineTo(x + 22 * s, y + 130 * s); g.stroke(); };
    fig(120, 250, 1.1); fig(200, 245, 1.15); fig(280, 300, 0.75); fig(360, 250, 1.05); // ihr vier
    g.lineWidth = 9; g.beginPath(); g.ellipse(700, 210, 40, 60, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(700, 270); g.lineTo(700, 420); g.stroke(); for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(700, 290 + k * 20); g.bezierCurveTo(600 - k * 10, 250 + k * 30, 520, 300 + k * 20, 470 - k * 8, 420 + k * 10); g.stroke(); } // Schatten
    g.font = 'bold 54px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.fillText('IHR SEID ZU VIERT', w / 2, 80); });
  const dm = mesh(new THREE.PlaneGeometry(2.4, 1.2), std({ map: draw, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), [2.98, 1.35, -0.6], [0, -Math.PI / 2, 0]); dm.castShadow = false;
  const warn = canvasTex(1024, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(150,30,24,0.9)'; g.font = 'bold 86px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ER IST NICHT ALLEIN', w / 2, h / 2); });
  const wm = mesh(new THREE.PlaneGeometry(1.9, 0.48), std({ map: warn, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), [1.85, 1.95, -3.84], [0, 0, -0.04]); wm.castShadow = false;
  // Krallenspuren am Tunnelrand
  for (let k = 0; k < 4; k++) box(0.025, 0.7, 0.01, M.black, [-0.85 + k * 0.08, 1.0 - k * 0.04, -3.84], [0, 0, 0.25]);
  // Spinnweben, Pfütze, Staub
  const pud = mesh(new THREE.CircleGeometry(0.7, 24), std({ color: 0x14181c, roughness: 0.1, metalness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), [-0.6, 0.005, -1.8], [-Math.PI / 2, 0, 0], [1, 0.6, 1]); pud.castShadow = false;
  const dustM = new THREE.SpriteMaterial({ map: softTex, color: 0xe0e4e8, transparent: true, opacity: 0.0, depthWrite: false });
  const dust = []; for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(dustM); const x = -2.6 + rnd() * 0.9, y = 0.3 + rnd() * 2.0, z = 2.6 + rnd() * 1.2; s.position.set(x, y, z); s.scale.setScalar(0.012 + rnd() * 0.01); s.userData = { x, y, z, ph: rnd() * 6.28 }; G.add(s); dust.push(s); }
  const fill = new THREE.HemisphereLight(0x8090a8, 0x2a2018, 0); G.add(fill);
  // ---------- Steuerung: shot.keller = { luke: 0…1 (oder [a, b, t0, t1]), kerzen: 0…1, laterne: 0…1, schatten: [t0, t1] } ----------
  const ramp = (v, lt) => Array.isArray(v) ? (() => { const q = Math.min(1, Math.max(0, (lt - v[2]) / (v[3] - v[2]))); return v[0] + (v[1] - v[0]) * q * q * (3 - 2 * q); })() : (v ?? 0);
  function update(t, lt, shot, cam) {
    const k = shot.keller || {}; let luke = ramp(k.luke, lt);
    if (k.schatten) { const [a, b] = k.schatten; if (lt > a && lt < b) luke *= 0.15 + 0.85 * Math.abs((lt - a) / (b - a) * 2 - 1) ** 2; } // Monster läuft über die Luke
    hatchSpot.intensity = 40 * luke; slit.material.color.setScalar(0.1 + 0.75 * luke); shafts.forEach(m => { m.material.opacity = 0.12 * luke; if (cam && cam.isCamera) { const d = m.getWorldPosition(new THREE.Vector3()).distanceTo(cam.position); m.material.opacity *= Math.min(1, Math.max(0, (d - 0.8) / 1.5)); } });
    hatchIn.rotation.x = -ramp(k.offen, lt); hatchIn.position.y = H + 0.02 + (k.knock || []).reduce((a, t0) => a + (lt > t0 && lt < t0 + 0.25 ? Math.sin((lt - t0) / 0.25 * Math.PI) * 0.03 : 0), 0); dustM.opacity = 0.3 * luke;
    const kz = ramp(k.kerzen, lt); candleL.intensity = 10 * kz; flames.forEach((f, i) => { f.visible = kz > 0.05; f.scale.set(1, 1.8 + Math.sin(t * 3 + i * 2) * 0.08, 1); });
    const la = ramp(k.laterne, lt); lanternL.intensity = 9 * la; flame.visible = la > 0.05; fill.intensity = k.fill ?? 0.55;
    dust.forEach(d => { const u = d.userData; d.position.set(u.x + Math.sin(t * 0.3 + u.ph) * 0.1, u.y + Math.sin(t * 0.2 + u.ph) * 0.12, u.z + Math.cos(t * 0.25 + u.ph) * 0.1); d.visible = !cam || d.position.clone().add(G.position).distanceTo(cam.position) > 1.0; });
  }
  return { G, update, at: new THREE.Vector3(...at) };
}


// ================= Der Stollen: verlassenes Bergwerk „Grube Anna“ =================
scene.fog = new THREE.FogExp2(0x05060a, 0.06); scene.background = new THREE.Color(0x05060a);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a, b); return t; };
const at = name => TL.shots.find(s => s.name === name);
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  rock: ptex(64, 64, (x, y) => { const s = Math.sin(x * 0.21 + Math.sin(y * 0.13) * 3) * Math.cos(y * 0.17 + x * 0.05); const v = 70 + s * 18 + n() * 22 - ((x * 13 + y * 7) % 29 === 0 ? 25 : 0);
    const ore = (Math.sin(x * 0.6 + y * 0.9) > 0.97) ? 30 : 0; return [v * 0.86 + ore * 0.6, v * 0.8 + ore * 0.5, v * 0.74]; }),
  gravel: ptex(64, 64, () => { const v = 52 + n() * 34; return [v * 0.85, v * 0.8, v * 0.74]; }),
  wood: ptex(16, 64, (x, y) => { const v = 52 + n() * 14 + Math.sin(y * 0.6 + x * 0.8) * 7 - (y % 23 === 0 ? 14 : 0); return [v * 0.78, v * 0.6, v * 0.42]; }),
  rust: ptex(32, 32, () => { const v = 0.7 + n() * 0.45; return [110 * v, 58 * v, 32 * v]; }),
  iron: ptex(16, 16, () => { const v = 0.7 + n() * 0.3; return [70 * v, 64 * v, 60 * v]; }),
  grass: ptex(64, 64, (x, y) => { const v = 0.6 + n() * 0.4; return [36 * v, 48 * v, 30 * v]; }),
  bark: ptex(16, 32, () => { const v = 30 + n() * 14; return [v * 0.9, v * 0.75, v * 0.6]; }),
  needles: ptex(32, 32, () => { const v = 0.6 + n() * 0.5; return [20 * v, 34 * v, 26 * v]; }),
  overall: ptex(16, 16, () => { const v = 40 + n() * 14; return [v * 0.95, v * 0.9, v * 0.8]; }),
};
const MAT = { rock: M(RW(TX.rock, 10, 80), 0xffffff, { side: THREE.DoubleSide }), gravel: M(RW(TX.gravel, 3, 110)), wood: M(TX.wood), rust: M(TX.rust), iron: M(TX.iron) };
// Tafel mit elf Namen (zehn durchgestrichen) und Kreide „NOCH HIER“
const MINERS = ['A. BRANDL', 'J. HUBER', 'K. MOSER', 'F. WIMMER', 'H. LEITNER', 'S. GRUBER', 'M. PICHLER', 'R. EDER', 'L. WALLNER', 'T. AIGNER', 'E. STEINER'];
const boardT = ctex(512, 384, (g) => { g.fillStyle = '#1e1c18'; g.fillRect(0, 0, 512, 384); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(255,255,255,${n() * 0.05})`; g.fillRect(n() * 512, n() * 384, 2, 1); }
  g.strokeStyle = '#4a3420'; g.lineWidth = 18; g.strokeRect(9, 9, 494, 366);
  g.fillStyle = 'rgba(220,214,196,0.85)'; g.font = 'bold 26px "DejaVu Sans Mono", monospace'; g.textAlign = 'center'; g.fillText('SCHICHT 14.11.1962', 256, 52);
  g.font = '22px "DejaVu Sans Mono", monospace'; g.textAlign = 'left';
  MINERS.forEach((nm, i) => { const x = i < 6 ? 46 : 280, y = 100 + (i % 6) * 44; g.fillStyle = 'rgba(214,206,186,0.8)'; g.fillText(nm, x, y);
    if (i < 10) { g.strokeStyle = 'rgba(214,206,186,0.85)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 6, y - 7); g.lineTo(x + 150, y - 9 + (i % 3)); g.stroke(); } });
  g.save(); g.textAlign = 'center'; g.translate(380, 352); g.rotate(-0.06); g.font = 'bold 30px "DejaVu Sans", sans-serif'; g.fillStyle = 'rgba(250,250,244,0.95)'; g.fillText('NOCH HIER', 0, 0); g.restore();
  g.strokeStyle = 'rgba(250,250,244,0.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(420, 318); g.lineTo(436, 270); g.lineTo(442, 290); g.moveTo(436, 270); g.lineTo(422, 280); g.stroke(); });
boardT.magFilter = THREE.LinearFilter; boardT.minFilter = THREE.LinearMipmapLinearFilter; boardT.generateMipmaps = true; boardT.wrapS = boardT.wrapT = THREE.ClampToEdgeWrapping;
const signT = ctex(256, 96, (g) => { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, 256, 96); g.fillStyle = 'rgba(120,60,20,0.35)'; for (let i = 0; i < 40; i++) g.fillRect(n() * 256, n() * 96, 6 + n() * 14, 3 + n() * 6);
  g.fillStyle = '#1a1a1a'; g.textAlign = 'center'; g.font = 'bold 34px "DejaVu Sans", sans-serif'; g.fillText('GRUBE ANNA', 128, 44); g.font = 'bold 18px "DejaVu Sans", sans-serif'; g.fillStyle = '#9a1a12'; g.fillText('BETRETEN VERBOTEN', 128, 78); });
signT.magFilter = THREE.LinearFilter; signT.wrapS = signT.wrapT = THREE.ClampToEdgeWrapping;

// ---------- Stollen-Bau ----------
const TR = 1.9, TSY = 0.75, TCY = 0.9;  // Querschnitt
const halfW = y => TR * Math.sqrt(Math.max(0, 1 - ((y - TCY) / (TR * TSY)) ** 2));
function rockNoise(x, y, z) { return 1 + 0.06 * Math.sin(z * 1.3 + x * 2.1) * Math.cos(y * 2.3 + z * 0.7) + 0.035 * Math.sin(z * 4.1 + y * 5.3) + 0.03 * Math.sin(x * 7 + z * 3.3); }
function tunnel(len, seedZ = 0) {
  const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(TR, TR, len, 18, Math.round(len * 1.2), true); geo.rotateX(Math.PI / 2); geo.translate(0, 0, -len / 2);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const k = rockNoise(x, y, z + seedZ); p.setXYZ(i, x * k, y * k * TSY + TCY, z); }
  geo.computeVertexNormals(); const tube = new THREE.Mesh(geo, MAT.rock); g.add(tube);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, len), MAT.gravel); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.0, -len / 2); g.add(fl);
  // Schienen + Schwellen
  for (const sx of [-0.45, 0.45]) box(0.06, 0.08, len, MAT.iron, sx, 0.1, -len / 2, g);
  const sl = []; for (let z = -0.3; z > -len; z -= 0.62) sl.push(z); scatter(new THREE.BoxGeometry(1.3, 0.07, 0.18), MAT.wood, sl, (o, z) => { o.position.set((rnd() - 0.5) * 0.06, 0.035, z); o.rotation.y = (rnd() - 0.5) * 0.08; }, null, g);
  // Türstöcke (Holzausbau)
  const posts = [], beams = []; for (let z = -1.2; z > -len; z -= 2.6) { if (rnd() < 0.12) continue; posts.push([-1.25, z, rnd()], [1.25, z, rnd()]); beams.push([z, rnd()]); }
  scatter(new THREE.CylinderGeometry(0.1, 0.11, 2.05, 6), MAT.wood, posts, (o, k) => { o.position.set(k[0], 1.02, k[1]); o.rotation.z = (k[2] - 0.5) * 0.08 + (k[0] < 0 ? 0.04 : -0.04); });
  scatter(new THREE.BoxGeometry(2.8, 0.2, 0.22), MAT.wood, beams, (o, k) => { o.position.set(0, 2.1, k[0]); o.rotation.z = (k[1] - 0.5) * 0.06; });
  // lose Steine
  const st = []; for (let i = 0; i < len * 3; i++) st.push([(rnd() < 0.5 ? -1 : 1) * (0.95 + rnd() * 0.45), -rnd() * len, 0.05 + rnd() * 0.16]);
  scatter(new THREE.IcosahedronGeometry(1, 0), M(TX.rock, 0xb0a898), st, (o, k) => { o.position.set(k[0], k[2] * 0.4, k[1]); o.scale.set(k[2] * 1.2, k[2] * 0.7, k[2]); o.rotation.set(rnd() * 3, rnd() * 3, 0); }, null, g);
  return g;
}
const LEN = 100, MOUTH = 4.6;
const T1 = tunnel(LEN); T1.position.z = MOUTH; scene.add(T1);
const T2 = tunnel(40, 77); T2.position.set(40, 0, 0); T2.rotation.x = -0.16; scene.add(T2);   // der „andere“ Gang, abwärts
// Wasserpfützen
for (const [x, z, s] of [[0.7, -8, 0.9], [-0.6, -17, 1.2], [0.4, -36, 0.8], [-0.5, -44, 1.0], [0.6, -61, 1.3]]) { const w = new THREE.Mesh(new THREE.CircleGeometry(s, 10), new THREE.MeshLambertMaterial({ color: 0x101418, emissive: 0x05070a })); w.rotation.x = -Math.PI / 2; w.position.set(x, 0.012, z); w.scale.y = 0.55; scene.add(w); }
// Lore auf den Schienen
const CART = new THREE.Group(); CART.position.set(0, 0, -18); scene.add(CART);
{ const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.62, 4, 1, true), M(TX.rust, 0xffffff, { side: THREE.DoubleSide })); tub.rotation.y = Math.PI / 4; tub.scale.set(1, 1, 1.5); tub.position.y = 0.62; CART.add(tub);
  box(0.66, 0.04, 1.0, MAT.rust, 0, 0.32, 0, CART); for (const sx of [-0.45, 0.45]) for (const sz of [-0.32, 0.32]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 10), MAT.iron); w.rotation.z = Math.PI / 2; w.position.set(sx, 0.18, sz); CART.add(w); }
  const rocks = []; for (let i = 0; i < 14; i++) rocks.push([(rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.8, 0.1 + rnd() * 0.1]); scatter(new THREE.IcosahedronGeometry(1, 0), M(TX.rock), rocks, (o, k) => { o.position.set(k[0], 0.84, k[1]); o.scale.setScalar(k[2]); o.rotation.set(rnd() * 3, rnd(), 0); }, null, CART); }
// Grubenhelme (alt, verstaubt) auf dem Boden
function helmetMesh(col = 0x8a7a3a) { const h = new THREE.Group(); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M(null, col)); h.add(dome);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.165, 0.015, 12), M(null, col)); brim.position.y = 0.005; brim.scale.z = 1.12; h.add(brim);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.035, 10), M(null, 0x2a2a2a)); lamp.rotation.x = Math.PI / 2; lamp.position.set(0, 0.07, 0.13); h.add(lamp);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.026, 10), BASIC(0x4a4a44)); glass.position.set(0, 0.07, 0.149); h.add(glass); h.userData.glass = glass; return h; }
const HELMS = []; for (const [x, z, r] of [[-0.95, -9.5, 0.3], [1.0, -12, 2], [-1.05, -14.5, 1.2], [0.95, -22.5, 4], [-1.0, -25.5, 2.5], [1.05, -27.5, 0.7], [-0.9, -33, 3.5], [0.9, -38, 1.7], [-1.0, -41, 5.2], [1.0, -45.5, 2.8]]) {
  const h = helmetMesh(0x7a6c38); h.position.set(x, 0.02, z); h.rotation.set(0.25 * Math.sin(r * 3), r, 0.3 * Math.cos(r * 2)); scene.add(h); HELMS.push(h); }
// Grubenlampen an den Stempeln (aus)
for (let z = -3.8; z > -60; z -= 7.8) { const l = new THREE.Group(); l.position.set(-1.12, 1.7, z); scene.add(l); box(0.12, 0.18, 0.12, MAT.rust, 0, 0, 0, l); box(0.09, 0.12, 0.09, BASIC(0x1a1a16), 0, -0.02, 0, l).position.x = 0.02; }
// Tafel
const BOARD = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.94), M(boardT)); BOARD.rotation.y = Math.PI / 2; BOARD.position.set(-1.38, 1.45, -30); scene.add(BOARD);
box(0.06, 1.05, 1.36, MAT.wood, -1.43, 1.45, -30);
// Klopf-Wand (rechte Seite) – Staub rieselt bei jedem Schlag
const KW = V(1.4, 1.5, -48);
// Einsturzbrocken
const FALL = []; for (let i = 0; i < 34; i++) { const r = 0.12 + rnd() * 0.3; const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M(TX.rock, 0xb8b0a0)); m.userData = [(rnd() - 0.5) * 2.4, -41.5 - rnd() * 2.0, rnd() * 0.9, r, rnd() * 6]; scene.add(m); FALL.push(m); }
const CDUST = []; for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x8a8070, transparent: true, opacity: 0, depthWrite: false })); s.userData = [(rnd() - 0.5) * 2.4, 0.3 + rnd() * 1.8, -41.8 - rnd() * 2, rnd()]; scene.add(s); CDUST.push(s); }
function caveIn() { const t0 = mark('ein'); const u = TT - t0;
  for (const m of FALL) { const [x, z, d, r, p] = m.userData; const uu = u - d; if (uu < 0) { m.position.set(x, 2.3, z); m.visible = u > -50 && false; continue; } m.visible = true; m.position.set(x, Math.max(r * 0.6, 2.2 - 4.9 * uu * uu), z); m.rotation.set(p + uu * 3, p, 0); }
  for (const s of CDUST) { const [x, y, z, p] = s.userData; const k = clamp((u - 0.3) / 1.2, 0, 1); s.material.opacity = 0.32 * k; const sc = 1 + k * 2.2 + p; s.scale.set(sc, sc, 1); s.position.set(x, y, z + k * 1.5); s.visible = u > 0; } }
// ---------- Außen: Hang, Portal, Gitter, Zaun, Wald ----------
const OUT = new THREE.Group(); scene.add(OUT);
{ const skyT = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#03050a'); gr.addColorStop(0.45, '#0c1320'); gr.addColorStop(0.5, '#1c2433'); gr.addColorStop(1, '#0a0d12'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  skyT.magFilter = skyT.minFilter = THREE.LinearFilter; skyT.wrapS = skyT.wrapT = THREE.ClampToEdgeWrapping;
  OUT.add(new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sp = []; for (let i = 0; i < 600; i++) { const a = rnd() * 6.28, e = 0.15 + rnd() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 190, Math.sin(e) * 190, Math.sin(a) * Math.cos(e) * 190); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); OUT.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d4e8, size: 1.5, sizeAttenuation: false, fog: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(6, 24), BASIC(0xe4e8ec, { fog: false })); moon.position.set(60, 70, 140); moon.lookAt(0, 0, 0); OUT.add(moon);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x7a90b8, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); halo.position.set(59, 69, 138); halo.scale.set(50, 50, 1); OUT.add(halo);
  const hill = new THREE.Mesh(new THREE.SphereGeometry(30, 28, 16), M(RW(TX.rock, 6, 4), 0x8a9088)); hill.position.set(0, -8.5, MOUTH - 29.2); OUT.add(hill);
  for (let i = 0; i < 24; i++) { const a = -1.2 + i / 23 * 2.4; const r = 0.6 + rnd() * 1.2; const s = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M(TX.rock, 0x9a9890)); s.position.set(Math.sin(a) * (2.3 + rnd() * 2), r * 0.5 + Math.max(0, Math.cos(a)) * rnd() * 1.6, MOUTH - 0.6 - rnd() * 1.5); s.rotation.set(rnd() * 3, rnd() * 3, 0); OUT.add(s); }
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), M(RW(TX.grass, 40))); gr.rotation.x = -Math.PI / 2; gr.position.set(0, -0.01, 50); OUT.add(gr);
  // Portal
  for (const sx of [-1.35, 1.35]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 2.5, 7), MAT.wood); p.position.set(sx, 1.25, MOUTH + 0.2); OUT.add(p); }
  box(3.2, 0.28, 0.3, MAT.wood, 0, 2.5, MOUTH + 0.2, OUT);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.52), M(signT)); sign.position.set(0, 2.95, MOUTH + 0.36); sign.rotation.z = 0.04; OUT.add(sign);
  // Wald
  const trees = []; for (let i = 0; i < 140; i++) { const x = (rnd() - 0.5) * 80, z = 8 + rnd() * 60; if (Math.abs(x) < 4 && z < 20) continue; trees.push([x, z, 4 + rnd() * 5]); }
  scatter(new THREE.ConeGeometry(1, 1, 7), M(TX.needles), trees, (o, k) => { o.position.set(k[0], k[2] * 0.55 + 0.8, k[1]); o.scale.set(k[2] * 0.32, k[2] * 1.1, k[2] * 0.32); }, null, OUT);
  scatter(new THREE.CylinderGeometry(0.12, 0.16, 1.6, 5), M(TX.bark), trees, (o, k) => { o.position.set(k[0], 0.8, k[1]); }, null, OUT);
}
// Gitter (dreht auf)
const GATE = new THREE.Group(); GATE.position.set(-1.2, 0, MOUTH - 0.1); OUT.add(GATE);
for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.2, 5), MAT.rust); b.position.set(0.14 + i * 0.27, 1.1, 0); GATE.add(b); }
for (const y of [0.25, 1.15, 2.05]) box(2.4, 0.05, 0.04, MAT.rust, 1.2, y, 0, GATE);
// Maschendrahtzaun mit Loch
const fenceT = ctex(64, 64, (g) => { g.clearRect(0, 0, 64, 64); g.strokeStyle = 'rgba(150,150,150,1)'; g.lineWidth = 2; for (let i = -64; i < 128; i += 12) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 64, 64); g.stroke(); g.beginPath(); g.moveTo(i + 64, 0); g.lineTo(i, 64); g.stroke(); } });
RW(fenceT, 1, 1); const fenceM = (w) => { const t = fenceT.clone(); t.needsUpdate = true; t.repeat.set(w / 0.5, 2.0 / 0.5); return new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, color: 0x9a9a9a }); };
const FZ = 16; for (const [x0, x1] of [[-14, -0.35], [0.75, 14]]) { const w = x1 - x0; const f = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.0), fenceM(w)); f.position.set((x0 + x1) / 2, 1.0, FZ); OUT.add(f); }
{ const flap = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), fenceM(1.1)); flap.position.set(0.2, 1.55, FZ + 0.25); flap.rotation.x = -0.7; OUT.add(flap); const low = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.45), fenceM(1.1)); low.position.set(0.2, 1.78, FZ); OUT.add(low); }
for (let x = -14; x <= 14; x += 2.5) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.1, 5), MAT.iron); p.position.set(x, 1.05, FZ); OUT.add(p); }
// Staubkörner im Lampenlicht
const MOTEN = 500; const moteG = new THREE.BufferGeometry(); const moteP = new Float32Array(MOTEN * 3); moteG.setAttribute('position', new THREE.BufferAttribute(moteP, 3));
const MOTES = new THREE.Points(moteG, new THREE.PointsMaterial({ color: 0x7a7468, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false })); MOTES.frustumCulled = false; scene.add(MOTES);
const MS = [...Array(MOTEN)].map(() => [rnd() * 6 - 3, rnd() * 2.4, rnd() * 8 - 4, rnd() * 6]);
function motes(c) { for (let i = 0; i < MOTEN; i++) { const s = MS[i]; moteP[i * 3] = c.x + s[0] + Math.sin(TT * 0.2 + s[3]) * 0.2; moteP[i * 3 + 1] = 0.1 + ((s[1] - TT * 0.03 + s[3]) % 2.4 + 2.4) % 2.4; moteP[i * 3 + 2] = c.z + s[2] + Math.cos(TT * 0.15 + s[3]) * 0.2; } moteG.attributes.position.needsUpdate = true; }

// ================= Figuren =================
const MIA = { skin: '#f0c8a8', hair: '#2a1a12' }, JON = { skin: '#e0b090', hair: '#6a4a2a' };
const MF = { calm: faceTex({ ...MIA, female: true }), uneasy: faceTex({ ...MIA, female: true, fear: 0.5 }), scared: faceTex({ ...MIA, female: true, fear: 1 }) };
const JF = { calm: faceTex(JON), uneasy: faceTex({ ...JON, fear: 0.5 }), scared: faceTex({ ...JON, fear: 1 }), zu: faceTex({ skin: '#a8a49a', hair: '#6a4a2a', lid: 1 }) };
const GF = { zu: faceTex({ skin: '#8a8a84', hair: '#4a4a46', lid: 1 }), mund: faceTex({ skin: '#8a8a84', hair: '#4a4a46', lid: 1, fear: 0.9 }) };
const mia = person({ face: MF.calm, top: 0x8a3a22, pants: 0x262a30, skinHex: 0xf0c8a8, hairHex: 0x2a1a12, shoe: 0x2a2018, longHair: true });
const jonas = person({ face: JF.calm, top: 0x2e4a66, pants: 0x2a2a2e, skinHex: 0xe0b090, hairHex: 0x6a4a2a, shoe: 0x1a1a1a });
const miner = person({ face: GF.zu, top: 0x3a3630, pants: 0x34302a, skinHex: 0x8a8a84, hairHex: 0x4a4a46, shoe: 0x1a1816 });
const ALLP = [mia, jonas, miner]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// Helm mit Lampe (Bergmann; später Jonas)
function headLamp(p) { const h = helmetMesh(0xa89040); h.position.set(0, 0.07, 0.005); p.head.add(h);
  const sl = new THREE.SpotLight(0xffe8b8, 0, 26, 0.32, 0.5, 1.0); sl.position.set(0, 0.07, 0.16); h.add(sl); const tg = new THREE.Object3D(); tg.position.set(0, -0.3, 5); h.add(tg); sl.target = tg;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffe0a0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); glow.position.set(0, 0.07, 0.17); glow.scale.set(0.22, 0.22, 1); h.add(glow);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.9, 4.5, 10, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.07, 2.4); h.add(beam);
  return { h, sl, glow, beam, set(on) { sl.intensity = on * 40; glow.material.opacity = on * 0.55; beam.material.opacity = on * 0.08; h.userData.glass.material.color.setHex(on > 0.5 ? 0xfff4d8 : 0x4a4a44); } }; }
const beamTex = ctex(8, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,240,210,0)'); gr.addColorStop(0.8, 'rgba(255,240,210,0.3)'); gr.addColorStop(1, 'rgba(255,240,210,0.8)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); });
const GL = headLamp(miner), JL = headLamp(jonas);
function torch(p, I = 7) { const t = new THREE.Group(); p.R.hand.add(t); t.position.set(0, -0.07, 0.02);
  t.add(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.18, 7), M(null, 0x1e1e1e))); box(0.04, 0.008, 0.04, BASIC(0xfff6dc), 0, -0.092, 0, t);
  const sl = new THREE.SpotLight(0xfff0d0, I, 26, 0.4, 0.6, 1.2); sl.position.set(0, -0.1, 0); t.add(sl); const tg = new THREE.Object3D(); tg.position.set(0, -5, 0); t.add(tg); sl.target = tg;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.95, 4.2, 10, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.position.y = -2.2; beam.rotation.z = Math.PI; t.add(beam); return { t, sl, beam, I }; }
const MT = torch(mia, 30), JT = torch(jonas, 30);
const TORCHES = [MT, JT];

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8a90a8, 0x2a2420, 0.3); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x9aaad0, 0.8); moonL.position.set(30, 40, 60); scene.add(moonL);
const fill = new THREE.PointLight(0xd8d0c0, 0, 5, 1.3); scene.add(fill);
let FILL = 0.35;
function look(p, t, fov = 50, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 4 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } motes(p); }
function env(o) { const outside = o === 'out'; OUT.visible = outside || o === 'mouth'; moonL.intensity = outside ? 1.8 : 0; hemi.intensity = outside ? 0.6 : o === 'mouth' ? 0.25 : 0.2;
  scene.fog.density = outside ? 0.025 : 0.07; scene.fog.color.setHex(outside ? 0x0c1220 : 0x040507); scene.background.setHex(outside ? 0x0c1220 : 0x040507); }
const sway = (s = 1) => V(Math.sin(TT * 0.9) * 0.02 * s, Math.sin(TT * 1.3 + 1) * 0.015 * s, Math.cos(TT * 0.7) * 0.02 * s);
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.6, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
function pose(p, x, y, z, ry = 0) { resetP(p); p.root.position.set(x, y, z); p.root.rotation.y = ry; p.root.visible = true; return p; }
function holdLight(p, up = 0, side = 0.12) { p.R.sh.rotation.x = -1.25 - up; p.R.el.rotation.x = -0.15; p.R.sh.rotation.z = side; }
let HUD = 0; window.HUDDRAW = null;
function reset(o = 'in') { env(o); for (const p of ALLP) p.root.visible = false; mia.faceMat.map = MF.calm; jonas.faceMat.map = JF.calm; miner.faceMat.map = GF.zu; FILL = 0.35;
  for (const T of TORCHES) { T.sl.intensity = T.I; T.beam.visible = true; } GL.set(0); JL.set(0); JL.h.visible = false; GATE.rotation.y = 0; caveIn(); }
// Duo geht in den Stollen (Blick -z)
function walkDuo(z, ph, lead = 0) { pose(mia, -0.35, 0, z, Math.PI); walkPose(mia, ph, 0.32); holdLight(mia); pose(jonas, 0.4, 0, z + 0.9 + lead, Math.PI); walkPose(jonas, ph + 1.4, 0.32); holdLight(jonas); }
const PM = V(-0.3, 0, -47.6), PJ = V(0.35, 0, -48.4);   // Stellung an der Klopfwand
function standDuo(ry = Math.PI) { pose(mia, PM.x, 0, PM.z, ry); holdLight(mia, 0.1); pose(jonas, PJ.x, 0, PJ.z, ry); holdLight(jonas, 0.1); }
// Bergmann-Position: kommt von z=-70 auf z=-52.5 (schwebend still, ohne Schritte)
function minerAt() { const t0 = mark('lon'), t1 = mark('nah'); const k = ease((TT - t0 - 1.5) / Math.max(1, t1 - t0 - 1.5)); return V(0.05, 0, lerp(-72, -52.6, k)); }
function minerPose(on = 1) { const p = minerAt(); pose(miner, p.x, p.y, p.z, 0); miner.L.sh.rotation.z = 0.08; miner.R.sh.rotation.z = -0.08; GL.set(on); }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Helmlampe, darunter das graue Gesicht
    reset(); pose(miner, 0, 0, -52.6, 0); GL.set(1); miner.faceMat.map = Math.sin(TT * 9) > 0 ? GF.mund : GF.zu; FILL = 0.5;
    const k = ease(u / (D + 0.5)); faceCam(miner, lerp(0.9, 0.6, k), 0.25, -0.12, 38);
  },
  eingang(u, D) {
    reset('out'); const k = ease(u / (D + 1)); look(V(lerp(-3.4, -2.8, k), 1.5, MOUTH + 11 - k * 0.8), V(0, 1.8, MOUTH), 50);
  },

  schacht(u, D) {           // nur zehn: ein Helm in der Dunkelheit
    reset(); FILL = 0; TORCHES.forEach(T => T.sl.intensity = 0); const h = HELMS[6]; const sp = new THREE.Vector3(); const k = ease(u / (D + 1));
    look(V(-0.3, 0.45, h.position.z + lerp(2.2, 1.6, k)), h.position.clone().add(V(0, 0.08, 0)), 44); TORCHES[0].sl.intensity = 0; fill.intensity = 0.6; fill.distance = 4;
  },
  zaun(u, D) {              // das Loch im Zaun
    reset('out'); const z = FZ + 2.2 - u * 0.35; pose(mia, 0.2, 0, z, Math.PI); walkPose(mia, TT * 4, 0.25); holdLight(mia, -0.2); pose(jonas, 1.1, 0, z + 1.1, Math.PI); walkPose(jonas, TT * 4 + 1.2, 0.25); holdLight(jonas, -0.2);
    const k = ease(u / (D + 1)); look(V(1.6, 1.2, FZ - 2.4 + k * 0.3), V(0.4, 1.3, FZ + 0.6), 52);
  },
  gitter(u, D) {            // ein rostiges Gitter
    reset('out'); GATE.rotation.y = -1.3 * ease((u - 0.3) / 2.2); pose(jonas, 0.1, 0, MOUTH + 1.0, Math.PI); holdLight(jonas, -0.1); jonas.L.sh.rotation.x = -1.1; pose(mia, -0.9, 0, MOUTH + 1.6, Math.PI); holdLight(mia, -0.1);
    look(V(1.7, 1.3, MOUTH + 3.4), V(-0.4, 1.1, MOUTH - 0.2), 50);
  },
  dunkel_rein(u, D) {       // dahinter nur Dunkelheit
    reset('mouth'); pose(mia, -0.4, 0, MOUTH + 0.2 - u * 0.4, Math.PI); walkPose(mia, TT * 4, 0.3); holdLight(mia); pose(jonas, 0.45, 0, MOUTH + 0.9 - u * 0.4, Math.PI); walkPose(jonas, TT * 4 + 1.4, 0.3); holdLight(jonas);
    look(V(0.1, 1.55, MOUTH + 3.6 - u * 0.3), V(0, 1.1, MOUTH - 6), 50);
  },
  schienen(u, D) {          // die Schienen führen tief in den Berg
    reset(); const z = -4 - (TT - at('schienen').t0) * 0.75; walkDuo(z, TT * 5); look(V(0.05, 0.28, z - 3.2), V(0, 1.0, z + 2), 56);
  },
  helme(u, D) {             // überall alte Helme
    reset(); const z = -11.5 - u * 0.5; walkDuo(z, TT * 5); TORCHES.forEach(T => T.sl.intensity = 40); const k = ease(u / (D + 1)); look(V(lerp(0.6, 0.4, k), 0.55, -16.2), V(1.0, 0.05, -12.2), 46);
  },
  tafel_weit(u, D) {        // und an der Wand eine Tafel
    reset(); pose(mia, -0.3, 0, -28.6, Math.PI * 0.65); holdLight(mia, -0.05); pose(jonas, 0.5, 0, -27.8, Math.PI * 0.8); holdLight(jonas, 0.05); const k = ease(u / (D + 1));
    look(V(lerp(0.9, 0.75, k), 1.55, lerp(-26.0, -26.5, k)), V(-1.3, 1.4, -30), 50);
  },
  tafel_nah(u, D) {
    reset(); FILL = 0.6; pose(mia, -0.3, 0, -28.9, Math.PI * 0.6); holdLight(mia, -0.05); const k = ease(u / (D + 0.5)); look(V(0.25, lerp(1.5, 1.45, k), lerp(-29.7, -30.1, k)), V(-1.38, 1.45, lerp(-29.9, -30.1, k)), 38);
  },

  kreide(u, D) {
    reset(); FILL = 0.6; const k = ease(u / (D + 0.6)); look(V(0.6, 1.2, -30.3), V(-1.38, 1.15, -30.3), lerp(44, 38, k));
  },


  jonas_angst(u, D) {       // „Mia, wir gehen. Jetzt.“
    reset(); pose(jonas, 0.5, 0, -28.2, Math.PI * 0.75); holdLight(jonas, -0.2); pose(mia, -0.3, 0, -28.9, Math.PI * 0.6); holdLight(mia); jonas.faceMat.map = u < 1.5 ? JF.uneasy : JF.scared; jonas.head.rotation.y = -0.5;
    faceCam(jonas, 0.75, 0.25, 0.03, 40);
  },
  umdrehen(u, D) {          // sie drehen um
    reset(); const r = ease((u - 0.4) / 1.4); pose(mia, -0.3, 0, -29.3, Math.PI * (0.7 - r * 0.7)); holdLight(mia); pose(jonas, 0.45, 0, -28.6, Math.PI * (0.8 - r * 0.8)); holdLight(jonas); mia.faceMat.map = MF.uneasy;
    look(V(0.1, 1.55, -32.4), V(0, 1.2, -28.5), 52);
  },
  gang_anders(u, D) {       // der Gang hinter ihnen: anders
    reset(); const g = T2; const k = ease(u / (D + 1)); pose(mia, 39.6, 0, 1.2, Math.PI); holdLight(mia, 0.15); pose(jonas, 40.4, 0, 1.6, Math.PI); holdLight(jonas, 0.15);
    look(V(40.1, 1.6, 3.2 - k * 0.4), V(40.0, 0.0, -8), 50);
  },
  tiefer(u, D) {            // sondern tiefer
    reset(); const k = ease(u / (D + 0.5)); const p = W2(T2, 0, 0.5, -3 - k * 2), t = W2(T2, 0, 0.2, -24);
    look(V(p.x + 0.2, p.y + 0.0, p.z), t, 44); FILL = 0.5;
  },
  lauschen(u, D) {          // dann hörten sie es
    reset(); standDuo(Math.PI); mia.faceMat.map = MF.uneasy; jonas.faceMat.map = JF.uneasy; mia.head.rotation.y = -0.6; jonas.head.rotation.y = 0.4; const k = ease(u / (D + 1));
    look(V(0.1, 1.45, lerp(-50.3, -50.0, k)), V(0, 1.5, -47.9), 48);
  },
  fels(u, D) {
    reset(); FILL = 0.8; look(V(0.1, 1.45, -46.6), V(1.45, 1.5, -47.3), 42);
  },

  wand_nah(u, D) {          // drei Schläge. Pause. Drei Schläge.
    reset(); standDuo(Math.PI); mia.R.sh.rotation.x = -0.6; jonas.R.sh.rotation.x = -1.0; jonas.R.sh.rotation.y = 0.5; const k = ease(u / (D + 1)); look(V(-0.7, 1.0, lerp(-50.8, -50.4, k)), V(1.0, 1.2, -48), 54);
  },
  mia_ruft(u, D) {          // „Da ist jemand eingeschlossen!“
    reset(); standDuo(Math.PI); mia.root.rotation.y = Math.PI * 0.55; mia.faceMat.map = MF.scared; mia.head.rotation.y = -0.5; faceCam(mia, 0.75, -0.3, 0.03, 40);
  },
  mia_klopft(u, D) {        // Mia klopft zurück
    reset(); standDuo(Math.PI); mia.root.position.x = 0.75; mia.root.rotation.y = Math.PI / 2; const kt = (TT - mark('mk')); const kn = kt > 0 && kt < 2 ? Math.max(0, Math.sin(kt * Math.PI * 2.2)) : 0;
    mia.L.sh.rotation.x = -1.35 - kn * 0.12; mia.L.el.rotation.x = -0.9; FILL = 0.5; const h = headW(mia); look(V(1.3, 1.45, -49.1), V(h.x + 0.2, h.y - 0.15, h.z), 50);
  },
  mia_ohr(u, D) {           // und das Klopfen antwortete
    reset(); standDuo(Math.PI); mia.root.position.set(1.05, 0, -48.0); mia.root.rotation.y = Math.PI / 2; mia.head.rotation.y = 1.0; mia.head.rotation.z = -0.15; mia.chest.rotation.z = -0.1; mia.faceMat.map = MF.uneasy;
    mia.L.sh.rotation.x = -1.3; mia.L.el.rotation.x = -0.6; const h = headW(mia); look(V(h.x - 0.45, h.y + 0.03, h.z - 0.55), h, 40);
  },
  wand_seite(u, D) {        // direkt neben ihrem Kopf
    reset(); standDuo(Math.PI); mia.root.position.set(1.05, 0, -48.0); mia.root.rotation.y = Math.PI / 2; mia.head.rotation.y = 1.0; mia.head.rotation.z = -0.15; mia.faceMat.map = knockAmp() > 0.3 ? MF.scared : MF.uneasy;
    const h = headW(mia); const kn = knockAmp(); look(V(h.x - 0.55, h.y + 0.08, h.z + 0.6), V(h.x + 0.3, h.y, h.z - 0.1), 46); dustAt(V(1.45, h.y + 0.1, h.z - 0.15), kn);
  },
  licht_an(u, D) {          // am Ende des Gangs ging ein Licht an
    reset(); standDuo(Math.PI); minerPose(TT > mark('lon') ? 1 : 0); FILL = 0.1; TORCHES.forEach(T => T.sl.intensity = 8);
    look(V(0.6, 1.55, -46.3), V(0, 1.6, -72), 40);
  },
  helmlampe(u, D) {         // eine Helmlampe
    reset(); minerPose(1); standDuo(Math.PI); TORCHES.forEach(T => T.sl.intensity = 8); const m = headW(miner); look(V(0.3, 1.5, m.z + 9), m, lerp(14, 12, u / D));
  },
  naeher(u, D) {            // sie kam langsam näher
    reset(); standDuo(Math.PI); minerPose(1); TORCHES.forEach(T => T.sl.intensity = 8); look(V(-0.9, 0.35, -46.8), V(0.2, 1.4, -60), 54);
  },
  starr(u, D) {
    reset(); standDuo(Math.PI); minerPose(1); mia.faceMat.map = MF.scared; jonas.faceMat.map = JF.scared; TORCHES.forEach(T => T.sl.intensity = 0); FILL = 0.3; faceCam(mia, 0.65, -0.6, 0.02, 42);
  },

  jonas_leuchtet(u, D) {    // Jonas leuchtete hin
    reset(); standDuo(Math.PI); minerPose(1); holdLight(jonas, -0.05 + 0.15 * ease(u / 1.2)); const k = ease(u / (D + 1)); look(V(1.1, 1.75, lerp(-46.6, -46.9, k)), V(0, 1.3, -53), 46);
  },
  gesicht(u, D) {           // unter dem Helm ein Gesicht
    reset(); minerPose(1); standDuo(Math.PI); FILL = 0.4; const k = ease(u / (D + 0.5)); faceCam(miner, lerp(1.2, 0.95, k), 0.15, -0.05, 40);
  },
  augen(u, D) {             // die Augen geschlossen
    reset(); minerPose(1); FILL = 0.4; faceCam(miner, 0.5, -0.2, 0.05, 36, 0.02);
  },
  lippen(u, D) {            // und die Lippen bewegten sich
    reset(); minerPose(1); FILL = 0.4; miner.faceMat.map = Math.sin(TT * 10) > 0.2 ? GF.mund : GF.zu; faceCam(miner, 0.38, 0.1, -0.06, 34, -0.06);
  },
  spricht(u, D) {           // „Ihr habt geklopft. Jetzt seid ihr dran.“
    reset(); minerPose(1); standDuo(Math.PI); FILL = 0.7; FILL = 0.35; miner.head.rotation.x = 0.05; miner.faceMat.map = (Math.sin(TT * 11) > 0 && u < D - 0.6) ? GF.mund : GF.zu; const k = ease(u / (D + 0.5));
    faceCam(miner, lerp(0.75, 0.55, k), 0.0, -0.08, 40);
  },
  decke(u, D) {             // hinter ihnen brach die Decke ein
    reset(); standDuo(0); mia.faceMat.map = MF.scared; jonas.faceMat.map = JF.scared; minerPose(1); look(V(-0.5, 0.9, -50.6), V(0, 1.6, -42.5), 54);
  },
  staub(u, D) {             // Staub. Steine.
    reset(); standDuo(0); mia.faceMat.map = MF.scared; jonas.R.sh.rotation.x = -2.2; jonas.L.sh.rotation.x = -2.0; const h = headW(jonas); look(V(h.x - 0.3, h.y - 0.1, h.z - 1.0), V(h.x, h.y + 0.2, h.z + 2), 50);
  },
  eingang_nah(u, D) {       // das Schild am Mundloch
    reset('out'); const k = ease(u / (D + 1)); look(V(lerp(0.9, 0.7, k), 2.3, MOUTH + 2.8 - k * 0.3), V(0, 2.85, MOUTH + 0.36), 40);
  },
  loch(u, D) {              // ein Loch im Zaun
    reset('out'); const z = FZ + 1.4 - u * 0.25; pose(mia, 0.2, 0, z, Math.PI); holdLight(mia, -0.35); mia.L.sh.rotation.x = -1.3; pose(jonas, 1.1, 0, z + 1.0, Math.PI); holdLight(jonas, -0.3);
    look(V(-0.9, 1.1, FZ - 1.6), V(0.25, 1.25, FZ + 0.3), 48);
  },
  mia_blick(u, D) {         // Mia starrt auf die Tafel
    reset(); pose(mia, -0.3, 0, -28.9, Math.PI * 0.6); holdLight(mia); pose(jonas, 0.5, 0, -28.2, Math.PI * 0.75); holdLight(jonas, -0.2); mia.faceMat.map = MF.uneasy; faceCam(mia, 0.7, 0.35, 0.03, 40);
  },
  fels2(u, D) {             // von der anderen Seite der Wand
    reset(); FILL = 0.7; standDuo(Math.PI); mia.root.position.set(1.05, 0, -48.0); mia.root.rotation.y = Math.PI / 2; mia.head.rotation.y = 1.0; mia.head.rotation.z = -0.15; mia.faceMat.map = MF.scared;
    const k = ease(u / (D + 1)); look(V(0.2, 1.3, lerp(-49.6, -49.9, k)), V(1.45, 1.5, -47.6), 50);
  },
  still(u, D) {             // dann war es still
    reset(); standDuo(0); mia.faceMat.map = MF.scared; jonas.faceMat.map = JF.scared; jonas.R.sh.rotation.x = -1.6; FILL = 0.2; look(V(0.9, 1.2, -50.2), V(-0.2, 1.3, -46.5), 50);
  },
  dunkel(u, D) {            // dann war es still – und das Licht war weg
    reset(); for (const p of ALLP) p.root.visible = false; TORCHES.forEach(T => { T.sl.intensity = 0; T.beam.visible = false; }); FILL = 0; hemi.intensity = 0; look(V(0, 1.5, -46), V(0, 1.5, -50), 50);
  },
  lampe_an(u, D) {          // Mia bekommt die Lampe wieder an
    reset(); pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.4, 0.4); mia.L.sh.rotation.x = -1.0; mia.faceMat.map = MF.scared; JT.sl.intensity = 0; JT.beam.visible = false; FILL = 0.25;
    const h = headW(mia); look(V(h.x + 0.55, h.y - 0.15, h.z - 0.6), h, 42);
  },
  leer(u, D) {
    reset(); JT.sl.intensity = 0; JT.beam.visible = false; pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.05); const k = ease(u / (D + 1)); look(V(-0.75, 1.6, -46.5 - k * 0.3), V(0.1, 1.2, -56), 46);
  },

  jonas_ruecken(u, D) {
    reset(); JT.sl.intensity = 0; JT.beam.visible = false; pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.05); pose(jonas, 0.25, 0, -50.4, Math.PI); jonas.L.sh.rotation.x = 0.05; jonas.R.sh.rotation.x = 0.05;
    const k = ease(u / (D + 1)); look(V(0.55, 1.7, lerp(-46.5, -46.8, k)), V(0.25, 1.3, -50.5), 46);
  },

  helm(u, D) {              // er trug jetzt einen Helm
    reset(); JT.sl.intensity = 0; JT.beam.visible = false; pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.12); pose(jonas, 0.25, 0, -50.4, Math.PI); JL.h.visible = true; JL.set(1); jonas.R.sh.rotation.x = 0.05;
    const h = headW(jonas); const k = ease(u / (D + 1)); look(V(h.x - 0.35, h.y + 0.1, h.z + lerp(1.3, 1.0, k)), h.clone().add(V(0, 0.08, 0)), 40);
  },
  dreht(u, D) {
    reset(); JT.sl.intensity = 0; JT.beam.visible = false; pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.12); const r = ease((TT - mark('turn')) / 1.6); pose(jonas, 0.25, 0, -50.4, Math.PI * (1 - r)); JL.h.visible = true; JL.set(1);
    jonas.faceMat.map = JF.zu; look(V(-0.95, 1.65, -46.9), V(0.25, 1.55, -50.4), 36);
  },

  augen_zu(u, D) {          // seine Augen waren geschlossen
    reset(); JT.sl.intensity = 0; JT.beam.visible = false; pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.12); pose(jonas, 0.25, 0, -50.4, 0); JL.h.visible = true; JL.set(1); jonas.faceMat.map = JF.zu; FILL = 0.8;
    const k = ease(u / (D + 0.5)); faceCam(jonas, lerp(0.75, 0.48, k), -0.12, -0.02, 38);
  },
  ende(u, D) {              // würdest du zurückklopfen?
    reset(); JT.sl.intensity = 0; JT.beam.visible = false; pose(mia, PM.x, 0, PM.z, Math.PI); holdLight(mia, 0.12); mia.faceMat.map = MF.scared; pose(jonas, 0.25, 0, -50.4, 0); JL.h.visible = true; JL.set(1); jonas.faceMat.map = JF.zu;
    const k = ease(u / (D + 2)); look(V(1.15, lerp(0.6, 0.7, k), lerp(-45.4, -45.8, k)), V(0, 1.45, -49.4), 52);
  },
};
// Klopf-Hüllkurve aus den Marken (drei Schläge, Pause, drei Schläge)
function knockAmp() { let a = 0; for (const k of ['kn1', 'ant']) { const t0 = mark(k); if (t0 === undefined) continue; for (let i = 0; i < 6; i++) { const ti = t0 + i * 0.42 + (i >= 3 ? 0.9 : 0); const d = TT - ti; if (d >= 0 && d < 0.25) a = Math.max(a, 1 - d / 0.25); } } return a; }
const DUSTS = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.012), BASIC(0x9a9080)); s.visible = false; scene.add(s); DUSTS.push([s, rnd(), rnd(), rnd()]); }
function dustAt(p, kn) { const t0 = mark('ant'); const u = TT - t0; for (const [s, a, b, c] of DUSTS) { const q = ((u * 0.6 + a) % 1 + 1) % 1; s.visible = u > 0; s.position.set(p.x - 0.03 - b * 0.06, p.y - q * 1.2, p.z + (c - 0.5) * 0.4); } }

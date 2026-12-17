// ================= Das letzte Foto: Burgruine im Wald =================
scene.fog = new THREE.FogExp2(0x0a1018, 0.032); scene.background = new THREE.Color(0x0a1018);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  ground: ptex(64, 64, (x, y) => { const v = 40 + n() * 22 + Math.sin(x * 0.3 + Math.cos(y * 0.2) * 2) * 6; const g2 = n() < 0.5; return g2 ? [v * 0.62, v * 0.78, v * 0.42] : [v * 0.7, v * 0.62, v * 0.46]; }),
  stone: ptex(32, 32, (x, y) => { const row = y >> 3; const j = (y % 8 === 0) || ((x + (row % 2) * 7 + (row * 3) % 5) % 14 === 0); const moss = Math.max(0, n() - 0.72) * 2.4 + (y > 25 ? 0.25 : 0);
    const v = j ? 42 : 96 + n() * 26; return [v * (0.86 - moss * 0.25), v * (0.86 + moss * 0.12), v * (0.8 - moss * 0.3)]; }),
  bark: ptex(16, 32, (x) => { const v = 38 + n() * 18 + (x % 4 === 0 ? -12 : 0); return [v * 0.8, v * 0.7, v * 0.58]; }),
  leaf: ptex(16, 16, () => { const v = 26 + n() * 16; return [v * 0.6, v * 0.9, v * 0.6]; }),
};
const STONE = (a, b) => M(RW(TX.stone, a, b), 0xb8bcb0);
const MOSS = M(null, 0x3a4a2a);

// ================= Wald und Boden =================
{ const g = new THREE.PlaneGeometry(160, 160, 50, 50); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const r = Math.hypot(x, y + 3);
    p.setZ(i, (r > 9 ? Math.sin(x * 0.17) * Math.cos(y * 0.13) * 0.5 : 0) + (r > 30 ? (r - 30) * 0.08 : 0) + (n() - 0.5) * 0.08); } g.computeVertexNormals();
  const fl = new THREE.Mesh(g, M(RW(TX.ground, 40), 0x9aa08a)); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 22), M(RW(TX.ground, 2, 12), 0x8a7a64)); path.rotation.x = -Math.PI / 2; path.position.set(0.2, 0.02, 12); scene.add(path); }
const TREES = []; for (let i = 0; i < 230; i++) { const a = rnd() * Math.PI * 2, r = 16 + rnd() * 40; const x = Math.cos(a) * r, z = Math.sin(a) * r - 3; if (Math.abs(x) < 3 && z > 0) continue; TREES.push([x, z, 0.8 + rnd() * 0.7]); }
scatter(new THREE.CylinderGeometry(0.16, 0.28, 1, 6), M(T.bark, 0x8a8478), TREES, (o, k) => { o.position.set(k[0], 4 * k[2], k[1]); o.scale.set(k[2], 8 * k[2], k[2]); }, null);
scatter(new THREE.ConeGeometry(1, 1, 7), M(RW(TX.leaf, 2), 0x5a7a5a), TREES.filter((_, i) => i % 3), (o, k) => { o.position.set(k[0], 6 + 4 * k[2], k[1]); o.scale.set(2.2 * k[2], 7 * k[2], 2.2 * k[2]); }, [0x4a6a4a, 0x3a5a40, 0x5a6a48]);
// nahe kahle Bäume mit Ästen
for (const [x, z, s] of [[-6, 13, 1], [7, 11, 1.1], [-9, 6, 0.9], [10, 4, 1.2], [4.5, 17, 0.9], [-4, 19, 1]]) { const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); scene.add(t);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.26, 6, 6), M(T.bark, 0x8a8478)); tr.position.y = 3; t.add(tr);
  for (let k = 0; k < 6; k++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 2, 5), M(T.bark, 0x8a8478)); br.position.set(0, 3 + k * 0.5, 0); br.rotation.set(0.9 * (k % 2 ? 1 : -1), k * 1.7, 0.5); br.translateY(0.9); t.add(br); } }
// Farn, Gras, Steine
{ const f = []; for (let i = 0; i < 420; i++) { const x = (rnd() - 0.5) * 50, z = (rnd() - 0.5) * 50; if (Math.abs(x) < 1.3 && z > 1 && z < 22) continue; if (Math.abs(x) < 12 && z < 0.8 && z > -14) continue; f.push([x, z, 0.3 + rnd() * 0.6, rnd() * 6]); }
  scatter(new THREE.ConeGeometry(0.12, 1, 4), M(null, 0x3a5a30), f, (o, k) => { o.position.set(k[0], k[2] / 2, k[1]); o.scale.set(1, k[2], 1); o.rotation.set(Math.sin(k[3]) * 0.3, k[3], Math.cos(k[3]) * 0.3); }, [0x3a5a30, 0x2e4a2a, 0x4a5a30]);
  scatter(new THREE.DodecahedronGeometry(0.35, 0), STONE(1, 1), [...Array(70)].map(() => [(rnd() - 0.5) * 30, (rnd() - 0.5) * 26 - 2, 0.3 + rnd() * 0.9]).filter(k => !(Math.abs(k[0]) < 1.6 && k[1] > -2 && k[1] < 20)),
    (o, k) => { o.position.set(k[0], k[2] * 0.2, k[1]); o.scale.setScalar(k[2]); o.rotation.set(k[0], k[1], 0); }); }
// Mond und Himmel
{ const sky = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#02040a'); gr.addColorStop(0.6, '#0c1424'); gr.addColorStop(1, '#0a1018'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  sky.magFilter = sky.minFilter = THREE.LinearFilter; sky.wrapS = sky.wrapT = THREE.ClampToEdgeWrapping;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(140, 20, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(4, 20), BASIC(0xeef0f4, { fog: false })); moon.position.set(-30, 50, -100); moon.lookAt(0, 0, 0); scene.add(moon);
  const mg = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x8aa0c0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); mg.scale.set(26, 26, 1); mg.position.copy(moon.position); scene.add(mg); }

// ================= Die Ruine =================
const RUIN = new THREE.Group(); scene.add(RUIN);
function uvScale(g, s) { const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * s, uv.getY(i) * s); return g; }
// Torbogen: Wand mit Bogenöffnung, 1.2 m dick
{ const s = new THREE.Shape(); s.moveTo(-3.6, 0); s.lineTo(3.6, 0); s.lineTo(3.6, 5.0); s.lineTo(2.2, 5.6); s.lineTo(0.8, 5.2); s.lineTo(-0.6, 5.9); s.lineTo(-2.4, 5.3); s.lineTo(-3.6, 5.5); s.lineTo(-3.6, 0);
  const h = new THREE.Path(); h.moveTo(-1.2, 0); h.lineTo(1.2, 0); h.lineTo(1.2, 2.4); h.absarc(0, 2.4, 1.2, 0, Math.PI, false); h.lineTo(-1.2, 0); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: 1.2, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -0.6);
  const uv = g.attributes.uv, pos = g.attributes.position, nor = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) { const nz = Math.abs(nor.getZ(i)) > 0.5; uv.setXY(i, nz ? pos.getX(i) / 1.6 : (pos.getZ(i) + pos.getX(i)) / 1.6, pos.getY(i) / 1.6); }
  RUIN.add(new THREE.Mesh(g, STONE(1, 1)));
  for (const [x, y] of [[-2.8, 5.5], [2.6, 5.2], [0.2, 5.6]]) box(0.9, 0.3, 1.3, MOSS, x, y, 0, RUIN); }
// Mauern mit unregelmäßiger Krone
function wall(x0, z0, x1, z1, hMin, hMax) { const len = Math.hypot(x1 - x0, z1 - z0), n2 = Math.ceil(len / 1.4), a = Math.atan2(z1 - z0, x1 - x0);
  for (let i = 0; i < n2; i++) { const k = (i + 0.5) / n2, h = hMin + rnd() * (hMax - hMin); const b = box(len / n2 + 0.02, h, 1.0, STONE(len / n2 / 1.6, h / 1.6), lerp(x0, x1, k), h / 2, lerp(z0, z1, k), RUIN); b.rotation.y = -a;
    if (rnd() < 0.5) { const m = box(len / n2 * 0.8, 0.12, 1.05, MOSS, lerp(x0, x1, k), h + 0.05, lerp(z0, z1, k), RUIN); m.rotation.y = -a; } } }
wall(3.6, 0, 12, 0, 2.2, 4.4); wall(-3.6, 0, -12, 0, 2.4, 4.8); wall(12, 0, 12, -14, 1.5, 4); wall(-12, 0, -12, -6, 2, 4.5); wall(-12, -10, -12, -14, 1.5, 3); wall(-12, -14, -2, -14, 1.2, 3.5); wall(3, -14, 12, -14, 1.0, 3.0);
// Turm ohne Dach
{ const t = new THREE.Group(); t.position.set(-6.5, 0, -8.5); RUIN.add(t); const g = new THREE.CylinderGeometry(2.6, 2.9, 10, 14, 1, true); uvScale(g, 1); const m = new THREE.Mesh(g, M(RW(TX.stone, 6, 6), 0xb0b4a8, { side: THREE.DoubleSide })); m.position.y = 5; t.add(m);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, h = 0.4 + rnd() * 1.6; const b = box(1.15, h, 0.5, STONE(1, 1), Math.cos(a) * 2.6, 10 + h / 2, Math.sin(a) * 2.6, t); b.rotation.y = -a + Math.PI / 2; }
  for (const [a, y] of [[0.5, 3.5], [1.6, 6.5], [2.8, 4.8], [-0.4, 7.8]]) { const s = box(0.3, 1.1, 0.3, M(null, 0x050608), Math.cos(a) * 2.75, y, Math.sin(a) * 2.75, t); s.rotation.y = -a; } }
// Schutt im Hof, Efeu
scatter(new THREE.BoxGeometry(1, 1, 1), STONE(0.6, 0.6), [...Array(40)].map(() => [(rnd() - 0.5) * 20, -1.5 - rnd() * 12, 0.2 + rnd() * 0.5]), (o, k) => { o.position.set(k[0], k[2] * 0.3, k[1]); o.scale.set(k[2] * 1.4, k[2], k[2]); o.rotation.set(rnd(), rnd() * 3, rnd()); });

// ================= Figuren =================
const EF = { calm: faceTex({ skin: '#e8c0a4', hair: '#5a3a22', female: true }), fear: faceTex({ skin: '#e8c0a4', hair: '#5a3a22', female: true, fear: 0.85 }) };
const DF = { calm: faceTex({ skin: '#d8a888', hair: '#2a1e16' }), smile: faceTex({ skin: '#d8a888', hair: '#2a1e16', smile: 0.4 }), stare: faceTex({ skin: '#d8a888', hair: '#2a1e16', lid: 0.15, fear: 0.25 }), nervous: faceTex({ skin: '#d8a888', hair: '#2a1e16', fear: 0.45 }) };
const emma = person({ face: EF.calm, top: 0x3e4a38, pants: 0x26262c, skinHex: 0xe8c0a4, hairHex: 0x5a3a22, shoe: 0x2a1a12, longHair: true });
const david = person({ face: DF.calm, top: 0x5a2a26, pants: 0x2a3040, skinHex: 0xd8a888, hairHex: 0x2a1e16, shoe: 0x1a1a1a, hood: true });
const GF = faceTex({ skin: '#c8c4ba', hair: '#060606', black: true });
const gestalt = person({ face: GF, top: 0x0a0a0c, pants: 0x0a0a0c, skinHex: 0xc8c4ba, hairHex: 0x060606, shoe: 0x060606, longHair: true });
gestalt.root.scale.set(0.82, 1.32, 0.82);
// lange Finger
const fingers = (hand, m) => { for (let i = 0; i < 4; i++) { const f = box(0.011, 0.17, 0.011, m, -0.022 + i * 0.015, -0.12, 0.005, hand); f.rotation.x = 0.15; } };
const GSKIN = M(null, 0xc8c4ba); fingers(gestalt.L.hand, GSKIN); fingers(gestalt.R.hand, GSKIN);
// Kamera
const CAMR = new THREE.Group(); scene.add(CAMR);
{ box(0.14, 0.09, 0.07, M(null, 0x141414), 0, 0, 0, CAMR); const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.035, 0.07, 10), M(null, 0x0e0e0e)); lens.rotation.x = Math.PI / 2; lens.position.set(0.02, 0, 0.065); CAMR.add(lens);
  const gl = new THREE.Mesh(new THREE.CircleGeometry(0.024, 10), new THREE.MeshPhongMaterial({ color: 0x101830, specular: 0x8090c0, shininess: 90 })); gl.position.set(0.02, 0, 0.101); CAMR.add(gl);
  box(0.03, 0.015, 0.02, M(null, 0xd8d8d8), -0.045, 0.05, 0.0, CAMR); }
const LCDM = new THREE.MeshBasicMaterial({ color: 0x0a0a0a }); const LCDP = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.065), LCDM); LCDP.position.set(0, 0, -0.036); LCDP.rotation.y = Math.PI; CAMR.add(LCDP);
// Geisterhände für Nahaufnahmen auf der Kamera
const GH = new THREE.Group(); scene.add(GH);
for (const sx of [-1, 1]) { const h = new THREE.Group(); h.position.set(sx * 0.075, 0.03, -0.02); h.rotation.set(-1.2, 0, sx * 0.25); GH.add(h); box(0.055, 0.07, 0.025, GSKIN, 0, 0, 0, h);
  for (let i = 0; i < 4; i++) { const f = box(0.008, 0.16, 0.008, GSKIN, -0.026 + i * 0.017, -0.13, 0.01, h); f.rotation.x = 0.35 + i * 0.05; }
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.7, 6), M(null, 0x0a0a0c)); arm.position.set(0, 0.38, 0); h.add(arm); }
const ALLP = [emma, david, gestalt]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x4a5a7a, 0x100e08, 0.85); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x9aaad0, 1.6); moonL.position.set(-25, 40, 45); moonL.target.position.set(0, 0, 0); scene.add(moonL, moonL.target);
const rimL = new THREE.DirectionalLight(0x7a8ab0, 0.5); rimL.position.set(10, 12, 30); scene.add(rimL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 5, 1.3); scene.add(fill);
const FLASHL = new THREE.PointLight(0xf4f8ff, 0, 30, 1.4); scene.add(FLASHL);
const LCDL = new THREE.PointLight(0x9ab8e0, 0, 1.2, 1.5); scene.add(LCDL);
let FILL = 0.35;
function look(p, t, fov = 50, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 4 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.6, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
function pose(p, x, y, z, ry = 0) { resetP(p); p.root.position.set(x, y, z); p.root.rotation.set(0, ry, 0); p.root.visible = true; return p; }

// ---------- Stellungen ----------
const EP = V(0.3, 0, 8.0), DP = V(0.0, 0, 3.2);
const GP = { p1: V(0.25, 0, -1.9), p2: V(0.35, 0, 0.35), p3: V(0.12, 0, 2.78), end: V(0.32, 0, 8.5) };
// Emma mit Kamera: up = am Auge, mid = Display ansehen, down = gesenkt
function emmaPose(mode = 'up', ry = Math.PI, ez = EP.z) { pose(emma, EP.x, 0, ez, ry);
  if (mode === 'up') { for (const [a, s] of [[emma.L, 1], [emma.R, -1]]) { a.sh.rotation.x = -1.05; a.sh.rotation.z = s * 0.42; a.el.rotation.x = -1.75; } }
  else if (mode === 'mid') { for (const [a, s] of [[emma.L, 1], [emma.R, -1]]) { a.sh.rotation.x = -0.55; a.sh.rotation.z = s * 0.3; a.el.rotation.x = -1.35; } emma.head.rotation.x = 0.45; }
  else { emma.R.sh.rotation.x = -0.15; emma.R.el.rotation.x = -0.5; emma.L.sh.rotation.z = -0.08; }
  emma.root.updateMatrixWorld(true); const h = headW(emma); const f = V(Math.sin(ry), 0, Math.cos(ry));
  if (mode === 'up') CAMR.position.copy(h).addScaledVector(f, 0.15).add(V(0, -0.01, 0)); else if (mode === 'mid') CAMR.position.copy(h).addScaledVector(f, 0.32).add(V(0, -0.33, 0)); else CAMR.position.copy(W2(emma.R.hand, 0, -0.04, 0.04));
  CAMR.rotation.set(mode === 'mid' ? -0.75 : 0, ry, 0); LCDM.color.setHex(mode === 'mid' ? 0x6a8ab0 : 0x0a0a0a); LCDL.intensity = mode === 'mid' ? 0.35 : 0; LCDL.position.copy(CAMR.position).addScaledVector(f, -0.12).add(V(0, 0.1, 0)); }
function davidPose(face = DF.calm) { pose(david, DP.x, 0, DP.z, 0); david.faceMat.map = face; david.L.sh.rotation.z = -0.1; david.R.sh.rotation.z = 0.1; david.L.el.rotation.x = -0.2; david.chest.rotation.x = -0.03; }
function gestaltAt(k) { const p = GP[k]; pose(gestalt, p.x, 0, p.z, k === 'end' ? Math.PI : 0); gestalt.root.scale.set(0.82, 1.32, 0.82); gestalt.head.rotation.x = k === 'p3' ? 0.25 : 0.08; gestalt.L.sh.rotation.z = -0.05; gestalt.R.sh.rotation.z = 0.05;
  if (k === 'p3') { for (const [a, s] of [[gestalt.L, 1], [gestalt.R, -1]]) { a.sh.rotation.x = -0.75; a.sh.rotation.z = s * 0.05; a.el.rotation.x = -0.35; } gestalt.chest.rotation.x = 0.12; }
  if (k === 'end') { for (const [a, s] of [[gestalt.L, 1], [gestalt.R, -1]]) { a.sh.rotation.x = -0.95; a.sh.rotation.z = s * 0.2; a.el.rotation.x = -0.45; } gestalt.chest.rotation.x = 0.2; gestalt.head.rotation.x = 0.3; } }
// Display-Ansicht (Foto, mit Blitz belichtet)
const ECAM = V(0.32, 1.53, 7.82);
let LCDON = false, LCDN = 12;
function photoLight(on) { FLASHL.position.copy(ECAM).add(V(0, 0.1, 0)); FLASHL.intensity = on ? 34 : 0; hemi.intensity = on ? 0.3 : 0.85; moonL.intensity = on ? 0.4 : 1.6; }
function lcdShot(n, tgt, fov) { LCDON = true; LCDN = n; photoLight(true); FILL = 0; look(ECAM, tgt, fov); }
window.HUDDRAW = (t) => {
  if (LCDON) { const x0 = 70, y0 = 300, x1 = W - 70, y1 = H - 380; ctx.save(); ctx.fillStyle = 'rgba(10,10,12,1)'; ctx.fillRect(0, 0, W, y0); ctx.fillRect(0, y1, W, H - y1); ctx.fillRect(0, y0, x0, y1 - y0); ctx.fillRect(x1, y0, W - x1, y1 - y0);
    ctx.strokeStyle = '#2c2c30'; ctx.lineWidth = 8; ctx.strokeRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8);
    ctx.font = '700 34px "DejaVu Sans Mono", monospace'; ctx.fillStyle = '#e8ecf0'; ctx.textBaseline = 'top'; ctx.textAlign = 'left'; ctx.fillText('▶  ' + String(LCDN).padStart(4, '0'), x0 + 24, y0 + 22);
    ctx.textAlign = 'right'; ctx.fillText('ϟ  ▮▮▮▯', x1 - 24, y0 + 22); ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('F2.8   1/60   ISO 3200', x0 + 24, y1 - 20);
    ctx.fillStyle = '#5a5a60'; ctx.font = '700 30px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MENU     ◀  ●  ▶     ⌫', W / 2, y1 + 120); ctx.restore(); }
  // Blitz: ein einzelnes, weiches Aufhellen pro Foto
  for (const k of ['f1', 'f2', 'f3', 'f4']) { const d = t - mark(k); if (d >= 0 && d < 0.6) { ctx.fillStyle = `rgba(240,244,255,${0.42 * Math.exp(-d * 8)})`; ctx.fillRect(0, 0, W, H); } } };
function flashNow() { let a = 0; for (const k of ['f1', 'f2', 'f3', 'f4']) { const d = TT - mark(k); if (d >= 0 && d < 0.6) a = Math.max(a, Math.exp(-d * 8)); } FLASHL.position.copy(ECAM).add(V(0, 0.1, 0)); FLASHL.intensity = 40 * a; }
function reset() { for (const p of ALLP) p.root.visible = false; LCDON = false; CAMR.visible = true; GH.visible = false; emma.faceMat.map = EF.calm; FILL = 0.35; photoLight(false); flashNow(); LCDL.intensity = 0; }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // die Gestalt hinter Emma, ihre Finger auf der Kamera
    reset(); emmaPose('up'); emma.faceMat.map = EF.fear; gestaltAt('end'); GH.visible = true; GH.position.copy(CAMR.position).add(V(0, 0.02, 0.05)); GH.rotation.set(0, Math.PI, 0); FILL = 0.6;
    const h = headW(emma); const k = ease(u / (D + 0.4)); look(h.clone().add(V(-0.25, 0.32, lerp(-1.6, -1.4, k))), h.clone().add(V(0, 0.25, 0)), 36);
  },
  wald_nacht(u, D) {        // Emma fotografierte verlassene Orte
    reset(); emmaPose('down', Math.PI); davidPose(); emma.root.position.z = lerp(14, 12.6, u / D); david.root.position.set(-0.6, 0, lerp(13.4, 12.0, u / D)); david.root.rotation.y = Math.PI; walkPose(emma, TT * 4.5, 0.35); walkPose(david, TT * 4.5 + 1, 0.35);
    CAMR.position.copy(W2(emma.R.hand, 0, -0.05, 0)); const k = ease(u / (D + 1)); look(V(lerp(1.8, 1.4, k), 1.4, 19), V(0, 2.4, 0), 48);
  },
  emma_kamera(u, D) {       // in dieser Nacht nahm sie David mit
    reset(); emmaPose('mid', Math.PI, 11.5); FILL = 0.5; const h = headW(emma); const k = ease(u / (D + 1));
    look(h.clone().add(V(lerp(0.7, 0.6, k), 0.05, -0.75)), h.clone().add(V(0, -0.12, 0)), 40);
  },
  ruine_weit(u, D) {        // zur Burgruine im Wald
    reset(); const k = ease(u / (D + 1)); look(V(lerp(2.6, 2.0, k), lerp(2.0, 2.5, k), 16.5), V(-1.2, 3.4, -4), 50);
  },
  mauern(u, D) {            // seit dreihundert Jahren leer
    reset(); const k = ease(u / (D + 1)); look(V(lerp(7, 5, k), 1.6, 4.5), V(lerp(9, 6, k), 2.2, 0), 50);
  },
  turm(u, D) {              // ein Turm ohne Dach
    reset(); const k = ease(u / (D + 1)); look(V(-2.5, 1.3, -3.2), V(-6.5, lerp(7, 9, k), -8.5), 56);
  },
  david_nervoes(u, D) {     // „Mach schnell, Emma.“
    reset(); davidPose(DF.nervous); david.head.rotation.y = 0.25; emmaPose('up'); FILL = 0.55; faceCam(david, 0.85, 0.2, 0.03, 38);
  },
  emma_hebt(u, D) {         // „Mir ist das hier nicht geheuer.“
    reset(); davidPose(DF.nervous); emmaPose('up'); FILL = 0.45; const h = headW(emma); look(h.clone().add(V(-0.75, -0.05, -0.9)), h.clone().add(V(0, -0.08, 0)), 40);
  },
  foto1(u, D) {             // Klick. Der Blitz erhellte die Mauern.
    reset(); davidPose(); emmaPose('up'); flashNow(); const k = ease(u / (D + 1)); look(V(lerp(1.05, 0.95, k), 1.78, 9.3), V(0.0, 1.3, 3.2), 44);
  },
  display1(u, D) {          // Emma schaute auf das Display
    reset(); davidPose(); gestaltAt('p1'); lcdShot(12, V(0.05, 1.45, 0), 34);
  },
  emma_starr(u, D) {        // und erstarrte
    reset(); emmaPose('mid'); emma.faceMat.map = EF.fear; FILL = 0.3; const h = headW(emma); const k = ease(u / (D + 1)); look(h.clone().add(V(0.15, -0.12, lerp(-0.8, -0.65, k))), h.clone().add(V(0, -0.02, 0)), 38);
  },
  display1_zoom(u, D) {     // hinter David stand jemand
    reset(); davidPose(); gestaltAt('p1'); const k = ease(u / (D + 0.5)); lcdShot(12, V(lerp(0.05, 0.2, k), lerp(1.45, 1.9, k), lerp(0, -1.9, k)), lerp(34, 16, k));
  },
  gestalt_nah(u, D) {       // groß. dünn.
    reset(); davidPose(); gestaltAt('p1'); lcdShot(12, V(0.24, 1.6, -1.9), 12);
  },
  gesicht_display(u, D) {   // mit dem Gesicht zur Kamera
    reset(); davidPose(); gestaltAt('p1'); const h = headW(gestalt); const k = ease(u / (D + 1)); lcdShot(12, h.clone().add(V(0, -0.05, 0)), lerp(6, 4.6, k));
  },
  cta_emma(u, D) {          // bevor Emma das nächste Foto macht
    reset(); emmaPose('mid'); emma.faceMat.map = EF.fear; davidPose(); FILL = 0.35; const k = ease(u / (D + 1)); look(V(lerp(-1.4, -1.1, k), 1.75, lerp(10.2, 9.8, k)), V(0.2, 1.3, 6), 44);
  },
  torbogen_leer(u, D) {     // folg Mystery Lost
    reset(); davidPose(); const k = ease(u / (D + 1)); look(V(0.35, 1.5, lerp(7.6, 7.0, k)), V(0.1, 1.8, -1), 40);
  },
  display_dunkel(u, D) {    // denn was auf diesem Bild ist …
    reset(); davidPose(); gestaltAt('p1'); lcdShot(12, V(0.2, 1.6, -1.9), lerp(18, 14, ease(u / (D + 1))));
  },
  emma_blick(u, D) {        // sieht man nur einmal
    reset(); emmaPose('mid'); emma.faceMat.map = EF.fear; FILL = 0.25; const h = headW(emma); const k = ease(u / (D + 1)); look(h.clone().add(V(-0.1, -0.1, lerp(-0.7, -0.6, k))), h.clone().add(V(0, -0.03, 0)), 36);
  },
  umdrehen(u, D) {          // sie drehte sich um
    reset(); emmaPose('down', Math.PI); emma.faceMat.map = EF.fear; davidPose(); emma.head.rotation.y = lerp(0.7, 0, ease(u / 1.2)); FILL = 0.5; faceCam(emma, 0.95, -0.4, 0.03, 40);
  },
  torbogen_leer2(u, D) {    // der Torbogen war leer
    reset(); davidPose(); const k = ease(u / (D + 1)); look(V(0.6, 1.65, lerp(6.6, 6.2, k)), V(0.15, 1.6, -1.5), 30);
  },
  foto2(u, D) {             // sie machte noch ein Foto
    reset(); davidPose(); emmaPose('up'); emma.faceMat.map = EF.fear; flashNow(); FILL = 0.4; const h = headW(emma); look(h.clone().add(V(0.6, 0.0, -0.85)), h.clone().add(V(0, -0.02, 0)), 40);
  },
  display2(u, D) {          // die Gestalt war näher
    reset(); davidPose(); gestaltAt('p2'); lcdShot(13, V(0.15, 1.6, 1.5), 22);
  },
  display2_nah(u, D) {      // nur noch drei Meter hinter David
    reset(); davidPose(); gestaltAt('p2'); const h = headW(gestalt); const k = ease(u / (D + 1)); lcdShot(13, h.clone().lerp(headW(david), 0.35).add(V(0, -0.1, 0)), lerp(14, 11, k));
  },
  emma_angst(u, D) {        // „David, beweg dich nicht.“
    reset(); emmaPose('mid'); emma.faceMat.map = EF.fear; emma.head.rotation.x = 0.1; davidPose(); FILL = 0.5; const h = headW(emma); const k = ease(u / (D + 1)); look(h.clone().add(V(-0.25, 0.0, lerp(-0.85, -0.7, k))), h.clone().add(V(0, -0.02, 0)), 38);
  },
  david_wartet(u, D) {      // „Bitte. Beweg dich einfach nicht.“
    reset(); davidPose(DF.calm); david.head.rotation.x = 0.05; emmaPose('mid'); FILL = 0.3; const k = ease(u / (D + 1)); look(V(0.32, 1.45, lerp(7.2, 6.8, k)), V(0.05, 1.45, 3.0), 30);
  },
  foto3(u, D) {             // drittes Foto
    reset(); davidPose(); emmaPose('up'); flashNow(); const k = ease(u / (D + 1)); look(V(lerp(-2.4, -2.2, k), 1.4, 9.8), V(0.1, 1.4, 4.5), 44);
  },
  display3(u, D) {          // die Gestalt stand direkt hinter ihm
    reset(); davidPose(); gestaltAt('p3'); lcdShot(14, V(0.05, 1.75, 2.9), 18);
  },
  finger_schulter(u, D) {   // ihre langen Finger lagen auf seiner Schulter
    reset(); davidPose(); gestaltAt('p3'); const c = W2(gestalt.R.hand, 0, -0.06, 0).lerp(headW(david), 0.3); const k = ease(u / (D + 1)); lcdShot(14, c, lerp(13, 11, k));
  },
  david_nichts(u, D) {      // aber David spürte nichts
    reset(); davidPose(DF.calm); david.head.rotation.y = 0.1; emmaPose('mid'); FILL = 0.5; const k = ease(u / (D + 1)); look(V(lerp(-1.4, -1.2, k), 1.6, lerp(5.6, 5.3, k)), V(0, 1.5, 3.2), 40);
  },
  kamera_sinkt(u, D) {      // Emma ließ die Kamera sinken
    reset(); const r = ease(u / 1.6); emmaPose('mid'); for (const a of [emma.L, emma.R]) { a.sh.rotation.x *= 1 - r * 0.75; a.el.rotation.x *= 1 - r * 0.6; } emma.head.rotation.x = lerp(0.45, 0.1, r); CAMR.position.y -= r * 0.32; CAMR.rotation.x = lerp(-0.75, -0.2, r); LCDM.color.setHex(0x0a0a0a); LCDL.intensity = 0; emma.faceMat.map = EF.fear; davidPose(); FILL = 0.5; const h = headW(emma); look(h.clone().add(V(0.5, -0.1, -1.1)), h.clone().add(V(0, -0.25, 0)), 40);
  },
  david_real(u, D) {        // sie sah nur David
    reset(); davidPose(DF.calm); emmaPose('down'); const k = ease(u / (D + 1)); look(V(0.3, 1.55, lerp(7.4, 6.8, k)), V(0.05, 1.3, 3.2), 34);
  },
  david_laechelt(u, D) {    // er lächelte. er wartete.
    reset(); davidPose(DF.smile); emmaPose('down'); FILL = 0.55; faceCam(david, lerp(0.95, 0.85, ease(u / (D + 1))), 0.1, 0.02, 36);
  },
  david_fragt(u, D) {       // „Was ist denn? Mach doch noch eins.“
    reset(); davidPose(DF.smile); david.R.sh.rotation.x = -0.6; david.R.el.rotation.x = -0.6; emmaPose('down'); FILL = 0.55; faceCam(david, 1.1, -0.3, 0.05, 40, -0.12);
  },
  foto4(u, D) {             // Emma machte das letzte Foto
    reset(); davidPose(DF.smile); emmaPose('up'); emma.faceMat.map = EF.fear; flashNow(); FILL = 0.45; const k = ease(u / (D + 1)); look(V(lerp(1.5, 1.3, k), 1.6, 6.4), V(0.3, 1.5, 8.0), 40);
  },
  display4(u, D) {          // David allein im Torbogen
    reset(); davidPose(DF.stare); lcdShot(15, V(0.02, 1.4, 1.0), 26);
  },
  display4_nah(u, D) {      // er lächelte nicht mehr
    reset(); davidPose(DF.stare); const h = headW(david); const k = ease(u / (D + 1)); lcdShot(15, h.clone().add(V(0, -0.03, 0)), lerp(7, 5, k));
  },
  emma_display(u, D) {      // denn die Gestalt war nicht mehr hinter ihm
    reset(); emmaPose('mid'); emma.faceMat.map = EF.fear; davidPose(); FILL = 0.25; const h = headW(emma); const k = ease(u / (D + 1)); look(h.clone().add(V(0.2, -0.15, lerp(-0.75, -0.62, k))), h.clone().add(V(0, -0.05, 0)), 38);
  },
  hinter_emma(u, D) {       // sie stand jetzt hinter Emma
    reset(); emmaPose('up'); emma.faceMat.map = EF.fear; gestaltAt('end'); davidPose(DF.stare); david.root.visible = false; FILL = 0.25; const k = ease(u / (D + 1)); look(V(0.1, 1.65, lerp(3.6, 4.4, k)), V(0.3, 1.9, 8.2), 40);
  },
  finger_kamera(u, D) {     // und hielt die Kamera mit ihr fest
    reset(); emmaPose('up'); emma.faceMat.map = EF.fear; gestaltAt('end'); GH.visible = true; GH.position.copy(CAMR.position).add(V(0, 0.02, 0.05)); GH.rotation.set(0, Math.PI, 0); FILL = 0.6;
    const c = CAMR.position.clone(); const k = ease(u / (D + 1)); look(c.clone().add(V(-0.2, 0.05, lerp(-0.85, -0.7, k))), c.clone().add(V(0, 0.04, 0)), 34);
  },
  ende(u, D) {              // würdest du das nächste Foto machen?
    reset(); emmaPose('up'); emma.faceMat.map = EF.fear; gestaltAt('end'); davidPose(DF.stare); FILL = 0.2; const k = ease(u / (D + 2)); hemi.intensity = 1.0; look(V(lerp(-1.6, -2.0, k), 2.2, lerp(4.4, 3.8, k)), V(0.3, 1.8, 8.3), 46);
  },
};

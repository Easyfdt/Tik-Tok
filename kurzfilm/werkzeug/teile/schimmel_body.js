// ================= Schimmelreiter: Deich im Sturm, Friesenhaus, Hallig mit Pferdeskelett =================
const FOGS = new THREE.Color(0x1a2228);
scene.fog = new THREE.FogExp2(0x1a2228, 0.014); scene.background = new THREE.Color(0x0c1014);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  grass: ptex(32, 32, (x, y) => { const v = 34 + n() * 22; return [v * 0.62, v * 0.74, v * 0.5]; }),
  sea: ptex(32, 32, (x, y) => { const v = 34 + n() * 18 + (((x + y * 2) % 9) === 0 ? 20 : 0); return [v * 0.6, v * 0.74, v * 0.76]; }),
  brick: ptex(32, 32, (x, y) => { const c = (y % 4 === 0 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 0) ? -30 : 0; const v = 92 + n() * 22 + c; return [v * 1.0, v * 0.5, v * 0.42]; }),
  thatch: ptex(16, 32, (x, y) => { const v = 50 + n() * 26 + (x % 3 === 0 ? -10 : 0); return [v * 0.85, v * 0.72, v * 0.5]; }),
  wood: ptex(32, 16, (x, y) => { const v = 60 + n() * 16 + (y % 4 === 0 ? -18 : 0); return [v * 0.9, v * 0.68, v * 0.48]; }),
  water: ptex(16, 32, (x, y) => { const v = 60 + n() * 50 + ((y * 3 + x) % 7 === 0 ? 40 : 0); return [v * 0.7, v * 0.8, v * 0.84]; }),
  mud: ptex(16, 16, (x, y) => { const v = 30 + n() * 16; return [v * 0.75, v * 0.66, v * 0.5]; }),
};
const yLand = z => 5 * clamp((10 - z) / 8.5, 0, 1);   // Landseite des Deichs (z 1.5 … 10)
// ---------- Boden, Deich, Meer ----------
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 500), M(RW(TX.grass, 120, 70), 0x7a8a6a)); g.rotation.x = -Math.PI / 2; g.position.z = 240; scene.add(g);
  const shp = new THREE.Shape(); shp.moveTo(14, 0); shp.lineTo(1.5, 5); shp.lineTo(-1.5, 5); shp.lineTo(-10, 0); shp.lineTo(14, 0);
  const dg = new THREE.ExtrudeGeometry(shp, { depth: 600, bevelEnabled: false }); const dm = new THREE.Mesh(dg, M(RW(TX.grass, 0.4, 0.4), 0x7a8c6a)); dm.rotation.y = Math.PI / 2; dm.position.x = -300; scene.add(dm);
  const crown = new THREE.Mesh(new THREE.PlaneGeometry(600, 1.2), M(RW(TX.mud, 200, 1), 0x9a8a70)); crown.rotation.x = -Math.PI / 2; crown.position.set(0, 5.02, 0); scene.add(crown); }
const SEA = new THREE.Mesh(new THREE.PlaneGeometry(800, 400, 80, 40), M(RW(TX.sea, 60, 30), 0x6a8288)); SEA.rotation.x = -Math.PI / 2; SEA.position.set(0, 3.2, -206); scene.add(SEA);
const SEAP = SEA.geometry.attributes.position; const SEA0 = Float32Array.from(SEAP.array);
function waves(t) { for (let i = 0; i < SEAP.count; i++) { const x = SEA0[i * 3], y = SEA0[i * 3 + 1]; SEAP.array[i * 3 + 2] = Math.sin(x * 0.25 + t * 1.7) * 0.22 + Math.sin(y * 0.4 - t * 2.3 + x * 0.05) * 0.18; } SEAP.needsUpdate = true; }
const FOAM = []; for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(600, 0.8), new THREE.MeshBasicMaterial({ color: 0xc8d4d8, transparent: true, opacity: 0.5, depthWrite: false })); f.rotation.x = -Math.PI / 2; f.position.set(0, 3.35, -6.4 - i * 1.6); scene.add(f); FOAM.push(f); }
// ---------- Hallig mit Pferdeskelett (verstecktes Detail) ----------
const HAL = V(-15, 2.6, -24);
{ const h = new THREE.Mesh(new THREE.SphereGeometry(9, 12, 6), M(RW(TX.grass, 6, 6), 0x6a7a58)); h.scale.y = 0.15; h.position.copy(HAL); scene.add(h);
  const BM = new THREE.MeshLambertMaterial({ color: 0xe8e4d4, emissive: 0x5a5850, flatShading: true }); const sk = new THREE.Group(); sk.position.set(HAL.x, 3.98, HAL.z); sk.rotation.y = 0.5; sk.scale.setScalar(1.4); scene.add(sk);
  box(2.0, 0.09, 0.09, BM, 0, 0.32, 0, sk);
  for (let i = 0; i < 8; i++) { const x = -0.6 + i * 0.16, hh = 0.36 - Math.abs(i - 3) * 0.025; for (const sz of [-1, 1]) { const r = box(0.04, hh, 0.04, BM, x, 0.17, sz * 0.14, sk); r.rotation.x = sz * 0.5; } }
  const sku = box(0.55, 0.16, 0.2, BM, 1.25, 0.18, 0.05, sk); sku.rotation.z = -0.35; box(0.12, 0.1, 0.22, BM, 1.0, 0.27, 0.05, sk);
  box(0.06, 0.06, 0.06, BASIC(0x101010), 1.12, 0.24, 0.16, sk);
  for (const [x, z, r] of [[0.6, 0.35, 0.3], [0.5, -0.4, -0.2], [-0.8, 0.4, 0.8], [-0.7, -0.35, -0.6]]) { const l = box(0.75, 0.05, 0.05, BM, x, 0.04, z, sk); l.rotation.y = r; }
  box(0.35, 0.18, 0.3, BM, -0.95, 0.12, 0, sk); }
// ---------- Friesenhaus (Fenster und Tür zum Deich) ----------
{ const BR = M(RW(TX.brick, 3, 1), 0xb07a6a), BRI = M(RW(TX.brick, 3, 1), 0x8a6050);
  const zN = 19, zS = 25, x0 = 3, x1 = 13, hW = 2.9;
  const wall = (w, h, d, x, y, z) => box(w, h, d, BR, x, y, z);
  wall(2, hW, 0.3, 4, hW / 2, zN); wall(1, 0.9, 0.3, 5.5, 2.45, zN); wall(2.5, hW, 0.3, 7.25, hW / 2, zN); wall(1, 1.0, 0.3, 9, 0.5, zN); wall(1, 0.9, 0.3, 9, 2.45, zN); wall(3.5, hW, 0.3, 11.25, hW / 2, zN);
  wall(10, hW, 0.3, 8, hW / 2, zS); wall(0.3, hW, 6, x0, hW / 2, 22); wall(0.3, hW, 6, x1, hW / 2, 22);
  box(9.4, 0.1, 5.6, BRI, 8, 2.75, 22); const fl = new THREE.Mesh(new THREE.PlaneGeometry(9.4, 5.6), M(RW(TX.wood, 3, 4), 0x8a7058)); fl.rotation.x = -Math.PI / 2; fl.position.set(8, 0.01, 22); scene.add(fl);
  const rs = new THREE.Shape(); rs.moveTo(-3.8, 0); rs.lineTo(3.8, 0); rs.lineTo(0, 3.2); rs.lineTo(-3.8, 0);
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(rs, { depth: 10.8, bevelEnabled: false }), M(RW(TX.thatch, 0.5, 0.5), 0x8a7050)); roof.rotation.y = Math.PI / 2; roof.position.set(2.6, hW, 22); scene.add(roof);
  box(1.1, 0.06, 0.32, M(TX.wood, 0xa08870), 9, 1.02, zN + 0.05);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffa050, transparent: true, opacity: 0.4, depthWrite: false })); gl.position.set(9, 1.5, zN - 0.16); gl.rotation.y = Math.PI; scene.add(gl);
  box(1.6, 0.75, 0.9, M(TX.wood, 0x7a5a40), 10.5, 0.38, 23.6); box(0.5, 0.9, 0.5, M(TX.wood, 0x6a4a34), 7.2, 0.45, 23.9);
  box(0.4, 0.5, 0.04, M(null, 0x3a3a30), 6.5, 1.7, zS - 0.17); }
const DOOR = new THREE.Group(); DOOR.position.set(5, 0, 19); scene.add(DOOR); box(1.0, 2.0, 0.08, M(TX.wood, 0x8a9aaa), 0.5, 1.0, 0, DOOR); box(0.08, 0.04, 0.08, M(null, 0xa0a0a0), 0.85, 1.0, 0.06, DOOR);
const CANDLE = new THREE.Group(); scene.add(CANDLE); CANDLE.position.set(9.3, 1.05, 19.12); box(0.05, 0.14, 0.05, M(null, 0xe8e0c8), 0, 0.07, 0, CANDLE); const FLAME = box(0.03, 0.05, 0.03, BASIC(0xffc860), 0, 0.17, 0, CANDLE);
const CL = new THREE.PointLight(0xffa050, 1.6, 7, 1.4); CL.position.set(9.2, 1.4, 19.4); scene.add(CL);
const BOOTS = new THREE.Group(); scene.add(BOOTS); for (const x of [5.6, 5.85]) { box(0.12, 0.36, 0.13, M(null, 0x2a3a2a), x, 0.18, 19.45, BOOTS); box(0.12, 0.08, 0.26, M(null, 0x2a3a2a), x, 0.04, 19.5, BOOTS); }
const PRINTS = new THREE.Group(); scene.add(PRINTS); for (let i = 0; i < 7; i++) { const z = 22.8 - i * 0.48, x = 7.6 - i * 0.28 + (i % 2) * 0.16; box(0.11, 0.006, 0.24, BASIC(0x241c14), x, 0.014, z, PRINTS); }
// ---------- Wasser durch den Deich (Gegenwart) und Bruch (Sage) ----------
const SL = Math.atan2(5, 8.5);
const WTEX = RW(TX.water, 1, 3); const WM = new THREE.MeshLambertMaterial({ map: WTEX, color: 0x8aa0aa, emissive: 0x3a4a54, flatShading: true });
const WET = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.02, 6.2), M(TX.mud, 0x4a4a40)); WET.rotation.x = SL; WET.position.set(16, 1.49, 7.4); scene.add(WET);
const HOLE = box(0.5, 0.35, 0.12, BASIC(0x080a0a), 16, 2.98, 4.95); HOLE.rotation.x = SL;
const SEEP = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 5.8), WM); SEEP.rotation.x = SL; SEEP.position.set(16, 1.5, 7.5); scene.add(SEEP);
const POOL = new THREE.Mesh(new THREE.CircleGeometry(1, 10), WM); POOL.rotation.x = -Math.PI / 2; POOL.position.set(16, 0.03, 11.2); scene.add(POOL);
const SPR = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), BASIC(0xc0d0d8), 40); SPR.frustumCulled = false; scene.add(SPR);
const LBR = new THREE.Group(); scene.add(LBR); { const a = new THREE.Mesh(new THREE.BoxGeometry(4, 0.4, 3.4), WM); a.position.set(0, 5.1, 0); LBR.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(4, 0.4, 10), WM); b.rotation.x = SL; b.position.set(0, 2.6, 5.6); LBR.add(b); } LBR.position.x = 16;
const _sm = new THREE.Matrix4();
const LANTB = new THREE.PointLight(0xffb060, 2.0, 12, 1.2); scene.add(LANTB);
function water(t, w, legend) { SEEP.visible = POOL.visible = SPR.visible = WET.visible = HOLE.visible = !legend && w > 0; LBR.visible = !!legend; WTEX.offset.y = t * 1.4;
  if (legend || w <= 0) return; SEEP.scale.set(w, 1, 1); WET.scale.set(0.5 + w * 0.8, 1, 1); HOLE.scale.set(0.6 + w, 0.6 + w * 0.8, 1); SEEP.position.y = 1.5 + 0.02; POOL.scale.setScalar(0.4 + w * 2.6);
  for (let i = 0; i < 40; i++) { const ph = (t * 1.3 + i * 0.137) % 1; _sm.makeTranslation(16 + Math.sin(i * 3.1) * w * 0.5, 2.95 + ph * 0.5 * w - ph * ph * 1.2, 5 + ph * 1.2); SPR.setMatrixAt(i, _sm); } SPR.instanceMatrix.needsUpdate = true; }
// ---------- Regen ----------
const RN = 2600, RAIN = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x9aaab8, transparent: true, opacity: 0.38 }));
const R0 = []; for (let i = 0; i < RN; i++) R0.push([rnd() * 60 - 30, rnd() * 24, rnd() * 50 - 25]); RAIN.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RN * 6), 3)); RAIN.frustumCulled = false; scene.add(RAIN);
let INSIDE = false;
function rain(t) { const c = INSIDE ? V(9, 8, 2) : cam.position; const a = RAIN.geometry.attributes.position.array;
  for (let i = 0; i < RN; i++) { const [x0, y0, z0] = R0[i]; const y = ((y0 - t * 22) % 24 + 24) % 24; const x = ((x0 + t * 4 - c.x) % 60 + 60) % 60 - 30 + c.x, z = z0 + c.z;
    if (INSIDE && z > 18.8) { a.fill(0, i * 6, i * 6 + 6); continue; } a[i * 6] = x; a[i * 6 + 1] = y + c.y - 10; a[i * 6 + 2] = z; a[i * 6 + 3] = x + 0.18; a[i * 6 + 4] = y + c.y - 10.9; a[i * 6 + 5] = z; }
  RAIN.geometry.attributes.position.needsUpdate = true; }

// ================= Figuren =================
const HM = new THREE.MeshLambertMaterial({ color: 0xeef4f4, emissive: 0x5a6a72, flatShading: true });
function horse() { const g = new THREE.Group(); scene.add(g); g.rotation.order = 'YXZ';
  box(0.56, 0.62, 1.55, HM, 0, 1.3, 0, g); const nk = box(0.3, 0.75, 0.36, HM, 0, 1.75, 0.82, g); nk.rotation.x = 0.55;
  const hd = box(0.26, 0.3, 0.6, HM, 0, 2.1, 1.18, g); hd.rotation.x = 0.45; box(0.06, 0.14, 0.06, HM, -0.08, 2.32, 0.98, g); box(0.06, 0.14, 0.06, HM, 0.08, 2.32, 0.98, g);
  box(0.06, 0.06, 0.02, BASIC(0x101418), -0.13, 2.14, 1.2, g).position.x = -0.135; box(0.06, 0.06, 0.02, BASIC(0x101418), 0.135, 2.14, 1.2, g);
  const tl = box(0.12, 0.8, 0.12, HM, 0, 1.15, -0.85, g); tl.rotation.x = -0.35;
  const legs = []; for (const [x, z] of [[-0.18, 0.6], [0.18, 0.6], [-0.18, -0.6], [0.18, -0.6]]) { const p = new THREE.Group(); p.position.set(x, 1.05, z); g.add(p); box(0.15, 1.05, 0.15, HM, 0, -0.52, 0, p); legs.push(p); }
  const gl = new THREE.PointLight(0xc8e0f0, 1.6, 14, 1.2); gl.position.set(0, 2, 0.5); g.add(gl); return { g, legs, gl }; }
const HORSE = horse();
const RIDER = person({ face: faceTex({ skin: '#a8b2b4', hair: '#1a1c1e', lid: 0.55 }), top: 0x1e2428, pants: 0x16181a, skinHex: 0xa8b2b4, hairHex: 0x1a1c1e, shoe: 0x101010 });
HORSE.g.add(RIDER.root); { const hm = M(null, 0x14161a); const br = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 10), hm); br.position.y = 0.09; RIDER.head.add(br); const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 8), hm); cr.position.y = 0.17; RIDER.head.add(cr);
  const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.5, 0.8, 8, 1, true), M(null, 0x1e2428, { side: THREE.DoubleSide })); coat.position.y = -0.15; RIDER.hips.add(coat); }
const MF = { calm: faceTex({ skin: '#e2bea2', hair: '#8a6a40', female: true, lid: 0.1 }), worry: faceTex({ skin: '#e2bea2', hair: '#8a6a40', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e2bea2', hair: '#8a6a40', female: true, fear: 0.95 }), stare: faceTex({ skin: '#e2bea2', hair: '#8a6a40', female: true, fear: 0.3, lid: 0 }) };
const merle = person({ face: MF.calm, top: 0x6a7a8c, pants: 0x2a2a38, skinHex: 0xe2bea2, hairHex: 0x8a6a40, shoe: 0x2a2a2a, longHair: true });
const MEN = [0, 1, 2].map(i => person({ face: faceTex({ skin: '#c8a888', hair: '#4a3a2a', lid: 0.4 }), top: [0x4a3a2a, 0x3a3a30, 0x5a4a36][i], pants: 0x2a261e, skinHex: 0xc8a888, hairHex: 0x4a3a2a, shoe: 0x201810, cap: 0x2a2420 }));
MEN.forEach(m => { const sp = new THREE.Group(); m.R.el.add(sp); sp.position.set(0, -0.32, 0); box(0.04, 1.2, 0.04, M(null, 0x6a5038), 0, 0.2, 0.05, sp); box(0.2, 0.26, 0.03, M(null, 0x6a6a6a), 0, -0.45, 0.05, sp); });
const ALLP = [merle, ...MEN]; for (const p of ALLP) p.root.rotation.order = 'YXZ'; RIDER.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x7a8a9a, 0x20262a, 1.4); scene.add(hemi); const landL = new THREE.DirectionalLight(0x7a8aa0, 0.55); landL.position.set(20, 30, 60); scene.add(landL);
const moonL = new THREE.DirectionalLight(0xa0b0c0, 0.95); moonL.position.set(-40, 60, -80); scene.add(moonL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#05070a'); gr.addColorStop(0.6, '#1a2228'); gr.addColorStop(1, '#2a343a'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false }))); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } rain(TT); }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
function horseAt(x, y, z, yaw, gait, ph) { HORSE.g.visible = true; HORSE.g.position.set(x, y, z); HORSE.g.rotation.set(0, yaw, 0); HORSE.legs.forEach((l, i) => { l.rotation.x = Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.8 : 0)) * gait; });
  const r = RIDER; resetP(r); r.root.position.set(0, 0.72 + Math.abs(Math.sin(ph)) * gait * 0.06, -0.1); r.LL.th.rotation.set(-0.6, 0, -0.45); r.RL.th.rotation.set(-0.6, 0, 0.45); r.LL.sh.rotation.x = r.RL.sh.rotation.x = 0.7;
  r.L.sh.rotation.x = r.R.sh.rotation.x = -0.7; r.L.el.rotation.x = r.R.el.rotation.x = -0.5; }
function riderNow(t) { const m = TL.marks; let x, yaw = Math.PI / 2, g = 0.45, sp = 7;
  if (t < m.licht) x = -90; else if (t < m.halt) x = lerp(-55, 9, clamp((t - m.licht) / (m.halt - m.licht), 0, 1)); else if (t < m.davon) { x = 9; g = 0; } else { x = 9 + (t - m.davon) * 5; g = 0.8; sp = 12; }
  if (t > m.dreh && t < m.davon) yaw = lerp(Math.PI / 2, 0, ease(clamp((t - m.dreh) / 1.4, 0, 1)));
  horseAt(x, 5.02, 0, yaw, g, t * sp); RIDER.head.rotation.y = 0;
  if (t > m.dreh + 1.4 && t < m.davon) RIDER.head.rotation.x = 0.12;
  if (t > m.arm && t < m.davon) { const k = ease(clamp((t - m.arm) / 0.8, 0, 1)); RIDER.R.sh.rotation.set(lerp(-0.7, -0.5, k), 0, lerp(0, 1.25, k)); RIDER.R.el.rotation.x = lerp(-0.5, 0, k); } }
function merleAt(p, yaw, face) { const o = merle; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); o.faceMat.map = face || MF.calm; }
function tint(fb) { FLASHB = fb; }
function seepW(t) { const m = TL.marks; if (t < m.wasser - 0.3) return 0; let w = 0.3 + 0.45 * clamp((t - m.wasser) / 30, 0, 1); if (t > m.davon) w += 1.2 * ease(clamp((t - m.davon) / 6, 0, 1)); return w; }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); FILL = 0.25; INSIDE = false; fill.distance = 4; scene.fog.color.copy(FOGS); scene.fog.density = 0.014;
  waves(TT); FOAM.forEach((f, i) => f.material.opacity = 0.3 + 0.25 * Math.sin(TT * 2 + i * 2)); FLAME.scale.y = 1 + Math.sin(TT * 17) * 0.25; CL.intensity = 1.5 + Math.sin(TT * 13) * 0.15;
  const m = TL.marks; BOOTS.visible = TT < m.db0; PRINTS.visible = !BOOTS.visible; DOOR.rotation.y = TT > m.tuer ? -1.1 * ease(clamp((TT - m.tuer) / 2.5, 0, 1)) : 0;
  water(TT, seepW(TT), false); riderNow(TT); LANTB.visible = false; }
const reset = resetAll;
function legend() { tint(true); water(TT, 0, true); HORSE.g.visible = false; }
const MH = () => headW(merle);
const WIN = V(9, 1.5, 19);

// ================= Shots =================
const SHOT = {
  flash(u, D) {               // Vorblende: Reiter über dem Haus, Merle am Fenster
    reset(); INSIDE = true; const tt = TL.marks.arm + 1.2; riderNow(tt); merleAt(V(8.6, 0, 20.4), Math.PI, MF.fear); look(V(9.15, 1.3, 20.7), V(9, 6.6, 0), 20);
  },
  deich_weit(u, D) {          // In Nordfriesland erzählt man sich vom Schimmelreiter. (Detail: Pferdeskelett auf der Hallig)
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-9, -10, k), 6.9, -2.5), V(HAL.x, 4.1, HAL.z), lerp(26, 20, k));
  },
  hauke(u, D) {               // Von Hauke Haien, dem Deichgrafen.
    reset(); legend(); water(TT, 0, false); LBR.visible = false; horseAt(-6 + u * 1.2, 5.02, 0, Math.PI / 2, 0.45, TT * 7); look(V(-4 + u * 1.2, 4.4, 8), V(-5 + u * 1.2, 6.2, 0), 44);
  },
  flut_bruch(u, D) {          // In einer Sturmflut brach sein Deich.
    reset(); legend(); HORSE.g.visible = false; FILL = 0.6; const k = ease(u / (D + 1)); look(V(lerp(22, 20.5, k), 5.5, 12), V(16, 3.8, 2), 46);
  },
  sturz(u, D) {               // Und er stürzte sich mit seinem weißen Pferd in den Bruch.
    reset(); legend(); const k = clamp(u / (D * 0.8), 0, 1); horseAt(lerp(9, 15.5, k), 5.02 - k * k * 1.4, lerp(0, 2.2, k), Math.PI / 2 + 0.3, 0.8, TT * 12); HORSE.g.rotation.x = k * 0.5; look(V(8, 7.5, 9), V(14, 4.5, 1), 46);
  },
  reiter_legende(u, D) {      // Seitdem reitet er in jeder Sturmnacht auf dem Deich.
    reset(); horseAt(-30 + u * 2.4, 5.02, 0, Math.PI / 2, 0.45, TT * 7); const x = -30 + u * 2.4; look(V(x - 10, 3.2, 14), V(x, 6, 0), 40);
  },
  schimmel_nah(u, D) {        // Ein Reiter auf einem Schimmel.
    reset(); const x = -20 + u * 2.4; horseAt(x, 5.02, 0, Math.PI / 2, 0.45, TT * 7); FILL = 0.2; look(V(x + 3.2, 6.6, 2.4), V(x + 0.9, 6.9, 0), 42);
  },
  deich_sturm(u, D) {         // Wer ihn sieht, sagt man, der weiß: Heute Nacht bricht etwas.
    reset(); HORSE.g.visible = false; const k = ease(u / (D + 1)); look(V(-2, lerp(7.5, 6.8, k), 2), V(-8, 3.2, -20), 50);
  },
  reiter_weg(u, D) {          // Und manchmal holt er sich jemanden.
    reset(); const x = -14 + u * 2.6; horseAt(x, 5.02, 0, Math.PI / 2, 0.45, TT * 7); look(V(-24, 6.6, 0.6), V(x, 6.2, 0), 30);
  },
  merle_fenster(u, D) {       // „Opa? Bist du das da draußen?“
    reset(); INSIDE = true; merleAt(V(8.8, 0, 19.8), Math.PI, MF.worry); FILL = 0.15; faceCam(merle, 0.85, 0.5, 0.02, 42);
  },
  haus_aussen(u, D) {         // Merle war allein im Haus ihres Großvaters, direkt hinter dem Deich.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(0, 2, k), 6.4, -0.5), V(8, 1.6, 21), 46);
  },
  sturm_fenster(u, D) {       // Draußen tobte der Sturm.
    reset(); INSIDE = true; merleAt(V(8.6, 0, 20.1), Math.PI, MF.calm); look(V(9.4, 1.5, 20.4), V(9, 3.0, 4), 46);
  },
  stube_dunkel(u, D) {        // Der Strom war ausgefallen.
    reset(); INSIDE = true; merleAt(V(8.8, 0, 19.8), Math.PI, MF.calm); FILL = 0.5; const k = ease(u / (D + 1)); look(V(lerp(11.8, 11.4, k), 1.9, 24.2), V(7.0, 0.9, 19.4), 58);
  },
  licht_deich(u, D) {         // Und oben auf dem Deich, im Regen, bewegte sich ein Licht.
    reset(); const h = HORSE.g.position; look(V(4.2, 1.7, 17.6), h.clone().add(V(0, 1.8, 0)), 34);
  },
  merle_tuer(u, D) {          // Bevor Merle die Tür aufmacht:
    reset(); INSIDE = true; merleAt(V(5.6, 0, 19.75), Math.PI, MF.worry); merle.R.sh.rotation.x = -1.1; merle.R.el.rotation.x = -0.4; FILL = 0.15; look(V(7.2, 1.5, 21.2), V(5.6, 1.0, 19.2), 50);
  },
  merle_cta(u, D) {           // Folg Mystery Lost.
    reset(); INSIDE = true; merleAt(V(5.6, 0, 19.75), Math.PI + 0.5, MF.worry); FILL = 0.2; faceCam(merle, lerp(0.85, 0.65, ease(u / (D + 1))), 0.1, 0.02, 42);
  },
  tuer_spalt(u, D) {          // Denn wer in dieser Nacht vor die Tür geht …
    reset(); const k = ease(u / (D + 1)); look(V(lerp(2.6, 3.2, k), 3.6, 10), V(6.5, 1.2, 19), 46);
  },
  licht(u, D) {               // Es war kein Licht. Es war ein Pferd.
    reset(); const h = HORSE.g.position; look(V(3.4, 1.5, 18.0), h.clone().add(V(0, 1.8, 0)), 26);
  },
  schimmel_glow(u, D) {       // Ein weißes Pferd, das im Dunkeln leuchtete.
    reset(); const h = HORSE.g.position; look(V(h.x + 5, 3.0, 7), h.clone().add(V(0, 1.6, 0)), 40);
  },
  mantel(u, D) {              // Darauf ein Mann in einem nassen Mantel.
    reset(); FILL = 0.15; const h = headW(RIDER); look(h.clone().add(V(1.4, -0.35, 1.2)), h.clone().add(V(0, -0.3, 0)), 36);
  },
  ritt(u, D) {                // Er ritt langsam am Deich entlang.
    reset(); const h = HORSE.g.position; look(V(h.x - 6, 4.0, 10), h.clone().add(V(0, 1.5, 0)), 44);
  },
  hielt(u, D) {               // Und hielt genau über ihrem Haus.
    reset(); merleAt(V(8.8, 0, 19.8), Math.PI, MF.fear); const k = ease(u / (D + 1)); look(V(9.6, lerp(0.8, 1.0, k), 17.4), V(9, 6.4, 0), lerp(36, 30, k));
  },
  rauschen(u, D) {            // Dann hörte Merle es. Unter dem Sturm.
    reset(); INSIDE = true; merleAt(V(8.8, 0, 19.8), Math.PI + 0.4, MF.worry); merle.head.rotation.x = 0.15; FILL = 0.15; faceCam(merle, 0.8, -0.3, 0.02, 40);
  },
  wasser_durch(u, D) {        // Wasser.
    reset(); const k = ease(u / (D + 1)); look(V(19, 2.2, 9.5), V(16, 1.8, 6), lerp(48, 42, k));
  },
  sicker(u, D) {              // Irgendwo lief Wasser durch den Deich.
    reset(); FILL = 0.5; look(V(17.6, 3.7, 7.6), V(16, 2.6, 5.5), 42);
  },
  merle_bitte(u, D) {         // „Bitte nicht. Bitte nicht hier.“
    reset(); INSIDE = true; merleAt(V(8.8, 0, 19.8), Math.PI, MF.fear); FILL = 0.2; faceCam(merle, lerp(0.8, 0.6, ease(u / (D + 1))), 0.35, 0.02, 40);
  },
  reiter_dreht(u, D) {        // Der Reiter drehte das Pferd zum Haus.
    reset(); look(V(14, 3.2, 12), V(9, 6.4, 0), 36);
  },
  reiter_blick(u, D) {        // Er sah zum Fenster.
    reset(); INSIDE = true; merleAt(V(8.6, 0, 20.4), Math.PI, MF.fear); const k = ease(u / (D + 1)); look(V(9.15, 1.3, 20.7), headW(RIDER).add(V(0, -0.3, 0)), lerp(14, 10, k));
  },
  merle_blick(u, D) {         // Zu Merle.
    reset(); INSIDE = true; merleAt(V(8.8, 0, 19.8), Math.PI, MF.stare); FILL = 0.2; faceCam(merle, 0.55, 0.1, 0.02, 38);
  },
  arm(u, D) {                 // Dann hob er den Arm und zeigte auf den Deich.
    reset(); FILL = 0.3; look(V(13, 4.4, 8), V(9.8, 6.5, 0), 40);
  },
  stelle(u, D) {              // Genau auf die Stelle, wo das Wasser durchkam.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(12, 13, k), 3.2, 10.5), V(16, 2.2, 6), 44);
  },
  deichbauer(u, D) {          // Man sagt, die alten Deichbauer glaubten …
    reset(); legend(); LBR.visible = false; MEN.forEach((m, i) => { resetP(m); const z = 4.5 + i * 0.8, x = -4 + i * 1.3; m.root.position.set(x, yLand(z), z); m.root.rotation.set(0, Math.PI + 0.3 * (i - 1), 0); m.chest.rotation.x = 0.5 + Math.sin(TT * 3 + i) * 0.2; m.R.sh.rotation.x = -1.0; m.L.sh.rotation.x = -0.9; });
    LANTB.visible = true; LANTB.position.set(-2.8, 3.4, 5.2); const k = ease(u / (D + 1)); look(V(lerp(-7, -6, k), 2.8, 11), V(-2.5, 2.4, 5), 46);
  },
  merle_dreht(u, D) {         // Merle drehte sich um.
    reset(); INSIDE = true; const k = ease(clamp(u / 1.2, 0, 1)); merleAt(V(8.8, 0, 19.8), lerp(Math.PI, Math.PI * 1.55, k), MF.fear); FILL = 0.2; look(V(9.7, 1.55, 21.3), MH(), 44);
  },
  stiefel_weg(u, D) {         // Die Stiefel ihres Großvaters standen nicht mehr an der Tür.
    reset(); INSIDE = true; FILL = 0.9; fill.distance = 7; const k = ease(u / (D + 1)); look(V(lerp(7.4, 7.1, k), 1.5, lerp(21.6, 21.3, k)), V(5.7, 0.5, 19.4), 50);
  },
  schimmel_davon(u, D) {      // Und der Schimmel ritt davon.
    reset(); const h = HORSE.g.position; look(V(4, 6.8, 1.0), h.clone().add(V(0, 1.6, 0)), 40);
  },
  bruch(u, D) {               // Zum Bruch.
    reset(); look(V(20, 3.6, 13), V(16, 3.0, 3), 50);
  },
  ende(u, D) {                // Würdest du jetzt rausgehen …
    reset(); INSIDE = true; FILL = 0.8; fill.distance = 8; merleAt(V(5.5, 0, 19.6), Math.PI, MF.fear); const k = ease(u / (D + 2)); look(V(lerp(6.0, 6.3, k), 1.55, lerp(21.4, 22.6, k)), V(5.4, 1.4, 15), 50);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

// ================= Kyffhäuser: Berg mit Denkmal, Felsspalt, Halle mit steinernem Tisch =================
const FOGN = new THREE.Color(0x141a26), FOGF = new THREE.Color(0x2a1e12), FOGC = new THREE.Color(0x0a0806);
scene.fog = new THREE.FogExp2(0x141a26, 0.006); scene.background = new THREE.Color(0x0a0e18);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  sand: ptex(32, 32, (x, y) => { const c = (y % 6 === 0 || (x + (Math.floor(y / 6) % 2) * 5) % 10 === 0) ? -24 : 0; const v = 96 + n() * 20 + c; return [v * 1.0, v * 0.72, v * 0.6]; }),
  ground: ptex(32, 32, (x, y) => { const v = 30 + n() * 18; return [v * 0.7, v * 0.72, v * 0.5]; }),
  leaf: ptex(16, 16, (x, y) => { const v = 28 + n() * 22; return [v * 0.55, v * 0.62, v * 0.4]; }),
  rock: ptex(16, 16, (x, y) => { const v = 58 + n() * 30; return [v * 0.86, v * 0.8, v * 0.74]; }),
  cave: ptex(32, 32, (x, y) => { const v = 40 + n() * 26 + ((x * 7 + y * 3) % 11 === 0 ? -14 : 0); return [v * 0.9, v * 0.84, v * 0.76]; }),
  path: ptex(16, 16, (x, y) => { const v = 70 + n() * 22; return [v * 0.85, v * 0.78, v * 0.62]; }),
};
// ---------- Draußen: Bergkuppe, Denkmal, Weg, Felsen ----------
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), M(RW(TX.ground, 80, 80), 0x8a8a6a)); g.rotation.x = -Math.PI / 2; scene.add(g);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 300), M(RW(TX.path, 1, 100), 0xb0a080)); p.rotation.x = -Math.PI / 2; p.rotation.z = Math.PI / 2; p.position.set(0, 0.02, 0); scene.add(p);
  for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(90 + rnd() * 40, 30 + rnd() * 20, 7), M(RW(TX.leaf, 10, 4), 0x4a5a40)); const a = i / 9 * Math.PI * 2; h.position.set(Math.cos(a) * 260, -10, Math.sin(a) * 260); scene.add(h); } }
{ const cones = []; for (let i = 0; i < 700; i++) { const x = (rnd() - 0.5) * 300, z = (rnd() - 0.5) * 300; if (Math.abs(z) < 4 || (Math.abs(x) < 30 && z < -30 && z > -95) || (x > -16 && x < 2 && z > -18 && z < -4)) continue; cones.push([x, z, 0.8 + rnd() * 0.7]); }
  const cg = new THREE.IcosahedronGeometry(2.4, 0), tg = new THREE.CylinderGeometry(0.2, 0.26, 3, 5);
  const CI = new THREE.InstancedMesh(cg, M(RW(TX.leaf, 2, 2), 0x6a7a50), cones.length), TI = new THREE.InstancedMesh(tg, M(null, 0x4a3a2a), cones.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  cones.forEach(([x, z, s], i) => { m.compose(V(x, 3 * s + 2 * s, z), q, V(s, s * 1.2, s)); CI.setMatrixAt(i, m); m.compose(V(x, 1.5 * s, z), q, V(s, s, s)); TI.setMatrixAt(i, m); });
  scene.add(CI); scene.add(TI); }
// Kyffhäuser-Denkmal (Sandsteinturm mit Krone auf Terrasse)
const MZ = -62;
{ const SM = M(RW(TX.sand, 3, 4), 0xc09080);
  box(40, 4, 26, SM, 0, 2, MZ); box(30, 3, 18, SM, 0, 5.5, MZ); for (let i = 0; i < 9; i++) box(2.4, 1.4, 1.4, SM, -12 + i * 3, 7.6, MZ + 9.2);
  box(12, 22, 12, SM, 0, 18, MZ - 2); box(10, 14, 10, SM, 0, 36, MZ - 2); box(11.4, 1.2, 11.4, SM, 0, 43.6, MZ - 2);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const b = box(1.4, 3.4, 1.4, SM, Math.cos(a) * 4, 46, MZ - 2 + Math.sin(a) * 4); b.rotation.y = -a; }
  const cr = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.2, 2.2, 8), SM); cr.position.set(0, 48.5, MZ - 2); scene.add(cr);
  for (const sx of [-1, 1]) box(0.9, 3, 0.2, BASIC(0x0a0a0c), sx * 2.2, 36, MZ + 3.05); box(4, 6, 1.2, M(null, 0x8a8478), 0, 12, MZ + 4.4); }
// Der eine Rabe (verstecktes Detail) sitzt auf der Brüstung
function raven(scale = 1) { const g = new THREE.Group(); scene.add(g); const bm = M(null, 0x0c0c10); box(0.22, 0.2, 0.42, bm, 0, 0, 0, g).scale.multiplyScalar(scale); box(0.16, 0.16, 0.18, bm, 0, 0.12 * scale, 0.24 * scale, g).scale.multiplyScalar(scale);
  box(0.05, 0.04, 0.12, M(null, 0x2a2a2a), 0, 0.1 * scale, 0.38 * scale, g).scale.multiplyScalar(scale); box(0.14, 0.04, 0.26, bm, 0, -0.02, -0.3 * scale, g).scale.multiplyScalar(scale);
  const wl = new THREE.Group(), wr = new THREE.Group(); g.add(wl); g.add(wr); box(0.6 * scale, 0.03, 0.3 * scale, bm, -0.3 * scale, 0, 0, wl); box(0.6 * scale, 0.03, 0.3 * scale, bm, 0.3 * scale, 0, 0, wr); return { g, wl, wr }; }
const ONE = raven(3.6); ONE.g.position.set(4.6, 9.0, MZ + 9.3); ONE.g.rotation.y = 0.6; ONE.wl.visible = ONE.wr.visible = false; box(0.5, 0.36, 0.9, M(null, 0x0c0c10), 0, 0.05, -0.15, ONE.g);
const FLOCK = []; for (let i = 0; i < 18; i++) FLOCK.push(raven(2.6));
// Felsen mit Spalt neben dem Weg
{ for (let i = 0; i < 16; i++) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6 + rnd() * 2.4, 0), M(TX.rock, 0x9a9488)); const left = i < 8; d.position.set(left ? -12 + rnd() * 3 - 2 : -6 + rnd() * 3, 1 + rnd() * 2.5, -9 - rnd() * 8); d.scale.y = 1.3; scene.add(d); }
  box(1.4, 3.2, 0.2, BASIC(0x020202), -8.2, 1.6, -11); }
// ---------- Unter dem Berg (weit weg): Gang, Halle, Tisch ----------
const HX = 400, HZ0 = -14;
{ const CM = M(RW(TX.cave, 2, 2), 0x9a8e80);
  for (let z = 22; z > 0; z -= 2) { const w = 1.3 + (22 - z) * 0.0; box(0.6, 3, 2.1, CM, HX - w, 1.5, z); box(0.6, 3, 2.1, CM, HX + w, 1.5, z); box(3.2, 0.6, 2.1, CM, HX, 3.1 - (22 - z) * 0.03, z); }
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), M(RW(TX.cave, 8, 12), 0x7a7066)); fl.rotation.x = -Math.PI / 2; fl.position.set(HX, 0.01, HZ0 + 6); scene.add(fl);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ map: RW(TX.cave, 6, 3), color: 0x8a7e70, side: THREE.BackSide, flatShading: true })); dome.position.set(HX, 0, HZ0); dome.scale.y = 0.7; scene.add(dome);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 8, 6), CM); c.position.set(HX + Math.cos(a) * 9, 4, HZ0 + Math.sin(a) * 9); scene.add(c); }
  // Tisch
  box(2.6, 0.22, 1.6, M(RW(TX.cave, 2, 1), 0xb0a898), HX, 0.86, HZ0); box(1.0, 0.75, 0.7, CM, HX, 0.38, HZ0);
  box(1.0, 0.5, 0.7, CM, HX, 0.25, HZ0 - 1.25); box(1.0, 1.4, 0.2, CM, HX, 0.7, HZ0 - 1.6); }
const TOPY = 0.98;
// Bart: Instanzen entlang einer Bahn
const BN = 640; const BEARD = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.025, 0.06), M(null, 0xb04a20), BN); BEARD.frustumCulled = false; scene.add(BEARD);
const BPATH = []; { const pts = []; pts.push(V(HX, TOPY + 0.03, HZ0 - 0.55)); for (let k = 0; k < 3; k++) { const ins = 0.08 + k * 0.1, hx = 1.3 - ins, hz = 0.8 - ins; pts.push(V(HX - hx, TOPY + 0.03, HZ0 - hz), V(HX - hx, TOPY + 0.03, HZ0 + hz), V(HX + hx, TOPY + 0.03, HZ0 + hz), V(HX + hx, TOPY + 0.03, HZ0 - hz), V(HX - hx + 0.1, TOPY + 0.03, HZ0 - hz)); }
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L2 = a.distanceTo(b); const nn = Math.ceil(L2 / 0.045); for (let j = 0; j < nn; j++) BPATH.push(a.clone().lerp(b, j / nn)); } }
const _bm = new THREE.Matrix4();
function beard(frac) { const nVis = Math.min(BN, Math.floor(BPATH.length * frac)); for (let i = 0; i < BN; i++) { if (i < nVis) _bm.makeTranslation(BPATH[i].x, BPATH[i].y + Math.sin(i * 1.7) * 0.006, BPATH[i].z); else _bm.makeScale(0, 0, 0); BEARD.setMatrixAt(i, _bm); } BEARD.instanceMatrix.needsUpdate = true; }

// ================= Figuren =================
const TF = { calm: faceTex({ skin: '#dcb498', hair: '#5a4030', lid: 0.15 }), worry: faceTex({ skin: '#dcb498', hair: '#5a4030', fear: 0.45 }), fear: faceTex({ skin: '#dcb498', hair: '#5a4030', fear: 0.95 }), stare: faceTex({ skin: '#dcb498', hair: '#5a4030', lid: 0.0, fear: 0.25 }) };
const tobias = person({ face: TF.calm, top: 0x8a2a2a, pants: 0x3a3a40, skinHex: 0xdcb498, hairHex: 0x5a4030, shoe: 0x3a2a1a });
box(0.3, 0.36, 0.14, M(null, 0x2a3a4a), 0, -0.22, -0.17, tobias.chest);
const WATC = document.createElement('canvas'); WATC.width = WATC.height = 32; { const g = WATC.getContext('2d'); g.fillStyle = '#e8e4d8'; g.beginPath(); g.arc(16, 16, 15, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(16 + Math.cos(a) * 12, 16 + Math.sin(a) * 12); g.lineTo(16 + Math.cos(a) * 14, 16 + Math.sin(a) * 14); g.stroke(); }
  g.lineWidth = 2.5; g.beginPath(); g.moveTo(16, 16); g.lineTo(9, 10); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.moveTo(16, 16); g.lineTo(25, 13); g.stroke(); }
const WT2 = new THREE.CanvasTexture(WATC); WT2.magFilter = THREE.NearestFilter;
let WMESH; { const w = WMESH = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.06), new THREE.MeshBasicMaterial({ map: WT2 })); w.position.set(0, -0.24, 0.05); tobias.L.el.add(w); box(0.02, 0.07, 0.085, M(null, 0x2a2a2a), 0, -0.24, 0.0, tobias.L.el); }
const KF = { sleep: faceTex({ skin: '#d8b898', hair: '#a83a18', lid: 1 }), open: faceTex({ skin: '#d8b898', hair: '#a83a18', lid: 0.0, fear: 0.0 }) };
const kaiser = person({ face: KF.sleep, top: 0x8a8e94, pants: 0x5a5e64, skinHex: 0xd8b898, hairHex: 0xa83a18, shoe: 0x3a3a3a });
{ const km = M(null, 0xd0a030); box(0.2, 0.045, 0.2, km, 0, 0.11, 0, kaiser.head); for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; box(0.035, 0.05, 0.035, km, Math.cos(a) * 0.085, 0.15, Math.sin(a) * 0.085, kaiser.head); }
  box(0.2, 0.2, 0.08, M(null, 0xa83a18), 0, -0.13, 0.08, kaiser.head); const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.1), M(null, 0x6a1a1a, { side: THREE.DoubleSide })); cape.position.set(0, -0.2, -0.16); kaiser.chest.add(cape); }
const zwerg = person({ face: faceTex({ skin: '#c8a080', hair: '#9a9a90', lid: 0.35 }), top: 0x4a3a2a, pants: 0x3a3028, skinHex: 0xc8a080, hairHex: 0x9a9a90, shoe: 0x2a1e14, hoodUp: true });
zwerg.root.scale.setScalar(0.62); box(0.18, 0.3, 0.07, M(null, 0xb0b0a8), 0, -0.2, 0.09, zwerg.head);
const LANT = new THREE.Group(); zwerg.R.el.add(LANT); LANT.position.set(0, -0.42, 0.05); box(0.12, 0.16, 0.12, M(null, 0x2a2a2a), 0, 0, 0, LANT); box(0.09, 0.11, 0.09, BASIC(0xffc060), 0, 0, 0, LANT);
const LL2 = new THREE.PointLight(0xffb050, 2.2, 10, 1.3); scene.add(LL2);
const ALLP = [tobias, kaiser, zwerg]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8a90b8, 0x2a2420, 1.4); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xc0b8d0, 1.1); moonL.position.set(60, 50, 40); scene.add(moonL);
const HALL = new THREE.PointLight(0x7a90c0, 0.0, 26, 1.0); HALL.position.set(HX, 7, HZ0 + 2); scene.add(HALL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#060814'); gr.addColorStop(0.7, '#2a2a48'); gr.addColorStop(1, '#5a4050'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false }))); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
function kaiserAt(t, legend) { const k = kaiser; resetP(k); sitPose(k); k.root.position.set(HX, 0.05, HZ0 - 1.25); k.root.rotation.set(0, 0, 0);
  const awake = !legend && t > mark('wach'); const lift = awake ? ease(clamp((t - mark('wach')) / 1.2, 0, 1)) : 0;
  k.chest.rotation.x = lerp(0.85, 0.15, lift); k.head.rotation.x = lerp(0.5, 0.0, lift); k.R.sh.rotation.x = k.L.sh.rotation.x = lerp(-1.6, -1.2, lift); k.R.el.rotation.x = k.L.el.rotation.x = lerp(-1.2, -0.4, lift); k.R.sh.rotation.z = -0.5; k.L.sh.rotation.z = 0.5;
  if (!legend && t > mark('hand')) { const q = ease(clamp((t - mark('hand')) / 0.9, 0, 1)); k.R.sh.rotation.x = lerp(k.R.sh.rotation.x, -1.0, q); k.R.el.rotation.x = lerp(k.R.el.rotation.x, -0.2, q); k.R.sh.rotation.z = lerp(-0.5, -0.1, q); }
  k.faceMat.map = awake ? KF.open : KF.sleep;
  const g = legend ? 2.95 : 2.9 + 0.1 * ease(clamp((t - mark('grow')) / 7, 0, 1)); beard(Math.min(1, (g * 7.0 + 0.6) / (3 * 7.0 + 0.6))); }
function zwergAt(p, yaw, walk = 0) { const z = zwerg; resetP(z); z.root.position.copy(p); z.root.rotation.set(0, yaw, 0); walkPose(z, walk * 6, walk ? 0.45 : 0); z.R.sh.rotation.x = -0.6; z.R.el.rotation.x = -0.3; LANT.rotation.x = 0.9;
  LL2.position.copy(W2(LANT, 0, 0, 0)).add(V(0, 0.2, 0)); LL2.intensity = 2.2; }
function tobiasAt(p, yaw, face, walk = 0) { const o = tobias; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 5, walk ? 0.4 : 0); o.faceMat.map = face || TF.calm; }
function flock(t, on) { FLOCK.forEach((r, i) => { r.g.visible = on; if (!on) return; const a = t * 0.35 + i / FLOCK.length * Math.PI * 2, rr = 16 + (i % 3) * 5; r.g.position.set(Math.cos(a) * rr, 40 + (i % 4) * 4 + Math.sin(t + i) * 1.5, MZ - 2 + Math.sin(a) * rr); r.g.rotation.set(0, -a, 0.3); const f = Math.sin(t * 8 + i) * 0.7; r.wl.rotation.z = f; r.wr.rotation.z = -f; }); }
function tint(fb) { FLASHB = fb; hemi.color.setHex(fb ? 0xb08a60 : 0x8a90b8); }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); FILL = 0.25; scene.fog.color.copy(FOGN); scene.fog.density = 0.006; HALL.intensity = 0; LL2.intensity = 0; flock(TT, false); ONE.g.visible = true; kaiserAt(TT, false); kaiser.root.visible = true; }
const reset = resetAll;
function cave(fb) { scene.fog.color.copy(FOGC); scene.fog.density = 0.03; HALL.intensity = 1.6; tint(fb); }
const TH = () => headW(tobias), KH = () => headW(kaiser);
const DOOR = V(-8.2, 0, -10.6);

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Vorblende: Kaiser wach, Bart wächst
    reset(); cave(false); const tt = mark('grow') + 4 + u; kaiserAt(tt, false); FILL = 0.35; look(V(HX + 1.4, 1.5, HZ0 + 1.2), KH(), 44);
  },
  berg_weit(u, D) {         // Im Kyffhäuser, in Thüringen, schläft ein Kaiser.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(24, 18, k), 14, 40), V(0, 26, MZ), 52);
  },
  halle_tief(u, D) {        // … tief im Berg an einem steinernen Tisch sitzt.
    reset(); cave(true); kaiserAt(TT, true); const k = ease(u / (D + 1)); look(V(HX + 6 - k * 2, 3.5, HZ0 + 9 - k * 2), V(HX, 0.9, HZ0), 50);
  },
  bart_tisch(u, D) {        // Und dass sein roter Bart durch den Tisch gewachsen ist.
    reset(); cave(true); kaiserAt(TT, true); FILL = 0.35; look(V(HX + 0.9, 1.7, HZ0 + 0.3), V(HX, TOPY, HZ0 - 0.4), 46);
  },
  kaiser_wacht(u, D) {      // Alle hundert Jahre wacht er auf.
    reset(); cave(true); kaiserAt(TT, true); kaiser.head.rotation.x = lerp(0.5, 0.2, ease(clamp(u / 2, 0, 1))); kaiser.faceMat.map = u > 1.5 ? KF.open : KF.sleep; FILL = 0.35; const h = KH(); look(h.clone().add(V(0.3, -0.12, 0.85)), h.clone().add(V(0, -0.04, 0)), 42);
  },
  zwerg_raus(u, D) {        // Dann schickt er einen Zwerg hinaus.
    reset(); tint(true); zwergAt(V(-8.2, 0, -10.4 + u * 0.5), 0, u); look(V(-6, 1.4, -5.5), V(-8, 0.7, -10), 46);
  },
  raben(u, D) {             // Und fragt, ob die Raben noch um den Berg fliegen.
    reset(); tint(true); flock(TT, true); look(V(14, 12, -26), V(0, 42, MZ - 2), 50);
  },
  kaiser_schlaeft(u, D) {   // Wenn ja, schläft er weiter.
    reset(); cave(true); kaiserAt(TT, true); FILL = 0.3; look(V(HX - 2.4, 2.0, HZ0 + 1.6), KH(), 44);
  },
  bart_rund(u, D) {         // Doch wenn sein Bart dreimal um den Tisch gewachsen ist …
    reset(); cave(true); kaiserAt(TT, true); const k = ease(u / (D + 1)); look(V(HX + 0.2, lerp(4.2, 3.4, k), HZ0 + 0.6), V(HX, TOPY, HZ0), 50);
  },
  tobias_ruft(u, D) {       // „Hallo? Hat hier jemand gerufen?“
    reset(); tobiasAt(V(-6, 0, 0.2), -0.9, TF.worry); faceCam(tobias, 0.85, 0.3, 0.02, 44);
  },
  tobias_weg(u, D) {        // Tobias wanderte am Abend unter dem Denkmal entlang. (Detail: Rabe auf der Brüstung)
    reset(); tobiasAt(V(10 - u * 1.1, 0, 0.3), -Math.PI / 2, TF.calm, u); look(V(4 - u * 0.6, 2.6, 4), V(3, 9, MZ + 9), 46);
  },
  himmel_leer(u, D) {       // Aber jetzt war der Himmel leer. Kein einziger Rabe.
    reset(); tobiasAt(V(1, 0, 0.3), Math.PI, TF.worry); tobias.head.rotation.x = -0.4; const k = ease(u / (D + 1)); look(V(lerp(2.5, 3.5, k), lerp(5, 6.5, k), MZ + 28), V(4.6, 9.4, MZ + 9.3), lerp(34, 26, k));
  },
  zwerg_felsen(u, D) {      // Und zwischen den Felsen stand ein kleiner Mann mit einer Laterne.
    reset(); zwergAt(V(-8.2, 0, -10.0), 0.4); const k = ease(u / (D + 1)); look(V(-5.5, 1.5, lerp(-2, -4, k)), V(-8, 0.7, -10), 44);
  },
  tobias_blick(u, D) {      // Bevor Tobias ihm folgt:
    reset(); zwergAt(V(-8.2, 0, -10.0), 0.4); tobiasAt(V(-6, 0, -1.5), Math.PI + 0.3, TF.worry); look(V(-4.6, 1.6, -0.2), V(-7.4, 1.0, -9), 46);
  },
  tobias_cta(u, D) {        // Folg Mystery Lost.
    reset(); tobiasAt(V(-6, 0, -1.5), Math.PI + 0.3, TF.worry); faceCam(tobias, lerp(0.85, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  zwerg_dreht(u, D) {       // Denn wer diesem Zwerg folgt …
    reset(); zwergAt(V(-8.2, 0, -10.2 - u * 0.15), Math.PI); FILL = 0.3; const h = headW(zwerg); look(h.clone().add(V(0.9, 0.2, 1.6)), h.clone().add(V(0, -0.2, -0.5)), 46);
  },
  spalt(u, D) {             // Der Zwerg ging in den Berg hinein. Tobias folgte ihm.
    reset(); zwergAt(V(-8.2, 0, -10.6 - u * 0.4), Math.PI, u); tobiasAt(V(-7.6, 0, -6.5 - u * 0.9), Math.PI + 0.1, TF.worry, u); look(V(-5.4, 1.9, -2.4), V(-8, 1.2, -10), 48);
  },
  gang(u, D) {              // Der Gang wurde enger. Die Luft wurde kalt.
    reset(); cave(false); HALL.intensity = 0; zwergAt(V(HX, 0, 14 - u * 1.2), Math.PI, u); tobiasAt(V(HX + 0.2, 0, 17.5 - u * 1.2), Math.PI, TF.worry, u); look(V(HX + 0.5, 1.75, 19.5 - u * 1.2), V(HX, 1.0, 10 - u * 1.2), 54);
  },
  halle(u, D) {             // Dann öffnete sich eine Halle.
    reset(); cave(false); zwergAt(V(HX + 0.8, 0, -1), Math.PI); tobiasAt(V(HX - 0.3, 0, 1.4), Math.PI, TF.fear); const k = ease(u / (D + 1)); look(V(HX - 0.6, 1.8, lerp(4, 3, k)), V(HX, 2.2, HZ0), 58);
  },
  tisch(u, D) {             // Und in der Mitte stand ein steinerner Tisch.
    reset(); cave(false); const k = ease(u / (D + 1)); look(V(HX + 3.2, 2.0, HZ0 + lerp(4.4, 3.6, k)), V(HX, 0.9, HZ0), 48);
  },
  kaiser(u, D) {            // Am Tisch saß ein Mann in einer Rüstung.
    reset(); cave(false); zwergAt(V(HX + 2.2, 0, HZ0 + 2.4), Math.PI + 0.6); look(V(HX - 2.6, 1.9, HZ0 + 2.8), V(HX, 0.9, HZ0 - 0.9), 48);
  },
  kopf_arme(u, D) {         // Sein Kopf lag auf den Armen.
    reset(); cave(false); FILL = 0.35; const h = KH(); look(h.clone().add(V(1.0, -0.05, 0.7)), h.clone().add(V(0, -0.12, 0)), 46);
  },
  bart(u, D) {              // Sein Bart war rot und lang.
    reset(); cave(false); FILL = 0.35; look(V(HX + 0.7, 1.35, HZ0 + 0.5), V(HX, TOPY + 0.1, HZ0 - 0.6), 48);
  },
  bart_runde(u, D) {        // Er war um den Tisch gewachsen. Einmal. Zweimal. Und fast ein drittes Mal.
    reset(); cave(false); FILL = 0.3; const a = u * 0.25; look(V(HX + Math.sin(a) * 1.0, 3.6, HZ0 + Math.cos(a) * 1.0), V(HX, TOPY, HZ0), 52);
  },
  kaiser_fragt(u, D) {      // „Fliegen die Raben noch um den Berg?“
    reset(); cave(false); FILL = 0.35; const h = KH(); look(h.clone().add(V(0.25, 0.05, 1.0)), h.clone().add(V(0, -0.02, 0)), 40);
  },
  augen(u, D) {             // Der Kaiser hatte die Augen geöffnet.
    reset(); cave(false); FILL = 0.4; const h = KH(); look(h.clone().add(V(0.05, 0.03, 0.5)), h.clone().add(V(0, 0.02, 0)), 34);
  },
  tobias_starr(u, D) {      // Er sah Tobias an.
    reset(); cave(false); tobiasAt(V(HX + 0.2, 0, HZ0 + 2.2), Math.PI, TF.stare); faceCam(tobias, lerp(0.8, 0.6, ease(u / (D + 1))), 0.15, 0.02, 40);
  },
  zwerg_seite(u, D) {       // Der Zwerg trat zur Seite.
    reset(); cave(false); zwergAt(V(HX + 1.2 + Math.min(u, 1.2) * 0.9, 0, HZ0 + 2.0), Math.PI / 2, Math.min(u, 1.2)); tobiasAt(V(HX + 0.2, 0, HZ0 + 2.6), Math.PI, TF.fear); look(V(HX - 1.6, 1.5, HZ0 + 5), V(HX + 0.6, 0.9, HZ0 + 1.4), 50);
  },
  uhr(u, D) {               // Und Tobias merkte, dass seine Uhr stehengeblieben war.
    reset(); cave(false); tobiasAt(V(HX + 0.2, 0, HZ0 + 2.6), Math.PI, TF.fear); const o = tobias; o.L.sh.rotation.x = -1.3; o.L.el.rotation.x = -1.2; o.L.el.rotation.y = 1.5; FILL = 0.6; o.root.updateWorldMatrix(true, true); const w = WMESH.getWorldPosition(V(0, 0, 0)); const nn2 = V(0, 0, 1).applyQuaternion(WMESH.getWorldQuaternion(new THREE.Quaternion())); look(w.clone().addScaledVector(nn2, 0.32).add(V(0, 0.04, 0)), w, 36);
  },
  draussen(u, D) {          // Draußen über dem Berg war kein Rabe mehr zu hören.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-18, -14, k), 6, 10), V(0, 34, MZ), 52);
  },
  hand_tisch(u, D) {        // Der Kaiser legte die Hand auf den Tisch.
    reset(); cave(false); FILL = 0.4; const h = W2(kaiser.R.el, 0, -0.3, 0); look(h.clone().add(V(0.6, 0.45, 0.6)), h, 44);
  },
  bart_waechst(u, D) {      // Und der Bart bewegte sich. Er wuchs.
    reset(); cave(false); FILL = 0.4; const p = BPATH[Math.min(BN, BPATH.length) - 30] || BPATH[BPATH.length - 1]; look(V(HX - 1.7, 1.45, HZ0 - 0.2), V(HX - 1.0, TOPY, HZ0 - 0.5), 42);
  },
  bart_ende(u, D) {         // Das letzte Stück.
    reset(); cave(false); FILL = 0.45; look(V(HX - 0.3, 2.3, HZ0 + 0.4), V(HX - 0.9, TOPY, HZ0 - 0.4), 40);
  },
  ende(u, D) {              // Lügen oder die Wahrheit sagen?
    reset(); cave(false); tobiasAt(V(HX + 0.2, 0, HZ0 + 2.6), Math.PI, TF.fear); zwergAt(V(HX + 2.3, 0, HZ0 + 2.0), Math.PI / 2 + 0.6); const k = ease(u / (D + 2)); look(V(HX + lerp(-1.2, -2.0, k), lerp(2.2, 2.8, k), HZ0 + lerp(6, 7.5, k)), V(HX, 1.0, HZ0 - 0.6), 50);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

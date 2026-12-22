// ================= Burg Eltz: Elzbachtal, Burg auf dem Felsen, Brücke, Nebel, Erker mit Rüstungsständer =================
const FOGN = new THREE.Color(0x2a3240);
scene.fog = new THREE.FogExp2(0x2a3240, 0.022); scene.background = new THREE.Color(0x1a2030);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  ground: ptex(32, 32, (x, y) => { const v = 34 + n() * 18; return [v * 0.7, v * 0.76, v * 0.52]; }),
  leaf: ptex(16, 16, (x, y) => { const v = 30 + n() * 22; return [v * 0.55, v * 0.66, v * 0.42]; }),
  rock: ptex(16, 16, (x, y) => { const v = 60 + n() * 30; return [v * 0.8, v * 0.78, v * 0.76]; }),
  wall: ptex(32, 32, (x, y) => { const v = 120 + n() * 24; return [v * 0.95, v * 0.9, v * 0.82]; }),
  timber: ptex(32, 32, (x, y) => { const b = (x % 16 < 2) || (y % 16 < 2) || (Math.abs((x % 16) - (y % 16)) < 2 && y % 32 < 16); const v = b ? 50 + n() * 10 : 150 + n() * 20; return b ? [v * 0.9, v * 0.6, v * 0.4] : [v, v * 0.96, v * 0.88]; }),
  slate: ptex(16, 16, (x, y) => { const v = 40 + n() * 16 + (y % 3 === 0 ? -10 : 0); return [v * 0.8, v * 0.86, v * 0.96]; }),
  stone: ptex(32, 16, (x, y) => { const c = (y % 8 === 0 || (x + (Math.floor(y / 8) % 2) * 8) % 16 === 0) ? -22 : 0; const v = 88 + n() * 20 + c; return [v * 0.9, v * 0.86, v * 0.8]; }),
  path: ptex(16, 16, (x, y) => { const v = 70 + n() * 22; return [v * 0.8, v * 0.74, v * 0.6]; }),
  plank: ptex(32, 16, (x, y) => { const v = 70 + n() * 18 + (y % 4 === 0 ? -18 : 0); return [v * 0.9, v * 0.66, v * 0.44]; }),
};
// ---------- Tal, Wald, Weg ----------
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), M(RW(TX.ground, 80, 80), 0x7a8a6a)); g.rotation.x = -Math.PI / 2; scene.add(g);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 200), M(RW(TX.path, 1, 80), 0xb0a080)); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.02, 100); scene.add(p);
  for (let i = 0; i < 10; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(80 + rnd() * 40, 60 + rnd() * 30, 7), M(RW(TX.leaf, 10, 4), 0x4a5a40)); const a = i / 10 * Math.PI * 2; h.position.set(Math.cos(a) * 170, 20, -30 + Math.sin(a) * 170); scene.add(h); }
  const tr = []; for (let i = 0; i < 900; i++) { const x = (rnd() - 0.5) * 260, z = -140 + rnd() * 300; if (Math.abs(x) < 4 && z > -20) continue; if (Math.abs(x) < 26 && z < -12 && z > -60) continue; if (Math.abs(x) < 9 && z > -20 && z < 12) continue; tr.push([x, z, 0.8 + rnd() * 0.7]); }
  const CI = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 6, 6), M(RW(TX.leaf, 2, 2), 0x5a6a48), tr.length), TI = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.26, 3, 5), M(null, 0x4a3a2a), tr.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(); tr.forEach(([x, z, s], i) => { m.compose(V(x, 5 * s, z), q, V(s, s, s)); CI.setMatrixAt(i, m); m.compose(V(x, 1.5 * s, z), q, V(s, s, s)); TI.setMatrixAt(i, m); }); scene.add(CI); scene.add(TI);
  for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + rnd() * 1.5, 0), M(TX.rock, 0x8a8478)); r.position.set((rnd() < 0.5 ? -1 : 1) * (4 + rnd() * 6), 0.4, 14 + rnd() * 40); scene.add(r); } }
// ---------- Die Burg ----------
const CZ = -20;      // Frontlinie der Burg
{ const RM = M(RW(TX.rock, 6, 3), 0x8a8478); const rk = box(44, 10, 34, RM, 0, 5, CZ - 16); rk.rotation.y = 0.04;
  const WM = M(RW(TX.wall, 3, 3), 0xd8d0c0), TM = M(RW(TX.timber, 2, 2), 0xffffff), SM = M(RW(TX.slate, 3, 3), 0x6a7480);
  const tower = (x, z, w, d, h, th, rh) => { box(w, h, d, WM, x, 10 + h / 2, z); box(w + 0.6, th, d + 0.6, TM, x, 10 + h + th / 2, z);
    const r = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, rh, 4), SM); r.rotation.y = Math.PI / 4; r.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d)); r.position.set(x, 10 + h + th + rh / 2, z); scene.add(r);
    for (let j = 0; j < 4; j++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.9, 4, 6), SM); t.position.set(x + (j % 2 ? 1 : -1) * w * 0.46, 10 + h + th + 2, z + (j < 2 ? 1 : -1) * d * 0.46); scene.add(t); box(1.3, 2.4, 1.3, TM, t.position.x, 10 + h + th - 0.6, t.position.z); }
    for (let k = 0; k < 6; k++) { const wy = 10 + 3 + (k % 3) * 4.2, wx = x - w / 3 + Math.floor(k / 3) * (w * 0.66); if (rnd() < 0.8) box(0.7, 1.1, 0.06, BASIC(0x0a0a0c), wx, wy, z + d / 2 + 0.04); } };
  tower(-9, CZ - 8, 9, 10, 14, 4, 10); tower(1, CZ - 6, 8, 9, 18, 3, 9); tower(9, CZ - 10, 7, 8, 12, 5, 11); tower(-2, CZ - 18, 12, 10, 20, 4, 12); tower(-15, CZ - 18, 6, 7, 10, 3, 8);
  // Tor im Felsen
  box(3.6, 4.6, 0.4, BASIC(0x050506), 0, 3.4, CZ - 0.2 + 0.4); box(5.2, 1.2, 1.2, M(RW(TX.stone, 2, 1), 0xa09888), 0, 6.2, CZ + 0.6); }
// Brücke (Steinbrücke zum Tor)
const BRY = 1.2;
{ const ST = M(RW(TX.stone, 1, 10), 0xa09888); box(3.4, 0.5, 26, ST, 0, BRY - 0.25, CZ + 13.5); for (const s of [-1, 1]) box(0.35, 0.8, 26, ST, s * 1.7, BRY + 0.4, CZ + 13.5);
  for (const z of [CZ + 6, CZ + 15]) { box(3.4, BRY, 2.4, ST, 0, BRY / 2 - 0.5, z); }
  const ramp = box(3.4, 0.4, 6, ST, 0, 0.55, CZ + 29); ramp.rotation.x = 0.19; }
// Erker mit dem einen Fenster (verstecktes Detail: leerer Rüstungsständer)
const EK = new THREE.Group(); scene.add(EK); EK.position.set(5.5, 15.5, CZ + 2.0);
const EKL = new THREE.PointLight(0xffb060, 1.6, 7, 1.2); EKL.position.set(0, 0.6, -0.6); EK.add(EKL);
{ const IN = new THREE.MeshLambertMaterial({ map: RW(TX.stone, 2, 2), color: 0xc8a888, side: THREE.BackSide, flatShading: true }); const rm = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.8, 3.0), IN); rm.position.set(0, 0.6, -1.5); EK.add(rm);
  const TM = M(RW(TX.timber, 1, 1), 0xffffff); const ex = 1.85, fz = 0.02; // Fassade mit Fensterloch
  box(3.8, 1.0, 0.25, TM, 0, -0.9, fz, EK); box(3.8, 1.1, 0.25, TM, 0, 2.15, fz, EK); box(1.45, 1.3, 0.25, TM, -1.17, 0.65, fz, EK); box(1.45, 1.3, 0.25, TM, 1.17, 0.65, fz, EK);
  box(4.0, 0.4, 3.6, M(RW(TX.slate, 2, 2), 0x6a7480), 0, 2.9, -1.4, EK);
  const WD = M(TX.plank, 0x8a6a4a), MT = M(null, 0x9a9aa4);
  const stand = (x, z, full) => { const g = new THREE.Group(); g.position.set(x, -0.8, z); EK.add(g); box(0.6, 0.06, 0.6, WD, 0, 0.03, 0, g); box(0.08, 1.6, 0.08, WD, 0, 0.8, 0, g); box(0.7, 0.08, 0.08, WD, 0, 1.4, 0, g); box(0.06, 0.06, 0.3, WD, 0, 1.62, 0, g);
    if (full) { box(0.52, 0.6, 0.3, MT, 0, 1.2, 0, g); box(0.18, 0.5, 0.16, MT, -0.36, 1.15, 0, g); box(0.18, 0.5, 0.16, MT, 0.36, 1.15, 0, g); box(0.26, 0.3, 0.28, MT, 0, 1.75, 0, g); box(0.2, 0.03, 0.02, BASIC(0x050505), 0, 1.78, 0.145, g); box(0.42, 0.3, 0.26, MT, 0, 0.8, 0, g); } };
  box(3.4, 3.0, 0.6, TM, 0, -2.9, -1.2, EK); stand(-0.75, -2.1, true); stand(0.6, -1.9, false);
  box(0.9, 0.5, 0.5, WD, 1.2, -0.55, -0.7, EK); const cnd = box(0.06, 0.18, 0.06, BASIC(0xffe0a0), 1.2, -0.2, -0.7, EK); }
// Nebelschwaden (Billboards)
const FOGS = []; { const ft = ctex(64, 32, (g) => { const gr = g.createRadialGradient(32, 16, 2, 32, 16, 30); gr.addColorStop(0, 'rgba(200,210,220,0.5)'); gr.addColorStop(1, 'rgba(200,210,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 32); }); ft.magFilter = ft.minFilter = THREE.LinearFilter;
  for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), new THREE.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, opacity: 0.55 })); f.userData = { x: (rnd() - 0.5) * 30, y: 0.6 + rnd() * 2.5, z: CZ - 4 + rnd() * 50, s: 0.2 + rnd() * 0.4 }; scene.add(f); FOGS.push(f); } }
function fogMove() { for (const f of FOGS) { const u = f.userData; const xx = ((u.x + TT * u.s + 15) % 30) - 15; f.position.set(xx, u.y, u.z); f.quaternion.copy(cam.quaternion); f.material.opacity = 0.55 * clamp(Math.min(xx + 15, 15 - xx) / 5, 0, 1) * clamp((cam.position.distanceTo(f.position) - 2) / 4, 0, 1); } }
// Helm-Nebel (zieht durch die Schlitze)
const HMIST = new THREE.InstancedMesh(new THREE.BoxGeometry(0.015, 0.006, 0.006), new THREE.MeshBasicMaterial({ color: 0xc8d0d8, transparent: true, opacity: 0.6 }), 60); HMIST.frustumCulled = false; scene.add(HMIST); const _hm = new THREE.Matrix4();

// ================= Figuren =================
const SF = { calm: faceTex({ skin: '#e8c8b0', hair: '#3a2418', female: true }), worry: faceTex({ skin: '#e8c8b0', hair: '#3a2418', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e8c8b0', hair: '#3a2418', female: true, fear: 0.95 }) };
const sophie = person({ face: SF.calm, top: 0x8a3a2a, pants: 0x2a3038, skinHex: 0xe8c8b0, hairHex: 0x3a2418, shoe: 0x4a3a2a, longHair: true });
box(0.36, 0.44, 0.2, M(null, 0x2a4a3a), 0, -0.12, -0.2, sophie.chest);
const PHL = new THREE.PointLight(0xe8f0ff, 0, 8, 1.3); scene.add(PHL); box(0.07, 0.13, 0.015, BASIC(0xe0f0ff), 0, -0.36, 0.04, sophie.R.el);
function knight(scale, open) { const MT = 0x8a8a94; const k = person({ face: faceTex({ skin: '#e0c0a8', hair: '#6a4a2a', female: true, lid: 0.2 }), top: MT, pants: 0x7a7a84, skinHex: 0x8a8a94, hairHex: 0x8a8a94, shoe: 0x6a6a74 }); k.root.scale.setScalar(scale);
  const HM = M(null, 0x9a9aa4); const helm = new THREE.Group(); k.head.add(helm); box(0.3, 0.34, 0.32, HM, 0, 0.02, 0, helm); box(0.06, 0.08, 0.1, HM, 0, 0.22, 0, helm);
  const vis = new THREE.Group(); vis.position.set(0, 0.06, 0.16); helm.add(vis); box(0.31, 0.16, 0.04, HM, 0, -0.02, 0.01, vis); for (const y of [0.02, -0.04]) box(0.22, 0.018, 0.02, BASIC(0x020202), 0, y, 0.035, vis);
  box(0.5, 0.12, 0.3, HM, 0, 0.12, 0, k.chest); box(0.2, 0.1, 0.24, HM, -0.3, 0.1, 0, k.chest); box(0.2, 0.1, 0.24, HM, 0.3, 0.1, 0, k.chest);
  const sw = new THREE.Group(); k.R.el.add(sw); sw.position.set(0, -0.38, 0.04); box(0.05, 0.05, 0.22, M(null, 0x4a3a2a), 0, 0, 0, sw); box(0.24, 0.03, 0.04, M(null, 0x8a8a8a), 0, 0, 0.1, sw); box(0.04, 0.015, 0.9, M(null, 0xc0c4cc), 0, 0, 0.58, sw);
  helm.visible = !open; return { ...k, helm, vis, sw }; }
const agnes = knight(0.88, false), w2 = knight(1.05, false), ritterK = knight(1.05, false), agnesL = knight(0.95, true);
agnesL.faceMat.map = faceTex({ skin: '#e8c8b0', hair: '#8a5a2a', female: true, lid: 0.1 });
const AGF = person({ face: faceTex({ skin: '#e8c8b0', hair: '#8a5a2a', female: true, smile: 0.2 }), top: 0x5a2a4a, pants: 0x5a2a4a, skinHex: 0xe8c8b0, hairHex: 0x8a5a2a, shoe: 0x2a1a10, longHair: true });
{ const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.5, 0.95, 8, 1, true), M(null, 0x5a2a4a, { side: THREE.DoubleSide })); dr.position.y = -0.45; AGF.hips.add(dr); }
const HELMG = new THREE.Group(); scene.add(HELMG); box(0.3, 0.34, 0.32, M(null, 0x8a8a94), 0, 0, 0, HELMG); for (const y of [0.08, 0.02]) box(0.22, 0.018, 0.02, BASIC(0x020202), 0, y, 0.165, HELMG);
const ALLP = [sophie, agnes, w2, ritterK, agnesL, AGF]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
const TORCH = []; for (let i = 0; i < 3; i++) { const t = new THREE.PointLight(0xff9040, 0, 12, 1.2); scene.add(t); TORCH.push(t); }

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8a9ab8, 0x3a3a34, 2.0); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xb8c8e0, 1.2); moonL.position.set(-40, 80, 60); scene.add(moonL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#06080e'); gr.addColorStop(0.7, '#1a2232'); gr.addColorStop(1, '#2a3444'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(700, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false }))); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } fogMove(); }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
const SPZ = CZ + 9.5, AGZ = CZ + 4.2;  // Sophie und Agnes auf der Brücke
function sophieAt(p, yaw, face, walk = 0) { const o = sophie; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 5, walk ? 0.4 : 0); o.faceMat.map = face || SF.calm;
  o.R.sh.rotation.x = -0.7; o.R.el.rotation.x = -0.6; PHL.position.copy(W2(o.R.el, 0, -0.4, 0.15)); PHL.intensity = 1.0; }
function knightPose(k, p, yaw, walk = 0) { resetP(k); k.root.position.copy(p); k.root.rotation.set(0, yaw, 0); walkPose(k, walk * 4, walk ? 0.3 : 0); k.R.sh.rotation.x = -0.35; k.R.el.rotation.x = -0.25; }
function agnesBridge(t) { const a = agnes; knightPose(a, V(0, BRY, AGZ), 0); const m = TL.marks;
  if (t > m.hand0) { const k = ease(clamp((t - m.hand0) / 1.4, 0, 1)); a.L.sh.rotation.x = lerp(0, -2.5, k); a.L.sh.rotation.z = lerp(-0.06, 0.4, k); a.L.el.rotation.x = lerp(0, -0.9, k); }
  if (t > m.visor) { const k = ease(clamp((t - m.visor) / 6, 0, 1)); a.vis.rotation.x = -0.35 * k; } }
function w2At(t) { const m = TL.marks; const k = clamp((t - m.behind) / 10, 0, 1); const z = t > m.stop ? lerp(SPZ + 5.2, SPZ + 1.6, 0.95) : lerp(SPZ + 9, SPZ + 1.8, ease(k)); knightPose(w2, V(0.2, BRY, z), Math.PI, t < m.stop && t > m.behind ? t : 0); }
function tint(fb) { FLASHB = fb; }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); FILL = 0.25; scene.fog.color.copy(FOGN); scene.fog.density = 0.022; hemi.intensity = 2.0; PHL.intensity = 0; EKL.intensity = 1.6; HELMG.visible = false; HMIST.visible = false;
  TORCH.forEach(t => t.intensity = 0); agnes.vis.rotation.x = 0;
  sophieAt(V(0, BRY, SPZ), Math.PI, SF.worry); if (TT > TL.marks.appear) agnesBridge(TT); if (TT > TL.marks.behind) w2At(TT); }
const reset = resetAll;
function legend() { tint(true); sophie.root.visible = false; agnes.root.visible = false; w2.root.visible = false; PHL.intensity = 0; scene.fog.density = 0.012; hemi.intensity = 2.4; }
function mist(on) { HMIST.visible = on; if (!on) return; const h = W2(agnes.vis, 0, 0, 0); for (let i = 0; i < 60; i++) { const ph = (TT * 0.35 + i * 0.137) % 1; _hm.makeTranslation(h.x - 0.4 + ph * 0.8, h.y + (i % 3 - 1) * 0.03 + Math.sin(i + TT) * 0.01, h.z + 0.06 - (i % 5) * 0.05); HMIST.setMatrixAt(i, _hm); } HMIST.instanceMatrix.needsUpdate = true; }
const SH = () => headW(sophie), AH = () => headW(agnes);

// ================= Shots =================
const SHOT = {
  flash(u, D) {               // Vorblende: Agnes greift zum Visier, Nebel
    reset(); const tt = TL.marks.visor + 0.8; agnesBridge(tt); w2At(tt); mist(true); faceCam(agnes, 1.35, 0.25, 0.02, 40);
  },
  eltz_weit(u, D) {           // Im Wald an der Mosel steht Burg Eltz.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(lerp(34, 28, k), 22, 62), V(-1, 18, CZ - 12), 46);
  },
  jahre(u, D) {               // Seit über achthundert Jahren.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(-2.5, 2.5, lerp(34, 30, k)), V(-2, 18, CZ - 12), 50);
  },
  agnes_tochter(u, D) {       // Man erzählt sich von Agnes, einer Tochter der Burg.
    reset(); legend(); resetP(AGF); AGF.root.position.set(0, BRY, CZ + 3); AGF.root.rotation.set(0, 0.2, 0); faceCam(AGF, lerp(1.1, 0.85, ease(u / (D + 1))), 0.3, 0.03, 40);
  },
  ritter(u, D) {              // Als ein abgewiesener Ritter die Burg angriff,
    reset(); legend(); knightPose(ritterK, V(0.4, 0.02, CZ + 34), Math.PI, u); ritterK.helm.visible = true; ritterK.R.sh.rotation.x = -2.2;
    TORCH.forEach((t, i) => { t.position.set(-3 + i * 3, 2.2, CZ + 36); t.intensity = 1.8; }); look(V(1.8, 1.4, CZ + 37.5), V(0.3, 1.6, CZ + 33), 48);
  },
  ruestung_an(u, D) {         // zog sie eine Rüstung an und kämpfte selbst.
    reset(); legend(); knightPose(agnesL, V(0, BRY, CZ + 4), 0); agnesL.R.sh.rotation.x = -1.2 - Math.sin(u * 2) * 0.5; faceCam(agnesL, 1.4, 0.4, 0.1, 44);
  },
  kampf(u, D) {               // Sie kam aus diesem Kampf nicht zurück.
    reset(); legend(); HELMG.visible = true; HELMG.position.set(0.3, BRY + 0.16, CZ + 8); HELMG.rotation.set(0.1, 0.5, Math.PI / 2 - 0.2); const h = HELMG.position;
    look(h.clone().add(V(0.9, 0.5, lerp(1.4, 1.1, ease(u / (D + 1))))), h, 42);
  },
  nachts_gang(u, D) {         // Seitdem, so heißt es, geht sie nachts durch die Burg.
    reset(); sophie.root.visible = false; PHL.intensity = 0; knightPose(agnes, V(-3 + u * 0.6, 10.02, CZ - 1.2), Math.PI / 2, u); look(V(4, 11.6, CZ + 6), V(-1, 10.8, CZ - 1.2), 46);
  },
  volle_ruestung(u, D) {      // In voller Rüstung.
    reset(); sophie.root.visible = false; PHL.intensity = 0; knightPose(agnes, V(0, 10.02, CZ - 1.2), 0.3); FILL = 0.35; const h = AH(); look(h.clone().add(V(0.8, -0.3, 1.8)), h.clone().add(V(0, -0.4, 0)), 44);
  },
  bewacht(u, D) {             // Und sie bewacht sie bis heute vor jedem, der kommt.
    reset(); sophie.root.visible = false; PHL.intensity = 0; knightPose(agnes, V(-4, 10.02, CZ - 0.9), 0); look(V(-1, 2.2, CZ + 22), V(-4, 10.5, CZ - 1), 36);
  },
  sophie_weg(u, D) {          // Sophie war auf dem Wanderweg durch das Elzbachtal unterwegs.
    reset(); sophieAt(V(0.3, 0.02, lerp(70, 66, u / D)), Math.PI, SF.calm, u); look(V(2.5, 2.0, 61), V(0.3, 1.2, 68), 46);
  },
  dunkel(u, D) {              // Es wurde dunkel, viel zu schnell.
    reset(); sophieAt(V(0.3, 0.02, 62 - u * 0.6), Math.PI, SF.worry, u); const k = ease(u / (D + 1)); look(V(-5, lerp(3, 6, k), 72), V(0, 1.5, 58), 50);
  },
  nebel_tal(u, D) {           // Nebel zog durchs Tal.
    reset(); sophie.root.visible = false; PHL.intensity = 0; look(V(14, 8, 64), V(-6, 1, 30), 50);
  },
  burg_auf(u, D) {            // Und vor ihr tauchte die Burg auf.
    reset(); sophieAt(V(0.3, 0.02, 44), Math.PI, SF.worry); const k = ease(u / (D + 1)); look(V(1.4, 1.75, lerp(46.5, 45.6, k)), V(0, 12, CZ - 6), 52);
  },
  fenster(u, D) {             // In einem einzigen Fenster brannte Licht. (Detail: leerer Rüstungsständer)
    reset(); sophie.root.visible = false; PHL.intensity = 0; FILL = 0; const k = ease(u / (D + 1)); const e = EK.position; look(V(e.x + 0.2, e.y + 0.75, e.z + lerp(2.4, 1.7, k)), V(e.x - 0.05, e.y + 0.45, e.z - 2.4), 44);
  },
  sophie_blick(u, D) {        // Bevor Sophie weitergeht:
    reset(); sophieAt(V(0, 0.02, CZ + 33), Math.PI, SF.worry); look(V(1.4, 1.5, CZ + 36), V(0, 3, CZ), 50);
  },
  sophie_cta(u, D) {          // Folg Mystery Lost.
    reset(); sophieAt(V(0, 0.02, CZ + 33), Math.PI, SF.worry); faceCam(sophie, lerp(0.85, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  bruecke_leer(u, D) {        // Denn wer heute Nacht über diese Brücke geht …
    reset(); sophie.root.visible = false; PHL.intensity = 0; const k = ease(u / (D + 1)); look(V(0, 2.0, lerp(CZ + 24, CZ + 20, k)), V(0, 2.5, CZ), 48);
  },
  sophie_ruft(u, D) {         // „Hallo? Ich hab mich verlaufen. Ist da jemand?“
    reset(); sophieAt(V(0, BRY, SPZ + 4), Math.PI, SF.worry); faceCam(sophie, 0.8, -0.35, 0.03, 42);
  },
  bruecke(u, D) {             // Auf der Brücke zur Burg hörte sie es zuerst.
    reset(); sophieAt(V(0, BRY, SPZ + 4 - u * 0.8), Math.PI, SF.worry, u); look(V(1.2, 2.6, SPZ + 8), V(0, 1.8, CZ), 46);
  },
  metall(u, D) {              // Metall auf Stein. (Rüstungsfuß, noch im Nebel)
    reset(); knightPose(agnes, V(0, BRY, AGZ - 1.2 + Math.min(u, 2) * 0.3), 0, u); FILL = 0.35; look(V(0.7, BRY + 0.25, AGZ + 0.6), V(0, BRY + 0.1, AGZ - 0.6), 44);
  },
  schritt(u, D) {             // Schritt für Schritt.
    reset(); sophie.faceMat.map = SF.fear; faceCam(sophie, 0.8, 0.35, 0.03, 42);
  },
  gestalt(u, D) {             // Dann stand jemand im Nebel.
    reset(); look(V(0.6, BRY + 1.55, SPZ + 1.6), V(0, BRY + 0.9, AGZ), 44);
  },
  klein(u, D) {               // Klein, in einer alten Rüstung.
    reset(); FILL = 0.3; look(V(1.6, BRY + 1.0, AGZ + 2.6), V(0, BRY + 0.75, AGZ), 44);
  },
  visier(u, D) {              // Das Visier geschlossen.
    reset(); FILL = 0.3; faceCam(agnes, lerp(1.6, 1.25, ease(u / (D + 1))), 0.15, 0.02, 40);
  },
  schwert(u, D) {             // Ein Schwert in der Hand.
    reset(); FILL = 0.35; const h = W2(agnes.R.el, 0, -0.38, 0.1); look(h.clone().add(V(0.6, 0.15, 0.7)), h.clone().add(V(0, -0.2, 0.2)), 42);
  },
  gestalt_still(u, D) {       // Die Gestalt bewegte sich nicht.
    reset(); look(V(-1.2, BRY + 1.3, SPZ + 1.8), V(0, BRY + 0.9, AGZ), 42);
  },
  schlitze(u, D) {            // Nur der Nebel zog durch die Schlitze im Helm.
    reset(); mist(true); FILL = 0.3; const h = W2(agnes.vis, 0, 0, 0); look(h.clone().add(V(0.55, 0.05, 0.85)), h, 38);
  },
  kein_gesicht(u, D) {        // Als wäre darin gar kein Gesicht.
    reset(); mist(true); FILL = 0.25; const h = W2(agnes.vis, 0, 0, 0); look(h.clone().add(V(0, 0.0, lerp(0.95, 0.7, ease(u / (D + 1))))), h, 36);
  },
  agnes_spricht(u, D) {       // „Bist du gekommen, um die Burg zu nehmen?“
    reset(); mist(true); FILL = 0.3; faceCam(agnes, 1.3, -0.2, 0.02, 40);
  },
  kopf(u, D) {                // Sophie schüttelte den Kopf.
    reset(); sophie.head.rotation.y = Math.sin(u * 5) * 0.22 * clamp(1.5 - u, 0, 1) * clamp(u * 3, 0, 1); faceCam(sophie, 0.8, 0.25, 0.03, 42);
  },
  rueckwaerts(u, D) {         // Sie wollte rückwärts gehen.
    reset(); sophie.root.position.z = SPZ + Math.min(u, 1.5) * 0.3; look(V(-1.8, BRY + 1.4, SPZ - 1.5), V(0, BRY + 1.0, SPZ + 0.5), 46);
  },
  hinter(u, D) {              // Aber hinter ihr auf dem Weg klirrte es jetzt auch.
    reset(); sophie.root.position.z = SPZ + 0.45; look(V(0.3, BRY + 1.6, SPZ - 0.6), V(0.2, BRY + 1.0, SPZ + 8), 46);
  },
  langsam(u, D) {             // Langsam. Schritt für Schritt.
    reset(); sophie.root.position.z = SPZ + 0.45; const p = w2.root.position; look(V(1.2, BRY + 0.3, p.z - 3.5), V(0.2, BRY + 1.0, p.z), 50);
  },
  sophie_bitte(u, D) {        // „Nein. Bitte. Ich will nur nach Hause.“
    reset(); sophie.root.position.z = SPZ + 0.45; sophie.faceMat.map = SF.fear; faceCam(sophie, 0.7, 0.3, 0.02, 40);
  },
  hand_hebt(u, D) {           // Die Gestalt hob die Hand.
    reset(); sophie.root.position.z = SPZ + 0.45; FILL = 0.3; look(V(1.5, BRY + 1.2, AGZ + 2.2), V(0, BRY + 1.0, AGZ), 42);
  },
  zum_visier(u, D) {          // Zum Visier.
    reset(); sophie.root.position.z = SPZ + 0.45; mist(true); FILL = 0.3; faceCam(agnes, 1.15, 0.35, 0.02, 38);
  },
  sophie_versteht(u, D) {     // Und Sophie verstand, dass sie gleich sehen würde …
    reset(); sophie.root.position.z = SPZ + 0.45; sophie.faceMat.map = SF.fear; faceCam(sophie, lerp(0.8, 0.6, ease(u / (D + 1))), 0.1, 0.02, 40);
  },
  schritte_stop(u, D) {       // Hinter ihr blieben die Schritte stehen.
    reset(); sophie.root.position.z = SPZ + 0.45; const p = w2.root.position; look(V(-1.4, BRY + 0.5, p.z + 1.0), V(0.2, BRY + 0.15, p.z), 44);
  },
  ganz_nah(u, D) {            // Ganz nah.
    reset(); sophie.root.position.z = SPZ + 0.45; sophie.faceMat.map = SF.fear; const h = SH(); look(V(-0.9, h.y + 0.1, h.z - 0.5), h, 50);
  },
  ende(u, D) {                // Was machst du?
    reset(); sophie.root.position.z = SPZ + 0.45; const k = ease(u / (D + 2)); look(V(lerp(3.2, 4.6, k), BRY + lerp(2.4, 4.2, k), lerp(SPZ - 1, SPZ + 2, k)), V(0, BRY + 0.9, (AGZ + SPZ) / 2), 46);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

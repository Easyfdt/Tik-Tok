// ================= Mummelsee: Bergsee im Schwarzwald, Steg, Seeweiblein =================
const FOGN = new THREE.Color(0x0a1014), FOGF = new THREE.Color(0x2a1e12), FOGU = new THREE.Color(0x041a1c);
scene.fog = new THREE.FogExp2(0x0a1014, 0.008); scene.background = new THREE.Color(0x05080c);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  water: ptex(32, 32, (x, y) => { const v = 14 + n() * 10 + (Math.sin(x * 0.7 + y * 0.4) > 0.9 ? 18 : 0); return [v * 0.5, v * 0.7, v * 0.9]; }),
  ground: ptex(32, 32, (x, y) => { const v = 26 + n() * 18; return [v * 0.7, v * 0.72, v * 0.5]; }),
  needle: ptex(16, 16, (x, y) => { const v = 26 + n() * 22; return [v * 0.4, v * 0.65, v * 0.48]; }),
  bark: ptex(8, 16, (x, y) => { const v = 40 + n() * 20; return [v * 0.8, v * 0.6, v * 0.45]; }),
  plank: ptex(16, 16, (x, y) => { const v = 70 + n() * 22 - (y % 4 === 0 ? 26 : 0); return [v * 0.85, v * 0.66, v * 0.46]; }),
  rock: ptex(16, 16, (x, y) => { const v = 60 + n() * 30; return [v * 0.8, v * 0.8, v * 0.78]; }),
};
// See (Wasserspiegel y = 0), Ufer, Wald
const WT = RW(TX.water, 40, 40); const WATER = new THREE.Mesh(new THREE.CircleGeometry(70, 24), new THREE.MeshLambertMaterial({ map: WT, color: 0x5a7a8a, emissive: 0x020608 })); WATER.rotation.x = -Math.PI / 2; scene.add(WATER);
const UNDER = new THREE.Mesh(new THREE.CircleGeometry(70, 24), new THREE.MeshBasicMaterial({ color: 0x0e3a3a, transparent: true, opacity: 0.85, side: THREE.BackSide })); UNDER.rotation.x = -Math.PI / 2; UNDER.position.y = -0.02; scene.add(UNDER);
{ const bowl = new THREE.Mesh(new THREE.ConeGeometry(70, 45, 24, 1, true), new THREE.MeshLambertMaterial({ map: RW(TX.rock, 12, 4), color: 0x2a3a34, side: THREE.DoubleSide })); bowl.rotation.x = Math.PI; bowl.position.y = -22.6; scene.add(bowl);
  const ring = new THREE.Mesh(new THREE.RingGeometry(69, 400, 24), M(RW(TX.ground, 60, 6), 0x7a7a5a)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.3; scene.add(ring);
  for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = 66 + rnd() * 6; const d = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + rnd() * 2, 0), M(TX.rock, 0x8a8a80)); d.position.set(Math.cos(a) * r, 0.2, Math.sin(a) * r); d.scale.y = 0.6; scene.add(d); }
  const hg = new THREE.Mesh(new THREE.ConeGeometry(260, 110, 8), M(RW(TX.needle, 30, 10), 0x4a6048)); hg.position.set(-40, 20, -330); hg.scale.z = 0.6; scene.add(hg); }
{ const cones = []; for (let i = 0; i < 1500; i++) { const a = rnd() * Math.PI * 2, r = 73 + Math.pow(rnd(), 0.7) * 200; const h = Math.max(0, (r - 73) * 0.12); cones.push([Math.cos(a) * r, h, Math.sin(a) * r, 0.9 + rnd() * 0.8]); }
  const cg = new THREE.ConeGeometry(1.8, 9, 6), tg = new THREE.CylinderGeometry(0.2, 0.25, 2.4, 5);
  const CI = new THREE.InstancedMesh(cg, M(RW(TX.needle, 2, 3), 0x6a8a6a), cones.length), TI = new THREE.InstancedMesh(tg, M(TX.bark, 0x8a7a6a), cones.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  cones.forEach(([x, y, z, s], i) => { m.compose(V(x, y + 1.2 * s + 4.5 * s, z), q, V(s, s, s)); CI.setMatrixAt(i, m); m.compose(V(x, y + 1.2 * s, z), q, V(s, s, s)); TI.setMatrixAt(i, m); });
  scene.add(CI); scene.add(TI); }
// Mondspiegelung
{ const r = new THREE.Mesh(new THREE.PlaneGeometry(3, 22), new THREE.MeshBasicMaterial({ color: 0xc8d0d8, transparent: true, opacity: 0.25, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.set(-8, 0.03, -30); scene.add(r); }
// Steg: vom Ufer (z = 68) bis z = 40
const SY = 0.6;
{ const pm = M(RW(TX.plank, 1, 14), 0xb09070); box(1.8, 0.12, 28, pm, 0, SY, 54);
  for (let z = 41; z <= 67; z += 3.25) for (const x of [-0.85, 0.85]) box(0.16, 2.2, 0.16, M(TX.bark, 0x7a6a5a), x, -0.4, z);
  box(0.18, 1.0, 0.18, M(TX.bark, 0x7a6a5a), 0.85, SY + 0.45, 40.3); box(0.18, 1.0, 0.18, M(TX.bark, 0x7a6a5a), -0.85, SY + 0.45, 40.3); }
// Verstecktes Detail: altes geknotetes Seil am Endpfosten, abgerissen, hängt ins Wasser
{ const om = M(null, 0x9a8a68); box(0.24, 0.06, 0.24, om, 0.85, SY + 0.75, 40.3); for (let i = 0; i < 5; i++) { box(0.035, 0.28, 0.035, om, 0.98, SY + 0.6 - i * 0.28, 40.25); if (i % 2 === 0) box(0.08, 0.07, 0.08, om, 0.98, SY + 0.48 - i * 0.28, 40.25); }
  box(0.035, 0.035, 0.6, om, 0.6, SY + 0.08, 40.9); box(0.08, 0.07, 0.08, om, 0.6, SY + 0.09, 41.05); }
// Seil des Felix: Rolle auf dem Steg, Strang zur Hand, Strang ins Wasser
const COIL = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.06, 4, 10), M(null, 0xc8b890)); COIL.rotation.x = Math.PI / 2; COIL.position.set(-0.45, SY + 0.1, 41.6); scene.add(COIL);
const ROPEM = M(null, 0xd0c098); const ROPE = box(0.022, 0.022, 1, ROPEM, 0, 0, 0); const ROPE2 = box(0.022, 0.022, 1, ROPEM, 0, 0, 0);
function rope(r, a, b) { const d = b.clone().sub(a); r.position.copy(a).addScaledVector(d, 0.5); r.scale.z = d.length(); r.lookAt(b); }
const PHONE = box(0.08, 0.015, 0.16, M(null, 0x1a1a1a), 0.45, SY + 0.07, 41.4); const PHL = new THREE.PointLight(0xdde8ff, 1.0, 6, 1.4); PHL.position.set(0.45, SY + 0.4, 41.3); scene.add(PHL);
box(0.06, 0.005, 0.12, BASIC(0xdde8ff), 0.45, SY + 0.08, 41.4);
// Rückblende: Boot
const BOAT = new THREE.Group(); scene.add(BOAT); { const wm = M(RW(TX.plank, 3, 1), 0xffffff); box(1.6, 0.5, 4.4, wm, 0, 0.15, 0, BOAT); box(1.4, 0.1, 0.3, wm, 0, 0.42, 0.4, BOAT); }
const ROPEA = box(0.03, 0.03, 1, M(null, 0xa09070), 0, 0, 0);
// Seekönig in der Tiefe (dunkler Schatten mit Augen)
const KING = new THREE.Group(); scene.add(KING); KING.position.set(0, -34, 8);
{ const km = M(null, 0x050808); box(6, 10, 3.6, km, 0, 0, 0, KING); box(3.4, 3.4, 3.2, km, 0, 7, 0, KING); for (let i = 0; i < 5; i++) box(0.6, 1.4, 0.6, km, -1.4 + i * 0.7, 9.2, 0, KING);
  for (const sx of [-1, 1]) box(0.5, 0.22, 0.1, BASIC(0xb8e0d0), sx * 0.75, 7.2, 1.62, KING); }

// ================= Figuren =================
const FF = { calm: faceTex({ skin: '#dcb498', hair: '#4a3020', lid: 0.15, smile: 0.5 }), worry: faceTex({ skin: '#dcb498', hair: '#4a3020', fear: 0.45 }), fear: faceTex({ skin: '#dcb498', hair: '#4a3020', fear: 0.95 }), stare: faceTex({ skin: '#dcb498', hair: '#4a3020', lid: 0.0, fear: 0.2 }) };
const felix = person({ face: FF.calm, top: 0x2a4a3a, pants: 0x2a2e3a, skinHex: 0xdcb498, hairHex: 0x4a3020, shoe: 0x1a1a1a });
function ghost(hair) { const p = person({ face: faceTex({ skin: '#e8eef0', hair: '#c8c8c0', female: true, lid: 0.0 }), top: 0xf0f2f4, pants: 0xf0f2f4, skinHex: 0xe8eef0, hairHex: hair, shoe: 0xe8eef0, longHair: true });
  const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.46, 1.0, 8, 1, true), M(null, 0xf0f2f4, { side: THREE.DoubleSide, emissive: 0x3a4248 })); sk.position.y = -0.48; p.hips.add(sk);
  const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.7, 8, 1, true, 1.0, 2 * Math.PI - 2.0), M(null, hair, { side: THREE.DoubleSide })); lh.position.set(0, -0.3, -0.01); p.head.add(lh);
  p.root.traverse(o => { if (o.material && o.material !== p.faceMat && o.material.emissive) { o.material = o.material.clone(); o.material.emissive = new THREE.Color(0x2a3238); } }); return p; }
const girl = ghost(0x9a9a90);
const wives = [0, 1, 2].map(() => ghost(0xb0b0a8));
const GL = new THREE.PointLight(0xc8e0ff, 1.8, 9, 1.3); scene.add(GL);
const DRIPS = []; for (let i = 0; i < 8; i++) DRIPS.push(box(0.02, 0.06, 0.02, BASIC(0xb8d0e0), 0, 0, 0));
const men = [0, 1].map(i => person({ face: faceTex({ skin: '#d0a888', hair: '#4a3a2a', fear: 0.3 + i * 0.4 }), top: [0x5a4a3a, 0x4a5040][i], pants: 0x3a3028, skinHex: 0xd0a888, hairHex: 0x4a3a2a, shoe: 0x2a1e14, cap: 0x3a2a1a }));
const ALLP = [felix, girl, ...wives, ...men]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a80a0, 0x1a2024, 1.2); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xb0c0e0, 1.3); moonL.position.set(-40, 70, -80); scene.add(moonL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#02040a'); gr.addColorStop(1, '#162030'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 20), BASIC(0xeeeee4, { fog: false })); moon.position.set(-90, 160, -420); moon.lookAt(0, 0, 0); scene.add(moon); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
const GZ = t => t < mark('nah') ? -38 : lerp(-38, 37.2, ease(clamp((t - mark('nah')) / 7.5, 0, 1)));
function world(t) { WT.offset.y = t * (t > mark('still') ? 0.002 : 0.02);
  // Felix
  const p = felix; resetP(p); p.root.position.set(0, SY + 0.06, 40.9); p.root.rotation.set(0, Math.PI, 0); p.faceMat.map = t < mark('seil') ? FF.calm : t < mark('spann') ? FF.worry : FF.fear;
  const sl = t > mark('rutsch') && t < mark('locker') ? (t - mark('rutsch')) * 0.12 : t >= mark('locker') ? (mark('locker') - mark('rutsch')) * 0.12 : 0;
  p.root.position.z = 40.9 - Math.min(0.5, sl);
  p.R.sh.rotation.x = p.L.sh.rotation.x = -1.1; p.R.el.rotation.x = p.L.el.rotation.x = -0.3; p.R.sh.rotation.z = -0.15; p.L.sh.rotation.z = 0.15; p.head.rotation.x = 0.35;
  if (t > mark('spann') && t < mark('locker')) { p.hips.rotation.x = -0.25; p.chest.rotation.x = -0.1; p.LL.th.rotation.x = 0.5; p.LL.sh.rotation.x = 0.3; p.RL.th.rotation.x = -0.2; p.R.sh.rotation.x = p.L.sh.rotation.x = -1.4; p.head.rotation.x = 0.15; }
  if (t > mark('locker')) { sitPose(p); p.root.position.z += 0.7; p.hips.rotation.x = -0.4; p.R.sh.rotation.x = p.L.sh.rotation.x = -0.6; p.head.rotation.x = 0.1; }
  if (t > mark('gestalt') && t < mark('blick')) p.head.rotation.x = 0.05;
  // Seil
  const hand = W2(p.R.el, 0, -0.32, 0).lerp(W2(p.L.el, 0, -0.32, 0), 0.5); const tight = t > mark('spann') && t < mark('locker');
  const entry = V(0, 0, 39.3); ROPE.visible = ROPE2.visible = true; rope(ROPE, hand, tight ? entry : entry.clone().add(V(0.1, 0.02, -0.2)));
  rope(ROPE2, hand, COIL.position.clone()); const used = clamp((t - mark('seil')) / 9, 0, 1); COIL.scale.setScalar(1 - used * 0.6);
  if (t > mark('locker')) { rope(ROPE, hand, V(0.3, 0.0, 39.0)); }
  // Mädchen
  const g = girl; resetP(g); g.root.visible = t > mark('gestalt') - 0.3; g.root.position.set(0.15, 0.25 + Math.sin(t * 1.2) * 0.03, GZ(t)); g.root.rotation.set(0, 0, 0); g.head.rotation.x = t > mark('blick') ? 0.45 : 0; g.L.sh.rotation.z = -0.15; g.R.sh.rotation.z = 0.15;
  GL.position.copy(g.root.position).add(V(0, 1.6, 0.8)); GL.intensity = g.root.visible ? 1.8 : 0;
  DRIPS.forEach((d, i) => { d.visible = g.root.visible; const ph = (t * 1.1 + i * 0.13) % 1; d.position.set(g.root.position.x + Math.sin(i * 2.3) * 0.4, 0.3 - ph * 0.3, g.root.position.z + Math.cos(i * 1.9) * 0.35); });
  wives.forEach(w => w.root.visible = false); BOAT.visible = false; ROPEA.visible = false; men.forEach(m => m.root.visible = false); KING.visible = false; }
function tint(fb) { FLASHB = fb; scene.fog.color.copy(fb ? FOGF : FOGN); hemi.color.setHex(fb ? 0xb08a60 : 0x6a80a0); }
function under() { scene.fog.color.copy(FOGU); scene.fog.density = 0.05; KING.visible = true; }
function resetAll() { tint(false); FILL = 0.25; scene.fog.density = 0.008; world(TT); }
const reset = resetAll;
function boatAt(u, jerk = 0) { BOAT.visible = true; BOAT.position.set(6, 0, -6); BOAT.rotation.set(0, 0.5, jerk * 0.18); felix.root.visible = false; girl.root.visible = false; ROPE.visible = ROPE2.visible = false;
  men.forEach((m, i) => { resetP(m); m.root.visible = true; m.root.position.copy(W2(BOAT, i ? -0.3 : 0.3, 0.2, i ? 1.2 : -0.8)); m.root.rotation.set(0, 0.5 + (i ? Math.PI : 0.3), 0); sitPose(m); });
  const a = men[0]; a.chest.rotation.x = 0.4 + jerk * 0.4; a.R.sh.rotation.x = a.L.sh.rotation.x = -1.0 - jerk * 0.5; const hd = W2(a.R.el, 0, -0.32, 0); ROPEA.visible = true; rope(ROPEA, hd, V(hd.x + 0.6, -30, hd.z + 0.3)); }
const FH2 = () => headW(felix);

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Vorblende: Mädchen dicht vor dem Steg, Felix rutscht
    reset(); const tt = mark('blick') + 1 + u; world(tt); look(V(-1.6, SY + 1.3, 42.8), V(0.1, SY + 1.1, 37.6), 46);
  },
  see_weit(u, D) {          // Im Schwarzwald, unter der Hornisgrinde …
    reset(); const k = ease(u / (D + 1)); look(V(lerp(30, 24, k), 26, 120), V(0, 4, -20), 48);
  },
  see_nah(u, D) {           // Der Mummelsee.
    reset(); const k = ease(u / (D + 1)); look(V(-6, 2.2, lerp(76, 72, k)), V(0, 1.5, 20), 50);
  },
  grund(u, D) {             // … dass auf seinem Grund ein Seekönig wohnt.
    reset(); under(); const k = ease(u / (D + 1)); look(V(4, -6 - k * 3, 26), V(0, -28, 8), 56);
  },
  weiblein(u, D) {          // Und dass nachts weiße Frauen aus dem Wasser steigen.
    reset(); girl.root.visible = false; GL.intensity = 0; DRIPS.forEach(d => d.visible = false); wives.forEach((w, i) => { resetP(w); w.root.visible = true; w.root.position.set(-8 + i * 7, lerp(-1.8, 0.2, ease(clamp((u - i * 0.4) / 2.5, 0, 1))), -6 - i * 5); w.root.rotation.set(0, 0.2 - i * 0.2, 0); });
    look(V(-2, 2.4, 22), V(-1, 1.2, -8), 44);
  },
  weiblein_nah(u, D) {      // Die Seeweiblein.
    reset(); girl.root.visible = false; GL.intensity = 0; DRIPS.forEach(d => d.visible = false); const w = wives[1]; resetP(w); w.root.visible = true; w.root.position.set(-1, 0.2, -11); FILL = 0.3; const h = headW(w); look(h.clone().add(V(0.4, 0.0, 1.3)), h.clone().add(V(0, -0.1, 0)), 40);
  },
  boot_alt(u, D) {          // Einmal wollten Männer messen, wie tief der See ist.
    reset(); tint(true); boatAt(u); look(V(12, 3, 4), V(6, 0.6, -6), 46);
  },
  seil_alt(u, D) {          // Sie ließen ein Seil mit einem Stein hinunter.
    reset(); tint(true); boatAt(u); const b = BOAT.position; look(V(b.x + 2.6, 2.4, b.z + 2.6), V(b.x + 0.9, -0.8, b.z), 50);
  },
  riss(u, D) {              // Dann riss etwas am Seil.
    reset(); tint(true); boatAt(u, Math.min(1, u * 2)); const b = BOAT.position; look(V(b.x - 3.5, 2.0, b.z + 3), V(b.x, 0.8, b.z), 46);
  },
  wasser_alt(u, D) {        // Und aus dem Wasser kam eine Stimme.
    reset(); tint(true); boatAt(u, 1); const b = BOAT.position; look(V(b.x + 3.2, 1.4, b.z + 2.4), V(b.x + 0.9, 0.0, b.z), 48);
  },
  grund_stimme(u, D) {      // „Wollt ihr mich messen …“
    reset(); under(); const k = ease(u / (D + 1)); look(V(0, -24 + k * 2, lerp(24, 20, k)), V(0, -27, 8), 46);
  },
  felix_steg(u, D) {        // Felix war zweiundzwanzig … (Detail: altes Seil am Pfosten)
    reset(); const k = ease(u / (D + 1)); look(V(1.6, SY + 1.7, lerp(46.5, 45.5, k)), V(0.3, SY + 0.8, 40.2), 48);
  },
  steg_nacht(u, D) {        // In dieser Nacht stand er allein auf dem Steg.
    reset(); look(V(-14, 4, 34), V(0, 1, 44), 46);
  },
  seil_hand(u, D) {         // Mit einem Seil, einem Stein und seinem Handy.
    reset(); FILL = 0.3; look(V(-0.9, SY + 1.0, 42.3), V(0, SY + 0.2, 41.3), 50);
  },
  felix_grinst(u, D) {      // „Okay. Mal sehen, wie tief du wirklich bist.“
    reset(); felix.head.rotation.x = 0.15; faceCam(felix, 0.85, 0.3, 0.02, 44);
  },
  felix_blick(u, D) {       // Bevor Felix das Seil loslässt:
    reset(); felix.faceMat.map = FF.worry; look(V(1.3, SY + 1.4, 40.0), FH2(), 44);
  },
  felix_cta(u, D) {         // Folg Mystery Lost.
    reset(); felix.faceMat.map = FF.worry; felix.head.rotation.x = 0.1; faceCam(felix, lerp(0.85, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  see_dunkel(u, D) {        // Denn dieser See merkt sich jeden, der ihn misst.
    reset(); const k = ease(u / (D + 1)); look(V(0.3, SY + 1.9, 42.6), V(0, 0, lerp(30, 10, k)), 50);
  },
  seil_laeuft(u, D) {       // Das Seil lief durch seine Hände.
    reset(); FILL = 0.35; const h = W2(felix.R.el, 0, -0.32, 0); look(h.clone().add(V(0.55, 0.15, -0.35)), h, 42);
  },
  seil_tief(u, D) {         // Es hörte nicht auf.
    reset(); look(V(0.3, SY + 2.2, 39.8), V(0, -2, 39.2), 46);
  },
  see_still(u, D) {         // Dann wurde das Wasser ganz still.
    reset(); look(V(0, 0.4, 39.6), V(0, 0.2, 0), 52);
  },
  gestalt_fern(u, D) {      // Und weit draußen stand eine weiße Gestalt.
    reset(); look(V(0.3, SY + 1.6, 41.2), V(0.15, 1.2, -38), lerp(18, 12, ease(u / (D + 1))));
  },
  seil_spannt(u, D) {       // Das Seil spannte sich.
    reset(); FILL = 0.3; look(V(1.0, SY + 0.5, 40.2), V(0, 0.1, 39.3), 48);
  },
  felix_zieht(u, D) {       // Felix stemmte sich dagegen.
    reset(); const h = FH2(); look(h.clone().add(V(-1.6, -0.2, -1.5)), h.clone().add(V(0, -0.5, 0)), 48);
  },
  steg_rand(u, D) {         // Aber er rutschte Stück für Stück zum Rand.
    reset(); FILL = 0.35; const z = felix.root.position.z; look(V(0.9, SY + 0.35, z + 0.6), V(0, SY + 0.1, z - 0.6), 50); fill.intensity = 1.2;
  },
  felix_schreit(u, D) {     // „Lass los! Lass sofort los!“
    reset(); faceCam(felix, 0.8, -0.3, 0.02, 44);
  },
  gestalt_kommt(u, D) {     // Die Gestalt kam näher. Sie glitt über das Wasser.
    reset(); look(V(1.0, SY + 1.5, 41.8), V(0.15, 1.2, GZ(TT)), 30);
  },
  maedchen(u, D) {          // Ein Mädchen in einem weißen Kleid.
    reset(); const g = girl.root.position; look(V(g.x + 2.4, 1.2, g.z - 3.4), V(g.x, 1.2, g.z), 44);
  },
  saum(u, D) {              // Ihr Saum war nass.
    reset(); const g = girl.root.position; look(V(g.x + 1.0, 0.45, g.z - 1.4), V(g.x, 0.25, g.z), 46);
  },
  blick_seil(u, D) {        // Und sie sah nicht Felix an. Sondern das Seil.
    reset(); FILL = 0.3; const h = headW(girl); look(h.clone().add(V(-0.6, 0.2, 1.0)), h.clone().add(V(0, -0.15, 0)), 42);
  },
  maedchen_spricht(u, D) {  // Du hast ihn geweckt.
    reset(); FILL = 0.3; const h = headW(girl); look(h.clone().add(V(0.15, 0.0, 0.85)), h.clone().add(V(0, -0.02, 0)), 40);
  },
  seil_locker(u, D) {       // Dann ließ das Seil plötzlich nach.
    reset(); look(V(1.6, SY + 1.4, 43.4), V(0, SY + 0.6, 40.8), 48);
  },
  unter_steg(u, D) {        // Und unter dem Steg klopfte etwas. Dreimal.
    reset(); look(V(0.3, 0.25, 43.0), V(0, SY - 0.05, 46.5), 54); fill.intensity = 1.6;
  },
  ende(u, D) {              // Was wohnt auf dem Grund vom Mummelsee?
    reset(); const k = ease(u / (D + 2)); look(V(lerp(-6, -8, k), lerp(4, 7, k), lerp(46, 50, k)), V(0, 0.8, 38), 48);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

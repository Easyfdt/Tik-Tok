// ================= Die Rosstrappe: Felsplateau über dem Bodetal, Schlucht, Fluss, Krone, schwarzer Hund =================
const FOGR = new THREE.Color(0x0c1018);
scene.fog = new THREE.FogExp2(0x0c1018, 0.008); scene.background = new THREE.Color(0x070a12);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  rock: ptex(32, 32, (x, y) => { const v = 62 + n() * 30 + ((x * 5 + y * 3) % 13 === 0 ? -16 : 0); return [v * 0.86, v * 0.82, v * 0.78]; }),
  ground: ptex(32, 32, (x, y) => { const v = 52 + n() * 24; return [v * 0.8, v * 0.78, v * 0.7]; }),
  leaf: ptex(16, 16, (x, y) => { const v = 26 + n() * 20; return [v * 0.5, v * 0.6, v * 0.42]; }),
  water: ptex(32, 32, (x, y) => { const v = 10 + n() * 10 + ((x + y * 2) % 9 === 0 ? 10 : 0); return [v * 0.7, v * 0.8, v * 0.95]; }),
  metal: ptex(8, 8, (x, y) => { const v = 70 + n() * 20; return [v, v, v * 1.05]; }),
};
// ---------- Plateau, Schlucht, gegenüberliegender Fels ----------
const RIV = -60, EDGE = -4, FAR = -44;
{ const RM = M(RW(TX.rock, 12, 6), 0x9a948a), GM = M(RW(TX.ground, 30, 12), 0x8a8a78);
  box(240, 60, 70, RM, 0, -30, EDGE + 35); const top = new THREE.Mesh(new THREE.PlaneGeometry(240, 70), GM); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.005, EDGE + 35); scene.add(top);
  box(240, 64, 160, RM, 0, -32 + 4, FAR - 80); const t2 = new THREE.Mesh(new THREE.PlaneGeometry(240, 160), GM); t2.rotation.x = -Math.PI / 2; t2.position.set(0, 4.005, FAR - 80); scene.add(t2);
  box(240, 2, 60, M(RW(TX.rock, 20, 6), 0x6a645a), 0, RIV - 1, (EDGE + FAR) / 2);
  for (let i = 0; i < 70; i++) { const s = 1.5 + rnd() * 4; const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), RM); const side = i % 2; r.position.set(-60 + rnd() * 120, RIV + rnd() * 50, side ? EDGE - s * 0.5 : FAR + s * 0.5); scene.add(r); }
  for (let i = 0; i < 24; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + rnd() * 1.2, 0), RM); r.position.set(-30 + rnd() * 60, RIV + 0.2, -16 - rnd() * 4 + (i % 2 ? -10 : 0)); scene.add(r); }
  // Felsnase der Rosstrappe mit Geländer
  for (let x = -6; x <= 6; x += 1.5) box(0.08, 1.0, 0.08, M(null, 0x4a4038), x, 0.5, EDGE + 0.4); box(12.2, 0.06, 0.06, M(null, 0x4a4038), 0, 0.95, EDGE + 0.4); box(12.2, 0.05, 0.05, M(null, 0x4a4038), 0, 0.5, EDGE + 0.4);
  const tr = []; for (let i = 0; i < 700; i++) { const x = (rnd() - 0.5) * 200, z = EDGE + 8 + rnd() * 60; if (Math.abs(x) < 2.5) continue; tr.push([x, 0, z, 0.8 + rnd() * 0.6]); }
  for (let i = 0; i < 500; i++) { const x = (rnd() - 0.5) * 200, z = FAR - 4 - rnd() * 120; if (Math.abs(x + 6) < 6 && z > FAR - 10) continue; tr.push([x, 4, z, 0.8 + rnd() * 0.7]); }
  const CI = new THREE.InstancedMesh(new THREE.ConeGeometry(2, 6, 6), M(RW(TX.leaf, 2, 2), 0x3a4a38), tr.length); const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  tr.forEach(([x, y, z, s], i) => { m.compose(V(x, y + 3.5 * s, z), q, V(s, s, s)); CI.setMatrixAt(i, m); }); scene.add(CI);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 60), M(RW(TX.ground, 1, 30), 0xa09a88)); p.rotation.x = -Math.PI / 2; p.position.set(0, 0.012, EDGE + 32); scene.add(p); }
// Fluss (schwarzes Wasser)
const RIVER = new THREE.Mesh(new THREE.PlaneGeometry(240, 14), new THREE.MeshLambertMaterial({ map: RW(TX.water, 40, 3), color: 0x2a3440 })); RIVER.rotation.x = -Math.PI / 2; RIVER.position.set(0, RIV + 0.05, -24); scene.add(RIVER);
// Hufabdruck im Stein (Rosstrappe)
const HOOF = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.2, 10, 1, -0.6, Math.PI * 2 - 1.2), BASIC(0x161412)); HOOF.rotation.x = -Math.PI / 2; HOOF.position.set(1.3, 0.02, EDGE + 1.4); scene.add(HOOF);
{ const in2 = new THREE.Mesh(new THREE.CircleGeometry(0.1, 10), BASIC(0x2a2622)); in2.rotation.x = -Math.PI / 2; in2.position.set(1.3, 0.018, EDGE + 1.4); scene.add(in2); }
// Stativ und Kamera
const TRI = new THREE.Group(); scene.add(TRI); TRI.position.set(-0.2, 0, EDGE + 1.6);
{ const LM = M(null, 0x1a1a1c); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const l = box(0.03, 1.4, 0.03, LM, Math.cos(a) * 0.22, 0.66, Math.sin(a) * 0.22, TRI); l.rotation.set(Math.sin(a) * 0.17, 0, -Math.cos(a) * 0.17); }
  box(0.16, 0.11, 0.1, M(null, 0x222226), 0, 1.42, 0, TRI); const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.12, 8), M(null, 0x111114)); ob.rotation.x = Math.PI / 2; ob.position.set(0, 1.42, -0.1); TRI.add(ob); }
const SCREEN = box(0.12, 0.08, 0.005, new THREE.MeshBasicMaterial({ color: 0x9ab0c8 }), 0, 1.42, 0.052, TRI);
// Krone
function crown(s) { const g = new THREE.Group(); scene.add(g); const GM = new THREE.MeshLambertMaterial({ color: 0xd8a830, emissive: 0x8a5a10, flatShading: true, side: THREE.DoubleSide });
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.12 * s, 0.08 * s, 10, 1, true), GM); g.add(r); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const c = new THREE.Mesh(new THREE.ConeGeometry(0.025 * s, 0.08 * s, 4), GM); c.position.set(Math.cos(a) * 0.125 * s, 0.07 * s, Math.sin(a) * 0.125 * s); g.add(c); }
  return g; }
const CROWN = crown(2.2), CRL = new THREE.PointLight(0xffc040, 1.4, 10, 1.2); scene.add(CRL);
const GLOW = new THREE.Mesh(new THREE.CircleGeometry(1.6, 12), new THREE.MeshBasicMaterial({ color: 0xffb030, transparent: true, opacity: 0.45, depthWrite: false })); GLOW.rotation.x = -Math.PI / 2; scene.add(GLOW);
const SKYG = new THREE.Mesh(new THREE.PlaneGeometry(70, 26), new THREE.MeshBasicMaterial({ color: 0x5a6a8a, transparent: true, opacity: 0.55, depthWrite: false })); SKYG.position.set(-6, 12, FAR - 30); scene.add(SKYG);
const CROWN2 = crown(1); // auf dem Felsen neben Daniel
// Hund
function dog() { const g = new THREE.Group(); scene.add(g); g.rotation.order = 'YXZ'; const DM = M(null, 0x24242a);
  const body = new THREE.Group(); g.add(body); body.position.set(0, 0.82, 0); box(0.5, 0.52, 1.35, DM, 0, 0, 0, body);
  const neck = new THREE.Group(); neck.position.set(0, 0.2, 0.62); body.add(neck); box(0.3, 0.5, 0.3, DM, 0, 0.2, 0.05, neck);
  const head = new THREE.Group(); head.position.set(0, 0.45, 0.12); neck.add(head); box(0.34, 0.32, 0.36, DM, 0, 0, 0, head); box(0.2, 0.18, 0.3, DM, 0, -0.06, 0.28, head);
  box(0.08, 0.16, 0.06, DM, -0.12, 0.22, -0.06, head); box(0.08, 0.16, 0.06, DM, 0.12, 0.22, -0.06, head);
  const EYM = new THREE.MeshBasicMaterial({ color: 0x6a5a3a }); box(0.05, 0.03, 0.02, EYM, -0.09, 0.05, 0.185, head); box(0.05, 0.03, 0.02, EYM, 0.09, 0.05, 0.185, head);
  const legs = []; for (const [x, z] of [[-0.17, 0.5], [0.17, 0.5], [-0.17, -0.5], [0.17, -0.5]]) { const p = new THREE.Group(); p.position.set(x, -0.2, z); body.add(p); box(0.13, 0.8, 0.13, DM, 0, -0.38, 0, p); legs.push(p); }
  const tail = box(0.08, 0.08, 0.6, DM, 0, 0.12, -0.9, body); tail.rotation.x = 0.6;
  return { g, body, neck, head, legs, EYM }; }
const DOG = dog();
function dogPose(sit) { const d = DOG; d.body.rotation.x = -0.55 * sit; d.body.position.y = lerp(0.82, 0.72, sit); d.body.position.z = lerp(0, -0.15, sit);
  d.legs[0].rotation.x = d.legs[1].rotation.x = 0.55 * sit; d.legs[2].rotation.x = d.legs[3].rotation.x = lerp(0, -0.9, sit); d.legs[2].scale.y = d.legs[3].scale.y = lerp(1, 0.55, sit); d.neck.rotation.x = 0.35 * sit; d.head.rotation.set(0, 0, 0); }
// Reiterin am gegenüberliegenden Fels (verstecktes Detail) + Pferd für die Sage
function horse() { const g = new THREE.Group(); scene.add(g); g.rotation.order = 'YXZ'; const HM = M(null, 0xd8d0c0);
  box(0.56, 0.62, 1.55, HM, 0, 1.3, 0, g); const nk = box(0.3, 0.75, 0.36, HM, 0, 1.75, 0.82, g); nk.rotation.x = 0.55; const hd = box(0.26, 0.3, 0.6, HM, 0, 2.1, 1.18, g); hd.rotation.x = 0.45;
  const tl = box(0.12, 0.8, 0.12, HM, 0, 1.15, -0.85, g); tl.rotation.x = -0.35;
  const legs = []; for (const [x, z] of [[-0.18, 0.6], [0.18, 0.6], [-0.18, -0.6], [0.18, -0.6]]) { const p = new THREE.Group(); p.position.set(x, 1.05, z); g.add(p); box(0.15, 1.05, 0.15, HM, 0, -0.52, 0, p); legs.push(p); } return { g, legs, HM }; }
const HORSE = horse();
const BRUN = person({ face: faceTex({ skin: '#e8c8b0', hair: '#c8a050', female: true, fear: 0.4 }), top: 0x4a2a6a, pants: 0x4a2a6a, skinHex: 0xe8c8b0, hairHex: 0xc8a050, shoe: 0x2a1a10, longHair: true });
HORSE.g.add(BRUN.root); const BCROWN = crown(0.9); BRUN.head.add(BCROWN); scene.remove(BCROWN); BRUN.head.add(BCROWN); BCROWN.position.set(0, 0.2, 0);
{ const dr = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.55, 0.9, 8, 1, true), M(null, 0x4a2a6a, { side: THREE.DoubleSide })); dr.position.y = -0.35; BRUN.hips.add(dr); }
function horseAt(x, y, z, yaw, gait, ph, dark) { HORSE.g.visible = true; HORSE.g.position.set(x, y, z); HORSE.g.rotation.set(0, yaw, 0); HORSE.HM.color.setHex(dark ? 0x050608 : 0xd8d0c0);
  HORSE.legs.forEach((l, i) => { l.rotation.x = Math.sin(ph + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.8 : 0)) * gait; });
  const r = BRUN; resetP(r); r.root.position.set(0, 0.72 + Math.abs(Math.sin(ph)) * gait * 0.06, -0.1); r.LL.th.rotation.set(-0.6, 0, -0.45); r.RL.th.rotation.set(-0.6, 0, 0.45); r.LL.sh.rotation.x = r.RL.sh.rotation.x = 0.7; r.L.sh.rotation.x = r.R.sh.rotation.x = -0.6; }
const SIL = horse(); SIL.HM.color.setHex(0x020203); SIL.g.position.set(-6, 4, FAR - 3); SIL.g.rotation.y = 1.45; SIL.g.scale.setScalar(1.8);
{ const sm = M(null, 0x030406); const b = box(0.4, 0.8, 0.3, sm, 0, 2.2, -0.1, SIL.g); box(0.22, 0.24, 0.22, sm, 0, 2.75, -0.1, SIL.g); const d = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.45, 0.7, 6), sm); d.position.set(0, 1.85, -0.1); SIL.g.add(d); }
// Riese Bodo
const BODO = person({ face: faceTex({ skin: '#c8a890', hair: '#3a2a1a', lid: 0.3 }), top: 0x4a3a2a, pants: 0x3a2a1a, skinHex: 0xc8a890, hairHex: 0x3a2a1a, shoe: 0x2a1a10 }); BODO.root.scale.setScalar(2.8);

// ================= Figur Daniel =================
const DF = { calm: faceTex({ skin: '#dab49a', hair: '#2a2018', lid: 0.15 }), worry: faceTex({ skin: '#dab49a', hair: '#2a2018', fear: 0.45 }), fear: faceTex({ skin: '#dab49a', hair: '#2a2018', fear: 0.95 }) };
const daniel = person({ face: DF.calm, top: 0x2a3a2a, pants: 0x22242a, skinHex: 0xdab49a, hairHex: 0x2a2018, shoe: 0x2a2a2a });
const ALLP = [daniel, BRUN, BODO]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x7a8aaa, 0x34343a, 2.3);
const gorgeL = new THREE.PointLight(0x7a8ab0, 1.6, 30, 1.0); gorgeL.position.set(3, RIV + 7, -20); scene.add(gorgeL); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xa8b8d8, 1.4); moonL.position.set(30, 60, -200); scene.add(moonL);
const backL = new THREE.DirectionalLight(0x8a9ab8, 1.0); backL.position.set(-20, 30, 80); scene.add(backL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const HL = new THREE.PointLight(0xe8f0ff, 0, 7, 1.3); scene.add(HL);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#03050a'); gr.addColorStop(0.62, '#141c30'); gr.addColorStop(0.75, '#34405a'); gr.addColorStop(1, '#141820'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(700, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sp = []; for (let i = 0; i < 700; i++) { const a = rnd() * Math.PI * 2, e = 0.12 + rnd() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 650, Math.sin(e) * 650, Math.sin(a) * Math.cos(e) * 650); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xd8e0f0, size: 2, sizeAttenuation: false, fog: false })));
  const MOON = new THREE.Mesh(new THREE.CircleGeometry(10, 16), new THREE.MeshBasicMaterial({ color: 0xe8ecf0, fog: false })); MOON.position.set(40, 70, -420); MOON.lookAt(0, 0, 0); scene.add(MOON); }
let FILL = 0.25, FLASHB = false, VF = 0;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } GLOW.material.opacity = 0.45 * clamp((p.distanceTo(GLOW.position) - 12) / 15, 0, 1); }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
const DZ = EDGE + 2.3, DOGP = V(0, 0, EDGE + 6.2), RSTONE = V(4, RIV + 0.3, -22);
function crownState(t) { const m = TL.marks; CROWN.visible = true; CROWN.position.set(2.2, RIV + 0.12, -23.6); CROWN.rotation.set(0.15, 0.4, 0.1); CRL.position.set(2.2, RIV + 1.4, -23.6); CRL.intensity = 2.2; CROWN2.visible = false; GLOW.visible = true; GLOW.position.set(2.2, RIV + 0.08, -23.6);
  if (t > m.rise - 6) { CROWN.visible = false; CRL.intensity = 0; GLOW.visible = false; } }
function dogState(t) { const m = TL.marks; DOG.g.visible = true; dogPose(1); DOG.g.scale.setScalar(1);
  if (t < m.gone) { DOG.g.position.set(RSTONE.x + 0.1, RSTONE.y + 0.5, RSTONE.z); DOG.g.rotation.set(0, 2.6, 0); DOG.neck.rotation.x = -0.4; DOG.head.rotation.x = -0.7; }
  else if (t < m.path) DOG.g.visible = false;
  else { DOG.g.position.copy(DOGP); DOG.g.rotation.set(0, Math.PI, 0); if (t > m.rise) dogPose(1 - ease(clamp((t - m.rise) / 2.5, 0, 1))); } }
function danielAt(p, yaw, face, pose = 'stand') { const o = daniel; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); o.faceMat.map = face || DF.calm;
  if (pose === 'tri') { o.chest.rotation.x = 0.35; o.head.rotation.x = 0.1; o.L.sh.rotation.x = o.R.sh.rotation.x = -1.0; o.L.el.rotation.x = o.R.el.rotation.x = -0.7; } }
function tint(fb) { FLASHB = fb; }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); VF = 0; TRI.visible = true; FILL = 0.25; scene.fog.density = 0.008; hemi.intensity = 2.3; HL.intensity = 0; HORSE.g.visible = false; SIL.g.visible = true;
  crownState(TT); dogState(TT); SCREEN.material.color.setHex(0x9ab0c8); BODO.root.visible = false;
  const back = TT > TL.marks.breath; danielAt(V(0.1, 0, DZ), back && TT > TL.marks.path ? 0 : Math.PI, TT > TL.marks.breath ? DF.fear : DF.worry, TT < TL.marks.gone ? 'tri' : 'stand'); }
const reset = resetAll;
function legend() { tint(true); daniel.root.visible = false; DOG.g.visible = false; SIL.g.visible = false; CROWN.visible = false; CRL.intensity = 0; hemi.intensity = 3.0; scene.fog.density = 0.004; TRI.visible = false; GLOW.visible = false; }
const DH = () => headW(daniel);

// ================= Shots =================
const SHOT = {
  flash(u, D) {               // Vorblende: Hund auf dem Weg steht auf
    reset(); TRI.visible = true; dogPose(0.5); DOG.g.position.copy(DOGP); DOG.g.rotation.set(0, Math.PI, 0); DOG.g.visible = true; FILL = 0.3; look(V(0.5, 0.7, DZ + 0.6), V(0, 1.1, DOGP.z), 40);
  },
  bodetal_weit(u, D) {        // Im Harz, bei Thale … hoch über dem Bodetal.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(lerp(60, 50, k), 18, -24), V(0, -28, -24), 52);
  },
  rosstrappe_fels(u, D) {     // Die Rosstrappe.
    reset(); legend(); look(V(14, -8, -30), V(0, -2, EDGE), 46);
  },
  flucht(u, D) {              // Man erzählt sich, dass hier die Königstochter Brunhilde vor dem Riesen Bodo floh.
    reset(); legend(); horseAt(0.5, 0, EDGE + 22 - u * 3, Math.PI, 0.6, TT * 9); resetP(BODO); BODO.root.position.set(-2, 0, EDGE + 36 - u * 2.6); BODO.root.rotation.set(0, Math.PI, 0); walkPose(BODO, TT * 3, 0.5); BODO.R.sh.rotation.x = -1.4;
    look(V(6, 3.2, EDGE + 12), V(0, 2.5, EDGE + 26), 50);
  },
  pferd(u, D) {               // Auf ihrem Pferd.
    reset(); legend(); horseAt(0.5, 0, EDGE + 14 - u * 3, Math.PI, 0.6, TT * 9); const h = HORSE.g.position; look(h.clone().add(V(2.4, 2.2, -1.6)), h.clone().add(V(0, 1.9, 0)), 44);
  },
  abgrund(u, D) {             // Bis zum Abgrund.
    reset(); legend(); horseAt(0.5, 0, EDGE + 3, Math.PI, 0.2, TT * 4); HORSE.g.rotation.x = -0.25; look(V(-2.5, 2.6, EDGE - 1.5), V(0.5, 1.5, EDGE + 3.5), 50);
  },
  sprung(u, D) {              // Ihr Pferd sprang über die Schlucht.
    reset(); legend(); const k = clamp(u / (D * 0.9), 0, 1); horseAt(0.5, 4 * k + Math.sin(k * Math.PI) * 9, lerp(EDGE + 1, FAR - 3, k), Math.PI, 0.9, 1.5); HORSE.g.rotation.x = lerp(-0.4, 0.2, k);
    const hp = HORSE.g.position; look(V(26, 2, hp.z + 8), hp.clone().add(V(0, 1.5, 0)), 50);
  },
  huf(u, D) {                 // So hart, dass sein Huf sich in den Stein drückte.
    reset(); legend(); TRI.visible = false; FILL = 0.5; look(V(1.6, 0.9, EDGE + 2.2), V(1.3, 0, EDGE + 1.4), 40);
  },
  bodo_faellt(u, D) {         // Bodo stürzte in die Tiefe.
    reset(); legend(); resetP(BODO); const k = ease(clamp(u / D, 0, 1)); BODO.root.position.set(-2, -k * 40, EDGE - 4 - k * 6); BODO.root.rotation.set(1.2 * k, Math.PI, 0.3 * k); BODO.L.sh.rotation.x = BODO.R.sh.rotation.x = -2.6;
    const bp = W2(BODO.chest, 0, 0, 0); look(V(12, bp.y + 8, EDGE + 8), bp, 54);
  },
  krone_faellt(u, D) {        // Und Brunhildes Krone fiel in den Fluss.
    reset(); legend(); CROWN.visible = true; const k = clamp(u / D, 0, 1); CROWN.position.set(2.2, lerp(RIV + 8, RIV + 0.2, k * k), -23.6); CROWN.rotation.set(TT * 3, TT * 2, 0); look(V(5, RIV + 3, -18), V(2.2, RIV + 2.5, -23.6), 46);
  },
  fluss_legende(u, D) {       // Seitdem bewacht Bodo sie dort unten.
    reset(); legend(); CROWN.visible = true; CRL.intensity = 1.4; look(V(5, RIV + 2.2, -18), V(2.2, RIV + 0.2, -23.6), 44);
  },
  hund_legende(u, D) {        // Als schwarzer Hund.
    reset(); legend(); DOG.g.visible = true; dogPose(1); DOG.g.position.set(RSTONE.x, RSTONE.y + 0.5, RSTONE.z); DOG.g.rotation.set(0, -2.4, 0); FILL = 0.5; look(V(RSTONE.x - 3, RSTONE.y + 1.6, RSTONE.z + 3), V(RSTONE.x, RSTONE.y + 1.2, RSTONE.z), 44);
  },
  daniel_oben(u, D) {         // Daniel stand nachts allein oben an der Rosstrappe, mit seiner Kamera.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(5, 4, k), 2.2, DZ + lerp(6, 5, k)), V(0, 1.0, DZ - 2), 46);
  },
  gegenueber(u, D) {          // Er wollte den Sternenhimmel über dem Tal fotografieren. (Detail: Reiterin am gegenüberliegenden Fels)
    reset(); look(V(1.6, 1.7, DZ + 3.2), V(-5.2, 6.2, FAR - 3), 26);
  },
  schlucht(u, D) {            // Aber unten in der Schlucht leuchtete etwas.
    reset(); look(V(1.0, 1.6, EDGE - 0.4), V(2.2, RIV, -26), 44);
  },
  gold(u, D) {                // Golden. Im schwarzen Wasser.
    reset(); look(V(2.4, 0.8, EDGE - 0.7), V(2.2, RIV, -23.6), 22);
  },
  daniel_blick(u, D) {        // Bevor Daniel genauer hinsieht:
    reset(); faceCam(daniel, 1.0, 0.5, 0.05, 44);
  },
  daniel_cta(u, D) {          // Folg Mystery Lost.
    reset(); faceCam(daniel, lerp(0.85, 0.65, ease(u / (D + 1))), 0.2, 0.02, 42);
  },
  krone_glanz(u, D) {         // Denn wer die Krone einmal gesehen hat …
    reset(); FILL = 0; const k = ease(u / (D + 1)); look(V(2.2 + 1.2, RIV + lerp(1.4, 0.9, k), -23.6 + lerp(2.4, 1.5, k)), V(2.2, RIV + 0.2, -23.6), 40);
  },
  daniel_ruft(u, D) {         // „Ist da unten jemand? Hallo?“
    reset(); danielAt(V(0.1, 0, DZ - 0.9), Math.PI, DF.worry); daniel.chest.rotation.x = 0.3; daniel.head.rotation.x = 0.4; faceCam(daniel, 0.85, -0.3, -0.25, 42);
  },
  zoom(u, D) {                // Daniel zoomte heran.
    reset(); FILL = 0.3; const c = W2(TRI, 0, 1.42, 0); look(c.clone().add(V(0.5, 0.18, 0.55)), c, 40);
  },
  sucher_krone(u, D) {        // Eine Krone. Mitten im Fluss.
    reset(); VF = 1; FILL = 0; look(V(2.6, RIV + 3, -20), V(2.2, RIV + 0.2, -23.6), lerp(30, 20, ease(u / (D + 1))));
  },
  sucher_hund(u, D) {         // Und daneben, auf einem Stein, saß ein Hund. Schwarz. Riesig.
    reset(); VF = 1; FILL = 0; look(V(3.0, RIV + 3.2, -17.5), V(3.6, RIV + 1.2, -22.4), 30);
  },
  hund_blick(u, D) {          // Er sah nicht auf die Krone. Er sah nach oben.
    reset(); VF = 1; FILL = 0; const h = W2(DOG.head, 0, 0, 0); look(V(h.x - 0.6, h.y + 1.6, h.z + 2.4), h, 24);
  },
  hund_augen(u, D) {          // Zu Daniel.
    reset(); VF = 1; FILL = 0; DOG.EYM.color.setHex(0xa89060); const h = W2(DOG.head, 0, 0, 0.2); look(V(h.x - 0.5, h.y + 1.4, h.z + 2.0), h, 22);
  },
  kamera_runter(u, D) {       // Daniel nahm die Kamera herunter.
    reset(); danielAt(V(0.1, 0, DZ), Math.PI, DF.worry); faceCam(daniel, 0.9, 0.35, 0.03, 42);
  },
  stein_leer(u, D) {          // Unten auf dem Stein war der Hund verschwunden.
    reset(); look(V(1.6, 0.9, EDGE - 0.7), V(RSTONE.x, RSTONE.y + 0.5, RSTONE.z), 22);
  },
  daniel_hoert(u, D) {        // Und hinter ihm, auf dem Weg zurück, hörte er etwas atmen.
    reset(); FILL = 0.2; const k = ease(u / (D + 1)); look(V(0.4, 1.6, DZ - 0.9), V(0.1, 1.5, DZ + 6), lerp(46, 40, k));
  },
  daniel_ruhig(u, D) {        // „Ganz ruhig. Braver Hund. Ganz ruhig.“
    reset(); daniel.faceMat.map = DF.fear; daniel.L.sh.rotation.x = -0.6; daniel.L.el.rotation.x = -0.4; faceCam(daniel, 0.8, 0.2, 0.03, 42);
  },
  hund_weg(u, D) {            // Der Hund saß mitten auf dem Weg.
    reset(); FILL = 0.3; look(V(0.2, 1.4, DZ + 0.2), V(0, 0.9, DOGP.z), 42);
  },
  weg_zurueck(u, D) {         // Dem einzigen Weg zurück.
    reset(); look(V(-1.2, 2.2, DZ - 0.6), V(0, 0.4, DOGP.z + 4), 46);
  },
  hund_still(u, D) {          // Er bellte nicht. Er knurrte nicht. Er wartete.
    reset(); FILL = 0.35; const h = W2(DOG.head, 0, 0, 0); look(h.clone().add(V(0.35, 0.1, -1.6)), h, lerp(38, 30, ease(u / (D + 1))));
  },
  abgrund_hinten(u, D) {      // Und hinter Daniel war nur noch der Abgrund.
    reset(); look(V(1.2, 3.2, DOGP.z + 2.4), V(0, -20, -24), 60);
  },
  display(u, D) {             // Daniel sah auf seine Kamera.
    reset(); danielAt(V(0.1, 0, DZ), 0, DF.fear); daniel.head.rotation.x = 0.5; SCREEN.material.color.setHex(0xb8c8d8); FILL = 0.3; const c = W2(TRI, 0, 1.42, 0.05); look(c.clone().add(V(0.15, 0.25, 0.35)), c, 34);
  },
  foto(u, D) {                // Auf dem letzten Foto war die Krone nicht mehr im Fluss.
    reset(); VF = 2; CROWN.visible = false; CRL.intensity = 0; FILL = 0; look(V(2.6, RIV + 3, -20), V(2.2, RIV + 0.2, -23.6), 20);
  },
  foto_fels(u, D) {           // Sie lag auf dem Felsen.
    reset(); VF = 2; CROWN2.visible = true; CROWN2.position.set(0.55, 0.06, DZ - 0.25); CROWN2.rotation.set(0, 0.5, 0.2); CRL.position.set(0.55, 0.5, DZ - 0.25); CRL.intensity = 0.7; danielAt(V(0.1, 0, DZ), Math.PI, DF.worry, 'tri');
    look(V(0.4, 1.1, DZ - 1.6), V(0.4, 0.4, DZ), 44);
  },
  fuesse_krone(u, D) {        // Direkt neben seinen Füßen.
    reset(); CROWN2.visible = true; CROWN2.position.set(0.55, 0.06, DZ - 0.25); CROWN2.rotation.set(0, 0.5, 0.2); CRL.position.set(0.55, 0.5, DZ - 0.25); CRL.intensity = 0.7; FILL = 0.3; look(V(1.2, 0.7, DZ - 0.9), V(0.4, 0.05, DZ - 0.1), 46);
  },
  hund_steht(u, D) {          // Und der Hund stand langsam auf.
    reset(); CROWN2.visible = true; CROWN2.position.set(0.55, 0.06, DZ - 0.25); FILL = 0.3; look(V(0.6, 0.55, DZ + 1.0), V(0, 1.0, DOGP.z), 44);
  },
  ende(u, D) {                // Würdest du an dem Hund vorbeigehen?
    reset(); CROWN2.visible = true; CROWN2.position.set(0.55, 0.06, DZ - 0.25); const k = ease(u / (D + 2)); look(V(lerp(4, 7, k), lerp(4, 8, k), lerp(DZ + 4, DZ + 8, k)), V(0, 0.6, (DZ + DOGP.z) / 2), 46);
  },
};
window.HUDDRAW = (t) => {
  if (FLASHB) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (VF) { ctx.save(); ctx.strokeStyle = 'rgba(230,235,240,0.85)'; ctx.lineWidth = Math.max(2, W / 270); const m = W * 0.1, l = W * 0.08, y0 = H * 0.22, y1 = H * 0.66;
    for (const [x, y, dx, dy] of [[m, y0, 1, 1], [W - m, y0, -1, 1], [m, y1, 1, -1], [W - m, y1, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x + dx * l, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * l); ctx.stroke(); }
    ctx.fillStyle = 'rgba(230,235,240,0.85)'; ctx.font = `bold ${Math.round(W / 34)}px sans-serif`; ctx.fillText(VF === 2 ? '▶ 1/1' : '×12', m + 6, y0 + l + W / 30); ctx.restore(); }
};

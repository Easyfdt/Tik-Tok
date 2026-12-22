// ================= Der Untersberg: Felshang mit Latschen, Steig, Felstür, Halle im Berg, Schnee =================
const FOGS = new THREE.Color(0x3a3448), FOGW = new THREE.Color(0x8a909c);
scene.fog = new THREE.FogExp2(0x3a3448, 0.006); scene.background = new THREE.Color(0x2a2438);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  rock: ptex(32, 32, (x, y) => { const v = 92 + n() * 34 + ((x * 3 + y * 7) % 11 === 0 ? -20 : 0); return [v * 0.9, v * 0.88, v * 0.84]; }),
  grass: ptex(32, 32, (x, y) => { const v = 46 + n() * 24; return [v * 0.72, v * 0.86, v * 0.5]; }),
  snow: ptex(32, 32, (x, y) => { const v = 200 + n() * 30; return [v * 0.95, v * 0.97, v]; }),
  leaf: ptex(16, 16, (x, y) => { const v = 30 + n() * 22; return [v * 0.5, v * 0.66, v * 0.42]; }),
  path: ptex(16, 16, (x, y) => { const v = 96 + n() * 30; return [v * 0.9, v * 0.86, v * 0.78]; }),
  cave: ptex(32, 32, (x, y) => { const v = 56 + n() * 26 + ((x * 7 + y * 3) % 11 === 0 ? -14 : 0); return [v * 0.95, v * 0.86, v * 0.74]; }),
  wood: ptex(32, 16, (x, y) => { const v = 70 + n() * 18 + (y % 4 === 0 ? -18 : 0); return [v * 0.9, v * 0.66, v * 0.44]; }),
};
// ---------- Außen: Hang, Felswand, Steig, Latschen, Berge ----------
const GROUND = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M(RW(TX.grass, 60, 60), 0x8a9a6a)); GROUND.rotation.x = -Math.PI / 2; scene.add(GROUND);
const GSNOW = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M(RW(TX.snow, 60, 60), 0xe8ecf4)); GSNOW.rotation.x = -Math.PI / 2; GSNOW.position.y = 0.06; scene.add(GSNOW);
const PATH = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 120), M(RW(TX.path, 1, 60), 0xc0b8a0)); PATH.rotation.x = -Math.PI / 2; PATH.position.set(0, 0.02, 50); scene.add(PATH);
const WALLZ = -6;   // Felswand des Untersbergs
{ const RM = M(RW(TX.rock, 10, 8), 0xc8c0b0); box(160, 70, 30, RM, 0, 35, WALLZ - 15);
  for (let i = 0; i < 30; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(2 + rnd() * 5, 0), RM); r.position.set(-70 + rnd() * 140, rnd() * 40, WALLZ + 1 + rnd() * 2); if (Math.abs(r.position.x) < 6 && r.position.y < 8) r.position.x += 12; scene.add(r); }
  for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.ConeGeometry(30 + rnd() * 20, 70 + rnd() * 40, 6), M(RW(TX.rock, 4, 4), 0x9a98a0)); const a = i / 9 * Math.PI * 1.2 - 0.1; p.position.set(Math.cos(a) * 260, 20, 80 + Math.sin(a) * 260); scene.add(p);
    const s = new THREE.Mesh(new THREE.ConeGeometry(12, 26, 6), M(RW(TX.snow, 2, 2), 0xf0f0f4)); s.position.set(p.position.x, p.position.y + p.geometry.parameters.height / 2 - 11, p.position.z); scene.add(s); } }
// Latschen (Legföhren) und Felsbrocken am Steig
const LATSCH = []; { const li = []; for (let i = 0; i < 360; i++) { const x = (rnd() - 0.5) * 80, z = WALLZ + 4 + rnd() * 70; if (Math.abs(x) < 2.2) continue; li.push([x, z, 0.7 + rnd() * 0.9]); }
  const LM = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.1, 0), M(RW(TX.leaf, 2, 2), 0x5a7a48), li.length), LS = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.0, 0), M(RW(TX.snow, 1, 1), 0xf0f0f4), li.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(); li.forEach(([x, z, s], i) => { m.compose(V(x, 0.5 * s, z), q, V(s * 1.3, s * 0.6, s * 1.3)); LM.setMatrixAt(i, m); m.compose(V(x, 0.85 * s, z), q, V(s * 1.2, s * 0.35, s * 1.2)); LS.setMatrixAt(i, m); });
  scene.add(LM); scene.add(LS); LATSCH.push(LS); }
// Die Tür im Fels
const DOOR = new THREE.Group(); scene.add(DOOR); DOOR.position.set(0, 0, WALLZ + 0.02);
const DOORIN = box(2.0, 3.0, 0.05, new THREE.MeshBasicMaterial({ color: 0xffb860 }), 0, 1.5, 0.01, DOOR);
const DOORSLAB = box(2.1, 3.1, 0.4, M(RW(TX.rock, 1, 1), 0xc8c0b0), 0, 1.55, 0.2, DOOR);
const DOORL = new THREE.PointLight(0xffa850, 0, 10, 1.3); DOORL.position.set(0, 1.6, WALLZ + 1.2); scene.add(DOORL);
// Schnee-Flocken
const FLK = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), BASIC(0xffffff), 500); FLK.frustumCulled = false; scene.add(FLK); const _fm = new THREE.Matrix4();
function flakes(on) { FLK.visible = on; if (!on) return; const c = cam.position; for (let i = 0; i < 500; i++) { const ph = (TT * 0.12 + i * 0.0731) % 1; const x = c.x + ((i * 13.7) % 16) - 8 + Math.sin(TT + i) * 0.2, z = c.z + ((i * 7.3) % 16) - 8, y = c.y + 5 - ph * 9; _fm.makeTranslation(x, y, z); FLK.setMatrixAt(i, _fm); } FLK.instanceMatrix.needsUpdate = true; }
// ---------- Innen: Halle im Berg (weit weg) ----------
const HX = 400, HZ = 0;
const SEATED = [];
{ const CM = M(RW(TX.cave, 3, 3), 0x9a8a78); const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 50), M(RW(TX.cave, 10, 12), 0x7a6a5a)); fl.rotation.x = -Math.PI / 2; fl.position.set(HX, 0.01, HZ - 10); scene.add(fl);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(18, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ map: RW(TX.cave, 6, 3), color: 0x8a7a68, side: THREE.BackSide, flatShading: true })); dome.position.set(HX, 0, HZ - 10); dome.scale.y = 0.6; scene.add(dome);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const c = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 10, 6), CM); c.position.set(HX + Math.cos(a) * 13, 5, HZ - 10 + Math.sin(a) * 13); scene.add(c); }
  // Eingang
  for (let z = 6; z > 1; z -= 1.5) { box(0.6, 3.4, 1.6, CM, HX - 1.4, 1.7, HZ + z); box(0.6, 3.4, 1.6, CM, HX + 1.4, 1.7, HZ + z); box(3.4, 0.6, 1.6, CM, HX, 3.3, HZ + z); }
  // Tische
  const WM = M(RW(TX.wood, 2, 1), 0x8a6a4a); const DM = M(null, 0x6a6a6e), DUST = M(null, 0xb8b4a8), HM = M(null, 0x5a5a60);
  for (const tx of [-4, 4]) { box(1.4, 0.1, 18, WM, HX + tx, 0.82, HZ - 10); for (let z = -18; z <= -2; z += 4) box(0.12, 0.8, 0.12, WM, HX + tx, 0.4, HZ + z);
    for (const sd of [-1, 1]) for (let k = 0; k < 7; k++) { const z = HZ - 17 + k * 2.3, x = HX + tx + sd * 1.1; if (tx === -4 && sd === 1 && k === 2) continue;
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; scene.add(g);
      box(0.5, 0.5, 0.35, DM, 0, 0.75, 0, g); box(0.5, 0.06, 0.36, DUST, 0, 1.02, 0, g); box(0.26, 0.28, 0.28, HM, 0, 1.2, 0, g); box(0.28, 0.06, 0.3, DUST, 0, 1.36, 0, g);
      box(0.45, 0.42, 0.5, DM, 0, 0.42, 0.1, g); box(0.14, 0.12, 0.4, DM, -0.2, 0.62, 0.3, g); box(0.14, 0.12, 0.4, DM, 0.2, 0.62, 0.3, g); SEATED.push(g); } }
  // Kerzen
  const CI = []; for (let i = 0; i < 160; i++) { const tx = i % 2 ? -4 : 4; CI.push([HX + tx + (rnd() - 0.5) * 0.8, 0.9, HZ - 18.5 + rnd() * 17]); } for (let i = 0; i < 80; i++) { const a = rnd() * Math.PI * 2, r = 9 + rnd() * 3; CI.push([HX + Math.cos(a) * r, 0.1 + rnd() * 2.5, HZ - 10 + Math.sin(a) * r]); }
  const CW = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.18, 0.06), M(null, 0xe8dcc0), CI.length), CF = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.06, 0.03), BASIC(0xffc860), CI.length); const m = new THREE.Matrix4();
  CI.forEach(([x, y, z], i) => { m.makeTranslation(x, y, z); CW.setMatrixAt(i, m); m.makeTranslation(x, y + 0.13, z); CF.setMatrixAt(i, m); }); scene.add(CW); scene.add(CF);
  for (const [x, z] of [[HX - 4, HZ - 6], [HX + 4, HZ - 6], [HX - 4, HZ - 14], [HX + 4, HZ - 14], [HX, HZ - 20]]) { const l = new THREE.PointLight(0xffb060, 3.2, 20, 1.1); l.position.set(x, 2.2, z); scene.add(l); }
  // Thron mit Kaiser Karl am Ende der Halle
  box(1.4, 2.2, 0.9, WM, HX, 1.1, HZ - 21.2); box(1.2, 0.5, 0.8, WM, HX, 0.25, HZ - 20.5); }
const KAISER = person({ face: faceTex({ skin: '#d8c4b0', hair: '#e4e4e0', lid: 0.95 }), top: 0x6a1a1a, pants: 0x3a2a2a, skinHex: 0xd8c4b0, hairHex: 0xe4e4e0, shoe: 0x2a2a2a });
sitPose(KAISER); KAISER.root.position.set(HX, 0.02, HZ - 20.55); KAISER.head.rotation.x = 0.45; KAISER.L.sh.rotation.x = -0.9; KAISER.R.sh.rotation.x = -0.9;
box(0.18, 0.55, 0.06, M(null, 0xe8e8e4), 0, -0.32, 0.1, KAISER.head); box(0.12, 0.3, 0.05, M(null, 0xd8d8d4), 0, -0.68, 0.11, KAISER.head);
{ const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.07, 8, 1, true), M(null, 0xd8b040, { side: THREE.DoubleSide })); cr.position.y = 0.12; KAISER.head.add(cr); }
const KL = new THREE.PointLight(0xffb060, 2.5, 6, 1.2); KL.position.set(HX + 0.6, 1.8, HZ - 19); scene.add(KL);
// ================= Figuren =================
const LF = { calm: faceTex({ skin: '#ecc8b0', hair: '#6a3a22', female: true }), worry: faceTex({ skin: '#ecc8b0', hair: '#6a3a22', female: true, fear: 0.45 }), fear: faceTex({ skin: '#ecc8b0', hair: '#6a3a22', female: true, fear: 0.95 }) };
const lena = person({ face: LF.calm, top: 0x2a6a7a, pants: 0x2a2a30, skinHex: 0xecc8b0, hairHex: 0x6a3a22, shoe: 0x5a3a2a, longHair: true });
box(0.36, 0.46, 0.2, M(null, 0x8a3a2a), 0, -0.12, -0.2, lena.chest);
const PHONE = box(0.07, 0.13, 0.015, BASIC(0xc8dcf0), 0, -0.36, 0.04, lena.R.el);
const mandl = person({ face: faceTex({ skin: '#c8b8a8', hair: '#8a8a88', lid: 0.4 }), top: 0x6a6a68, pants: 0x5a5a58, skinHex: 0xc8b8a8, hairHex: 0x8a8a88, shoe: 0x2a2a2a, hoodUp: true }); mandl.root.scale.setScalar(0.62);
{ box(0.12, 0.1, 0.04, M(null, 0x9a9a96), 0, -0.13, 0.1, mandl.head); const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.5, 0.95, 8, 1, true), M(null, 0x6a6a68, { side: THREE.DoubleSide })); robe.position.y = -0.4; mandl.hips.add(robe); }
const LANT = new THREE.Group(); mandl.L.el.add(LANT); LANT.position.set(0, -0.42, 0.05); box(0.12, 0.16, 0.12, M(null, 0x2a2a2a), 0, -0.12, 0, LANT); box(0.08, 0.1, 0.08, BASIC(0xffc060), 0, -0.12, 0, LANT);
const LANTL = new THREE.PointLight(0xffa850, 1.2, 6, 1.3); scene.add(LANTL);
// Der Wanderer mit roter Jacke unter den Sitzenden (verstecktes Detail)
const HIKER = person({ face: faceTex({ skin: '#b8b0a8', hair: '#3a3028', lid: 0.6 }), top: 0xb02a22, pants: 0x2a2a34, skinHex: 0xb8b0a8, hairHex: 0x3a3028, shoe: 0x4a4a4a }); sitPose(HIKER); HIKER.root.position.set(HX - 2.9, 0, HZ - 17 + 2 * 2.3); HIKER.root.rotation.y = -Math.PI / 2;
box(0.36, 0.44, 0.2, M(null, 0x2a3a6a), 0, -0.1, -0.2, HIKER.chest); box(0.5, 0.06, 0.36, M(null, 0xb8b4a8), 0, 0.2, 0, HIKER.chest); HIKER.head.rotation.x = 0.35;
const ALLP = [lena, mandl, HIKER, KAISER]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0xa8a0c8, 0x4a4a3a, 2.6); scene.add(hemi);
const sunL = new THREE.DirectionalLight(0xffb890, 0.9); sunL.position.set(80, 40, 120); scene.add(sunL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const SKY = (() => { const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#1a1838'); gr.addColorStop(0.55, '#5a4a7a'); gr.addColorStop(0.78, '#d88a6a'); gr.addColorStop(1, '#4a3a48'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  const s = new THREE.Mesh(new THREE.SphereGeometry(700, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })); scene.add(s); return s; })();
let FILL = 0.25, FLASHB = false, PHONEHUD = 0;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } if (FLK.visible) flakes(true); }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function snowState(on) { GSNOW.visible = on; LATSCH.forEach(l => l.visible = on); PATH.visible = !on; scene.fog.color.copy(on ? FOGW : FOGS); scene.fog.density = on ? 0.03 : 0.006; scene.background.copy(on ? FOGW : new THREE.Color(0x2a2438)); SKY.visible = !on; sunL.intensity = on ? 0 : 0.9; hemi.color.setHex(on ? 0xc8d0e0 : 0xa8a0c8); hemi.intensity = on ? 1.8 : 2.6; flakes(on); }
function doorState(t) { const m = TL.marks; const open = t > m.door && t < m.close + 4; DOORIN.visible = t > m.door; DOORSLAB.visible = true; DOORSLAB.position.x = t < m.door ? 0 : t < m.close ? 2.15 : lerp(2.15, 0, ease(clamp((t - m.close) / 4, 0, 1))); DOORL.intensity = open ? 1.6 : 0; }
function lenaAt(p, yaw, face, walk = 0) { const o = lena; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 5, walk ? 0.4 : 0); o.faceMat.map = face || LF.calm; PHONE.visible = false; }
function mandlAt(p, yaw) { const o = mandl; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); o.L.sh.rotation.x = -0.5; o.L.el.rotation.x = -0.4; LANTL.position.copy(W2(LANT, 0, -0.12, 0)); LANTL.intensity = 1.2; }
function tint(fb) { FLASHB = fb; }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); PHONEHUD = 0; FILL = 0.25; LANTL.intensity = 0; const m = TL.marks; snowState(TT > m.snow); doorState(TT);
  HIKER.root.visible = true; KAISER.root.visible = true; lenaAt(V(0.2, 0, WALLZ + 6), Math.PI, LF.worry); if (TT < m.snow) mandlAt(V(-0.9, 0, WALLZ + 2.2), 0.3); }
const reset = resetAll;
function legend() { tint(true); hemi.intensity = 3.4; lena.root.visible = false; mandl.root.visible = false; LANTL.intensity = 0; }
const SHOT = {
  flash(u, D) {               // Vorblende: Lena im Schnee, Fels schließt sich
    reset(); snowState(true); TT0 = 0; lenaAt(V(0.2, 0, WALLZ + 3.5), Math.PI * 0.95, LF.fear); DOORIN.visible = true; DOORSLAB.position.x = 1.0; DOORL.intensity = 1.2; faceCam(lena, 0.9, 0.6, 0.05, 44);
  },
  berg_weit(u, D) {           // Bei Berchtesgaden steht der Untersberg.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(lerp(12, 8, k), 2.5, WALLZ + lerp(46, 38, k)), V(0, 22, WALLZ), 58);
  },
  kaiser(u, D) {              // … dass in seinem Inneren Kaiser Karl schläft.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(HX + lerp(1.4, 0.8, k), 1.5, HZ - lerp(16.5, 18.2, k)), V(HX, 1.1, HZ - 20.6), 44);
  },
  zeit(u, D) {                // Und dass die Zeit im Berg anders läuft als draußen.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(HX - 6, 2.6, HZ - lerp(2, 6, k)), V(HX + 2, 0.9, HZ - 12), 50);
  },
  holzfaeller(u, D) {         // Holzfäller, die hineingerieten …
    reset(); legend(); DOORIN.visible = true; DOORSLAB.position.x = 2.15; DOORL.intensity = 1.6; look(V(3, 2, WALLZ + 9), V(0, 1.6, WALLZ), 46);
  },
  jahr(u, D) {                // Als sie herauskamen, war ein ganzes Jahr vergangen.
    reset(); legend(); snowState(true); tint(true); look(V(-4, 2.2, WALLZ + 14), V(0, 1.4, WALLZ), 48);
  },
  nie_zurueck(u, D) {         // Und manche kamen nie zurück.
    reset(); legend(); FILL = 0.2; look(V(HX - 1.4, 1.7, HZ - 7), V(HX - 4, 0.9, HZ - 12), 44);
  },
  lena_steig(u, D) {          // Lena wollte vor dem Dunkelwerden noch auf den Gipfel.
    reset(); lenaAt(V(0.1, 0, WALLZ + 22 - u * 1.2), Math.PI, LF.calm, u); mandl.root.visible = false; LANTL.intensity = 0; look(V(2.8, 2.2, WALLZ + 17 - u * 1.2), V(0, 1.4, WALLZ + 22 - u * 1.2), 48);
  },
  weg_leer(u, D) {            // Der Weg war leer.
    reset(); lena.root.visible = false; look(V(0.4, 1.6, WALLZ + 20), V(0, 1.0, WALLZ + 2), 46);
  },
  mandl_oben(u, D) {          // Nur weiter oben, zwischen den Latschen, stand ein kleiner grauer Mann mit einer Laterne.
    reset(); lenaAt(V(0.1, 0, WALLZ + 14), Math.PI, LF.worry); const k = ease(u / (D + 1)); look(V(0.5, 1.5, WALLZ + 11), V(-0.9, 0.7, WALLZ + 2.2), lerp(44, 28, k));
  },
  lena_blick(u, D) {          // Bevor Lena ihm folgt:
    reset(); lenaAt(V(0.1, 0, WALLZ + 6), Math.PI, LF.worry); faceCam(lena, 1.0, 0.4, 0.04, 44);
  },
  lena_cta(u, D) {            // Folg Mystery Lost.
    reset(); faceCam(lena, lerp(0.85, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  mandl_sieht(u, D) {         // Und er sah sie an.
    reset(); lena.root.visible = false; FILL = 0.3; mandl.head.rotation.y = 0.2; faceCam(mandl, lerp(1.6, 1.1, ease(u / (D + 1))), 0.0, 0.0, 34);
  },
  mandl_nah(u, D) {           // Denn wer diesem Mann in den Berg folgt …
    reset(); FILL = 0.35; faceCam(mandl, lerp(0.9, 0.6, ease(u / (D + 1))), 0.2, 0.0, 40);
  },
  lena_fragt(u, D) {          // „Entschuldigung? Wo geht's denn hier zum Gipfel?“
    reset(); faceCam(lena, 0.8, -0.35, 0.03, 42);
  },
  zeigt(u, D) {               // Der Mann zeigte nicht zum Gipfel. Er zeigte auf den Fels.
    reset(); mandl.R.sh.rotation.x = -1.6 * ease(clamp(u / 1.2, 0, 1)); FILL = 0.3; look(V(1.6, 1.0, WALLZ + 4.5), V(-0.6, 0.8, WALLZ + 1), 46);
  },
  tuer(u, D) {                // Und dort, wo eben noch Stein war, stand eine Tür offen.
    reset(); mandl.R.sh.rotation.x = -1.6; look(V(0.6, 1.6, WALLZ + 6.5), V(0, 1.5, WALLZ), 44);
  },
  kerzen(u, D) {              // Drinnen brannten Kerzen. Hunderte.
    reset(); lena.root.visible = false; mandl.root.visible = false; LANTL.intensity = 0; const k = ease(u / (D + 1)); look(V(HX, 1.7, HZ + lerp(5, 2, k)), V(HX, 1.2, HZ - 12), 50);
  },
  halle(u, D) {               // Lena ging nur ein paar Schritte hinein. Eine Halle. Lange Tische.
    reset(); lenaAt(V(HX + 0.2, 0, HZ + 1.5 - Math.min(u, 2) * 0.6), Math.PI, LF.worry, Math.min(u, 2)); mandl.root.visible = false; LANTL.intensity = 0; look(V(HX - 1.6, 1.9, HZ - 6.5), V(HX + 0.2, 1.3, HZ + 0.5), 48);
  },
  sitzende(u, D) {            // Und überall saßen Männer in alten Rüstungen. Reglos. (Detail: einer trägt eine rote Wanderjacke)
    reset(); lena.root.visible = false; mandl.root.visible = false; LANTL.intensity = 0; const k = ease(u / (D + 1)); look(V(HX - lerp(0.4, 0.9, k), 1.5, HZ - 4.5), V(HX - 4, 0.9, HZ - 13), 46);
  },
  staub(u, D) {               // Mit Staub auf den Schultern.
    reset(); lena.root.visible = false; mandl.root.visible = false; LANTL.intensity = 0; const g = SEATED[3]; const p = W2(g, 0, 1.1, 0); look(p.clone().add(V(2.4, 0.8, 1.9)), p, 44);
  },
  mandl_spricht(u, D) {       // „Du darfst nichts mitnehmen. Und du darfst nicht bleiben.“
    reset(); lena.root.visible = false; mandlAt(V(HX + 0.6, 0, HZ - 0.2), Math.PI * 0.9); FILL = 0.3; faceCam(mandl, 0.75, 0.2, 0.0, 40);
  },
  umdrehen(u, D) {            // Lena drehte sich um. Die Tür war noch da.
    reset(); lenaAt(V(HX, 0, HZ - 0.5), lerp(Math.PI, 0, ease(clamp(u / 1.2, 0, 1))), LF.fear); mandl.root.visible = false; LANTL.intensity = 0; look(V(HX - 0.8, 1.6, HZ - 3.4), V(HX, 1.5, HZ + 4), 48);
  },
  rennt(u, D) {               // Sie lief hinaus, so schnell sie konnte.
    reset(); snowState(false); lenaAt(V(0, 0, WALLZ + 0.6 + u * 2.6), 0, LF.fear, u * 1.6); mandl.root.visible = false; LANTL.intensity = 0; DOORIN.visible = true; DOORSLAB.position.x = 2.15; DOORL.intensity = 1.6;
    look(V(1.8, 1.8, WALLZ + 9), V(0, 1.2, WALLZ + 0.6 + u * 2.6), 48);
  },
  schnee(u, D) {              // Draußen lag Schnee. Überall. Kniehoch.
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); const k = ease(u / (D + 1)); look(V(lerp(-3, -6, k), lerp(2, 5, k), WALLZ + 14), V(0, 0.8, WALLZ + 4), 50);
  },
  lena_schnee(u, D) {         // „Das kann nicht sein. Es war doch Sommer.“
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); faceCam(lena, 0.8, 0.3, 0.03, 42);
  },
  handy(u, D) {               // Ihr Handy fand wieder Netz. Siebenunddreißig verpasste Anrufe.
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); PHONEHUD = 1; const h = W2(lena.R.el, 0, -0.36, 0.04); look(h.clone().add(V(0.15, 0.3, 0.3)), h, 36);
  },
  datum(u, D) {               // Der letzte kam von ihrer eigenen Nummer.
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); PHONEHUD = 2; const h = W2(lena.R.el, 0, -0.36, 0.04); look(h.clone().add(V(0.1, 0.22, 0.22)), h, 34);
  },
  fels_zu(u, D) {             // Hinter ihr schloss sich der Fels.
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); look(V(1.4, 1.2, WALLZ + 8.5), V(0, 1.5, WALLZ), 46);
  },
  klopfen(u, D) {             // Und von innen klopfte es.
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); faceCam(lena, lerp(0.8, 0.55, ease(u / (D + 1))), 0.1, 0.02, 40);
  },
  berg_dunkel(u, D) {         // … kommt nicht in derselben Zeit wieder heraus.
    reset(); lena.root.visible = false; const k = ease(u / (D + 1)); look(V(lerp(-1.2, -0.6, k), 1.6, WALLZ + lerp(5, 3.5, k)), V(0, 1.6, WALLZ), 42);
  },
  mandl_augen(u, D) {         // „Und du darfst nicht bleiben.“
    reset(); lena.root.visible = false; mandlAt(V(HX + 0.6, 0, HZ - 0.2), Math.PI * 0.9); FILL = 0.3; faceCam(mandl, lerp(0.55, 0.42, ease(u / (D + 1))), 0.05, 0.0, 38);
  },
  fels_nah(u, D) {            // Und wer hat da angerufen?
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); look(V(0.3, 1.5, WALLZ + 2.2), V(0, 1.5, WALLZ), 44);
  },
  ende2(u, D) {               // Schreib deine Theorie …
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), Math.PI, LF.fear); const k = ease(u / (D + 2)); look(V(lerp(-2, -4, k), lerp(2.5, 4, k), WALLZ + lerp(10, 14, k)), V(0, 1.2, WALLZ + 4), 46);
  },
  ende(u, D) {                // Wie lange war Lena wirklich im Berg?
    reset(); lenaAt(V(0, -0.35, WALLZ + 5), 0, LF.fear); const k = ease(u / (D + 2)); look(V(lerp(3, 6, k), lerp(3, 8, k), WALLZ + lerp(12, 20, k)), V(0, 1, WALLZ + 2), 48);
  },
};
let TT0 = 0;
window.HUDDRAW = (t) => {
  if (FLASHB) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (PHONEHUD) { ctx.save(); const w = W * 0.62, h = H * 0.3, x = (W - w) / 2, y = H * 0.2; ctx.fillStyle = 'rgba(10,14,20,0.92)'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(200,210,230,0.6)'; ctx.lineWidth = W / 300; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#e8eef6'; ctx.textAlign = 'center'; ctx.font = `bold ${Math.round(W / 16)}px sans-serif`; ctx.fillText('37', W / 2, y + h * 0.3); ctx.font = `${Math.round(W / 30)}px sans-serif`; ctx.fillText('verpasste Anrufe', W / 2, y + h * 0.43);
    if (PHONEHUD === 2) { ctx.fillStyle = '#9aa4b4'; ctx.font = `${Math.round(W / 34)}px sans-serif`; ctx.fillText('Letzter Anruf:', W / 2, y + h * 0.6); ctx.fillStyle = '#ffd27a'; ctx.font = `bold ${Math.round(W / 22)}px sans-serif`; ctx.fillText('Lena (ich)', W / 2, y + h * 0.75); } ctx.restore(); }
};

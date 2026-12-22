// ================= Der Blautopf: Blaubeuren, Quelltopf in der Dämmerung, Höhle unter Wasser, Ufer am Morgen =================
scene.fog = new THREE.FogExp2(0x8a9cb0, 0.02); scene.background = new THREE.Color(0x8a9cb0);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  grass: ptex(16, 16, () => { const v = 50 + n() * 30; return [v * 0.6, v * 0.9, v * 0.5]; }),
  stone: ptex(32, 32, (x, y) => { const v = 120 + n() * 30 + ((x % 8 === 0 || y % 6 === 0) ? -30 : 0); return [v, v * 0.97, v * 0.9]; }),
  rock: ptex(32, 32, () => { const v = 80 + n() * 40; return [v * 0.85, v * 0.9, v * 0.95]; }),
  blue: ptex(32, 32, () => { const v = n() * 20; return [10 + v * 0.3, 70 + v, 150 + v * 2]; }),
  plaster: ptex(16, 16, () => { const v = 200 + n() * 25; return [v, v * 0.95, v * 0.86]; }),
  beam: ptex(16, 16, () => { const v = 60 + n() * 20; return [v * 0.8, v * 0.55, v * 0.35]; }),
  suit: ptex(16, 16, () => { const v = 20 + n() * 12; return [v, v, v * 1.1]; }),
};
// ---------- Oben: Quelltopf ----------
const GR = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), M(RW(TX.grass, 40, 40), 0x9ab088)); GR.rotation.x = -Math.PI / 2; scene.add(GR);
const POND = new THREE.Mesh(new THREE.CircleGeometry(8, 24), new THREE.MeshBasicMaterial({ map: RW(TX.blue, 4, 4), color: 0xffffff })); POND.rotation.x = -Math.PI / 2; POND.position.y = 0.02; scene.add(POND);
const POND2 = new THREE.Mesh(new THREE.CircleGeometry(4, 20), new THREE.MeshBasicMaterial({ color: 0x0a2a6a, transparent: true, opacity: 0.7 })); POND2.rotation.x = -Math.PI / 2; POND2.position.y = 0.025; scene.add(POND2);
{ const rim = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.3, 4, 32), M(RW(TX.stone, 8, 1), 0xb0aca0)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.05; scene.add(rim); }
// Hammerschmiede (Fachwerk) und Kirchturm
{ const pl = M(RW(TX.plaster, 3, 2), 0xf0e8d8), bm = M(RW(TX.beam), 0x6a4a30);
  box(8, 5, 5, pl, -6, 2.5, -14); for (let i = 0; i < 6; i++) box(0.2, 5, 0.1, bm, -9.6 + i * 1.45, 2.5, -11.45); box(8, 0.2, 0.1, bm, -6, 2.5, -11.45);
  const r = new THREE.Mesh(new THREE.ConeGeometry(5.8, 3, 4), M(null, 0x8a3a2a)); r.position.set(-6, 6.5, -14); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.7); scene.add(r);
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.4, 12), M(RW(TX.beam, 2, 1), 0x5a3a20)); wheel.rotation.z = Math.PI / 2; wheel.position.set(-1.8, 1.6, -12); scene.add(wheel);
  box(2.6, 12, 2.6, pl, 7, 6, -22); const sp = new THREE.Mesh(new THREE.ConeGeometry(1.9, 5, 4), M(null, 0x4a4a52)); sp.position.set(7, 14.5, -22); sp.rotation.y = Math.PI / 4; scene.add(sp); }
for (const [x, z] of [[-12, -4], [12, -8], [-14, 8], [13, 6], [3, -16], [-3, 14], [17, 19], [-10, -20]]) { box(0.4, 4, 0.4, M(null, 0x4a3a2a), x, 2, z); const c = new THREE.Mesh(new THREE.SphereGeometry(2.3, 7, 5), M(null, 0x3a6a3a)); c.position.set(x, 5, z); scene.add(c); }
// Ausrüstung am Ufer: Funkgerät-Kiste, Leinenrolle, Leine ins Wasser
const SPOT = V(4, 0, 7.6);
box(0.6, 0.4, 0.4, M(null, 0xd0a020), SPOT.x + 1.2, 0.2, SPOT.z + 0.8);
const REEL = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.2, 10), M(null, 0xc04020)); REEL.rotation.x = Math.PI / 2; REEL.position.set(SPOT.x + 0.6, 0.25, SPOT.z + 0.6); scene.add(REEL);
const LINEM = M(null, 0xe8e030);
function lineBetween(mesh, a, b) { const d = b.clone().sub(a); mesh.position.copy(a).addScaledVector(d, 0.5); mesh.scale.set(1, d.length(), 1); mesh.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }
const LINE = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1, 0.015), LINEM); scene.add(LINE);
const KNOT = box(0.07, 0.05, 0.07, LINEM, 0, 0, 0); KNOT.visible = false;
const LINE2 = new THREE.Mesh(new THREE.BoxGeometry(0.015, 1, 0.015), LINEM); scene.add(LINE2);
// ---------- Unter Wasser (x=200): Höhlenschlot ----------
const UX = 200;
{ const rk = M(RW(TX.rock, 4, 4), 0x9aa8b8);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), rk); fl.rotation.x = -Math.PI / 2; fl.position.set(UX, -30, 0); scene.add(fl);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; const r = 5 + rnd() * 1.5; const h = 4 + rnd() * 6; const b = box(2.5 + rnd() * 2, h, 2 + rnd(), rk, UX + Math.cos(a) * r, -30 + h / 2 + rnd() * 24, Math.sin(a) * r); b.rotation.y = -a + rnd(); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; box(3, 30, 1.5, rk, UX + Math.cos(a) * 6.5, -15, Math.sin(a) * 6.5).rotation.y = -a + Math.PI / 2; }
  for (let i = 0; i < 12; i++) box(0.6 + rnd(), 0.4 + rnd() * 0.5, 0.6 + rnd(), rk, UX - 3 + rnd() * 6, -29.8, -3 + rnd() * 6); }
// versteckt: das Klötzle Blei – altes Bleilot an einer Schnur auf dem Grund
const BLEI = new THREE.Group(); scene.add(BLEI); BLEI.position.set(UX + 1.1, -29.9, -0.6);
{ const pb = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 6), M(null, 0x8a8e94)); pb.rotation.x = Math.PI; pb.position.y = 0.1; BLEI.add(pb); box(0.13, 0.05, 0.13, M(null, 0x7a7e84), 0, 0.22, 0, BLEI);
  const s = box(0.012, 0.012, 0.9, M(null, 0xc8b890), 0, 0.03, 0.45, BLEI); s.rotation.y = 0.4; }
const PARTS = []; for (let i = 0; i < 40; i++) { const p = box(0.03, 0.03, 0.03, BASIC(0xa0c0d8), UX - 5 + rnd() * 10, -30 + rnd() * 28, -5 + rnd() * 10); PARTS.push(p); }
const BUBS = []; for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 5, 4), new THREE.MeshBasicMaterial({ color: 0xd8f0ff, transparent: true, opacity: 0.7 })); scene.add(b); BUBS.push(b); }
const TORCH = new THREE.SpotLight(0xe8f4ff, 0, 14, 0.42, 0.5, 1.1); scene.add(TORCH); const TT0 = new THREE.Object3D(); scene.add(TT0); TORCH.target = TT0;
// ================= Figuren =================
const SF = { calm: faceTex({ skin: '#e8c0a0', hair: '#3a2418', female: true }), fear: faceTex({ skin: '#e8c0a0', hair: '#3a2418', female: true, fear: 1 }), blank: faceTex({ skin: '#d8b8a0', hair: '#3a2418', female: true, creepy: true }) };
const san = person({ face: SF.calm, top: 0x16161c, pants: 0x16161c, skinHex: 0xe8c0a0, hairHex: 0x3a2418, shoe: 0x101010, bun: true });
const TANK = box(0.2, 0.55, 0.18, M(null, 0xd8d020), 0, 0.05, -0.17, san.chest);
const MASK = box(0.24, 0.12, 0.06, new THREE.MeshLambertMaterial({ color: 0x223344, transparent: true, opacity: 0.75 }), 0, 0.05, 0.13, san.head);
const FINS = [san.LL.sh, san.RL.sh].map(sh => box(0.14, 0.02, 0.35, M(null, 0x1a1a1a), 0, -0.48, 0.12, sh));
const tom = person({ face: faceTex({ skin: '#e0b898', hair: '#6a4a2a' }), top: 0xc84a20, pants: 0x2a3040, skinHex: 0xe0b898, hairHex: 0x6a4a2a, shoe: 0x2a2a2a, cap: 0x2a4a6a });
const RADIO = box(0.07, 0.16, 0.04, M(null, 0x1a1a1a), 0, -0.32, 0.06, tom.R.el); box(0.012, 0.1, 0.012, M(null, 0x111111), 0.02, -0.2, 0.06, tom.R.el);
const LF = { flat: faceTex({ skin: '#c8d8dc', hair: '#e0e0d0', female: true, creepy: true }), eyes: faceTex({ skin: '#c0d4d8', hair: '#e0e0d0', female: true, creepy: true, fear: 0.2 }) };
const lau = person({ face: LF.flat, top: 0xb8ccd4, pants: 0xb8ccd4, skinHex: 0xc8d8dc, hairHex: 0xe0e0d0, shoe: 0xc8d8dc, longHair: true, female: true });
{ const g = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.36, 1.0, 8), M(null, 0xa8c0c8)); g.position.y = -0.5; lau.hips.add(g); }
const HAIR = []; for (let i = 0; i < 9; i++) { const h = box(0.04, 0.9, 0.02, M(null, 0xe8e8d8), 0, 0, 0); h.geometry.translate(0, -0.45, 0); lau.head.add(h); h.position.set(-0.14 + (i % 5) * 0.07, 0.08, -0.08 - Math.floor(i / 5) * 0.04); HAIR.push(h); }
const ALLP = [san, tom, lau]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0xd8e4f0, 0x5a6a50, 1.4); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffd8b0, 0.9); sun.position.set(-20, 15, 20); scene.add(sun);
const fill = new THREE.PointLight(0xf0f4ff, 0, 4, 1.4); scene.add(fill);
let FILL = 0.3, SEPIA = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.visible = true; o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); }
function under() { hemi.intensity = 0.35; hemi.color.setHex(0x4a7ab0); sun.intensity = 0; scene.fog.color.setHex(0x06203a); scene.fog.density = 0.13; scene.background.copy(scene.fog.color); PARTS.forEach(p => p.visible = true); FILL = 0.15; }
const SD = V(UX, -22, 0); const SM = V(SPOT.x + 0.3, 0, SPOT.z + 0.7);   // Sandra im Schlot
function diver(p = SD, face = SF.calm, kick = 1) { pAt(san, p, Math.PI * 0.15); san.root.rotation.x = 0.35; MASK.visible = TANK.visible = true; FINS.forEach(f => f.visible = true); san.faceMat.map = face;
  san.LL.th.rotation.x = 0.25 * Math.sin(TT * 3) * kick; san.RL.th.rotation.x = -0.25 * Math.sin(TT * 3) * kick; san.R.sh.rotation.x = -1.6; san.L.sh.rotation.x = -0.3;
  const hp = W2(san.R.el, 0, -0.3, 0.1); TORCH.intensity = 4; TORCH.position.copy(hp); TT0.position.copy(hp).add(V(0.3, -3, 2.2));
  BUBS.forEach((b, i) => { b.visible = true; const ph = (TT * 0.6 + i * 0.1) % 1; const h = headW(san); b.position.set(h.x + Math.sin(i * 3) * 0.08, h.y + 0.35 + ph * 2.5, h.z + Math.cos(i * 2) * 0.08); }); }
function lauAt(p, face) { pAt(lau, p, Math.PI * 1.1); lau.faceMat.map = face || LF.flat; lau.root.rotation.x = -0.15; lau.L.sh.rotation.z = 0.3 + 0.1 * Math.sin(TT); lau.R.sh.rotation.z = -0.3 - 0.1 * Math.sin(TT * 1.1);
  HAIR.forEach((h, i) => { h.rotation.x = 0.9 + 0.25 * Math.sin(TT * 0.8 + i); h.rotation.z = (i % 5 - 2) * 0.25 + 0.2 * Math.sin(TT * 0.6 + i * 1.7); }); }
function tomAt(face) { pAt(tom, V(SPOT.x + 1.0, 0, SPOT.z + 1.2), Math.PI * 1.1); tom.R.sh.rotation.x = -1.9; tom.R.el.rotation.x = -0.6; tom.head.rotation.x = 0.2; if (face) tom.faceMat.map = face; }
function reset() { for (const p of ALLP) p.root.visible = false; SEPIA = false; FILL = 0.3; hemi.intensity = 1.4; hemi.color.setHex(0xd8e4f0); sun.intensity = 0.9; TORCH.intensity = 0;
  scene.fog.color.setHex(0x8a9cb0); scene.fog.density = 0.02; scene.background.copy(scene.fog.color); PARTS.forEach(p => p.visible = false); BUBS.forEach(b => b.visible = false); LINE.visible = LINE2.visible = false; KNOT.visible = false; MASK.visible = TANK.visible = true; FINS.forEach(f => f.visible = true); }
const TOMF = { calm: faceTex({ skin: '#e0b898', hair: '#6a4a2a' }), fear: faceTex({ skin: '#e0b898', hair: '#6a4a2a', fear: 0.9 }) };
function shoreLine(slack = 0.3) { LINE.visible = true; LINE2.visible = true; const a = REEL.position.clone(), m = V(SPOT.x - 0.6, 0.03 + 0, SPOT.z - 0.6 - slack), b = V(SPOT.x - 2.6, 0.03, SPOT.z - 2.8); lineBetween(LINE, a, m); lineBetween(LINE2, m, b); }
function legend() { SEPIA = true; }
const SHOT = {
  flash(u, D) {               // Vorblende: Gesicht der schönen Lau im Dunkelblau, ohne Luftblasen
    reset(); under(); lauAt(V(UX, -24, -1.5), LF.eyes); hemi.intensity = 0.6; faceCam(lau, 0.75, 0, 0, 40);
  },
  topf_weit(u, D) {           // In Blaubeuren liegt eine Quelle, so blau wie Tinte.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(9, 6, k), 4.5, 15), V(-1, 0.5, -4), 50);
  },
  topf_nah(u, D) {            // Der Blautopf.
    reset(); look(V(2, 6, 6), V(0, 0, -1), 56);
  },
  tiefe(u, D) {               // Niemand weiß genau, wie tief er wirklich ist.
    reset(); const k = ease(u / (D + 1)); look(V(0.5, lerp(6, 3.5, k), 1.5), V(0, 0, 0), 60);
  },
  legende(u, D) {             // Die Sage erzählt von der schönen Lau.
    reset(); under(); legend(); lauAt(V(UX, -24, -1.5)); hemi.intensity = 0.8; const k = ease(u / (D + 1)); look(V(UX + 0.5, -23.2, lerp(3.5, 2.5, k)), V(UX, -23.4, -1.5), 46);
  },
  lau_haare(u, D) {           // Eine Wasserfrau mit langen Haaren,
    reset(); under(); legend(); lauAt(V(UX, -24, -1.5)); hemi.intensity = 0.8; const h = headW(lau); look(h.clone().add(V(-0.9, 0.3, -0.8)), h.clone().add(V(0, -0.3, 0)), 44);
  },
  lau_unten(u, D) {           // die tief unten im Blautopf wohnt.
    reset(); under(); legend(); lauAt(V(UX + 0.5, -29, -1.5)); hemi.intensity = 0.8; look(V(UX - 1, -22, 3), V(UX + 0.5, -28.5, -1.5), 50);
  },
  lau_ernst(u, D) {           // Sie konnte nie lachen.
    reset(); under(); legend(); lauAt(V(UX, -24, -1.5)); hemi.intensity = 0.8; faceCam(lau, lerp(0.95, 0.7, ease(u / (D + 1))), 0.1, 0, 40);
  },
  lau_fern(u, D) {            // Und wer ihr zu nahe kam, kehrte nicht zurück.
    reset(); under(); legend(); lauAt(V(UX, -24 - u * 0.4, -1.5 - u * 0.5)); hemi.intensity = 0.8; look(V(UX + 0.3, -23, 3), V(UX, -24, -1.5), 46);
  },
  sandra_ufer(u, D) {         // Sandra war Höhlentaucherin.
    reset(); pAt(san, V(SPOT.x, 0, SPOT.z), Math.PI * 1.15); MASK.visible = false; san.faceMat.map = SF.calm; san.R.sh.rotation.x = -0.5; faceCam(san, lerp(1.2, 0.9, ease(u / (D + 1))), 0.3, 0, 42);
  },
  tom_funk(u, D) {            // Ihr Kollege Tom blieb oben am Funk.
    reset(); tomAt(TOMF.calm); shoreLine(); look(V(SPOT.x + 2.6, 1.4, SPOT.z - 0.8), V(SPOT.x + 1.0, 1.1, SPOT.z + 1.2), 46);
  },
  abtauchen(u, D) {           // Zwanzig Meter. Dreißig Meter.
    reset(); under(); diver(V(UX, lerp(-14, -22, ease(clamp(u / D, 0, 1))), 0)); look(V(UX + 1.5, -12 - u * 2.2, 2.5), headW(san), 50);
  },
  leine_spannt(u, D) {        // Dann spannte sich plötzlich ihre Leine.
    reset(); under(); diver(); LINE.visible = true; const a = W2(san.hips, 0, 0, 0); const tension = ease(clamp(u / 0.6, 0, 1)); lineBetween(LINE, a, a.clone().add(V(0.3, -3 - tension * 0.2, -0.6)));
    look(a.clone().add(V(0.9, 0.1, 0.9)), a.clone().add(V(0.1, -0.6, -0.2)), 46);
  },
  sandra_blick(u, D) {        // Bevor Sandra tiefer taucht:
    reset(); under(); diver(SD, SF.fear, 0.3); faceCam(san, 0.75, 0.2, 0, 42);
  },
  sandra_cta(u, D) {          // Folg Mystery Lost.
    reset(); under(); diver(SD, SF.fear, 0.3); faceCam(san, lerp(0.8, 0.62, ease(u / (D + 1))), 0, 0, 42);
  },
  leine_locker(u, D) {        // Denn Tom hatte die Leine gar nicht in der Hand.
    reset(); tomAt(TOMF.calm); tom.R.sh.rotation.x = -0.2; shoreLine(0.6); look(V(SPOT.x + 0.2, 1.2, SPOT.z + 2.2), V(SPOT.x + 0.4, 0.2, SPOT.z + 0.2), 46);
  },
  sandra_funk(u, D) {         // „Tom? Ziehst du an meiner Leine?“
    reset(); under(); diver(SD, SF.fear, 0.3); const h = headW(san); look(h.clone().add(V(0.7, 0.25, 0.5)), h, 44);
  },
  tom_antwort(u, D) {         // „Nein.“
    reset(); tomAt(TOMF.calm); faceCam(tom, 0.85, 0.3, 0, 42);
  },
  leine_oben(u, D) {          // „Die Leine liegt hier neben mir. Locker.“
    reset(); tomAt(TOMF.fear); shoreLine(0.6); tom.head.rotation.x = 0.5; look(V(SPOT.x + 2.4, 2.2, SPOT.z + 2.2), V(SPOT.x - 0.2, 0, SPOT.z - 0.4), 50);
  },
  lampe(u, D) {               // Sandra leuchtete in die Tiefe. (Detail: Bleilot auf dem Grund)
    reset(); under(); diver(V(UX, -26.5, 0.5), SF.fear, 0.3); TT0.position.set(UX + 1.1, -29.9, -0.4); TORCH.intensity = 6; hemi.intensity = 0.5;
    const k = ease(u / (D + 1)); look(V(UX - 0.4, lerp(-27.2, -28.0, k), 1.6), V(UX + 1.0, -29.85, -0.5), 46);
  },
  haare(u, D) {               // Am Ende der Leine trieben lange, blasse Haare.
    reset(); under(); diver(V(UX, -26.5, 0.5), SF.fear, 0.3); lauAt(V(UX + 0.4, -29.2, -1.6)); TORCH.intensity = 6; TT0.position.set(UX + 0.4, -28, -1.6); LINE.visible = true; lineBetween(LINE, W2(san.hips, 0, 0, 0), headW(lau).add(V(0, 0.3, 0)));
    look(V(UX - 0.6, -26.8, 1.2), headW(lau).add(V(0, 0.3, 0)), 44);
  },
  gesicht(u, D) {             // Und darunter ein Gesicht. Eine Frau.
    reset(); under(); lauAt(V(UX + 0.4, -29.2, -1.6), LF.eyes); hemi.intensity = 0.7; TORCH.intensity = 5; TORCH.position.copy(headW(lau).add(V(0, 1.5, 1.5))); TT0.position.copy(headW(lau)); faceCam(lau, lerp(0.95, 0.68, ease(u / (D + 1))), 0, 0.05, 40);
  },
  keine_blasen(u, D) {        // Ohne eine einzige Luftblase.
    reset(); under(); diver(V(UX - 0.4, -28.2, -0.1), SF.fear, 0); lauAt(V(UX + 0.4, -29.2, -1.6), LF.eyes); hemi.intensity = 0.7; TORCH.intensity = 5; TT0.position.copy(headW(lau));
    look(V(UX - 1.8, -27.6, 1.8), V(UX, -28.4, -0.9), 52);
  },
  panik(u, D) {               // „Tom!“
    reset(); under(); diver(V(UX - 0.4, -28.2, -0.1), SF.fear, 2); faceCam(san, 0.7, 0.3, 0, 42);
  },
  panik2(u, D) {              // „Zieh mich hoch! Sofort!“
    reset(); under(); diver(V(UX - 0.4, -28.2 + u * 0.4, -0.1), SF.fear, 2); look(V(UX + 0.5, -29.3, 1.4), headW(san), 52);
  },
  tom_zieht(u, D) {           // Tom zog und zog.
    reset(); tomAt(TOMF.fear); tom.R.sh.rotation.x = -1.2 - 0.3 * Math.sin(u * 6); tom.L.sh.rotation.x = -1.2 - 0.3 * Math.sin(u * 6 + 1); tom.chest.rotation.x = -0.2; shoreLine(0); look(V(SPOT.x + 3.6, 1.5, SPOT.z - 0.2), V(SPOT.x + 1.0, 0.9, SPOT.z + 1.2), 48);
  },
  leine_leer(u, D) {          // Doch die Leine kam leer zurück.
    reset(); LINE.visible = true; const e = V(SPOT.x - 1.2 + u * 0.4, 0.05, SPOT.z - 1.6 + u * 0.4); lineBetween(LINE, REEL.position.clone(), e); look(V(SPOT.x - 0.2, 1.0, SPOT.z + 0.2), e, 44);
  },
  knoten(u, D) {              // Am Ende ein Knoten, den keiner von beiden kannte.
    reset(); LINE.visible = true; const e = V(SPOT.x - 0.8, 0.05, SPOT.z - 1.2); lineBetween(LINE, REEL.position.clone(), e); KNOT.visible = true; KNOT.position.copy(e);
    look(e.clone().add(V(0.45, 0.5, 0.55)), e, 40);
  },
  funkgeraet(u, D) {          // Und aus dem Funkgerät kam ein Geräusch.
    reset(); tomAt(TOMF.fear); const r = W2(tom.R.el, 0, -0.32, 0.06); look(r.clone().add(V(0.35, 0.1, -0.3)), r, 40);
  },
  lachen(u, D) {              // Ein Lachen. Unter Wasser.
    reset(); under(); hemi.intensity = 0.4; const k = ease(u / (D + 1)); look(V(UX, lerp(-20, -24, k), 0.2), V(UX + 0.4, -29.5, -1.6), 56);
  },
  morgen(u, D) {              // Am nächsten Morgen saß Sandra am Ufer.
    reset(); hemi.intensity = 1.7; sun.intensity = 1.2; pAt(san, SM, Math.PI * 1.2); sitPose(san); MASK.visible = TANK.visible = false; FINS.forEach(f => f.visible = false); san.faceMat.map = SF.blank;
    const k = ease(u / (D + 1)); look(V(lerp(9, 7.5, k), 2.4, lerp(13, 11.5, k)), SM.clone().add(V(0, 0.5, 0)), 48);
  },
  sandra_nass(u, D) {         // Nass, unverletzt, mit leerem Blick.
    reset(); hemi.intensity = 1.7; sun.intensity = 1.2; pAt(san, SM, Math.PI * 1.2); sitPose(san); MASK.visible = TANK.visible = false; FINS.forEach(f => f.visible = false); san.faceMat.map = SF.blank;
    BUBS.forEach((b, i) => { b.visible = i < 5; const ph = (TT * 0.8 + i * 0.2) % 1; const h = W2(san.hips, 0.1 * (i - 2), 0.4 - ph * 0.8, 0.15); b.position.copy(h); b.scale.setScalar(0.6); }); faceCam(san, 1.5, 0.6, -0.35, 46, -0.35);
  },
  sandra_leer(u, D) {         // Sie weiß nicht, wie sie hochkam.
    reset(); hemi.intensity = 1.7; sun.intensity = 1.2; pAt(san, SM, Math.PI * 1.2); sitPose(san); MASK.visible = TANK.visible = false; FINS.forEach(f => f.visible = false); san.faceMat.map = SF.blank; faceCam(san, 0.8, 0.25, 0, 42);
  },
  nie_lachen(u, D) {          // Und seit diesem Tag
    reset(); hemi.intensity = 1.7; sun.intensity = 1.2; pAt(san, SM, Math.PI * 1.2); sitPose(san); MASK.visible = TANK.visible = false; FINS.forEach(f => f.visible = false); san.faceMat.map = SF.blank; faceCam(san, lerp(0.9, 0.62, ease(u / (D + 1))), 0, 0, 40);
  },
  nie2(u, D) {                // hat Sandra nie wieder gelacht.
    reset(); hemi.intensity = 1.7; sun.intensity = 1.2; pAt(san, SM, Math.PI * 1.2); sitPose(san); MASK.visible = TANK.visible = false; FINS.forEach(f => f.visible = false); san.faceMat.map = SF.blank;
    look(V(SPOT.x - 3.0, 1.6, SPOT.z - 1.0), SM.clone().add(V(0, 0.5, 0)), 46);
  },
  ende(u, D) {                // Hat die schöne Lau Sandra gerettet?
    reset(); const k = ease(u / (D + 1)); look(V(0.4, lerp(3, 4.5, k), 2.5), V(0, 0, -0.5), 58);
  },
  ende2(u, D) {               // Oder hat sie ihr das Lachen gestohlen?
    reset(); under(); lauAt(V(UX, -24, -1.5), LF.eyes); hemi.intensity = 0.6; faceCam(lau, lerp(1.4, 1.0, ease(u / (D + 1))), 0, 0, 42);
  },
  ende3(u, D) {               // Schreib A oder B in die Kommentare.
    reset(); hemi.intensity = 1.7; pAt(san, SM, Math.PI * 1.2); sitPose(san); MASK.visible = TANK.visible = false; FINS.forEach(f => f.visible = false); san.faceMat.map = SF.blank; faceCam(san, 1.1, -0.3, 0, 42);
  },
  ende4(u, D) {               // Die Mehrheit entscheidet Teil zwei.
    reset(); const k = ease(u / (D + 2)); look(V(0, lerp(2.5, 1.2, k), 0.8), V(0, -3, -1.5), 60);
  },
};
window.HUDDRAW = (t) => {
  if (SEPIA) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,190,150,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

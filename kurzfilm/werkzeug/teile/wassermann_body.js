// ================= Der Wassermann der Saale: Halle, Saaleufer unter Burg Giebichenstein bei Nacht, Haustür am Morgen, Legende unter Wasser =================
scene.fog = new THREE.FogExp2(0x161c26, 0.03); scene.background = new THREE.Color(0x161c26);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  stone: ptex(32, 32, (x, y) => { const v = 80 + n() * 30 + ((x % 8 === 0 || y % 6 === 0) ? -30 : 0); return [v * 0.9, v * 0.88, v * 0.82]; }),
  rock: ptex(32, 32, () => { const v = 70 + n() * 35; return [v * 0.95, v * 0.85, v * 0.75]; }),
  water: ptex(32, 32, () => { const v = 20 + n() * 14; return [v * 0.6, v * 0.8, v]; }),
  clay: ptex(16, 16, () => { const v = 130 + n() * 30; return [v, v * 0.62, v * 0.42]; }),
  grass: ptex(16, 16, () => { const v = 40 + n() * 25; return [v * 0.6, v * 0.85, v * 0.5]; }),
  plaster: ptex(16, 16, () => { const v = 190 + n() * 25; return [v, v * 0.94, v * 0.84]; }),
  wood: ptex(32, 16, (x, y) => { const v = 70 + n() * 20 + (y % 4 === 0 ? -20 : 0); return [v * 0.85, v * 0.6, v * 0.4]; }),
  mud: ptex(32, 32, () => { const v = 30 + n() * 20; return [v * 0.7, v * 0.8, v * 0.6]; }),
};
// ---------- Ufer & Fluss ----------
const BANK = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), M(RW(TX.stone, 20, 8), 0x9a9890)); BANK.rotation.x = -Math.PI / 2; BANK.position.set(0, 0, 14.6); scene.add(BANK);
box(80, 0.6, 0.4, M(RW(TX.stone, 20, 1), 0x8a8880), 0, -0.3, -0.2);
const WATERM = new THREE.MeshLambertMaterial({ map: RW(TX.water, 30, 15), color: 0x4a6a8a, transparent: true, opacity: 0.85 });
const WATER = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), WATERM); WATER.rotation.x = -Math.PI / 2; WATER.position.set(0, -0.35, -30.4); scene.add(WATER);
const MOONREF = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 14), new THREE.MeshBasicMaterial({ color: 0x8a9ab8, transparent: true, opacity: 0.25, depthWrite: false })); MOONREF.rotation.x = -Math.PI / 2; MOONREF.position.set(-2, -0.33, -12); scene.add(MOONREF);
const BED = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), M(RW(TX.mud, 30, 15), 0x3a4038)); BED.rotation.x = -Math.PI / 2; BED.position.set(0, -2.5, -30.4); scene.add(BED);
// gegenüber: Felsen mit Burgruine Giebichenstein
{ const r = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 10), M(RW(TX.rock, 6, 3), 0x8a7a6a)); r.position.set(-6, 6.5, -40); r.rotation.y = 0.1; scene.add(r);
  const rm = M(RW(TX.stone, 3, 3), 0xa09a90);
  box(6, 5, 5, rm, -8, 16, -41); box(2.5, 9, 2.5, rm, -3, 18, -40); box(3, 3.5, 3, rm, -13, 15.2, -41);
  for (let i = 0; i < 4; i++) box(0.6, 0.8, 0.4, rm, -10.5 + i * 1.6, 18.9, -38.6);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(120, 30), M(RW(TX.grass, 20, 6), 0x5a7050)); gr.rotation.x = -Math.PI / 2; gr.position.set(0, 0.4, -50); scene.add(gr); }
const BURGL = new THREE.PointLight(0xffc888, 60, 60, 1.0); BURGL.position.set(-5, 10, -30); scene.add(BURGL);
const BURGL2 = new THREE.PointLight(0xffd8a0, 40, 40, 1.0); BURGL2.position.set(-6, 22, -33); scene.add(BURGL2);
// Stadtlichter
for (let i = 0; i < 30; i++) box(0.3, 0.3, 0.1, BASIC(rnd() > 0.5 ? 0xffd89a : 0xfff0c8), -40 + rnd() * 80, 1 + rnd() * 5, -70 - rnd() * 10);
// Laterne am Weg
const LAMP = new THREE.Group(); scene.add(LAMP); LAMP.position.set(-5, 0, 3.5); box(0.12, 3.4, 0.12, M(null, 0x2a2a2a), 0, 1.7, 0, LAMP); box(0.35, 0.4, 0.35, BASIC(0xffd8a0), 0, 3.5, 0, LAMP);
const LAMPL = new THREE.PointLight(0xffc890, 1.6, 14, 1.3); LAMPL.position.set(-5, 3.3, 3.5); scene.add(LAMPL);
// Angelplatz: Eimer, Tasche, Klappstuhl
const STUHL = new THREE.Group(); scene.add(STUHL); STUHL.position.set(-1.0, 0, 1.4); { const sm = M(null, 0x2a4a3a); box(0.45, 0.04, 0.4, sm, 0, 0.42, 0, STUHL); box(0.04, 0.42, 0.04, sm, -0.2, 0.21, -0.18, STUHL); box(0.04, 0.42, 0.04, sm, 0.2, 0.21, 0.18, STUHL); }
const EIMER = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.32, 8), M(null, 0x3a6a9a)); EIMER.position.set(-1.6, 0.16, 1.0); scene.add(EIMER);
// versteckt: nasse Fußspuren aus dem Wasser
const STEPM = new THREE.MeshBasicMaterial({ color: 0x7a8aa0, transparent: true, opacity: 0.55, depthWrite: false });
for (let i = 0; i < 9; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.24), STEPM); s.rotation.x = -Math.PI / 2; s.position.set(1.7 + (i % 2 ? 0.12 : -0.12) - i * 0.05, 0.008, 0.05 + i * 0.4); scene.add(s); }
// Pfütze
const PUDDLE = new THREE.Mesh(new THREE.CircleGeometry(0.5, 14), new THREE.MeshBasicMaterial({ color: 0x3a5070, transparent: true, opacity: 0.85 })); PUDDLE.rotation.x = -Math.PI / 2; scene.add(PUDDLE);
// Topf
const POT = new THREE.Group(); scene.add(POT);
{ const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.28, 10), M(RW(TX.clay, 2, 2), 0xd09070)); POT.add(p);
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 10), M(null, 0xa04030)); wax.position.y = 0.15; POT.add(wax);
  const alg = box(0.2, 0.06, 0.01, M(null, 0x3a6a3a), 0.02, -0.05, 0.14, POT); }
const SHARDS = []; for (let i = 0; i < 8; i++) { const s = box(0.08, 0.02, 0.06, M(RW(TX.clay), 0xd09070), 0, 0, 0); s.visible = false; SHARDS.push(s); }
const SPIRIT = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc8e0ff, transparent: true, opacity: 0.35 })); scene.add(SPIRIT);
// ---------- Haus am Morgen ----------
const HX = 300;
{ const pl = M(RW(TX.plaster, 3, 3), 0xe8dcc8); box(8, 6, 0.3, pl, HX, 3, -1); box(1.1, 2.1, 0.08, M(RW(TX.wood, 1, 2), 0x6a4a30), HX, 1.05, -0.82); box(1.6, 0.18, 0.8, M(RW(TX.stone, 2, 1), 0xa0a098), HX, 0.09, -0.4);
  for (const x of [-2.5, 2.5]) box(0.9, 1.0, 0.06, BASIC(0x9ab0c8), HX + x, 3.2, -0.82);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), M(RW(TX.stone, 10, 6), 0xa0a098)); g.rotation.x = -Math.PI / 2; g.position.set(HX, 0, 8); scene.add(g); }
const DPUD = new THREE.Mesh(new THREE.CircleGeometry(0.6, 14), new THREE.MeshLambertMaterial({ color: 0x5a7090, transparent: true, opacity: 0.85 })); DPUD.rotation.x = -Math.PI / 2; DPUD.scale.set(1.3, 0.8, 1); DPUD.position.set(HX, 0.19, 0.1); scene.add(DPUD);
const DSTEPS = []; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.24), new THREE.MeshBasicMaterial({ color: 0x4a5a6a, transparent: true, opacity: 0.7, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.set(HX + (i % 2 ? 0.14 : -0.14), 0.01, 1.2 + i * 0.5); scene.add(s); DSTEPS.push(s); }
const SUNL = new THREE.DirectionalLight(0xfff0d8, 0); SUNL.position.set(HX + 10, 20, 20); scene.add(SUNL);
// ---------- Legende unter Wasser ----------
const LX = -300;
{ const b = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M(RW(TX.mud, 10, 10), 0x6a6a50)); b.rotation.x = -Math.PI / 2; b.position.set(LX, 0, 0); scene.add(b);
  for (let i = 0; i < 18; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.36, 8), M(RW(TX.clay, 2, 2), 0xc08060)); p.rotation.x = Math.PI; p.position.set(LX - 3 + (i % 6) * 1.2, 0.18, -2 - Math.floor(i / 6) * 1.3); scene.add(p); }
  for (let i = 0; i < 20; i++) { const h = 1 + rnd() * 2; box(0.05, h, 0.05, M(null, 0x4a7a4a), LX - 6 + rnd() * 12, h / 2, -6 + rnd() * 8); } }
// ================= Figuren =================
const JF = { calm: faceTex({ skin: '#e0b898', hair: '#3a2a1a' }), worry: faceTex({ skin: '#e0b898', hair: '#3a2a1a', fear: 0.45 }), fear: faceTex({ skin: '#e0b898', hair: '#3a2a1a', fear: 0.95 }) };
const jon = person({ face: JF.calm, top: 0x3a4a6a, pants: 0x2a2a30, skinHex: 0xe0b898, hairHex: 0x3a2a1a, shoe: 0x1a1a1a, cap: 0x4a3a2a });
const ROD = new THREE.Group(); jon.R.el.add(ROD); ROD.position.set(0, -0.3, 0.03); { const r = box(0.025, 2.6, 0.025, M(null, 0x1a1a1a), 0, 0.9, 0.6, ROD); r.rotation.x = 0.9; }
const HL = new THREE.SpotLight(0xe8f0ff, 0, 9, 0.5, 0.5, 1.2); jon.head.add(HL); HL.position.set(0, 0.1, 0.12); const HLT = new THREE.Object3D(); jon.head.add(HLT); HLT.position.set(0, -0.6, 2); HL.target = HLT;
box(0.025, 0.02, 0.02, BASIC(0xffffff), 0, 0.105, 0.125, jon.head);
const WMF = { smile: faceTex({ skin: '#a8b8a8', hair: '#3a4a3a', smile: 1, creepy: true }), flat: faceTex({ skin: '#a8b8a8', hair: '#3a4a3a', creepy: true }) };
const wm = person({ face: WMF.smile, top: 0x2a3a32, pants: 0x1a2420, skinHex: 0xa8b8a8, hairHex: 0x3a4a3a, shoe: 0x1a1a18 });
{ const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.95, 8), M(null, 0x2a3a32)); coat.position.y = -0.45; wm.hips.add(coat);
  const hm = M(null, 0x3a6a3a); box(0.34, 0.02, 0.34, hm, 0, 0.12, 0, wm.head); box(0.2, 0.12, 0.2, hm, 0, 0.19, 0, wm.head); }
const DRIPS = []; for (let i = 0; i < 6; i++) { const d = box(0.015, 0.05, 0.015, BASIC(0x9ab8d8), 0, 0, 0); DRIPS.push(d); }
const WML = new THREE.PointLight(0xa8c8b8, 0, 4, 1.4); scene.add(WML);
const ALLP = [jon, wm]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8090b0, 0x2a2a30, 1.2); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb0c0ff, 0.6); moon.position.set(10, 30, 30); scene.add(moon);
const fill = new THREE.PointLight(0xd8e0f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25, SEPIA = false, UW = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
const JP = V(0, 0, 0.7), MP = V(3.2, 0, 0.6);
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); }
function jonAt(p, yaw, face, walk = 0) { pAt(jon, p, yaw, walk); jon.faceMat.map = face || JF.calm; HL.intensity = 2.2; ROD.visible = true; }
function fish() { jon.R.sh.rotation.x = -0.9; jon.L.sh.rotation.x = -0.8; jon.L.sh.rotation.z = 0.4; }
function holdPot(h = 1.2, near = 0.35) { ROD.visible = false; jon.R.sh.rotation.x = -1.3; jon.L.sh.rotation.x = -1.3; jon.L.sh.rotation.z = 0.25; jon.R.sh.rotation.z = -0.25; POT.visible = true; POT.position.copy(W2(jon.chest, 0, -0.12, near)); POT.rotation.set(Math.PI, 0, 0); }
function wmAt(p = MP, yaw = -Math.PI / 2, face) { pAt(wm, p, yaw); wm.faceMat.map = face || WMF.smile; WML.position.copy(p).add(V(-0.8, 1.7, 0.6)); WML.intensity = 0.9;
  DRIPS.forEach((d, i) => { d.visible = true; const ph = (TT * 1.3 + i * 0.17) % 1; d.position.set(p.x + Math.cos(i * 2) * 0.28, 0.55 - ph * 0.55, p.z + Math.sin(i * 2) * 0.28); });
  PUDDLE.visible = true; PUDDLE.position.set(p.x, 0.006, p.z); }
function resetAll() { for (const p of ALLP) p.root.visible = false; SEPIA = false; UW = false; FILL = 0.25; HL.intensity = 0; WML.intensity = 0; SUNL.intensity = 0; hemi.intensity = 1.6; moon.intensity = 0.9;
  scene.fog.color.setHex(0x1a2230); scene.fog.density = 0.014; scene.background.copy(scene.fog.color); POT.visible = false; SHARDS.forEach(s => s.visible = false); SPIRIT.visible = false; DRIPS.forEach(d => d.visible = false);
  PUDDLE.visible = false; PUDDLE.scale.setScalar(1); DPUD.visible = DSTEPS[0].visible = true; }
const reset = resetAll;
function legend() { SEPIA = true; UW = true; scene.fog.color.setHex(0x2a4a4a); scene.fog.density = 0.12; scene.background.copy(scene.fog.color); hemi.intensity = 1.6; }
function day() { SUNL.intensity = 1.4; hemi.intensity = 2.0; hemi.color.setHex(0xe8f0ff); scene.fog.color.setHex(0xc8d4e0); scene.fog.density = 0.01; scene.background.copy(scene.fog.color); }
const SHOT = {
  flash(u, D) {               // Vorblende: Wassermann lächelt, Mantel tropft
    reset(); wmAt(); FILL = 0.15; faceCam(wm, 0.7, 0, 0, 40);
  },
  halle_weit(u, D) {          // In Halle an der Saale sagen die Alten bis heute einen Satz.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(6, 3, k), 2.5, 10), V(-6, 13, -40), 56);
  },
  saale_nacht(u, D) {         // Die Saale will jedes Jahr ihr Opfer.
    reset(); look(V(1, 0.5, 0.6), V(-3, -0.2, -12), 48);
  },
  legende(u, D) {             // Man erzählt sich vom Wassermann.
    reset(); legend(); hemi.color.setHex(0xb0d0c0); const k = ease(u / (D + 1)); look(V(LX + 3, lerp(2.5, 1.6, k), 4), V(LX, 0.4, -3), 52);
  },
  mann_legende(u, D) {        // Ein Mann mit grünem Hut und nassem Rocksaum, der am Ufer steht.
    reset(); legend(); UW = false; scene.fog.density = 0.04; wmAt(V(LX, 0, 2), Math.PI, WMF.flat); look(V(LX + 0.8, 1.4, 5), V(LX, 1.1, 2), 44);
  },
  hand(u, D) {                // Wer ihm die Hand gibt, den zieht er hinab.
    reset(); legend(); UW = false; scene.fog.density = 0.04; wmAt(V(LX, 0, 2), Math.PI, WMF.smile); wm.R.sh.rotation.x = -1.4 * ease(clamp(u / 1.2, 0, 1)); look(V(LX + 0.2, 1.3, 3.8), V(LX + 0.1, 1.2, 2.5), 46);
  },
  toepfe(u, D) {              // Und unter Wasser bewahrt er die Seelen in Töpfen auf.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(LX - 1, lerp(0.8, 0.5, k), 1.2), V(LX, 0.2, -3), 50);
  },
  jonas_angelt(u, D) {        // Jonas angelte nachts an der Saale … (Detail: nasse Fußspuren aus dem Wasser)
    reset(); jonAt(JP, Math.PI, JF.calm); fish(); const k = ease(u / (D + 1)); look(V(lerp(3.2, 2.9, k), 1.8, 4.8), V(0.8, 0.5, 0.8), 48);
  },
  fluss_still(u, D) {         // Der Fluss war ruhig. Zu ruhig.
    reset(); jonAt(JP, Math.PI, JF.calm); fish(); look(V(-1.2, 1.3, 2.6), V(0.3, 0.4, -4), 46);
  },
  schnur(u, D) {              // Und dann zog etwas an seiner Schnur.
    reset(); jonAt(JP, Math.PI, JF.worry); fish(); jon.R.sh.rotation.x = -0.9 + 0.15 * Math.sin(u * 14) * clamp(u, 0, 1); faceCam(jon, 0.9, 0.4, 0, 42);
  },
  rute(u, D) {                // Etwas Schweres.
    reset(); jonAt(JP, Math.PI, JF.worry); fish(); jon.R.sh.rotation.x = -1.4; jon.chest.rotation.x = -0.2; look(V(1.4, 1.3, 1.7), headW(jon).add(V(0, 0.25, -0.7)), 50);
  },
  jonas_blick(u, D) {         // Bevor Jonas die Schnur einholt:
    reset(); jonAt(JP, Math.PI, JF.worry); fish(); jon.head.rotation.x = 0.3; faceCam(jon, 0.85, 0.3, -0.05, 42);
  },
  jonas_cta(u, D) {           // Folg Mystery Lost.
    reset(); jonAt(JP, Math.PI, JF.worry); fish(); faceCam(jon, lerp(0.8, 0.6, ease(u / (D + 1))), 0.1, 0, 42);
  },
  wasser_dunkel(u, D) {       // Denn am Haken hing kein Fisch.
    reset(); const k = ease(u / (D + 1)); look(V(0.2, lerp(1.6, 1.0, k), 0.2), V(0, -0.4, -2.5), 50);
  },
  topf_hoch(u, D) {           // „Was ist das denn?“
    reset(); jonAt(JP, Math.PI * 0.9, JF.worry); holdPot(); faceCam(jon, 0.95, 0.5, 0, 44);
  },
  topf_jonas(u, D) {          // „Ein alter Topf?“
    reset(); jonAt(JP, Math.PI * 0.9, JF.worry); holdPot(); const pp = POT.position.clone(); look(pp.clone().add(V(0.25, 0.2, -0.65)), pp, 44);
  },
  topf_nah(u, D) {            // Ein Tontopf, umgedreht,
    reset(); jonAt(JP, Math.PI * 0.9, JF.worry); holdPot(); const pp = POT.position.clone(); look(pp.clone().add(V(-0.5, 0.1, -0.55)), pp, 42);
  },
  wachs(u, D) {               // … mit Wachs verschlossen.
    reset(); jonAt(JP, Math.PI * 0.9, JF.worry); holdPot(); const pp = POT.position.clone(); look(pp.clone().add(V(0.1, -0.5, -0.4)), pp.clone().add(V(0, -0.1, 0)), 44);
  },
  ohr(u, D) {                 // Jonas hielt ihn ans Ohr.
    reset(); jonAt(JP, Math.PI * 0.9, JF.worry); ROD.visible = false; jon.R.sh.rotation.x = -2.2; jon.R.sh.rotation.z = -0.6; jon.head.rotation.z = 0.25; POT.visible = true; POT.position.copy(W2(jon.head, 0.2, 0, 0)); POT.rotation.set(0, 0, Math.PI / 2);
    faceCam(jon, 0.85, -0.6, 0, 44);
  },
  klopf(u, D) {               // Und von innen klopfte es. Dreimal.
    reset(); jonAt(JP, Math.PI * 0.9, JF.fear); ROD.visible = false; jon.R.sh.rotation.x = -2.2; jon.R.sh.rotation.z = -0.6; POT.visible = true; POT.position.copy(W2(jon.head, 0.2, 0, 0)); POT.rotation.set(0, 0, Math.PI / 2);
    faceCam(jon, 0.75, -0.35, 0, 42);
  },
  mann_stimme(u, D) {         // „Das gehört mir.“
    reset(); jonAt(JP, Math.PI * 0.9, JF.fear); holdPot(); wmAt(); look(V(-0.6, 1.5, 1.7), V(MP.x, 1.3, MP.z), 44);
  },
  jonas_angst(u, D) {         // „Gib es zurück.“
    reset(); jonAt(JP, Math.PI * 0.5, JF.fear); holdPot(); faceCam(jon, 0.85, -0.2, 0, 42);
  },
  mann_steht(u, D) {          // Am Ufer stand ein Mann.
    reset(); wmAt(); jonAt(JP, Math.PI * 0.5, JF.fear); holdPot(); const k = ease(u / (D + 1)); look(V(lerp(0.6, 1.0, k), 0.6, 2.8), V(MP.x, 1.0, MP.z), 46);
  },
  mantel(u, D) {              // Sein Mantel tropfte.
    reset(); wmAt(); look(V(MP.x - 0.9, 0.5, MP.z + 0.6), V(MP.x, 0.35, MP.z), 46);
  },
  hut(u, D) {                 // Sein Hut war grün wie Algen.
    reset(); wmAt(); faceCam(wm, lerp(0.95, 0.75, ease(u / (D + 1))), 0.25, 0.12, 40, 0.04);
  },
  pfuetze(u, D) {             // Und unter seinen Schuhen bildete sich eine Pfütze,
    reset(); wmAt(); const s = 1 + u * 0.35; PUDDLE.scale.setScalar(s); look(V(MP.x - 1.7, 1.2, MP.z + 1.4), V(MP.x, 0.3, MP.z), 48);
  },
  pfuetze2(u, D) {            // … die immer größer wurde.
    reset(); wmAt(); jonAt(JP, Math.PI * 0.5, JF.fear); holdPot(); PUDDLE.scale.setScalar(2 + u * 0.4); look(V(MP.x - 2.8, 2.0, MP.z + 2.6), V(MP.x - 0.6, 0.3, MP.z), 50);
  },
  jonas_frage(u, D) {         // „Wer ist da drin?“
    reset(); jonAt(JP, Math.PI * 0.5, JF.fear); holdPot(); faceCam(jon, 0.8, 0.3, -0.03, 42);
  },
  hand_aus(u, D) {            // Der Mann lächelte und streckte die Hand aus.
    reset(); wmAt(); PUDDLE.scale.setScalar(2.8); wm.R.sh.rotation.x = -1.4 * ease(clamp(u / 1.0, 0, 1)); look(V(0.6, 1.5, 1.0), V(MP.x - 0.2, 1.3, MP.z), 42);
  },
  zurueck(u, D) {             // Jonas wich zurück.
    reset(); jonAt(V(JP.x - u * 0.3, 0, JP.z), Math.PI * 0.5, JF.fear, u * 0.5); holdPot(); look(V(-1.6, 1.3, 2.4), headW(jon).add(V(0, -0.3, 0)), 46);
  },
  faellt(u, D) {              // Da rutschte ihm der Topf aus den Fingern. Er schlug auf einem Stein auf.
    reset(); jonAt(V(JP.x - 0.3, 0, JP.z), Math.PI * 0.5, JF.fear); holdPot(); const f = clamp((u - 0.3) / 0.6, 0, 1); POT.position.y = lerp(POT.position.y, 0.14, f * f); POT.rotation.z = f * 1.4;
    look(V(JP.x + 0.6, 0.5, JP.z + 1.2), V(JP.x - 0.1, 0.4, JP.z + 0.2), 48);
  },
  scherben(u, D) {            // Und zerbrach.
    reset(); jonAt(V(JP.x - 0.3, 0, JP.z), Math.PI * 0.5, JF.fear); const c = V(JP.x + 0.05, 0.02, JP.z + 0.35);
    SHARDS.forEach((s, i) => { s.visible = true; const a = i * 0.8; const r = 0.12 + 0.25 * ease(clamp(u * 3, 0, 1)) * (0.5 + (i % 3) * 0.3); s.position.set(c.x + Math.cos(a) * r, 0.015, c.z + Math.sin(a) * r); s.rotation.y = a; });
    SPIRIT.visible = true; SPIRIT.position.set(c.x - u * 1.2, 0.3 + u * 0.6, c.z - u * 1.5); SPIRIT.material.opacity = 0.35 * (1 - clamp(u / 1.8, 0, 1)); look(V(c.x + 0.6, 0.9, c.z + 0.9), c, 48);
  },
  kalt(u, D) {                // Etwas Kaltes strich an Jonas vorbei,
    reset(); jonAt(V(JP.x - 0.3, 0, JP.z), Math.PI * 0.5, JF.fear); jon.head.rotation.y = -0.6 * ease(clamp(u / 1.5, 0, 1)); faceCam(jon, 0.8, 0.2, 0, 42);
  },
  kalt2(u, D) {               // … hinaus ins Dunkel.
    reset(); SPIRIT.visible = true; SPIRIT.position.set(-1 - u * 1.5, 0.6, -1 - u * 3); SPIRIT.material.opacity = 0.25 * (1 - clamp(u / 2.5, 0, 1)); look(V(0, 1.0, 1.4), V(-2, 0.3, -6), 48);
  },
  mann_ernst(u, D) {          // Der Mann am Ufer hörte auf zu lächeln.
    reset(); wmAt(MP, -Math.PI / 2, WMF.flat); PUDDLE.scale.setScalar(3); FILL = 0.12; faceCam(wm, lerp(0.9, 0.6, ease(u / (D + 1))), 0, 0, 40);
  },
  haus(u, D) {                // Und am nächsten Morgen lag vor Jonas' Haustür eine Pfütze.
    reset(); day(); const k = ease(u / (D + 1)); look(V(HX + 1.5, 1.6, lerp(6, 4.5, k)), V(HX, 0.6, -0.4), 48);
  },
  pfuetze_tuer(u, D) {        // Mitten im Hochsommer.
    reset(); day(); look(V(HX + 0.5, 0.8, 1.6), V(HX, 0.15, 0.1), 46);
  },
  ende(u, D) {                // Würdest du den Topf zurückgeben?
    reset(); FILL = 0.2; const c = V(JP.x + 0.05, 0.02, JP.z + 0.35); SHARDS.forEach((s, i) => { s.visible = true; const a = i * 0.8; const r = 0.12 + 0.25 * (0.5 + (i % 3) * 0.3); s.position.set(c.x + Math.cos(a) * r, 0.015, c.z + Math.sin(a) * r); s.rotation.y = a; });
    look(V(c.x + 0.3, lerp(0.9, 1.3, ease(u / (D + 1))), c.z + 0.7), c, 46);
  },
  ende2(u, D) {               // Schreib es in die Kommentare.
    reset(); wmAt(V(2.6, -0.32, -3), -Math.PI * 0.95, WMF.flat); PUDDLE.visible = false; DRIPS.forEach(d => d.visible = false); look(V(0, 1.4, 2.5), V(2.6, 0.9, -3), 44);
  },
  ende3(u, D) {               // Und folg, sonst findest du Teil zwei nicht wieder.
    reset(); wmAt(V(2.6, -0.32 - u * 0.25, -3), -Math.PI * 0.95, WMF.smile); PUDDLE.visible = false; DRIPS.forEach(d => d.visible = false); faceCam(wm, lerp(1.6, 1.1, ease(u / (D + 2))), 0, 0.05, 42);
  },
};
window.HUDDRAW = (t) => {
  if (SEPIA) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,180,130,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

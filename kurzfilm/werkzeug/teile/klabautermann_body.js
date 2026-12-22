// ================= Der Klabautermann: Hamburger Hafen bei Nacht, altes Museumsschiff, Laderaum, leerer Liegeplatz am Morgen =================
scene.fog = new THREE.FogExp2(0x0c1220, 0.025); scene.background = new THREE.Color(0x0c1220);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  brick: ptex(32, 32, (x, y) => { const off = (Math.floor(y / 4) % 2) * 4; const m = (y % 4 === 0 || (x + off) % 8 === 0); const v = m ? 110 : 95 + n() * 30; return m ? [v, v * 0.95, v * 0.9] : [v * 1.1, v * 0.45, v * 0.32]; }),
  stone: ptex(32, 32, (x, y) => { const m = (x % 16 === 0 || y % 8 === 0); const v = m ? 60 : 95 + n() * 25; return [v, v, v * 1.02]; }),
  plank: ptex(32, 32, (x, y) => { const v = 70 + n() * 22 + (y % 6 === 0 ? -25 : 0) + ((x + (Math.floor(y / 6) * 11)) % 32 === 0 ? -20 : 0); return [v * 0.85, v * 0.6, v * 0.38]; }),
  water: ptex(32, 32, (x, y) => { const v = 25 + n() * 18 + (Math.sin(x * 0.6 + y * 0.2) > 0.8 ? 25 : 0); return [v * 0.5, v * 0.7, v * 1.1]; }),
  hull: ptex(32, 32, (x, y) => { const v = 40 + n() * 15 + (y % 4 === 0 ? -12 : 0); return [v * 0.7, v * 0.5, v * 0.35]; }),
};
// ---------- Kai + Wasser (bei 0) ----------
{ const q = box(60, 2, 14, M(RW(TX.stone, 20, 5), 0x8a8a90), 0, -1, -7); box(60, 0.12, 0.4, M(null, 0x6a6a70), 0, 0.06, -0.2);
  for (let i = -5; i <= 5; i++) box(0.12, 1.4, 0.12, M(null, 0x3a3020), i * 5, -0.7, 0.1); }
const WATER = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), M(RW(TX.water, 30, 20), 0x50688a)); WATER.rotation.x = -Math.PI / 2; WATER.position.set(0, -1.1, 40); scene.add(WATER);
const BOLL = []; for (const x of [-6, 6]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.5, 8), M(null, 0x2a2a2a)); b.position.set(x, 0.25, -0.6); scene.add(b); BOLL.push(b); }
// Speicher (Backstein) hinter dem Kai, Kräne gegenüber
for (let i = 0; i < 6; i++) { const w = box(9, 12 + (i % 2) * 3, 8, M(RW(TX.brick, 6, 8), 0xb07060), -24 + i * 10, 6, -16); for (let j = 0; j < 4; j++) for (let k = 0; k < 3; k++) box(1, 1.4, 0.05, BASIC(((i + j + k) % 4) ? 0x141a22 : 0x8a6a30), -27 + i * 10 + k * 3, 2.5 + j * 3, -11.97); }
for (let i = 0; i < 4; i++) { const cx = -30 + i * 18; box(1, 18, 1, M(null, 0x3a3a44), cx, 8, 55); box(14, 1, 1, M(null, 0x3a3a44), cx + 4, 17, 55); box(0.4, 0.4, 0.4, BASIC(0xff3030), cx + 11, 17.4, 55); }
const LAMPS = []; for (const x of [-12, 0, 12]) { box(0.12, 4.5, 0.12, M(null, 0x2a2a2a), x, 2.25, -2); box(0.5, 0.2, 0.3, BASIC(0xffd8a0), x, 4.5, -1.8); const l = new THREE.PointLight(0xffc890, 4, 14, 1.2); l.position.set(x, 4.2, -1.6); scene.add(l); LAMPS.push(l); }
const MOON = new THREE.Mesh(new THREE.CircleGeometry(1.6, 16), BASIC(0xe8ecf8)); MOON.position.set(-14, 20, 70); scene.add(MOON);
// ---------- Museumsschiff ----------
const SHIP = new THREE.Group(); scene.add(SHIP); const SHIP0 = V(0, 0, 4);
{ const hm = M(RW(TX.hull, 8, 2), 0x8a6a50), dk = M(RW(TX.plank, 8, 2), 0xb09070), rl = M(null, 0x4a3020);
  box(16, 2.8, 4.4, hm, 0, -0.6, 0, SHIP); const bow = box(3.2, 2.8, 3.1, hm, 8.9, -0.6, 0, SHIP); bow.rotation.y = Math.PI / 4; box(16, 0.1, 4.2, dk, 0, 0.82, 0, SHIP);
  box(0.6, 0.5, 4.4, rl, -8.1, 1.05, 0, SHIP); for (const z of [-2.15, 2.15]) { box(16, 0.08, 0.08, rl, 0, 1.6, z, SHIP); for (let i = 0; i < 17; i++) box(0.06, 0.8, 0.06, rl, -8 + i, 1.2, z, SHIP); }
  box(16.2, 0.25, 4.5, M(null, 0xe8e0d0), 0, 0.55, 0, SHIP); box(16.1, 0.35, 4.45, M(null, 0x8a2020), 0, -1.75, 0, SHIP);
  for (const [x, h] of [[-3.5, 13], [3.5, 15]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, h, 8), rl); m.position.set(x, 0.8 + h / 2, 0); SHIP.add(m); for (let j = 0; j < 3; j++) box(0.12, 0.12, 5 - j, rl, x, 5 + j * 3.4, 0, SHIP); }
  box(1.4, 0.3, 1.2, M(null, 0x3a2414), 1.5, 0.95, 0, SHIP); box(1.1, 0.05, 0.9, BASIC(0x050505), 1.5, 1.11, 0, SHIP);  // Luke
  box(2.6, 1.6, 2.2, M(RW(TX.plank, 2, 1), 0x9a7a5a), -6, 1.6, 0, SHIP); box(0.5, 0.4, 0.05, BASIC(0x8a6a30), -6, 1.8, 1.11, SHIP); }
const GANG = box(0.9, 0.08, 3.0, M(RW(TX.plank, 1, 3), 0x8a6a50), -1.5, 0.42, 0.7); GANG.rotation.x = -0.25;
const ROPES = BOLL.map((b, i) => { const r = box(0.05, 0.05, 1, M(null, 0xc8b890), 0, 0, 0); r.userData.i = i; return r; });
function ropeSet(a, b, r) { r.position.copy(a).lerp(b, 0.5); r.scale.z = a.distanceTo(b); r.lookAt(b); }
// ---------- Laderaum (x=200) ----------
const KX = 200;
{ const pm = M(RW(TX.plank, 6, 2), 0xa08060); const fl = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.4), pm); fl.rotation.x = -Math.PI / 2; fl.position.set(KX, 0, 0); scene.add(fl);
  for (const z of [-2.1, 2.1]) box(12, 2.8, 0.2, M(RW(TX.plank, 6, 2), 0x8a6a50), KX, 1.4, z); box(0.2, 2.8, 4.4, M(RW(TX.plank, 2, 2), 0x8a6a50), KX - 6, 1.4, 0); box(0.2, 2.8, 4.4, M(RW(TX.plank, 2, 2), 0x8a6a50), KX + 6, 1.4, 0);
  box(12, 0.2, 4.4, M(RW(TX.plank, 6, 2), 0x6a5038), KX, 2.85, 0);
  for (let i = 0; i < 10; i++) { box(0.22, 0.22, 4.2, M(null, 0x5a4028), KX - 5.4 + i * 1.2, 2.55, 0); for (const z of [-1.95, 1.95]) box(0.2, 2.6, 0.14, M(null, 0x5a4028), KX - 5.4 + i * 1.2, 1.3, z); }
  box(0.6, 2.8, 0.1, M(null, 0x4a3020), KX - 4.6, 1.4, 1.3).rotation.z = 0.35; for (let i = 0; i < 6; i++) box(0.7, 0.06, 0.12, M(null, 0x4a3020), KX - 4.6 + Math.sin(0.35) * (i * 0.45 - 1.2), 0.3 + i * 0.45, 1.3);
  for (let i = 0; i < 4; i++) box(0.7, 0.7, 0.7, M(RW(TX.plank, 1, 1), 0x8a6a40), KX + 3.5 + (i % 2) * 0.8, 0.35 + Math.floor(i / 2) * 0.7, 1.4);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 10), M(null, 0x6a4a28)); b.position.set(KX - 2.5, 0.45, 1.5); scene.add(b);
  box(3.2, 0.12, 0.3, M(null, 0x5a4028), KX + 0.2, 1.4, -1.85); box(0.24, 0.22, 4.2, M(null, 0x5a4028), KX + 2.2, 1.6, 0); }
// frische Holznägel in der Planke
const PEGS = []; for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 6), M(null, 0xe8d0a0)); c.rotation.x = Math.PI / 2; c.position.set(KX + 1.0 + (i % 4) * 0.22, 0.7 + Math.floor(i / 4) * 0.3, -1.98); scene.add(c); PEGS.push(c); }
// versteckt: Schüssel mit Löffel auf dem Wandbalken (Essen für den Klabautermann)
const BOWL = new THREE.Group(); scene.add(BOWL); BOWL.position.set(KX - 0.6, 1.46, -1.82); BOWL.scale.setScalar(1.5);
{ const bw = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.06, 10), M(null, 0xd8d0c0)); bw.position.y = 0.03; BOWL.add(bw); box(0.13, 0.015, 0.02, M(null, 0xb8b8c0), 0.05, 0.075, 0, BOWL).rotation.z = 0.4; box(0.13, 0.01, 0.13, M(null, 0x8a6a40), 0, 0.055, 0, BOWL); }
const HOLDL = new THREE.PointLight(0xffb870, 2.2, 9, 1.2); HOLDL.position.set(KX - 1.5, 2.2, 0); scene.add(HOLDL); box(0.15, 0.2, 0.15, BASIC(0xffd090), KX - 1.5, 2.25, 0);
// ================= Figuren =================
const MF = { calm: faceTex({ skin: '#e8c0a0', hair: '#5a3a20' }), worry: faceTex({ skin: '#e8c0a0', hair: '#5a3a20', fear: 0.45 }), fear: faceTex({ skin: '#e8c0a0', hair: '#5a3a20', fear: 1 }) };
const mal = person({ face: MF.calm, top: 0x1a2a44, pants: 0x22222a, skinHex: 0xe8c0a0, hairHex: 0x5a3a20, shoe: 0x141414, cap: 0x1a2a44 });
const TORCH = box(0.05, 0.05, 0.2, M(null, 0x2a2a2a), 0, -0.3, 0.1, mal.R.el); box(0.05, 0.05, 0.01, BASIC(0xfff8e0), 0, -0.3, 0.205, mal.R.el);
const FL = new THREE.SpotLight(0xfff0d0, 0, 14, 0.42, 0.5, 1.1); scene.add(FL); scene.add(FL.target);
const KF = { smile: faceTex({ skin: '#c89878', hair: '#9a9a9a', smile: true }), creepy: faceTex({ skin: '#c89878', hair: '#9a9a9a', creepy: true }) };
const kla = person({ face: KF.smile, top: 0x4a3a2a, pants: 0x3a2a1a, skinHex: 0xc89878, hairHex: 0x9a9a9a, shoe: 0x1a1410 });
{ const cp = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.32, 8), M(null, 0xc01818)); cp.position.set(0, 0.25, -0.04); cp.rotation.x = -0.1; cp.scale.set(1.05, 1, 1.05); kla.head.add(cp);  }
const HAM = new THREE.Group(); kla.R.el.add(HAM); HAM.position.set(0, -0.3, 0.05); box(0.03, 0.28, 0.03, M(null, 0x6a4a28), 0, -0.05, 0, HAM); box(0.14, 0.07, 0.07, M(null, 0x4a4a50), 0, -0.18, 0, HAM);
const SAIL = []; for (let i = 0; i < 2; i++) SAIL.push(person({ face: faceTex({ skin: '#d0a888', hair: '#3a2a1a' }), top: 0x2a2a3a, pants: 0x2a2a2a, skinHex: 0xd0a888, hairHex: 0x3a2a1a, shoe: 0x141414, cap: 0x1a1a2a }));
const ALLP = [mal, kla, ...SAIL]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// Handy auf der Kaimauer
const PHONE = new THREE.Group(); scene.add(PHONE); PHONE.position.set(2.5, 0.13, -0.6); box(0.08, 0.012, 0.16, M(null, 0x1a1a1a), 0, 0, 0, PHONE); const PSCR = box(0.07, 0.002, 0.145, BASIC(0x2a3a5a), 0, 0.007, 0, PHONE); PHONE.rotation.y = 0.4;
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8090c0, 0x2a2420, 0.9); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb0c0ff, 0.6); moon.position.set(-10, 20, 20); scene.add(moon);
const sunL = new THREE.DirectionalLight(0xffe0b0, 0); sunL.position.set(15, 12, 18); scene.add(sunL);
const fill = new THREE.PointLight(0xf0e8e0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.3, SEPIA = false, VIDEO = 0, VT = 0;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.visible = true; o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.4 : 0); }
function malAt(p, yaw, face, walk = 0, torch = true) { pAt(mal, p, yaw, walk); mal.faceMat.map = face || MF.calm; TORCH.visible = torch;
  if (torch) { mal.R.sh.rotation.x = -1.2; const a = W2(mal.R.el, 0, -0.3, 0.2); FL.position.copy(a); const d = V(Math.sin(yaw), -0.25, Math.cos(yaw)); FL.target.position.copy(a).addScaledVector(d, 4); FL.intensity = 30; } }
function klaAt(perch = true) { pAt(kla, V(KX + 2.2, perch ? 1.5 : 0, -0.2), -Math.PI / 2 + 0.3); kla.root.scale.setScalar(0.42); if (perch) sitPose(kla); kla.faceMat.map = KF.smile; kla.R.sh.rotation.x = -0.8; }
function knock(u) { const k = (u * 2.2) % 1; kla.R.el.rotation.x = -0.9 * Math.max(0, 1 - k * 3); }
function ropes(slack) { ROPES.forEach((r, i) => { const a = BOLL[i].position.clone().add(V(0, 0.3, 0)); const b = slack ? V(BOLL[i].position.x + (i ? 0.4 : -0.4), -1.1, 0.6) : V(i ? 5.5 : -5.5, 0.9, 1.9).add(SHIP.position).sub(SHIP0); ropeSet(a, b, r); }); }
function reset() { for (const p of ALLP) { p.root.visible = false; p.root.scale.setScalar(1); } SEPIA = false; VIDEO = 0; FILL = 0.3; hemi.intensity = 0.9; hemi.color.setHex(0x8090c0); moon.intensity = 0.6; sunL.intensity = 0; FL.intensity = 0;
  scene.fog.color.setHex(0x0c1220); scene.fog.density = 0.025; scene.background.copy(scene.fog.color); SHIP.visible = true; SHIP.position.copy(SHIP0); SHIP.rotation.set(0, 0, 0); GANG.visible = true; LAMPS.forEach(l => l.intensity = 4); PHONE.visible = false; MOON.visible = true; ropes(false); WATER.material.map.offset.set(0, 0); }
function morning() { sunL.intensity = 1.5; hemi.intensity = 1.5; hemi.color.setHex(0xe8e4e0); moon.intensity = 0; MOON.visible = false; LAMPS.forEach(l => l.intensity = 0); scene.fog.color.setHex(0x9aa0a8); scene.fog.density = 0.02; scene.background.copy(scene.fog.color);
  SHIP.visible = false; GANG.visible = false; ropes(true); PHONE.visible = true; FILL = 0.4; }
function hold() { scene.fog.color.setHex(0x0a0806); scene.fog.density = 0.04; scene.background.copy(scene.fog.color); LAMPS.forEach(l => l.intensity = 0); hemi.intensity = 0.5; }
function waves(u) { WATER.material.map.offset.set(u * 0.01, u * 0.02); }
const DK = V(-0.5, 0.82, 3.4);  // Malte an Deck
const SHOT = {
  flash(u, D) {               // Vorblende: Klabautermann auf dem Balken, Hammer erhoben
    reset(); hold(); klaAt(); kla.faceMat.map = KF.creepy; kla.R.el.rotation.x = -0.9; const h = headW(kla); look(h.clone().add(V(-0.45, -0.12, 0.3)), h, 40);
  },
  hafen_weit(u, D) {          // Im Hamburger Hafen erzählen sich
    reset(); waves(u); const k = ease(u / (D + 1)); look(V(lerp(-14, -11, k), 3.5, -6), V(0, 2, 4), 54);
  },
  hafen2(u, D) {              // alte Seeleute von einem Wesen, das auf jedem Schiff wohnt.
    reset(); waves(u); look(V(9, 0.4, 12), V(0, 3, 4), 50);
  },
  titel_mann(u, D) {          // Dem Klabautermann.
    reset(); hold(); klaAt(); knock(u); const h = headW(kla); look(h.clone().add(V(-0.9, -0.3, 0.6)), h.clone().add(V(0, -0.1, 0)), 40);
  },
  legende(u, D) {             // Ein kleiner Mann mit roter Mütze und Hammer.
    reset(); hold(); SEPIA = true; klaAt(); knock(u); const h = headW(kla); look(h.clone().add(V(-0.55, -0.15, 0.4)), h, 38);
  },
  hammer(u, D) {              // Solange er klopft, ist das Schiff sicher.
    reset(); hold(); SEPIA = true; klaAt(); knock(u); const hp = W2(HAM, 0, -0.18, 0); look(hp.clone().add(V(-0.35, 0.05, 0.3)), hp, 40);
  },
  warnung(u, D) {             // Doch wer ihn sieht,
    reset(); SEPIA = true; scene.fog.density = 0.03; scene.fog.color.setHex(0x3a4250); scene.background.copy(scene.fog.color); moon.intensity = 1.2; SHIP.position.set(0, 0, 30 + u * 1.5); GANG.visible = false; ROPES.forEach(r => r.visible = false); look(V(-8, 1.5, 12), V(0, 3, 32), 46);
  },
  warnung2(u, D) {            // dessen Schiff kehrt nie mehr heim.
    reset(); SEPIA = true; scene.fog.density = 0.03; scene.fog.color.setHex(0x3a4250); scene.background.copy(scene.fog.color); moon.intensity = 1.2; SHIP.position.set(0, 0, 40 + u * 2); GANG.visible = false; ROPES.forEach(r => r.visible = false); look(V(0, 2, 10), V(0, 3, 40), 44);
  },
  malte(u, D) {               // Malte hatte Nachtwache auf einem alten Museumsschiff
    reset(); ROPES.forEach(r => r.visible = true); waves(u); malAt(V(-1.5, 0, -1.5), Math.PI * 0.95, MF.calm, u * 0.5); faceCam(mal, lerp(2.4, 2.0, ease(u / (D + 1))), 0.5, 0.1, 46, -0.3);
  },
  nacht(u, D) {               // Mitten in der Nacht hörte er etwas unter Deck.
    reset(); malAt(DK, Math.PI * 0.5, MF.calm); faceCam(mal, lerp(1.0, 0.8, ease(u / (D + 1))), 0.3, 0, 42);
  },
  klopfen(u, D) {             // Ein Klopfen.
    reset(); malAt(DK, Math.PI * 0.5, MF.worry); look(V(0.2, 1.9, 3.0), V(1.5, 1.0, 4), 44);
  },
  takt(u, D) {                // Immer im gleichen Takt.
    reset(); hold(); klaAt(); knock(u); kla.root.visible = false; look(V(KX + 0.5, 1.4, 0.8), V(KX + 2.2, 1.95, -0.2), 46);
  },
  deck(u, D) {                // Bevor Malte nach unten geht:
    reset(); malAt(V(0.4, 0.82, 4), Math.PI * 0.5, MF.worry); look(V(-1.6, 2.2, 5.6), V(1.5, 0.9, 4), 46);
  },
  malte_cta(u, D) {           // Folg Mystery Lost.
    reset(); malAt(V(0.4, 0.82, 4), Math.PI * 0.5, MF.worry); faceCam(mal, lerp(0.85, 0.65, ease(u / (D + 1))), 0, 0, 42);
  },
  leer_deck(u, D) {           // Denn auf dem Schiff
    reset(); waves(u); const k = ease(u / (D + 1)); look(V(-7, lerp(3.2, 3.0, k), 4), V(6, 1.5, 4), 50);
  },
  leer_deck2(u, D) {          // war außer ihm niemand mehr.
    reset(); waves(u); malAt(DK, Math.PI * 0.5, MF.worry); look(V(6, 9, 7), V(1, 0.8, 4), 46);
  },
  hallo(u, D) {               // „Hallo? Ist da jemand?
    reset(); malAt(V(1.0, 0.82, 4), Math.PI * 0.5, MF.fear); mal.R.sh.rotation.x = -0.6; FL.target.position.set(1.5, 0.5, 4); look(V(2.6, 1.7, 3.0), headW(mal).add(V(0, -0.3, 0)), 46);
  },
  hallo2(u, D) {              // Das hier ist Privatgelände.“
    reset(); malAt(V(1.0, 0.82, 4), Math.PI * 0.5, MF.fear); faceCam(mal, 0.75, 0.25, 0, 42);
  },
  laderaum(u, D) {            // Im Laderaum (Detail: Schüssel mit Löffel auf dem Wandbalken)
    reset(); hold(); malAt(V(KX - 3.6, 0, 0.6), Math.PI * 0.62, MF.fear, u * 0.4); look(V(KX - 4.4, 1.7, 1.6), V(KX + 0.2, 1.1, -1.6), 50);
  },
  naegel(u, D) {              // steckten frische Holznägel in den alten Planken.
    reset(); hold(); const k = ease(u / (D + 1)); FL.intensity = 30; FL.position.set(KX + 1.3, 1.2, -0.4); FL.target.position.set(KX + 1.3, 0.85, -2); look(V(KX + 1.3, 1.0, lerp(-0.6, -0.9, k)), V(KX + 1.3, 0.85, -2), 40);
  },
  warm(u, D) {                // Noch warm.
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.2), Math.PI, MF.worry); mal.L.sh.rotation.x = -1.3; look(V(KX + 2.1, 1.3, -0.6), V(KX + 1.2, 1.0, -1.9), 44);
  },
  hinter(u, D) {              // Und das Klopfen kam jetzt
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.0), Math.PI, MF.fear); faceCam(mal, 0.7, 0.2, 0, 42);
  },
  hinter2(u, D) {             // direkt von hinter ihm.
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.0), Math.PI, MF.fear); klaAt(); knock(u); look(V(KX + 0.2, 1.3, 0.8), V(KX + 2.2, 1.9, -0.2), 44);
  },
  stimme(u, D) {              // „Nicht hinsehen, Junge.
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.0), Math.PI, MF.fear); FL.intensity = 0; faceCam(mal, lerp(0.7, 0.55, ease(u / (D + 1))), 0, 0, 40);
  },
  stimme2(u, D) {             // Nicht hinsehen.“
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.0), Math.PI, MF.fear); FL.intensity = 0; klaAt(); const h = headW(kla); look(h.clone().add(V(-0.3, -0.05, 0.6)), h.clone().add(V(0, -0.05, 0)), 40);
  },
  umdrehen(u, D) {            // Malte drehte sich trotzdem um.
    reset(); hold(); const y = lerp(Math.PI, Math.PI * 0.1, ease(clamp(u / 1.8, 0, 1))); malAt(V(KX + 1.0, 0, -1.0), y, MF.fear); look(V(KX + 1.3, 1.62, 0.0), headW(mal).add(V(0, -0.05, 0)), 42);
  },
  balken(u, D) {              // Auf einem Balken saß ein kleiner Mann mit roter Mütze.
    reset(); hold(); klaAt(); kla.faceMat.map = KF.smile; knock(u); const k = ease(u / (D + 1)); look(V(KX + lerp(0.6, 1.0, k), 1.5, 0.6), V(KX + 2.2, 1.95, -0.2), 44);
  },
  hammer_stopp(u, D) {        // Und der Hammer in seiner Hand
    reset(); hold(); klaAt(); const h = headW(kla); knock(u * 0.5); look(h.clone().add(V(-0.5, -0.3, 0.45)), h.clone().add(V(0, -0.28, 0)), 40);
  },
  hammer_stopp2(u, D) {       // hörte auf zu klopfen.
    reset(); hold(); klaAt(); kla.faceMat.map = KF.creepy; kla.R.el.rotation.x = 0; kla.head.rotation.y = 0.5; const h = headW(kla); look(h.clone().add(V(-0.5, -0.15, 0.35)), h, lerp(40, 34, ease(u / (D + 1))));
  },
  malte_angst(u, D) {         // „Ich hab nichts gesehen.
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.0), Math.PI * 0.1, MF.fear); mal.head.rotation.y = 0.6; faceCam(mal, 0.7, 0.4, 0, 42);
  },
  malte_angst2(u, D) {        // Wirklich nicht.“
    reset(); hold(); malAt(V(KX + 1.0, 0, -1.0), Math.PI * 0.1, MF.fear); mal.head.rotation.y = -0.5; faceCam(mal, 0.6, -0.2, 0, 40);
  },
  knarren(u, D) {             // Da knarrte das ganze Schiff.
    reset(); waves(u); SHIP.rotation.x = 0.03 * Math.sin(u * 1.4); look(V(-12, 1.2, -3), V(0, 1.5, 4), 50);
  },
  leinen(u, D) {              // Die Leinen spannten sich.
    reset(); waves(u); SHIP.position.z = 4 + 0.15 * ease(clamp(u / D, 0, 1)); ropes(false); look(V(-6.8, 0.8, -1.8), V(-5.8, 0.4, 0.8), 44);
  },
  still(u, D) {               // Und dann wurde es still.
    reset(); waves(u); LAMPS.forEach(l => l.intensity = 1.5); look(V(0, 6, -10), V(0, 0, 6), 50);
  },
  morgen(u, D) {              // Am Morgen war der Liegeplatz leer.
    reset(); morning(); waves(u); const k = ease(u / (D + 1)); look(V(lerp(-14, -11, k), 3.5, -6), V(0, 0, 6), 54);
  },
  weg(u, D) {                 // Das Schiff war weg.
    reset(); morning(); waves(u); look(V(-6.8, 1.2, -2.2), V(-5.8, -0.6, 1.2), 46);
  },
  malte_weg(u, D) {           // Und Malte auch.
    reset(); morning(); waves(u); look(V(-1.5, 1.6, -3.5), V(-1.5, 0.2, 3), 48);
  },
  handy(u, D) {               // Auf der Kaimauer lag nur sein Handy.
    reset(); morning(); const k = ease(u / (D + 1)); look(V(2.5 + 0.25, lerp(0.7, 0.5, k), -0.6 - 0.35), PHONE.position, 40);
  },
  video(u, D) {               // Das letzte Video zeigt nichts.
    reset(); morning(); look(V(2.5, 0.42, -0.62), PHONE.position, 40); VIDEO = 1; VT = u;
  },
  video2(u, D) {              // Man hört nur ein Klopfen.
    reset(); morning(); look(V(2.5, 0.42, -0.62), PHONE.position, 40); VIDEO = 2; VT = u;
  },
  ende(u, D) {                // Wohin ist das Schiff gefahren?
    reset(); SEPIA = false; scene.fog.density = 0.03; scene.fog.color.setHex(0x3a4250); scene.background.copy(scene.fog.color); moon.intensity = 1.2; SHIP.position.set(0, 0, 26 + u * 1.2); GANG.visible = false; ROPES.forEach(r => r.visible = false); waves(u); look(V(-4, 1.5, 0), V(0, 3, 28), 46);
  },
  ende2(u, D) {               // Schreib deine Theorie in die Kommentare.
    reset(); hold(); klaAt(); kla.root.visible = false; look(V(KX + 0.5, 1.4, 0.8), V(KX + 2.2, 1.95, -0.2), lerp(46, 40, ease(u / (D + 1))));
  },
  ende3(u, D) {               // Die beste Theorie wird Teil zwei.
    reset(); morning(); waves(u); look(V(0, 6, -10), V(0, 0, 6), lerp(50, 44, ease(u / (D + 2))));
  },
};
window.HUDDRAW = (t) => {
  if (SEPIA) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,180,130,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (VIDEO) { const pw = W * 0.62, ph = pw * 1.9, px = (W - pw) / 2, py = H * 0.16; ctx.save(); ctx.fillStyle = '#0c0c0e'; ctx.fillRect(px - 10, py - 10, pw + 20, ph + 20); ctx.fillStyle = '#050608'; ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = 'rgba(40,50,70,0.5)'; ctx.fillRect(px, py + ph * 0.3, pw, ph * 0.4);
    const k = (VT * 2.2) % 1; const amp = VIDEO === 2 ? Math.max(0, 1 - k * 4) : 0.05; ctx.fillStyle = '#d8d8d8';
    for (let i = 0; i < 24; i++) { const h = 6 + amp * 120 * (0.5 + 0.5 * Math.sin(i * 1.7)) * (1 - Math.abs(i - 12) / 13); ctx.fillRect(px + pw * 0.1 + i * pw * 0.033, py + ph * 0.8 - h / 2, pw * 0.02, h); }
    ctx.fillStyle = '#ff3030'; ctx.beginPath(); ctx.arc(px + 30, py + 34, 9, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
};

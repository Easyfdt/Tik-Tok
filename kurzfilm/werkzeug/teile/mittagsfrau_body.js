// ================= Die Mittagsfrau: Spreewald (Lausitz), Wiese am Mittag, Dorf mit Glockenturm, Legende =================
scene.fog = new THREE.FogExp2(0xc8ccb0, 0.016); scene.background = new THREE.Color(0xc8ccb0);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  grass: ptex(32, 32, () => { const v = 70 + n() * 40; return [v * 0.7, v * 1.0, v * 0.38]; }),
  hay: ptex(16, 16, () => { const v = 150 + n() * 50; return [v, v * 0.85, v * 0.45]; }),
  water: ptex(16, 16, () => { const v = 40 + n() * 15; return [v * 0.6, v * 0.8, v * 0.7]; }),
  wood: ptex(32, 16, (x, y) => { const v = 70 + n() * 20 + (y % 4 === 0 ? -20 : 0); return [v * 0.85, v * 0.62, v * 0.42]; }),
  plaster: ptex(16, 16, () => { const v = 200 + n() * 25; return [v, v * 0.96, v * 0.88]; }),
  roof: ptex(16, 16, (x, y) => { const v = 90 + n() * 30 + (y % 3 === 0 ? -25 : 0); return [v * 0.8, v * 0.7, v * 0.45]; }),
  leaf: ptex(16, 16, () => { const v = 40 + n() * 30; return [v * 0.6, v * 0.95, v * 0.45]; }),
  bark: ptex(8, 16, () => { const v = 60 + n() * 22; return [v * 0.85, v * 0.75, v * 0.6]; }),
  burnt: ptex(16, 16, () => { const v = 45 + n() * 35; return [v, v * 0.95, v * 0.85]; }),
};
const WD = M(RW(TX.wood, 1, 2), 0xb08a60);
// ---------- Wiese ----------
const GROUND = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), M(RW(TX.grass, 60, 60), 0xb8d890)); GROUND.rotation.x = -Math.PI / 2; scene.add(GROUND);
const NG = 1600; const GRASS = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.7, 0.05), M(RW(TX.grass, 1, 2), 0xd0e890), NG); scene.add(GRASS);
{ const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); for (let i = 0; i < NG; i++) { const x = (rnd() - 0.5) * 40, z = -2 - rnd() * 38; const h = 0.5 + rnd() * 0.8;
  e.set((rnd() - 0.5) * 0.4, rnd() * 3, (rnd() - 0.5) * 0.4); q.setFromEuler(e); m.compose(V(x, h * 0.35, z), q, V(1, h, 1)); GRASS.setMatrixAt(i, m); } }
const HAY = []; for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 7), M(RW(TX.hay, 2, 2), 0xf0d890)); h.position.set(-8 + (i % 3) * 4 + rnd(), 0.8, -10 - Math.floor(i / 3) * 5 + rnd()); scene.add(h); HAY.push(h); }
// Fließ mit Weiden
{ const w = new THREE.Mesh(new THREE.PlaneGeometry(4, 200), M(RW(TX.water, 2, 60), 0x6a9a8a)); w.rotation.x = -Math.PI / 2; w.position.set(16, 0.02, -20); scene.add(w);
  for (let i = 0; i < 12; i++) { const z = 10 - i * 7, x = 13 + (i % 2) * 6; box(0.4, 2.4, 0.4, M(RW(TX.bark), 0x9a8a70), x, 1.2, z); const c = new THREE.Mesh(new THREE.SphereGeometry(1.6, 6, 5), M(RW(TX.leaf, 2, 2), 0x9ac080)); c.scale.y = 0.8; c.position.set(x, 3.2, z); scene.add(c); }
  const kahn = new THREE.Group(); scene.add(kahn); kahn.position.set(15.4, 0.1, 2); box(0.8, 0.25, 4, WD, 0, 0, 0, kahn); }
for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = 45 + rnd() * 30; const x = Math.cos(a) * r, z = -20 + Math.sin(a) * r; const tr = new THREE.Mesh(new THREE.SphereGeometry(3 + rnd() * 2, 6, 5), M(RW(TX.leaf, 2, 2), 0x88a870)); tr.position.set(x, 4, z); scene.add(tr); }
// Sonne
const SUN = new THREE.Mesh(new THREE.SphereGeometry(3, 12, 8), BASIC(0xfff8d8)); SUN.position.set(-20, 60, -80); scene.add(SUN);
// ---------- Dorf (Blockhäuser, Kirchturm mit Glocke) ----------
const DX = -6, DZ = 26;
const houses = [];
for (let i = 0; i < 5; i++) { const g = new THREE.Group(); scene.add(g); g.position.set(DX - 8 + i * 5, 0, DZ + (i % 2) * 3); g.rotation.y = Math.PI;
  box(3.4, 2.2, 3.4, WD, 0, 1.1, 0, g); const r = new THREE.Mesh(new THREE.ConeGeometry(3.0, 1.8, 4), M(RW(TX.roof, 2, 2), 0xb09a60)); r.position.y = 3.1; r.rotation.y = Math.PI / 4; g.add(r);
  box(0.6, 0.6, 0.05, BASIC(0x3a2a1a), 0.9, 1.4, 1.72, g); houses.push(g); }
const HOUSE = houses[2];
const DOOR = new THREE.Group(); HOUSE.add(DOOR); DOOR.position.set(-0.4, 0, 1.72); box(0.8, 1.8, 0.06, M(RW(TX.wood, 1, 2), 0x8a6a48), 0.4, 0.9, 0, DOOR);
const TOWER = new THREE.Group(); scene.add(TOWER); TOWER.position.set(DX + 14, 0, DZ + 4);
{ const pl = M(RW(TX.plaster, 2, 4), 0xf0e8d8); box(3, 9, 3, pl, 0, 4.5, 0, TOWER); box(3.2, 0.3, 3.2, WD, 0, 9.1, 0, TOWER);
  for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) box(0.3, 2.4, 0.3, WD, x, 10.4, z, TOWER);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(2.3, 4, 4), M(RW(TX.roof, 2, 2), 0x6a5a3a)); sp.position.y = 13.6; sp.rotation.y = Math.PI / 4; TOWER.add(sp); box(1.2, 2, 0.06, BASIC(0x2a1a10), 0, 1, -1.52, TOWER); }
const BELL = new THREE.Group(); TOWER.add(BELL); BELL.position.set(0, 11.3, 0);
{ const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.75, 1.1, 10, 1, true), M(null, 0xa08040, { side: THREE.DoubleSide })); b.position.y = -0.6; BELL.add(b); }
// Glockenseil innen (eigener Raum)
const RX = 300;
{ const pl = M(RW(TX.plaster, 2, 2), 0xd8d0c0); box(4, 0.1, 4, WD, RX, 0, 0); box(4, 6, 0.2, pl, RX, 3, -2); box(0.2, 6, 4, pl, RX - 2, 3, 0); box(0.2, 6, 4, pl, RX + 2, 3, 0); }
const ROPE = new THREE.Group(); scene.add(ROPE); ROPE.position.set(RX, 6, -0.5); box(0.04, 5.2, 0.04, M(null, 0xc0a070), 0, -2.6, 0, ROPE); box(0.08, 0.3, 0.08, M(null, 0xa04030), 0, -4.9, 0, ROPE);
const ROPEL = new THREE.PointLight(0x9ab0ff, 0, 8, 1.4); ROPEL.position.set(RX + 1, 3, 1.5); scene.add(ROPEL);
// ---------- Legende (Sepia): anderes Feld ----------
const LX = -300;
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M(RW(TX.grass, 16, 16), 0xd0d090)); g.rotation.x = -Math.PI / 2; g.position.set(LX, 0.01, 0); scene.add(g);
  for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.4, 7), M(RW(TX.hay, 2, 2), 0xf0d890)); h.position.set(LX - 6 + i * 3, 0.7, -6 - (i % 2) * 2); scene.add(h); } }
// ---------- Schatten & Brandfleck ----------
const SHM = new THREE.MeshBasicMaterial({ color: 0x203018, transparent: true, opacity: 0.55, depthWrite: false });
const SH_W = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.6), SHM); SH_W.rotation.x = -Math.PI / 2; scene.add(SH_W);
const SH_F = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 2.4), SHM); SH_F.rotation.x = -Math.PI / 2; scene.add(SH_F);
const BURNT = new THREE.Mesh(new THREE.CircleGeometry(0.9, 10), M(RW(TX.burnt, 2, 2), 0x6a5a48)); BURNT.rotation.x = -Math.PI / 2; BURNT.position.set(0, 0.015, -2.9); scene.add(BURNT);
// ================= Figuren =================
const WF = { calm: faceTex({ skin: '#d8a888', hair: '#c8c8c0', beard: true }), worry: faceTex({ skin: '#d8a888', hair: '#c8c8c0', beard: true, fear: 0.45 }), fear: faceTex({ skin: '#d8a888', hair: '#c8c8c0', beard: true, fear: 0.95 }) };
const wil = person({ face: WF.calm, top: 0xe0d8c0, pants: 0x5a4a38, skinHex: 0xd8a888, hairHex: 0xc8c8c0, shoe: 0x3a2a1a });
const HAT = new THREE.Group(); wil.head.add(HAT); HAT.position.y = 0.17; { const hm = M(RW(TX.hay, 2, 2), 0xf0d890); box(0.5, 0.03, 0.5, hm, 0, 0, 0, HAT); box(0.26, 0.12, 0.26, hm, 0, 0.07, 0, HAT); }
const SCYTHE = new THREE.Group(); wil.R.el.add(SCYTHE); { box(0.04, 1.6, 0.04, WD, 0, -0.2, 0.05, SCYTHE); const bl = box(0.8, 0.08, 0.02, M(null, 0xa0a8b0), 0.35, -1.0, 0.05, SCYTHE); bl.rotation.z = 0.15; }
const mf = person({ face: faceTex({ skin: '#f0f0ec', hair: '#f0f0ec', female: true, smile: 0, creepy: true }), top: 0xf4f4f0, pants: 0xf4f4f0, skinHex: 0xf0f0ec, hairHex: 0xf0f0ec, shoe: 0xf0f0ec, longHair: true });
const MFW = M(null, 0xf8f8f4);
{ const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.42, 1.0, 8), MFW); skirt.position.y = -0.55; mf.hips.add(skirt);
  const veil = box(0.34, 0.42, 0.34, new THREE.MeshLambertMaterial({ color: 0xd8d8d0, transparent: true, opacity: 0.8 }), 0, 0.02, 0.01, mf.head); veil.name = 'veil'; }
const SICKLE = new THREE.Group(); mf.R.el.add(SICKLE); { box(0.04, 0.3, 0.04, WD, 0, -0.35, 0.02, SICKLE); const arc = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 4, 10, Math.PI * 1.1), M(null, 0xb8c0c8)); arc.position.set(0.1, -0.55, 0.02); arc.rotation.z = -0.4; SICKLE.add(arc); }
const MFL = new THREE.PointLight(0xffffff, 0, 3, 1.4); scene.add(MFL);
const wife = person({ face: faceTex({ skin: '#e0b090', hair: '#8a7a6a', female: true, fear: 0.8 }), top: 0x6a4a5a, pants: 0x3a3040, skinHex: 0xe0b090, hairHex: 0x8a7a6a, shoe: 0x2a2018, bun: true, apron: 0xe8e0d0 });
const oldb = person({ face: faceTex({ skin: '#d8a888', hair: '#5a4a3a', beard: true, fear: 0.7 }), top: 0x8a7a5a, pants: 0x4a3a2a, skinHex: 0xd8a888, hairHex: 0x5a4a3a, shoe: 0x2a2018 });
const ALLP = [wil, mf, wife, oldb]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0xfff8e0, 0x6a7a50, 2.4); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d0, 1.4); sun.position.set(-20, 60, -40); scene.add(sun);
const fill = new THREE.PointLight(0xfff0e0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25, SEPIA = false, DIM = 0, NIGHT = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
const WP = V(0.6, 0, -4.6), FP = V(0, 0, -2.9);
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); }
function wilAt(p, yaw, face, walk = 0) { pAt(wil, p, yaw, walk); wil.faceMat.map = face || WF.calm; SH_W.visible = true; SH_W.position.set(p.x + 0.25, 0.012, p.z + 0.75); SH_W.rotation.z = 0.3; }
function mow(u) { wil.R.sh.rotation.x = -0.9; wil.L.sh.rotation.x = -0.7; wil.chest.rotation.y = 0.5 * Math.sin(u * 3); wil.chest.rotation.x = 0.25; }
function mfAt(p = FP, yaw = 0) { pAt(mf, p, yaw); mf.R.sh.rotation.x = -0.25; SH_F.visible = true; SH_F.position.set(p.x - 0.35, 0.012, p.z - 1.1); SH_F.rotation.z = 0.3; MFL.position.copy(p).add(V(0, 1.6, 1.2)); MFL.intensity = 0.25; }
function mood(k) { DIM = k; hemi.intensity = lerp(2.4, 1.5, k); sun.intensity = lerp(1.4, 0.9, k); scene.fog.color.setHex(k > 0.5 ? 0xb8bca8 : 0xc8ccb0); scene.background.copy(scene.fog.color); }
function night() { NIGHT = true; hemi.intensity = 0.7; hemi.color.setHex(0x8090c0); sun.intensity = 0.25; sun.color.setHex(0xa0b0ff); scene.fog.color.setHex(0x141824); scene.background.copy(scene.fog.color); SUN.visible = false; }
function resetAll() { for (const p of ALLP) p.root.visible = false; SEPIA = false; FILL = 0.25; NIGHT = false; hemi.color.setHex(0xfff8e0); sun.color.setHex(0xfff0d0); SUN.visible = true; mood(0);
  SH_W.visible = SH_F.visible = false; MFL.intensity = 0; ROPEL.intensity = 0; BELL.rotation.z = 0; ROPE.rotation.z = 0; DOOR.rotation.y = 0; BURNT.visible = TT > TL.marks.glocke + 1; SICKLE.rotation.set(0, 0, 0); }
const reset = resetAll;
function legend() { SEPIA = true; }
const SHOT = {
  flash(u, D) {               // Vorblende: weiße Frau mit Tuch vor dem Gesicht, ganz nah
    reset(); mood(0.8); mfAt(FP, Math.PI); FILL = 0.08; faceCam(mf, 0.75, 0, 0, 40);
  },
  spreewald(u, D) {           // Im Spreewald, zwischen Wiesen und dunklen Fließen,
    reset(); const k = ease(u / (D + 1)); look(V(lerp(5, 6, k), 3, 18), V(16, 1, -10), 50);
  },
  fliess(u, D) {              // … erzählen die Sorben bis heute
    reset(); look(V(16, 1.0, -1), V(16, 0.4, -14), 48);
  },
  feld_weit(u, D) {           // … von der Mittagsfrau.
    reset(); mood(0.3); const k = ease(u / (D + 1)); look(V(2, lerp(1.6, 1.3, k), lerp(4, 2.5, k)), V(0, 1, -14), 46);
  },
  legende(u, D) {             // Eine Frau ganz in Weiß, mit einer Sichel in der Hand.
    reset(); legend(); mfAt(V(LX, 0, -2), 0); mf.R.sh.rotation.x = -0.6; const k = ease(u / (D + 1)); look(V(LX + 0.4, lerp(0.8, 1.2, k), 2.5), V(LX, 1.0, -2), 46);
  },
  sonne(u, D) {               // Sie erscheint, wenn die Sonne am höchsten steht.
    reset(); legend(); look(V(LX, 1.5, 6), V(LX - 3, 12, -10), 56);
  },
  bauer_alt(u, D) {           // Und wer dann noch auf dem Feld arbeitet, dem stellt sie Fragen.
    reset(); legend(); pAt(oldb, V(LX + 1, 0, -1), -0.6); mfAt(V(LX - 0.6, 0, -2.2), 0.6); look(V(LX + 3, 1.4, 2.5), V(LX, 1.1, -1.6), 46);
  },
  kirchturm(u, D) {           // Bis die Glocke läutet.
    reset(); legend(); look(V(12.5, 2, DZ - 6), TOWER.position.clone().add(V(0, 10, 0)), 52);
  },
  wiese(u, D) {               // Wilhelm wollte sein Heu noch vor dem Gewitter einbringen.
    reset(); wilAt(WP, Math.PI * 0.9); mow(u); const k = ease(u / (D + 1)); look(V(WP.x + lerp(3, 2.4, k), 1.4, WP.z + 2.6), headW(wil).add(V(0, -0.4, 0)), 46);
  },
  dorf(u, D) {                // Das ganze Dorf saß beim Mittagessen.
    reset(); look(V(DX + 2, 1.7, DZ - 9), V(DX + 4, 2.5, DZ), 50);
  },
  wil_allein(u, D) {          // Nur er stand noch draußen auf der Wiese. (Detail: weiße Gestalt am Feldrand)
    reset(); wilAt(WP, Math.PI * 0.9); mow(u); mfAt(V(-1, 0, -18), 0.1); SH_F.visible = false; MFL.intensity = 0; const k = ease(u / (D + 1)); look(V(lerp(2.5, 2.8, k), 1.7, 0), V(-1.5, 1, -14), 46);
  },
  wil_stockt(u, D) {          // Und dann wurde es still.
    reset(); mood(0.4); wilAt(WP, Math.PI * 0.9, WF.worry); wil.R.sh.rotation.x = -0.9; wil.L.sh.rotation.x = -0.7; wil.head.rotation.y = 0.4 * ease(clamp(u / 1.2, 0, 1)); faceCam(wil, 0.95, 0.4, 0.0, 42);
  },
  gras_still(u, D) {          // Keine Grille. Kein Vogel.
    reset(); mood(0.5); look(V(2, 0.35, -2), V(-2, 0.5, -9), 48);
  },
  wil_ruecken(u, D) {         // Bevor Wilhelm sich umdreht:
    reset(); mood(0.5); wilAt(WP, Math.PI * 0.9, WF.worry); wil.R.sh.rotation.x = -0.9; look(V(WP.x + 0.4, 1.5, WP.z + 2.4), headW(wil).add(V(0, -0.2, 0)), 44);
  },
  wil_cta(u, D) {             // Folg Mystery Lost.
    reset(); mood(0.5); wilAt(WP, Math.PI * 0.9, WF.worry); wil.R.sh.rotation.x = -0.9; faceCam(wil, lerp(0.9, 0.7, ease(u / (D + 1))), 0.1, 0, 42);
  },
  gras_hinter(u, D) {         // Denn hinter ihm stand jemand im hohen Gras.
    reset(); mood(0.6); wilAt(WP, Math.PI * 0.9, WF.worry); mfAt(FP, Math.PI + 0.1); const k = ease(u / (D + 1)); look(V(lerp(5.8, 5.2, k), 1.3, -3.5), V(0.3, 1.1, -3.75), 46);
  },
  wil_dreht(u, D) {           // „Wer ist da? Das ist mein Feld.“
    reset(); mood(0.6); wilAt(WP, Math.PI * 0.9 + Math.PI * ease(clamp(u / 2.0, 0, 1)) * 0.95, WF.fear); look(V(WP.x - 0.3, 1.55, WP.z + 0.85), V(WP.x, 1.5, WP.z), 42);
  },
  frau_steht(u, D) {          // Eine Frau in einem weißen Kleid.
    reset(); mood(0.6); mfAt(FP, Math.PI + 0.1); const k = ease(u / (D + 1)); look(V(FP.x + 0.6, lerp(0.5, 1.0, k), FP.z - 3.2), V(FP.x, 1.0, FP.z), 46);
  },
  tuch(u, D) {                // Ihr Gesicht war hinter einem Tuch verborgen.
    reset(); mood(0.7); mfAt(FP, Math.PI + 0.1); FILL = 0.08; faceCam(mf, lerp(0.9, 0.7, ease(u / (D + 1))), 0.15, 0, 40);
  },
  schatten(u, D) {            // Und ihr Schatten fiel in die falsche Richtung.
    reset(); mood(0.7); mfAt(FP, Math.PI + 0.1); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); look(V(FP.x + 2.4, 2.6, FP.z + 1.2), V(FP.x - 0.2, 0, FP.z - 0.6), 50);
  },
  sonne2(u, D) {              // Zur Sonne hin.
    reset(); mood(0.7); mfAt(FP, Math.PI + 0.1); look(V(FP.x + 0.5, 0.4, FP.z + 1.2), SUN.position.clone().multiplyScalar(0.2), 52);
  },
  frau_spricht(u, D) {        // „Erzähl mir, wie man Flachs spinnt.“
    reset(); mood(0.75); mfAt(FP, Math.PI + 0.1); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); look(V(WP.x + 0.4, 1.6, WP.z + 0.6), headW(mf), 40);
  },
  frau_nah(u, D) {            // „Und hör nicht auf, bis die Glocke schlägt.“
    reset(); mood(0.8); mfAt(FP, Math.PI + 0.1); FILL = 0.08; faceCam(mf, lerp(0.65, 0.5, ease(u / (D + 1))), 0, 0, 40);
  },
  erzaehlt(u, D) {            // Wilhelm erzählte.
    reset(); mood(0.8); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); wil.L.sh.rotation.x = -0.5 - 0.2 * Math.sin(u * 4); faceCam(wil, 1.0, 0.5, 0, 42);
  },
  flachs(u, D) {              // Vom Säen, vom Rösten, vom Brechen.
    reset(); mood(0.8); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); mfAt(FP, Math.PI + 0.1); look(V(5.0, 1.2, -3.4), V(0.3, 1.2, -3.75), 50);
  },
  wil_heiser(u, D) {          // Seine Stimme wurde heiser. Sein Mund wurde trocken.
    reset(); mood(0.85); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); faceCam(wil, lerp(0.75, 0.55, ease(u / (D + 1))), 0.1, -0.02, 40);
  },
  turm_still(u, D) {          // Und die Glocke im Dorf schwieg.
    reset(); mood(0.85); look(TOWER.position.clone().add(V(-4, 9, -9)), TOWER.position.clone().add(V(0, 11, 0)), 46);
  },
  wil_bitte(u, D) {           // „Ich weiß nichts mehr. Bitte.“
    reset(); mood(0.9); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); wil.chest.rotation.x = 0.3; faceCam(wil, 0.7, -0.3, -0.05, 40);
  },
  sichel(u, D) {              // Die Frau hob die Sichel.
    reset(); mood(0.95); mfAt(FP, Math.PI + 0.1); const k = ease(clamp(u / 1.2, 0, 1)); mf.R.sh.rotation.x = lerp(-0.25, -2.6, k); look(V(WP.x + 0.2, 1.3, WP.z + 0.4), V(FP.x, 1.8, FP.z), 48);
  },
  glocke(u, D) {              // Da begann die Glocke zu läuten.
    reset(); BELL.rotation.z = 0.5 * Math.sin(u * 3.2); look(TOWER.position.clone().add(V(-3, 10.5, -4)), TOWER.position.clone().add(V(0, 10.9, 0)), 46);
  },
  leer(u, D) {                // Und die Frau war fort.
    reset(); wilAt(V(WP.x, 0, WP.z), Math.PI * 1.85, WF.fear); look(V(WP.x + 0.8, 1.4, WP.z - 1.6), V(FP.x, 1.0, FP.z), 46);
  },
  gras_schwarz(u, D) {        // Nur das Gras, wo sie gestanden hatte,
    reset(); const k = ease(u / (D + 1)); look(V(1.2, lerp(2.2, 1.6, k), -0.3), V(0, 0, -2.9), 48);
  },
  gras_nah(u, D) {            // … war schwarz und verdorrt.
    reset(); look(V(0.6, 1.0, -1.5), V(0, 0, -3.0), 50);
  },
  heim(u, D) {                // Wilhelm lief heim.
    reset(); mood(0.3); wilAt(V(HOUSE.position.x + 0.5, 0, HOUSE.position.z - 9 + u * 1.3), 0, WF.fear, u * 1.5); look(V(HOUSE.position.x + 3, 1.6, HOUSE.position.z - 4), headW(wil).add(V(0, -0.3, 0)), 46);
  },
  tuer(u, D) {                // Seine Frau öffnete die Tür und erschrak.
    reset(); mood(0.3); DOOR.rotation.y = -1.4 * ease(clamp(u / 2.2, 0, 1)); pAt(wife, V(HOUSE.position.x + 0.0, 0, HOUSE.position.z - 2.0), Math.PI); wife.L.sh.rotation.x = -1.2; wife.R.sh.rotation.x = -1.2;
    look(V(HOUSE.position.x + 0.3, 1.6, HOUSE.position.z - 4.4), headW(wife), 44);
  },
  frau_haus(u, D) {           // Sie sagte: Wilhelm, du warst drei Tage fort.
    reset(); mood(0.3); DOOR.rotation.y = -1.4; pAt(wife, V(HOUSE.position.x + 0.0, 0, HOUSE.position.z - 2.0), Math.PI); wife.L.sh.rotation.x = -1.2; wife.R.sh.rotation.x = -1.2; faceCam(wife, 0.8, 0.2, 0, 42);
  },
  turm_nacht(u, D) {          // Und in diesen drei Tagen hat
    reset(); night(); const k = ease(u / (D + 1)); look(TOWER.position.clone().add(V(-8, lerp(2, 3, k), -12)), TOWER.position.clone().add(V(0, 9, 0)), 50);
  },
  seil(u, D) {                // … niemand im Dorf die Glocke geläutet.
    reset(); night(); ROPEL.intensity = 1.5; ROPE.rotation.z = 0.08 * Math.sin(u * 1.6); look(V(RX + 1.4, 1.5, 2.2), V(RX, 2.2, -0.5), 48);
  },
  ende(u, D) {                // Wer hat die Glocke geläutet?
    reset(); night(); BELL.rotation.z = 0.12 * Math.sin(u * 1.4); look(TOWER.position.clone().add(V(-3, 10.5, -4)), TOWER.position.clone().add(V(0, 10.9, 0)), 46);
  },
  ende2(u, D) {               // Ein Mensch oder die Mittagsfrau selbst?
    reset(); night(); mfAt(V(-1, 0, -18), 0.1); SH_F.visible = false; MFL.intensity = 1.2; const k = ease(u / (D + 1)); look(V(4, 1.6, 1.5), V(-4, 1, lerp(-16, -20, k)), 44);
  },
  ende3(u, D) {               // Schreib A oder B in die Kommentare.
    reset(); night(); ROPEL.intensity = 1.2; ROPE.rotation.z = 0.08 * Math.sin(u * 1.6); look(V(RX + 1.0, 1.2, 1.6), V(RX, 1.8, -0.5), 50);
  },
  ende4(u, D) {               // Die Mehrheit entscheidet Teil zwei.
    reset(); night(); mfAt(FP, Math.PI + 0.1); SH_F.visible = false; MFL.intensity = 0.4; FILL = 0.1; faceCam(mf, lerp(1.2, 0.8, ease(u / (D + 2))), 0, 0, 42);
  },
};
window.HUDDRAW = (t) => {
  if (SEPIA) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,170,120,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

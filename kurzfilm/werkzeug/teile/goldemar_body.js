// ================= König Goldemar: Ruine Hardenstein an der Ruhr (Witten), Rittersaal, Küche, Flur zu Hause =================
const FOGC = new THREE.Color(0x232a3a);
scene.fog = new THREE.FogExp2(0x232a3a, 0.022); scene.background = FOGC.clone();
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  stone: ptex(32, 32, (x, y) => { const row = Math.floor(y / 8), off = row % 2 ? 8 : 0; const j = (y % 8 === 0) || ((x + off) % 16 === 0); const v = j ? 70 : 118 + n() * 34; return [v * 0.95, v * 0.88, v * 0.78]; }),
  grass: ptex(32, 32, () => { const v = 40 + n() * 26; return [v * 0.6, v * 0.85, v * 0.5]; }),
  leaf: ptex(16, 16, () => { const v = 26 + n() * 26; return [v * 0.5, v * 0.7, v * 0.42]; }),
  bark: ptex(8, 16, () => { const v = 50 + n() * 22; return [v * 0.9, v * 0.75, v * 0.6]; }),
  water: ptex(32, 32, (x, y) => { const v = 30 + n() * 16 + (y % 6 === 0 ? 14 : 0); return [v * 0.6, v * 0.75, v]; }),
  wood: ptex(32, 16, (x, y) => { const v = 80 + n() * 20 + (y % 4 === 0 ? -20 : 0); return [v * 0.9, v * 0.65, v * 0.42]; }),
  floor: ptex(32, 32, (x, y) => { const v = (x % 16 === 0 || y % 16 === 0) ? 70 : 110 + n() * 20; return [v, v * 0.95, v * 0.88]; }),
  flour: ptex(16, 16, () => { const v = 215 + n() * 30; return [v, v * 0.98, v * 0.94]; }),
  wall: ptex(16, 16, () => { const v = 175 + n() * 20; return [v, v * 0.97, v * 0.9]; }),
  tile: ptex(32, 32, (x, y) => { const v = (x % 8 === 0 || y % 8 === 0) ? 90 : 150 + n() * 18; return [v * 0.85, v * 0.82, v * 0.78]; }),
};
const SM = M(RW(TX.stone, 2, 2), 0xc8bca8);
// ---------- Außen: Ruhrufer, Ruine ----------
const GROUND = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), M(RW(TX.grass, 60, 60), 0x7a9a6a)); GROUND.rotation.x = -Math.PI / 2; scene.add(GROUND);
const RIVER = new THREE.Mesh(new THREE.PlaneGeometry(300, 40), M(RW(TX.water, 40, 6), 0x6a88a8)); RIVER.rotation.x = -Math.PI / 2; RIVER.position.set(0, 0.05, 32); scene.add(RIVER);
const RZ = -12;   // Ruine
function wallSeg(x, z, w, h, d, ry = 0) { const m = box(w, h, d, SM, x, h / 2, z); m.rotation.y = ry; return m; }
{ // Palas: vier Mauern mit Fensterlöchern, unterschiedlich hoch abgebrochen
  wallSeg(-5, RZ, 1, 7, 10); wallSeg(5, RZ, 1, 5.5, 10);
  wallSeg(-3.2, RZ - 5, 4.6, 8, 1); wallSeg(3.2, RZ - 5, 4.6, 6.4, 1); box(1.8, 2.2, 1, SM, 0, 6.9, RZ - 5);   // Rückwand mit Fensterloch
  wallSeg(-3.6, RZ + 5, 2.8, 4, 1); wallSeg(3.6, RZ + 5, 2.8, 3, 1); box(1.6, 1.0, 1, SM, 0, 3.6, RZ + 5);   // Torbogen vorn
  wallSeg(-1.4, RZ + 5, 0.8, 3.1, 1); wallSeg(1.4, RZ + 5, 0.8, 3.1, 1);
  // Turmstumpf
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 9, 8), SM); tw.position.set(-7.5, 4.5, RZ - 4); scene.add(tw);
  // Mauerreste, Steine
  for (let i = 0; i < 26; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2 + rnd() * 0.45, 0), SM); r.position.set(-8 + rnd() * 16, 0.15, RZ + 6 + rnd() * 6); if (Math.abs(r.position.x) < 1.6) r.position.x += 3.5; scene.add(r); }
  box(3.4, 0.45, 0.8, SM, 0, 0.225, -1.6);   // niedriger Mauerrest, auf dem Emre sitzt
}
// Nische mit kleiner Küchenschürze (verstecktes Detail)
const NICHE = box(0.8, 1.1, 0.3, BASIC(0x0c0a08), 3.0, 1.6, RZ + 5.36);
const APRON = new THREE.Group(); scene.add(APRON); APRON.position.set(3.0, 1.85, RZ + 5.56);
box(0.04, 0.04, 0.06, M(null, 0x4a3a2a), 0, 0.12, -0.02, APRON); box(0.3, 0.42, 0.02, M(null, 0xd8d0bc), 0, -0.12, 0, APRON); box(0.34, 0.03, 0.025, M(null, 0xc8c0aa), 0, 0.06, 0.005, APRON);
// Bäume
{ const TI = []; for (let i = 0; i < 140; i++) { const a = rnd() * Math.PI * 2, r = 14 + rnd() * 50; const x = Math.cos(a) * r, z = Math.sin(a) * r - 10; if (z > 10 && z < 54) continue; TI.push([x, z, 0.8 + rnd() * 0.7]); }
  for (let i = 0; i < 50; i++) TI.push([-120 + rnd() * 240, 56 + rnd() * 20, 0.8 + rnd() * 0.6]);
  const tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.3, 4, 5), M(RW(TX.bark, 1, 2), 0x7a6a5a), TI.length), cr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(2.6, 0), M(RW(TX.leaf, 2, 2), 0x5a7a4a), TI.length); const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  TI.forEach(([x, z, s], i) => { m.compose(V(x, 2 * s, z), q, V(s, s, s)); tr.setMatrixAt(i, m); m.compose(V(x, 5 * s, z), q, V(s, s * 1.3, s)); cr.setMatrixAt(i, m); }); scene.add(tr); scene.add(cr); }
// Staubfeld mit Fußspuren vor Emre
const DUST = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.2), M(RW(TX.flour, 2, 6), 0xf0ece4)); DUST.rotation.x = -Math.PI / 2; DUST.position.set(0, 0.02, -3.7); scene.add(DUST);
const PRINTS = []; for (let i = 0; i < 10; i++) { const p = box(0.07, 0.004, 0.11, M(null, 0x6a5a4a), (i % 2 ? 0.07 : -0.07), 0.025, -5.15 + i * 0.29); PRINTS.push(p); }
function showPrints(k) { PRINTS.forEach((p, i) => p.visible = i < k); }
// Fahrrad
const BIKE = new THREE.Group(); scene.add(BIKE);
{ const BM = M(null, 0x2a5a8a), TM = M(null, 0x161616); for (const z of [-0.55, 0.55]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.035, 5, 14), TM); w.position.set(0, 0.35, z); w.rotation.y = Math.PI / 2; BIKE.add(w); }
  box(0.05, 0.05, 0.9, BM, 0, 0.62, 0, BIKE); box(0.05, 0.5, 0.05, BM, 0, 0.5, -0.2, BIKE); box(0.05, 0.45, 0.05, BM, 0, 0.55, 0.5, BIKE); box(0.5, 0.04, 0.04, TM, 0, 0.8, 0.5, BIKE);
  box(0.14, 0.05, 0.26, TM, 0, 0.78, -0.22, BIKE); }
const SADDLE_DUST = box(0.13, 0.008, 0.22, M(RW(TX.flour, 1, 1), 0xf4f0e8), 0, 0.81, -0.22, BIKE);
const HANDPRINT = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.13), new THREE.MeshLambertMaterial({ map: ctex(16, 16, (g) => { g.fillStyle = '#6a5a48'; g.beginPath(); g.ellipse(8, 10, 4, 4, 0, 0, 7); g.fill(); for (let i = 0; i < 4; i++) g.fillRect(4 + i * 2.4, 1, 1.5, 6); g.fillRect(2, 7, 2, 1.5); }), transparent: true, alphaTest: 0.3 }));
HANDPRINT.rotation.x = -Math.PI / 2; HANDPRINT.position.set(0, 0.816, -0.22); BIKE.add(HANDPRINT);
// ---------- Rittersaal (Legende) ----------
const HX = 400, HZ = 0;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), M(RW(TX.floor, 6, 5), 0x9a8a78)); fl.rotation.x = -Math.PI / 2; fl.position.set(HX, 0.01, HZ); scene.add(fl);
  box(14, 6, 0.6, SM, HX, 3, HZ - 6); box(0.6, 6, 12, SM, HX - 7, 3, HZ); box(0.6, 6, 12, SM, HX + 7, 3, HZ); box(14, 0.4, 12, M(RW(TX.wood, 4, 4), 0x6a4a30), HX, 6, HZ);
  const WM = M(RW(TX.wood, 2, 1), 0x8a6040); box(5, 0.12, 1.4, WM, HX, 0.85, HZ - 1); for (const [x, z] of [[-2.3, -1.5], [2.3, -1.5], [-2.3, -0.5], [2.3, -0.5]]) box(0.12, 0.8, 0.12, WM, HX + x, 0.4, HZ + z);
  for (const x of [-1.2, 1.2]) { box(0.6, 0.5, 0.6, WM, HX + x, 0.25, HZ + 0.1); box(0.6, 1.1, 0.08, WM, HX + x, 0.75, HZ + 0.38); }
  const fire = box(1.6, 1.0, 0.5, BASIC(0xff9a40), HX - 4, 0.6, HZ - 5.6); box(2.2, 0.3, 0.8, SM, HX - 4, 1.4, HZ - 5.5);
  for (let i = 0; i < 6; i++) box(0.05, 0.16, 0.05, M(null, 0xe8dcc0), HX - 2 + i * 0.8, 0.99, HZ - 1 + (i % 2 ? 0.3 : -0.3));
  const l1 = new THREE.PointLight(0xffa850, 3.4, 16, 1.1); l1.position.set(HX - 3, 2.2, HZ - 3.5); scene.add(l1); const l2 = new THREE.PointLight(0xffb060, 2.2, 12, 1.1); l2.position.set(HX + 1, 2.4, HZ + 1); scene.add(l2); }
const PLATE = box(0.3, 0.03, 0.3, M(null, 0xc8c0b0), HX + 1.2, 0.93, HZ - 0.8);
const GOBLET = new THREE.Group(); scene.add(GOBLET); { const gm = M(null, 0xc8a040); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.035, 0.13, 7), gm); c.position.y = 0.1; GOBLET.add(c); box(0.02, 0.06, 0.02, gm, 0, 0.03, 0, GOBLET); box(0.09, 0.01, 0.09, gm, 0, 0.005, 0, GOBLET); }
const HARP = new THREE.Group(); scene.add(HARP); HARP.position.set(HX + 1.9, 0, HZ + 0.3);
{ const hm = M(RW(TX.wood, 1, 1), 0xa87a40); box(0.06, 1.1, 0.06, hm, -0.25, 0.55, 0, HARP); box(0.6, 0.06, 0.06, hm, 0.05, 1.1, 0, HARP); const d = box(0.06, 1.2, 0.06, hm, 0.3, 0.6, 0, HARP); d.rotation.z = 0.5;
  for (let i = 0; i < 6; i++) box(0.006, 0.9 - i * 0.12, 0.006, BASIC(0xe8e0c8), -0.17 + i * 0.07, 0.6 + i * 0.05, 0, HARP); }
// Küche (Legende)
const KX = 400, KZ = 40;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), M(RW(TX.floor, 5, 4), 0x8a7a68)); fl.rotation.x = -Math.PI / 2; fl.position.set(KX, 0.01, KZ); scene.add(fl);
  box(10, 4, 0.5, SM, KX, 2, KZ - 4); box(0.5, 4, 8, SM, KX - 5, 2, KZ); box(0.5, 4, 8, SM, KX + 5, 2, KZ); box(10, 0.3, 8, M(RW(TX.wood, 3, 3), 0x5a4030), KX, 4, KZ);
  box(2.4, 0.9, 1, M(RW(TX.wood, 2, 1), 0x7a5a3a), KX + 2.5, 0.45, KZ - 3.2); box(1.6, 1.2, 0.8, SM, KX - 3, 0.6, KZ - 3.5); box(1.0, 0.6, 0.3, BASIC(0xc86a30), KX - 3, 0.6, KZ - 3.1);
  const kl = new THREE.PointLight(0xffa060, 3.6, 14, 1.0); kl.position.set(KX - 2, 2.2, KZ - 1.5); scene.add(kl); }
const KFLOUR = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), M(RW(TX.flour, 3, 3), 0xf0ece4)); KFLOUR.rotation.x = -Math.PI / 2; KFLOUR.position.set(KX, 0.02, KZ - 0.5); scene.add(KFLOUR);
const KPRINTS = []; for (let i = 0; i < 8; i++) KPRINTS.push(box(0.06, 0.004, 0.1, M(null, 0x6a5a4a), KX - 1.2 + i * 0.3, 0.025, KZ - 0.5 + (i % 2 ? 0.08 : -0.08)));
const KAPRON = new THREE.Group(); scene.add(KAPRON); KAPRON.position.set(KX + 4.7, 1.6, KZ - 1); KAPRON.rotation.y = -Math.PI / 2;
box(0.3, 0.42, 0.02, M(null, 0xd8d0bc), 0, -0.12, 0, KAPRON); box(0.04, 0.04, 0.06, M(null, 0x4a3a2a), 0, 0.12, -0.02, KAPRON);
// ---------- Zuhause: Flur und Zimmer ----------
const FX = -400, FZ = 0;

{ const WL = M(RW(TX.wall, 2, 2), 0xd8d0c0); const fl = new THREE.Mesh(new THREE.PlaneGeometry(3, 10), M(RW(TX.tile, 3, 10), 0xa8a098)); fl.rotation.x = -Math.PI / 2; fl.position.set(FX, 0.01, FZ); scene.add(fl);
  box(0.2, 2.6, 10, WL, FX - 1.5, 1.3, FZ); box(0.2, 2.6, 7.55, WL, FX + 1.5, 1.3, FZ - 1.225); box(0.2, 2.6, 1.55, WL, FX + 1.5, 1.3, FZ + 4.225); box(0.2, 0.55, 0.9, WL, FX + 1.5, 2.33, FZ + 3); box(3, 0.2, 10, WL, FX, 2.6, FZ); box(3, 2.6, 0.2, WL, FX, 1.3, FZ + 5);
  box(1.0, 2.1, 0.08, M(RW(TX.wood, 1, 2), 0x8a6a4a), FX, 1.05, FZ - 4.9);   // Haustür
  box(0.08, 2.0, 0.9, M(null, 0xe8e4dc), FX + 1.5, 1.06, FZ + 3);   // Zimmertür (rechts)
  // Zimmer hinter der Tür
  const fl2 = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), M(RW(TX.wood, 4, 4), 0x9a7a5a)); fl2.rotation.x = -Math.PI / 2; fl2.position.set(FX + 3.6, 0.01, FZ + 3); scene.add(fl2);
  box(0.2, 2.6, 4, WL, FX + 5.6, 1.3, FZ + 3); box(4, 2.6, 0.2, WL, FX + 3.6, 1.3, FZ + 5); box(4, 2.6, 0.2, WL, FX + 3.6, 1.3, FZ + 1); box(4, 0.2, 4, WL, FX + 3.6, 2.6, FZ + 3);
  box(1.0, 0.45, 2.0, M(null, 0x5a6a8a), FX + 4.9, 0.22, FZ + 3.6); box(0.9, 0.12, 0.5, M(null, 0xe8e8e8), FX + 4.9, 0.5, FZ + 4.4); }
const HALL_L = new THREE.PointLight(0xffe0b0, 0, 6, 1.3); HALL_L.position.set(FX, 2.3, FZ + 1); scene.add(HALL_L);
const GAPLIGHT = box(0.02, 0.05, 0.88, BASIC(0xffe8c0), FX + 1.55, 0.03, FZ + 3);
const ROOML = new THREE.PointLight(0x7a8ab8, 0, 7, 1.3); ROOML.position.set(FX + 4.2, 2.2, FZ + 3.2); scene.add(ROOML);
const SHADOWFEET = [box(0.02, 0.055, 0.09, BASIC(0x141210), FX + 1.565, 0.03, FZ + 2.86), box(0.02, 0.055, 0.09, BASIC(0x141210), FX + 1.565, 0.03, FZ + 3.08)];
const HPRINTS = []; for (let i = 0; i < 9; i++) HPRINTS.push(box(0.06, 0.004, 0.1, M(null, 0xe8e4dc), FX + 0.3 + i * 0.12, 0.02, FZ + 0.2 + i * 0.32 + (i % 2 ? 0.05 : -0.05)));
const FLK = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.012, 0.012), BASIC(0xf4f0e8), 60); FLK.frustumCulled = false; scene.add(FLK); const _fm = new THREE.Matrix4();
function flourFall(on, p) { FLK.visible = on; if (!on) return; for (let i = 0; i < 60; i++) { const ph = (TT * 0.6 + i * 0.137) % 1; _fm.makeTranslation(p.x + Math.sin(i * 7.1) * 0.05, p.y - ph * 0.8, p.z + Math.cos(i * 3.3) * 0.08); FLK.setMatrixAt(i, _fm); } FLK.instanceMatrix.needsUpdate = true; }
// ================= Figuren =================
const EF = { calm: faceTex({ skin: '#c89a78', hair: '#1a1410' }), worry: faceTex({ skin: '#c89a78', hair: '#1a1410', fear: 0.45 }), fear: faceTex({ skin: '#c89a78', hair: '#1a1410', fear: 0.95 }) };
const emre = person({ face: EF.calm, top: 0x3a3a42, pants: 0x2a3448, skinHex: 0xc89a78, hairHex: 0x1a1410, shoe: 0xe0e0e0 });
const knight = person({ face: faceTex({ skin: '#d8b090', hair: '#4a3020', lid: 0.3 }), top: 0x3a4a6a, pants: 0x3a3030, skinHex: 0xd8b090, hairHex: 0x4a3020, shoe: 0x2a2018 });
const boy = person({ face: faceTex({ skin: '#e0b898', hair: '#8a5a30', fear: 0.3 }), top: 0x9a8a70, pants: 0x5a4a3a, skinHex: 0xe0b898, hairHex: 0x8a5a30, shoe: 0x3a2a1a, apron: 0xd8d0bc }); boy.root.scale.setScalar(0.72);
const ALLP = [emre, knight, boy]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x9aa8d0, 0x3a3a30, 2.4); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb8c8ff, 1.1); moon.position.set(-30, 40, 30); scene.add(moon);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const RUINGLOW = new THREE.PointLight(0xffc070, 0, 12, 1.2); RUINGLOW.position.set(0, 2, RZ - 2); scene.add(RUINGLOW);
const MOONDISC = new THREE.Mesh(new THREE.CircleGeometry(6, 16), new THREE.MeshBasicMaterial({ color: 0xe8ecf4, fog: false })); MOONDISC.position.set(-60, 70, -140); MOONDISC.lookAt(0, 0, 0); scene.add(MOONDISC);
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function emreAt(p, yaw, face, walk = 0, sit = false) { const o = emre; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); if (sit) sitPose(o); o.faceMat.map = face || EF.calm; }
function emreSit(face) { emreAt(V(0, -0.05, -1.55), Math.PI, face, 0, true); }
function bikeAt(p, ry) { BIKE.position.copy(p); BIKE.rotation.y = ry; }
function inside(on) { scene.fog.density = on ? 0.03 : 0.022; hemi.intensity = on ? 1.4 : 2.4; moon.intensity = on ? 0 : 1.1; }
function resetAll() { for (const p of ALLP) p.root.visible = false; FLASHB = false; FILL = 0.25; inside(false); RUINGLOW.intensity = 0; showPrints(0); FLK.visible = false;
  HANDPRINT.visible = TT > TL.marks.hand; SADDLE_DUST.visible = TT > TL.marks.hand; HALL_L.intensity = 0; ROOML.intensity = 0; SHADOWFEET.forEach(s => s.visible = false); HPRINTS.forEach(h => h.visible = false); GAPLIGHT.visible = false;
  KPRINTS.forEach(k => k.visible = false); KFLOUR.visible = true; GOBLET.position.set(HX + 1.2, 0.92, HZ - 0.6); bikeAt(V(1.8, 0, -0.6), 0.3); emreSit(EF.calm); }
const reset = resetAll;
function legend() { FLASHB = true; emre.root.visible = false; inside(true); }
function knightAt() { const o = knight; resetP(o); sitPose(o); o.root.position.set(HX - 1.2, -0.05, HZ + 0.1); o.root.rotation.set(0, Math.PI, 0); o.L.sh.rotation.x = -0.9; o.R.sh.rotation.x = -0.9; }
function boyAt(p, yaw, walk = 0) { const o = boy; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.4 : 0); }
function homeAt() { inside(true); hemi.intensity = 0.8; HALL_L.intensity = 1.6; ROOML.intensity = 1.2; bikeAt(V(FX - 0.9, 0, FZ - 2.5), 0); HANDPRINT.visible = SADDLE_DUST.visible = true; }
const SHOT = {
  flash(u, D) {               // Vorblende: Fußspuren im Staub kommen auf die Kamera zu
    reset(); emre.root.visible = false; showPrints(10); look(V(0.05, 0.35, -2.0), V(0, 0.0, -4.8), 50);
  },
  ruine_weit(u, D) {          // An der Ruhr bei Witten steht die Ruine Hardenstein.
    reset(); emre.root.visible = false; const k = ease(u / (D + 1)); look(V(lerp(10, 6, k), 2.2, lerp(18, 12, k)), V(0, 3.4, RZ), 52);
  },
  ruine_mauer(u, D) {         // Man erzählt sich, dass dort einst ein Gast wohnte …
    reset(); emre.root.visible = false; look(V(-2.2, 1.6, RZ + 9), V(0, 2.6, RZ + 5), 48);
  },
  gast(u, D) {                // … König Goldemar.
    reset(); legend(); knightAt(); const k = ease(u / (D + 1)); look(V(HX + lerp(2.2, 1.7, k), 1.4, HZ - 2.9), V(HX + 1.0, 0.8, HZ + 0.1), 46);
  },
  tisch(u, D) {               // Er aß mit am Tisch.
    reset(); legend(); knightAt(); GOBLET.position.y = 0.92 + 0.35 * ease(clamp((u - 0.4) / 1.4, 0, 1)); GOBLET.rotation.z = 0.3 * ease(clamp((u - 1.2) / 1, 0, 1)); look(V(HX + 2.2, 1.3, HZ + 1.4), V(HX + 1.2, 1.0, HZ - 0.6), 44);
  },
  harfe(u, D) {               // Er spielte Harfe.
    reset(); legend(); look(V(HX + 1.2, 1.1, HZ + 1.6), V(HX + 1.9, 0.8, HZ + 0.3), 42);
  },
  geheimnis(u, D) {           // Er kannte die Geheimnisse jedes Gastes.
    reset(); legend(); knightAt(); knight.head.rotation.y = -0.5; faceCam(knight, 0.9, -0.3, 0.03, 42);
  },
  junge(u, D) {               // Bis ein Küchenjunge Mehl auf den Boden streute …
    reset(); legend(); boyAt(V(KX + 1.4 - u * 0.3, 0, KZ - 0.4), -Math.PI / 2, u); boy.R.sh.rotation.x = -0.8 - 0.3 * Math.sin(u * 5); look(V(KX + 0.6, 1.3, KZ + 2.6), V(KX + 0.8, 0.5, KZ - 0.5), 46);
  },
  mehlspuren(u, D) {          // … um seine Fußspuren zu sehen.
    reset(); legend(); KPRINTS.forEach((k, i) => k.visible = i < Math.floor(u * 3)); look(V(KX - 0.2, 1.1, KZ + 0.9), V(KX - 0.6, 0, KZ - 0.5), 46);
  },
  kueche_leer(u, D) {         // Am nächsten Morgen war der Junge verschwunden.
    reset(); legend(); FLASHB = true; KFLOUR.visible = true; KPRINTS.forEach(k => k.visible = true); const k = ease(u / (D + 1)); look(V(KX - lerp(1.5, 0.8, k), 1.6, KZ + 3.4), V(KX + 4.6, 1.3, KZ - 1), 46);
  },
  emre_rad(u, D) {            // Emre machte nach einer Radtour an der Ruine Pause.
    reset(); emreAt(V(2.6 - u * 0.25, 0, 1.6 - u * 0.6), -2.6, EF.calm, u); bikeAt(V(2.9 - u * 0.25, 0, 1.9 - u * 0.6), -0.5); look(V(5, 1.6, 4.5), V(1.5, 1.0, -1), 48);
  },
  emre_sitzt(u, D) {          // Er wollte nur kurz sitzen.
    reset(); faceCam(emre, 1.1, 0.6, 0.0, 44);
  },
  dunkel(u, D) {              // Aber als er aufsah, war es dunkel.
    reset(); emreSit(EF.worry); emre.head.rotation.x = -0.15; look(V(-1.4, 1.3, 0.8), V(0, 1.6, RZ + 2), 46);
  },
  musik(u, D) {               // Und aus den Mauern kam leise Musik. Eine Harfe.
    reset(); emre.root.visible = false; RUINGLOW.intensity = 0.8 + 0.4 * Math.sin(u * 2); const k = ease(u / (D + 1)); look(V(0.6, 1.5, RZ + lerp(13, 10, k)), V(0, 2.0, RZ), 46);
  },
  emre_blick(u, D) {          // Bevor Emre nachsieht:
    reset(); emreSit(EF.worry); emre.head.rotation.y = 0.3; faceCam(emre, 0.9, 0.4, 0.03, 42);
  },
  emre_cta(u, D) {            // Folg Mystery Lost.
    reset(); emreSit(EF.worry); faceCam(emre, lerp(0.8, 0.62, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  ruine_fenster(u, D) {       // Denn wer Goldemar hört, ist ihm schon zu nah gekommen. (Detail: Schürze in der Nische)
    reset(); emre.root.visible = false; RUINGLOW.intensity = 1.0; const k = ease(u / (D + 1)); look(V(lerp(1.6, 2.2, k), 1.6, RZ + lerp(10.5, 8.8, k)), V(2.7, 1.7, RZ + 5), 46);
  },
  emre_ruft(u, D) {           // „Hallo? Ist da jemand?“
    reset(); emreSit(EF.worry); emre.chest.rotation.x = -0.1; faceCam(emre, 0.85, -0.35, 0.03, 42);
  },
  niemand(u, D) {             // Niemand antwortete.
    reset(); emre.root.visible = false; RUINGLOW.intensity = 0.4; look(V(-1.0, 1.4, RZ + 13), V(1.5, 1.8, RZ + 5), 48);
  },
  staub(u, D) {               // Aber auf dem Boden vor ihm lag Staub. Fein und weiß. Wie Mehl.
    reset(); emreSit(EF.worry); look(V(0.9, 1.6, -1.0), V(0, 0, -4.0), 48);
  },
  spuren(u, D) {              // Und darin erschienen Fußspuren. Kleine. Eine nach der anderen.
    reset(); emreSit(EF.worry); showPrints(Math.min(8, 1 + Math.floor(u * 1.6))); look(V(-0.7, 1.2, -6.2), V(0, 0.2, -3.0), 46);
  },
  spuren_nah(u, D) {          // Direkt auf ihn zu.
    reset(); emreSit(EF.fear); showPrints(9 + (u > 0.8 ? 1 : 0)); look(V(0.06, 0.4, -5.2), V(0, 0.5, -1.6), 46);
  },
  emre_hoert(u, D) {          // „Du sitzt auf meinem Platz.“
    reset(); emreSit(EF.fear); showPrints(10); faceCam(emre, lerp(0.7, 0.5, ease(u / (D + 1))), 0.1, 0.02, 40);
  },
  emre_springt(u, D) {        // Emre sprang auf.
    reset(); emreAt(V(0, 0, -1.3 + 0.4 * ease(u / 0.6)), Math.PI, EF.fear); showPrints(10); look(V(-1.6, 1.3, -3.4), V(0, 1.1, -1.2), 48);
  },
  spuren_stehen(u, D) {       // Die Spuren blieben stehen. Genau vor ihm.
    reset(); emreAt(V(0, 0, -0.9), Math.PI, EF.fear); showPrints(10); look(V(0.5, 1.7, -0.1), V(0, 0, -2.3), 46);
  },
  atem(u, D) {                // Und dann spürte er es. Einen kalten Atem. In Höhe seiner Knie.
    reset(); emreAt(V(0, 0, -0.9), Math.PI, EF.fear); showPrints(10); const k = ease(u / (D + 1)); look(V(0, 0.55, -2.4 + k * 0.6), V(0, 1.5, -0.9), 50);
  },
  emre_bitte(u, D) {          // „Es tut mir leid. Ich geh ja schon.“
    reset(); emreAt(V(0, 0, -0.9), Math.PI, EF.fear); emre.head.rotation.x = 0.35; faceCam(emre, 0.75, 0.3, -0.05, 42, -0.05);
  },
  emre_rennt(u, D) {          // Er lief zum Fahrrad.
    reset(); emreAt(V(lerp(0, 1.5, clamp(u / 1.5, 0, 1)), 0, lerp(-0.9, -0.2, clamp(u / 1.5, 0, 1))), 2.0, EF.fear, u * 1.5); look(V(-1.8, 1.5, 2.8), V(1.0, 0.9, -0.6), 48);
  },
  harfe_hinten(u, D) {        // Hinter ihm spielte die Harfe weiter.
    reset(); emreAt(V(1.4, 0, -0.1), 0.3, EF.fear); RUINGLOW.intensity = 1.2; look(V(1.8, 1.7, 1.6), V(0, 2.0, RZ + 3), 44);
  },
  sattel(u, D) {              // Doch am Fahrrad, auf dem Sattel, lag weißer Staub.
    reset(); emreAt(V(1.2, 0, 0.1), 2.6, EF.fear); const s = W2(BIKE, 0, 0.8, -0.22); look(s.clone().add(V(0.6, 0.6, 0.7)), s, 42);
  },
  hand(u, D) {                // Und darin: ein kleiner Handabdruck.
    reset(); emre.root.visible = false; const s = W2(BIKE, 0, 0.81, -0.22); look(s.clone().add(V(0.05, lerp(0.42, 0.3, ease(u / (D + 1))), 0.12)), s, 38);
  },
  flur(u, D) {                // Zu Hause stellte er das Rad in den Flur.
    reset(); homeAt(); emreAt(V(FX - 0.3, 0, FZ - 3.6 + u * 0.5), 0, EF.worry, u); look(V(FX + 0.9, 1.7, FZ + 1.2), V(FX - 0.5, 1.0, FZ - 3), 50);
  },
  abschliessen(u, D) {        // Er schloss ab.
    reset(); homeAt(); emreAt(V(FX, 0, FZ - 4.3), Math.PI, EF.worry); emre.R.sh.rotation.x = -1.3; look(V(FX + 0.8, 1.6, FZ - 2.6), V(FX, 1.0, FZ - 4.8), 46);
  },
  rieseln(u, D) {             // Und in der Nacht hörte er es im Flur rieseln. Wie Mehl.
    reset(); homeAt(); HALL_L.intensity = 0.35; const s = W2(BIKE, 0, 0.8, -0.22); flourFall(true, s); look(s.clone().add(V(0.9, 0.2, 0.9)), s.clone().add(V(0, -0.3, 0)), 44);
  },
  schritte_tuer(u, D) {       // Und dann kleine Schritte. Bis vor seine Tür.
    reset(); homeAt(); HALL_L.intensity = 0.35; HPRINTS.forEach((h, i) => h.visible = i < Math.floor(u * 3.5)); look(V(FX - 0.9, 1.4, FZ - 1.4), V(FX + 1.2, 0, FZ + 2.6), 48);
  },
  ende(u, D) {                // Was soll Emre tun? …
    reset(); homeAt(); HALL_L.intensity = 0.4; GAPLIGHT.visible = true; SHADOWFEET.forEach(s => s.visible = true); emreAt(V(FX + 4.9, 0.25, FZ + 3.4), -Math.PI / 2, EF.fear, 0, true); emre.root.rotation.y = -Math.PI / 2;
    const k = ease(u / (D + 2)); look(V(FX + lerp(4.2, 3.4, k), 1.3, FZ + 2.2), V(FX + 1.4, 0.15, FZ + 3), 46);
  },
  ende2(u, D) {               // Oder B …
    reset(); homeAt(); HALL_L.intensity = 0.4; GAPLIGHT.visible = true; SHADOWFEET.forEach(s => s.visible = true); look(V(FX + 2.2, 0.14, FZ + 3.25), V(FX + 1.55, 0.05, FZ + 3), 40);
  },
  ruine_tor(u, D) {           // … den niemand sehen konnte.
    reset(); emre.root.visible = false; RUINGLOW.intensity = 0.3; const k = ease(u / (D + 1)); look(V(0.4, 1.5, RZ + lerp(8, 6.5, k)), V(0, 1.6, RZ + 1), 46);
  },
  fenster_nah(u, D) {         // … schon zu nah gekommen.
    reset(); emre.root.visible = false; RUINGLOW.intensity = 1.0; look(V(-0.6, 1.1, RZ + 9.6), V(1.4, 2.6, RZ + 5), 46);
  },
  staub_nah(u, D) {           // Wie Mehl.
    reset(); emreSit(EF.worry); look(V(0.3, 0.35, -2.6), V(-0.2, 0, -4.2), 46);
  },
  fuesse(u, D) {              // Spuren enden vor Emres Füßen
    reset(); emreSit(EF.fear); showPrints(10); look(V(0.35, 1.45, -2.3), V(0, 0, -2.9), 50);
  },
  atem_nah(u, D) {            // Einen kalten Atem. In Höhe seiner Knie.
    reset(); emreAt(V(0, 0, -0.9), Math.PI, EF.fear); showPrints(10); faceCam(emre, 0.8, 0.0, 0.03, 42);
  },
  ende3(u, D) {               // Die Mehrheit entscheidet.
    reset(); homeAt(); HALL_L.intensity = 0.4; GAPLIGHT.visible = true; SHADOWFEET.forEach(s => s.visible = true); const k = ease(u / (D + 2)); look(V(FX + lerp(3.6, 2.6, k), 1.0, FZ + 3.0), V(FX + 1.55, 0.3, FZ + 3), 44);
  },
};
window.HUDDRAW = (t) => {
  if (FLASHB) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,170,120,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

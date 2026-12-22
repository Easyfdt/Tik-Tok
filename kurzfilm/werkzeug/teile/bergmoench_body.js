// ================= Der Bergmönch: Oberharz bei Clausthal, Fördergerüst, Besucherbergwerk, Stollen =================
const FOGC = new THREE.Color(0x1c2230);
scene.fog = new THREE.FogExp2(0x1c2230, 0.02); scene.background = FOGC.clone();
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  rock: ptex(32, 32, () => { const v = 52 + n() * 40; return [v * 0.9, v * 0.85, v * 0.8]; }),
  ore: ptex(32, 32, () => { const v = 50 + n() * 34; const s = n() > 0.97 ? 120 : 0; return [v * 0.85 + s, v * 0.82 + s, v * 0.8 + s]; }),
  snow: ptex(32, 32, () => { const v = 200 + n() * 30; return [v * 0.92, v * 0.95, v]; }),
  wood: ptex(32, 16, (x, y) => { const v = 70 + n() * 20 + (y % 4 === 0 ? -20 : 0); return [v * 0.9, v * 0.65, v * 0.42]; }),
  water: ptex(32, 32, (x, y) => { const v = 26 + n() * 14 + (y % 5 === 0 ? 10 : 0); return [v * 0.7, v * 0.72, v * 0.75]; }),
  leaf: ptex(16, 16, () => { const v = 20 + n() * 22; return [v * 0.45, v * 0.62, v * 0.5]; }),
  plank: ptex(32, 32, (x, y) => { const v = (y % 8 === 0) ? 50 : 96 + n() * 18; return [v * 0.85, v * 0.7, v * 0.5]; }),
  robe: ptex(16, 32, (x, y) => { const v = 70 + n() * 26 + (x % 5 === 0 ? -16 : 0); return [v * 0.9, v * 0.85, v * 0.8]; }),
};
const RK = M(RW(TX.ore, 3, 2), 0x9a948c), WD = M(RW(TX.wood, 1, 3), 0xb08a60);
// ---------- Außen: Oberharz, Schnee, Fichten, Fördergerüst ----------
const GROUND = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), M(RW(TX.snow, 50, 50), 0xc8d0e0)); GROUND.rotation.x = -Math.PI / 2; scene.add(GROUND);
for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, r = 16 + rnd() * 50; const x = Math.cos(a) * r, z = Math.sin(a) * r - 10; const h = 6 + rnd() * 6;
  const tr = new THREE.Mesh(new THREE.ConeGeometry(1.6 + rnd(), h, 6), M(RW(TX.leaf, 2, 2), 0x6a8a74)); tr.position.set(x, h / 2 + 0.6, z); scene.add(tr); box(0.3, 1.2, 0.3, WD, x, 0.6, z); }
const HEADFRAME = new THREE.Group(); scene.add(HEADFRAME); HEADFRAME.position.set(-6, 0, -14);
{ const st = M(null, 0x3a3430); for (const sx of [-1.6, 1.6]) for (const sz of [-1.6, 1.6]) { const p = box(0.25, 14, 0.25, st, sx * (1 - 0.0), 7, sz, HEADFRAME); p.rotation.z = -sx * 0.06; p.rotation.x = sz * 0.06; }
  for (let y = 2; y < 14; y += 3) { box(3.4, 0.18, 0.18, st, 0, y, 1.6, HEADFRAME); box(3.4, 0.18, 0.18, st, 0, y, -1.6, HEADFRAME); box(0.18, 0.18, 3.4, st, 1.6, y, 0, HEADFRAME); box(0.18, 0.18, 3.4, st, -1.6, y, 0, HEADFRAME); }
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.1, 4, 16), st); wheel.position.set(0, 14.2, 0); HEADFRAME.add(wheel);
  box(5, 3.2, 4, M(RW(TX.plank, 2, 1), 0x8a6a50), 5, 1.6, 0, HEADFRAME); box(5.4, 0.3, 4.4, M(null, 0x4a3a34), 5, 3.3, 0, HEADFRAME); }
// Stolleneingang (Mundloch) im Hang
const HILL = new THREE.Mesh(new THREE.SphereGeometry(14, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M(RW(TX.snow, 8, 4), 0xb8c0d0)); HILL.scale.set(1.4, 0.55, 1); HILL.position.set(8, 0, -26); scene.add(HILL);
const MOUTH = new THREE.Group(); scene.add(MOUTH); MOUTH.position.set(8, 0, -13.6);
box(3.4, 3.4, 1.2, M(RW(TX.rock, 2, 2), 0x8a8478), 0, 1.7, -0.6, MOUTH); box(1.8, 2.3, 1.3, BASIC(0x050404), 0, 1.15, -0.5, MOUTH);
box(0.22, 2.4, 0.22, WD, -1, 1.2, 0.1, MOUTH); box(0.22, 2.4, 0.22, WD, 1, 1.2, 0.1, MOUTH); box(2.4, 0.24, 0.24, WD, 0, 2.45, 0.1, MOUTH);
const SIGN = plane(1.4, 0.4, new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#2a2218'; g.fillRect(0, 0, 128, 32); g.fillStyle = '#d8c8a0'; g.font = 'bold 15px serif'; g.textAlign = 'center'; g.fillText('GLÜCK AUF', 64, 22); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; return t; })() }), 0, 2.9, 0.25, 0, MOUTH);
const MLAMP = new THREE.PointLight(0xffc880, 1.2, 8, 1.4); MLAMP.position.set(1.6, 2.6, -12.8); scene.add(MLAMP); box(0.12, 0.18, 0.12, BASIC(0xffe0a0), 9.6, 2.6, -13.2);
// ---------- Stollen (unter Tage): langer Gang entlang -z bei TX0 ----------
const SX = 300, SZ = 0, SL = 70;   // Gang von SZ bis SZ-SL
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, SL + 6), M(RW(TX.rock, 2, 30), 0x6a6460)); fl.rotation.x = -Math.PI / 2; fl.position.set(SX, 0, SZ - SL / 2); scene.add(fl);
  const wa = new THREE.Mesh(new THREE.PlaneGeometry(3.2, SL + 6), M(RW(TX.water, 2, 30), 0x8a9098)); wa.rotation.x = -Math.PI / 2; wa.position.set(SX, 0.04, SZ - SL / 2 - 10); scene.add(wa); wa.scale.set(0.98, 0.7, 1);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(SL + 6, 4.8), M(RW(TX.ore, 30, 2.2), 0x9a948c, { side: THREE.DoubleSide })); w.rotation.y = sx * Math.PI / 2; w.position.set(SX + sx * 1.6, 2.4, SZ - SL / 2); scene.add(w); }
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(3.2, SL + 6), M(RW(TX.rock, 2, 30), 0x5a5450, { side: THREE.DoubleSide })); ce.rotation.x = Math.PI / 2; ce.position.set(SX, 4.8, SZ - SL / 2); scene.add(ce);
  for (let z = SZ - 1; z > SZ - SL; z -= 3.2) { box(0.2, 4.7, 0.2, WD, SX - 1.45, 2.35, z); box(0.2, 4.7, 0.2, WD, SX + 1.45, 2.35, z); box(3.1, 0.22, 0.22, WD, SX, 4.68, z); }
  for (let z = SZ - 2; z > SZ - SL; z -= 0.9) { box(0.12, 0.08, 0.9, M(null, 0x4a3a30), SX - 0.45, 0.05, z); box(0.12, 0.08, 0.9, M(null, 0x4a3a30), SX + 0.45, 0.05, z); box(1.2, 0.06, 0.14, WD, SX, 0.03, z); }
  for (let i = 0; i < 16; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.15 + rnd() * 0.25, 0), RK); r.position.set(SX + (rnd() > 0.5 ? 1.2 : -1.2), 0.1, SZ - rnd() * SL); scene.add(r); }
}
const LAMPS = []; for (let z = SZ - 4; z > SZ - 30; z -= 8) { const l = new THREE.PointLight(0xffd090, 0, 7, 1.5); l.position.set(SX + 1.2, 2.5, z); scene.add(l); LAMPS.push([l, box(0.1, 0.14, 0.1, BASIC(0x2a2418), SX + 1.4, 2.5, z)]); }
const LORE = new THREE.Group(); scene.add(LORE); LORE.position.set(SX + 0.0, 0.1, SZ - 14);   // alte Lore auf den Schienen
box(0.9, 0.55, 1.3, M(null, 0x5a4a3a), 0, 0.45, 0, LORE); box(0.95, 0.06, 1.35, M(null, 0x2a2420), 0, 0.73, 0, LORE);
// Kaue am Eingang (innen): Helmhaken, zwölf Helme
const HX = 300, HZ = 60;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), M(RW(TX.plank, 4, 4), 0x9a7a5a)); fl.rotation.x = -Math.PI / 2; fl.position.set(HX, 0, HZ); scene.add(fl);
  box(8, 3, 0.2, M(RW(TX.plank, 4, 2), 0xa08060), HX, 1.5, HZ - 2); box(0.2, 3, 8, M(RW(TX.plank, 4, 2), 0x8a6a50), HX - 3, 1.5, HZ); box(0.2, 3, 8, M(RW(TX.plank, 4, 2), 0x8a6a50), HX + 3, 1.5, HZ);
  box(5.4, 0.1, 0.12, WD, HX, 1.7, HZ - 1.85); }
const HELMS = []; const HM = M(null, 0xe8c020);
for (let i = 0; i < 13; i++) { const g = new THREE.Group(); scene.add(g); g.position.set(HX - 2.4 + i * 0.4, 1.58, HZ - 1.75); box(0.02, 0.1, 0.06, M(null, 0x303030), 0, 0.12, -0.04, g);
  if (i < 12) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), HM); h.scale.set(0.9, 0.8, 1); h.position.y = 0.0; g.add(h); box(0.2, 0.02, 0.25, HM, 0, 0.0, 0.03, g); box(0.06, 0.05, 0.03, M(null, 0xd0d0d0), 0, 0.07, 0.14, g); }
  HELMS.push(g); }
HELMS[7].children.slice(1).forEach(c => c.visible = false);   // der fehlende Helm
// verstecktes Detail: eine alte Messing-Froschlampe hängt am letzten Haken und brennt
const FROSCH = new THREE.Group(); scene.add(FROSCH); FROSCH.position.set(HX - 2.4 + 12 * 0.4, 1.5, HZ - 1.75);
box(0.09, 0.07, 0.12, M(null, 0xb89040), 0, 0, 0, FROSCH); box(0.015, 0.12, 0.015, M(null, 0x8a7030), 0, 0.09, -0.04, FROSCH); box(0.02, 0.03, 0.02, BASIC(0xffd070), 0, 0.045, 0.06, FROSCH);
const FROSCHL = new THREE.PointLight(0xffb850, 0, 1.4, 1.5); FROSCHL.position.set(HX - 2.4 + 12 * 0.4, 1.56, HZ - 1.6); scene.add(FROSCHL);
// Legenden-Stollen (Sepia): Bergleute mit Lampen
const OX = -300, OZ = 0;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 40), M(RW(TX.rock, 2, 16), 0x6a6460)); fl.rotation.x = -Math.PI / 2; fl.position.set(OX, 0, OZ - 18); scene.add(fl);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(40, 4.8), M(RW(TX.ore, 18, 2.2), 0x9a948c, { side: THREE.DoubleSide })); w.rotation.y = sx * Math.PI / 2; w.position.set(OX + sx * 1.7, 2.4, OZ - 18); scene.add(w); }
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 40), M(RW(TX.rock, 2, 16), 0x5a5450, { side: THREE.DoubleSide })); ce.rotation.x = Math.PI / 2; ce.position.set(OX, 4.8, OZ - 18); scene.add(ce);
  for (let z = OZ - 1; z > OZ - 38; z -= 3) { box(0.22, 4.7, 0.22, WD, OX - 1.55, 2.35, z); box(0.22, 4.7, 0.22, WD, OX + 1.55, 2.35, z); box(3.3, 0.24, 0.24, WD, OX, 4.68, z); } }
const OLAMP = new THREE.PointLight(0xffc070, 0, 6, 1.4); scene.add(OLAMP);
// ---------- Der Bergmönch: Riese in nasser Kutte, Kapuze, Grubenlicht wie ein Kessel ----------
const MONK = new THREE.Group(); scene.add(MONK);
{ const rm = M(RW(TX.robe, 1, 2), 0xe0d8c8);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.05, 3.6, 8), rm); body.position.y = 1.8; MONK.add(body);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(0.62, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), rm); sh.position.y = 3.6; sh.scale.set(1.1, 0.5, 0.9); MONK.add(sh);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6, 0, Math.PI * 2, 0, 2.2), rm); hood.position.set(0, 4.0, -0.02); hood.scale.set(1, 1.25, 1.1); MONK.add(hood);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.27, 8), BASIC(0x020202)); hole.position.set(0, 3.95, 0.43); MONK.add(hole);
  MONK.userData.eyes = [-0.09, 0.09].map(x => box(0.05, 0.02, 0.01, BASIC(0x8a8a70), x, 3.98, 0.45, MONK));
  for (let i = 0; i < 8; i++) box(0.04, 0.12 + (i % 3) * 0.06, 0.04, M(null, 0x4a4844), Math.sin(i * 0.8) * 0.95, 0.1, Math.cos(i * 0.8) * 0.95, MONK);   // tropfender Saum
  const arm = new THREE.Group(); arm.position.set(0.7, 3.3, 0.1); MONK.add(arm); MONK.userData.arm = arm;
  const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 1.5, 6), rm); sl.position.y = -0.7; arm.add(sl);
  const lamp = new THREE.Group(); lamp.position.set(0, -1.6, 0.15); arm.add(lamp); MONK.userData.lamp = lamp;
  box(0.6, 0.5, 0.6, M(null, 0x6a5a3a), 0, -0.25, 0, lamp); box(0.36, 0.3, 0.02, BASIC(0xffe0a0), 0, -0.25, 0.31, lamp); box(0.06, 0.4, 0.06, M(null, 0x3a3020), 0, 0.15, 0, lamp);
  const boots = new THREE.Group(); MONK.add(boots); MONK.userData.boots = boots;
  for (const sx of [-0.4, 0.4]) { box(0.6, 0.5, 1.0, M(null, 0x24201c), sx, 0.25, 0.25, boots); box(0.56, 0.6, 0.6, M(null, 0x2a2420), sx, 0.75, 0.05, boots); } }
const MONKL = new THREE.PointLight(0xffc070, 0, 14, 1.3); scene.add(MONKL);
const MONKF = new THREE.PointLight(0xffb060, 0, 7, 1.2); scene.add(MONKF);
const OLB = box(0.12, 0.16, 0.12, BASIC(0xffd080), 0, -50, 0);
const FARL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 4), BASIC(0xffd8a0)); scene.add(FARL);
// kleiner gelber Helm am Boden
const KIDHELM = new THREE.Group(); scene.add(KIDHELM);
{ const h = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), HM); KIDHELM.add(h); box(0.16, 0.015, 0.2, HM, 0, 0, 0.03, KIDHELM); box(0.05, 0.04, 0.02, M(null, 0xd0d0d0), 0, 0.06, 0.12, KIDHELM); KIDHELM.rotation.set(0.3, 0.6, 0.5); }
// ================= Figuren =================
const KF = { calm: faceTex({ skin: '#e0b898', hair: '#6a4a2a', female: true }), worry: faceTex({ skin: '#e0b898', hair: '#6a4a2a', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e0b898', hair: '#6a4a2a', female: true, fear: 0.95 }) };
const katrin = person({ face: KF.calm, top: 0x2a4a6a, pants: 0x2a2a30, skinHex: 0xe0b898, hairHex: 0x6a4a2a, shoe: 0x2a2420, bun: true, cap: 0xe8c020 });
const HL = new THREE.SpotLight(0xfff0d0, 0, 18, 0.45, 0.5, 1.2); scene.add(HL); scene.add(HL.target);   // Stirnlampe
box(0.03, 0.022, 0.02, BASIC(0xe8dca0), 0, 0.085, 0.125, katrin.head);
const miners = [0, 1, 2].map(i => person({ face: faceTex({ skin: '#d0a888', hair: '#3a2a1a', lid: 0.2 }), top: 0x3a3a3a, pants: 0x2a2a2a, skinHex: 0xd0a888, hairHex: 0x3a2a1a, shoe: 0x1a1a1a, cap: 0x2a2a2a }));
const visitors = [0, 1, 2, 3, 4].map(i => person({ face: faceTex({ skin: ['#e0b898', '#c89a78', '#d8b090', '#e8c0a0', '#b88a68'][i], hair: ['#2a2018', '#8a6a3a', '#1a1410', '#a08050', '#3a2a1a'][i] }), top: [0x8a3a3a, 0x3a6a4a, 0x5a5a7a, 0x9a7a3a, 0x4a4a4a][i], pants: 0x2a2a34, skinHex: [0xe0b898, 0xc89a78, 0xd8b090, 0xe8c0a0, 0xb88a68][i], hairHex: 0x2a2018, shoe: 0x2a2a2a, cap: 0xe8c020 }));
visitors[4].root.scale.setScalar(0.7);   // der Junge in der Gruppe
const ALLP = [katrin, ...miners, ...visitors]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x9aa8d0, 0x3a3a40, 2.0); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb8c8ff, 1.0); moon.position.set(-30, 40, 30); scene.add(moon);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const KAUEL = new THREE.PointLight(0xffe0b0, 0, 9, 1.3); KAUEL.position.set(HX, 2.6, HZ); scene.add(KAUEL);
const MOONDISC = new THREE.Mesh(new THREE.CircleGeometry(5, 16), new THREE.MeshBasicMaterial({ color: 0xe8ecf4, fog: false })); MOONDISC.position.set(-60, 70, -140); MOONDISC.lookAt(0, 0, 0); scene.add(MOONDISC);
let FILL = 0.25, FLASHB = false, DARK = 0;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); }
function katAt(p, yaw, face, walk = 0, lamp = true) { pAt(katrin, p, yaw, walk); katrin.faceMat.map = face || KF.calm; headlamp(lamp); }
function headlamp(on) { HL.intensity = on ? 3.2 : 0; if (!on) return; const h = W2(katrin.head, 0, 0.1, 0.14); HL.position.copy(h); HL.target.position.copy(W2(katrin.head, 0, -0.4, 4)); }
function under(on) { scene.fog.density = on ? 0.032 : 0.02; scene.fog.color.setHex(on ? 0x06060a : 0x1c2230); scene.background.setHex(on ? 0x050507 : 0x1c2230); hemi.intensity = on ? 0.7 : 2.0; moon.intensity = on ? 0 : 1.0; }
function lampsOn(on) { LAMPS.forEach(([l]) => l.intensity = on ? 1.4 : 0); }
function monkAt(z, lampY = 0, k = 1) { MONK.visible = true; MONK.position.set(SX, 0, z); MONK.rotation.y = 0; MONK.userData.arm.rotation.x = -lampY; const lp = W2(MONK.userData.lamp, 0, -0.25, 0.35); MONKL.position.copy(lp); MONKL.intensity = 2.6 * k; MONKF.position.set(SX, 2.2, z + 2.2); MONKF.intensity = 2.2 * k; }
function resetAll() { for (const p of ALLP) p.root.visible = false; FLASHB = false; FILL = 0.25; DARK = 0; under(false); lampsOn(false); HL.intensity = 0; OLAMP.intensity = 0; KAUEL.intensity = 0; FROSCHL.intensity = 0;
  MONK.visible = false; MONKL.intensity = 0; MONKF.intensity = 0; OLB.position.y = -50; FARL.visible = false; KIDHELM.visible = false; MLAMP.intensity = 1.2; }
const reset = resetAll;
function stollen() { under(true); }
function legend() { FLASHB = true; under(true); hemi.intensity = 0.6; }
function kaue() { under(true); hemi.intensity = 0.9; KAUEL.intensity = 2.2; FROSCHL.intensity = 0.9; }
const SHOT = {
  flash(u, D) {               // Vorblende: Licht hoch oben im Stollen, Kutte, Stiefel
    reset(); stollen(); katAt(V(SX, 0, SZ - 24), Math.PI, KF.fear, 0, false); monkAt(SZ - 28.5, 0.6); FILL = 0.05; look(V(SX - 0.6, 0.7, SZ - 21.5), V(SX, 3.2, SZ - 28), 50);
  },
  harz_weit(u, D) {           // Im Oberharz, rund um Clausthal, gruben Bergleute jahrhundertelang nach Silber.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(14, 10, k), 4.5, lerp(16, 12, k)), V(-4, 6, -14), 52);
  },
  stollen_alt(u, D) {         // Und unter Tage erzählte man sich vom Bergmönch.
    reset(); legend(); miners.forEach((m, i) => { pAt(m, V(OX - 0.5 + i * 0.5, 0, OZ - 6 - i * 1.4 - u * 0.6), Math.PI, u + i * 0.3); m.R.sh.rotation.x = -1.0; }); OLAMP.position.set(OX, 2, OZ - 6); OLAMP.intensity = 2.4;
    look(V(OX + 0.6, 1.4, OZ - 1.5), V(OX - 0.2, 1.1, OZ - 10), 48);
  },
  moench_legende(u, D) {      // Ein riesiger Geist in einer Kutte, mit einem Grubenlicht so groß wie ein Kessel.
    reset(); legend(); MONK.visible = true; MONK.position.set(OX, 0, OZ - 16); MONK.rotation.y = 0; MONK.userData.arm.rotation.x = -0.3; MONKL.position.copy(W2(MONK.userData.lamp, 0, -0.25, 0.35)); MONKL.intensity = 2.6; MONKF.position.set(OX, 2.2, OZ - 13.5); MONKF.intensity = 2.4;
    const k = ease(u / (D + 1)); look(V(OX + 0.4, lerp(0.6, 1.0, k), OZ - 9), V(OX, 3.2, OZ - 16), 54);
  },
  bergmann_hilfe(u, D) {      // Den Fleißigen half er.
    reset(); legend(); pAt(miners[0], V(OX + 0.6, 0, OZ - 12), -Math.PI / 2); miners[0].R.sh.rotation.x = -1.6 - 0.3 * Math.sin(u * 6); OLAMP.position.set(OX + 0.2, 1.6, OZ - 12); OLAMP.intensity = 2.0;
    faceCam(miners[0], 1.2, -0.6, 0.1, 44);
  },
  bergmann_pfeift(u, D) {     // Aber wer unter Tage fluchte oder pfiff,
    reset(); legend(); pAt(miners[1], V(OX, 0, OZ - 12), 0); miners[1].faceMat.map = faceTex({ skin: '#d0a888', hair: '#3a2a1a', smile: 0.5 }); OLAMP.position.set(OX, 1.8, OZ - 11); OLAMP.intensity = 2.0;
    faceCam(miners[1], 0.9, 0.3, 0.02, 42);
  },
  stollen_leer(u, D) {        // … den holte der Berg.
    reset(); legend(); OLAMP.position.set(OX + 0.3, 0.3, OZ - 12); OLAMP.intensity = 1.6; OLB.position.set(OX + 0.3, 0.08, OZ - 12.2); KIDHELM.visible = false; const k = ease(u / (D + 1)); look(V(OX + 0.5, 1.2, OZ - lerp(7, 8.5, k)), V(OX, 0.4, OZ - 13), 46);
  },
  fuehrung(u, D) {            // Katrin führt Besucher durch ein altes Bergwerk.
    reset(); stollen(); lampsOn(true); katAt(V(SX - 0.3, 0, SZ - 8 - u * 0.4), 0, KF.calm, u * 0.6); katrin.R.sh.rotation.x = -1.2;
    visitors.forEach((v, i) => pAt(v, V(SX - 0.6 + (i % 3) * 0.6, 0, SZ - 10.5 - Math.floor(i / 3) * 0.9), Math.PI));
    look(V(SX + 1.0, 1.7, SZ - 5.5), V(SX - 0.2, 1.2, SZ - 10), 48);
  },
  helme(u, D) {               // Nach der letzten Führung zählte sie die Helme. (Detail: Froschlampe am letzten Haken)
    reset(); kaue(); katAt(V(HX - 1.7 + u * 0.3, 0, HZ - 0.6), Math.PI, KF.calm, 0, false); katrin.R.sh.rotation.x = -1.4; look(V(HX + 1.0, 1.65, HZ + 1.8), V(HX + 1.6, 1.5, HZ - 1.75), 52);
  },
  ausgang(u, D) {             // Zwölf Leute waren rausgegangen.
    reset(); visitors.forEach((v, i) => pAt(v, V(10 - i * 1.2 - u * 0.5, 0, -6 + i * 0.4 + u * 0.4), -1.9, u + i)); const k = ease(u / (D + 1)); look(V(4, 1.6, -2), V(9, 1.2, -8), 48);
  },
  haken_leer(u, D) {          // Aber ein Helm fehlte am Haken.
    reset(); kaue(); const h = HELMS[7].position; const k = ease(u / (D + 1)); look(V(h.x - 0.2, h.y + 0.25, h.z + lerp(1.9, 1.4, k)), V(h.x, h.y, h.z), 44);
  },
  katrin_blick(u, D) {        // Bevor Katrin noch einmal hinuntergeht:
    reset(); stollen(); katAt(V(SX, 0, SZ - 3), Math.PI, KF.worry); faceCam(katrin, 0.9, 0.3, 0.03, 42);
  },
  katrin_cta(u, D) {          // Folg Mystery Lost.
    reset(); stollen(); katAt(V(SX, 0, SZ - 3), Math.PI, KF.worry); faceCam(katrin, lerp(0.8, 0.62, ease(u / (D + 1))), 0.1, 0.02, 42);
  },
  stollen_dunkel(u, D) {      // Denn dort unten hatte gerade jemand angefangen zu pfeifen.
    reset(); stollen(); katAt(V(SX, 0, SZ - 3 - u * 0.5), Math.PI, KF.worry, u * 0.5); const k = ease(u / (D + 1)); look(V(SX + 0.4, 1.7, SZ - 1.0 - k), V(SX, 1.2, SZ - 20), 50);
  },
  katrin_ruft(u, D) {         // „Hallo? Ist da noch jemand? Die Führung ist vorbei!“
    reset(); stollen(); katAt(V(SX, 0, SZ - 12), Math.PI, KF.worry); katrin.chest.rotation.x = -0.1; faceCam(katrin, 0.85, -0.35, 0.03, 42);
  },
  stille(u, D) {              // Das Pfeifen hörte auf.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12), Math.PI, KF.worry); look(V(SX + 0.5, 1.6, SZ - 9.5), V(SX, 1.3, SZ - 30), 48);
  },
  lampe_aus(u, D) {           // Dann ging ihre Lampe aus.
    reset(); stollen(); const on = TT < TL.marks.aus; katAt(V(SX, 0, SZ - 12), Math.PI, on ? KF.worry : KF.fear, 0, on); FILL = on ? 0.2 : 0.03; faceCam(katrin, 0.8, 0.5, 0.03, 42);
  },
  licht_fern(u, D) {          // Und weit hinten im Stollen erschien ein anderes Licht.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12), Math.PI, KF.fear, 0, false); FARL.visible = true; FARL.position.set(SX, 3.4, SZ - 45); MONKL.position.copy(FARL.position); MONKL.intensity = 0.6; FILL = 0.04;
    look(V(SX + 0.3, 1.5, SZ - 10.5), V(SX, 1.6, SZ - 40), 46);
  },
  licht_hoch(u, D) {          // Viel höher, als ein Mensch seine Lampe tragen kann.
    reset(); stollen(); FARL.visible = true; FARL.position.set(SX, 3.4 - 0.1 * Math.sin(u * 2), SZ - 42 + u * 0.8); MONKL.position.copy(FARL.position); MONKL.intensity = 0.8; FILL = 0.04; look(V(SX, 0.9, SZ - 30), FARL.position, 30);
  },
  moench_spricht(u, D) {      // „Wer hat in meinem Berg gepfiffen?“
    reset(); stollen(); monkAt(SZ - 30, 0.4, 0.8); FILL = 0.04; const k = ease(u / (D + 1)); look(V(SX - 0.3, 0.9, SZ - lerp(22, 24, k)), V(SX, 3.6, SZ - 30), 50);
  },
  licht_naeher(u, D) {        // Das Licht kam näher.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12), Math.PI, KF.fear, 0, false); monkAt(SZ - 26 + u * 1.2, 0.5); FILL = 0.03; look(V(SX + 0.5, 1.5, SZ - 10.2), V(SX, 2.6, SZ - 22), 48);
  },
  kutte(u, D) {               // Katrin sah eine Kutte, nass vom Grubenwasser.
    reset(); stollen(); monkAt(SZ - 18, 0.5); FILL = 0.03; const k = ease(u / (D + 1)); look(V(SX + 0.6, 1.6, SZ - 13.8), V(SX, lerp(1.2, 2.6, k), SZ - 18), 50);
  },
  stiefel(u, D) {             // Und darunter Stiefel, so groß wie Schubkarren.
    reset(); stollen(); monkAt(SZ - 15.2, 0.5); katAt(V(SX - 0.6, 0, SZ - 12.6), Math.PI, KF.fear, 0, false); FILL = 0.03; look(V(SX + 1.0, 0.45, SZ - 12.0), V(SX - 0.1, 0.4, SZ - 15), 50);
  },
  katrin_bitte(u, D) {        // „Niemand. Bitte. Ich suche nur einen Jungen.“
    reset(); stollen(); monkAt(SZ - 15, 0.6); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear, 0, false); katrin.head.rotation.x = -0.45; FILL = 0.08; faceCam(katrin, 0.75, 0.3, -0.05, 42, 0.02);
  },
  riese_steht(u, D) {         // Der Riese blieb stehen.
    reset(); stollen(); monkAt(SZ - 15, 0.6); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear, 0, false); FILL = 0.03; look(V(SX - 1.1, 1.0, SZ - 10.4), V(SX, 2.6, SZ - 15), 50);
  },
  lampe_hoch(u, D) {          // Er hob die Lampe.
    reset(); stollen(); monkAt(SZ - 15, lerp(0.6, 1.5, ease(clamp(u / 1.2, 0, 1)))); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear, 0, false); FILL = 0.03; look(V(SX + 0.4, 0.8, SZ - 11.6), V(SX + 0.3, 3.2, SZ - 15), 54);
  },
  boden_licht(u, D) {         // Und im Licht sah Katrin, was neben seinen Füßen lag.
    reset(); stollen(); monkAt(SZ - 15, 1.5); FILL = 0.04; const k = ease(u / (D + 1)); look(V(SX + 0.2, lerp(1.6, 1.3, k), SZ - 12.2), V(SX + 0.6, 0.1, SZ - 14.4), 46);
  },
  helm_boden(u, D) {          // Ein kleiner gelber Helm.
    reset(); stollen(); monkAt(SZ - 15, 1.5); KIDHELM.visible = true; KIDHELM.position.set(SX + 0.75, 0.06, SZ - 14.3); FILL = 0.04; const k = ease(u / (D + 1)); look(V(SX + 1.0, lerp(0.55, 0.4, k), SZ - lerp(13.3, 13.6, k)), KIDHELM.position, 40);
  },
  schwarz(u, D) {             // Dann wurde es dunkel.
    reset(); stollen(); DARK = 1; look(V(SX, 1.5, SZ - 12), V(SX, 1.5, SZ - 20), 46);
  },
  leer(u, D) {                // Und als ihre Lampe wieder brannte, war der Riese fort.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear); look(V(SX + 0.4, 1.6, SZ - 10.8), V(SX, 1.4, SZ - 22), 48);
  },
  helm_weg(u, D) {            // Und der Helm auch.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear); katrin.head.rotation.x = 0.5; look(V(SX + 1.0, 0.5, SZ - 13.4), V(SX + 0.75, 0.06, SZ - 14.3), 44);
  },
  tiefe(u, D) {               // Aber aus der Tiefe pfiff jetzt jemand. Ganz leise.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear); const k = ease(u / (D + 1)); look(V(SX, 1.4, SZ - 14 - k * 4), V(SX, 1.2, SZ - 40), 50);
  },
  tiefe2(u, D) {              // Ein Kinderlied.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear); faceCam(katrin, lerp(0.7, 0.5, ease(u / (D + 1))), 0.1, 0.02, 40);
  },
  ende(u, D) {                // Würdest du weitergehen, um den Jungen zu finden?
    reset(); stollen(); katAt(V(SX, 0, SZ - 12.4 - u * 0.3), Math.PI, KF.fear, u * 0.4); const k = ease(u / (D + 2)); look(V(SX + 0.3, 1.5, SZ - lerp(9.5, 10.5, k)), V(SX, 1.2, SZ - 30), 48);
  },
  ende2(u, D) {               // Schreib es in die Kommentare …
    reset(); stollen(); FARL.visible = true; FARL.position.set(SX, 3.4, SZ - 55); MONKL.position.copy(FARL.position); MONKL.intensity = 0.4; FILL = 0.03; const k = ease(u / (D + 2)); look(V(SX, 1.3, SZ - 16 - k * 3), V(SX, 1.6, SZ - 50), 44);
  },
  schacht(u, D) {             // … gruben Bergleute jahrhundertelang nach Silber.
    reset(); const k = ease(u / (D + 1)); look(V(8.6, 1.6, -7 - k * 1.5), V(8, 1.4, -14), 46);
  },
  kessel(u, D) {              // … mit einem Grubenlicht so groß wie ein Kessel.
    reset(); legend(); MONK.visible = true; MONK.position.set(OX, 0, OZ - 16); MONK.rotation.y = 0; MONK.userData.arm.rotation.x = -0.3; const lp = W2(MONK.userData.lamp, 0, -0.25, 0.35); MONKL.position.copy(lp); MONKL.intensity = 2.6; MONKF.position.set(OX, 2.2, OZ - 13.5); MONKF.intensity = 2.4;
    look(lp.clone().add(V(-0.9, 0.3, 2.0)), lp, 44);
  },
  stollen_tief(u, D) {        // … angefangen zu pfeifen.
    reset(); stollen(); lampsOn(true); const k = ease(u / (D + 1)); look(V(SX - 0.3, 1.2, SZ - 16 - k * 2), V(SX, 1.1, SZ - 40), 44);
  },
  katrin_ruft2(u, D) {        // „Die Führung ist vorbei!“
    reset(); stollen(); katAt(V(SX, 0, SZ - 12), Math.PI, KF.worry); look(V(SX - 0.6, 0.8, SZ - 16), V(SX, 1.5, SZ - 12), 46);
  },
  bitte_weit(u, D) {          // „Ich suche nur einen Jungen.“
    reset(); stollen(); monkAt(SZ - 15, 0.6); katAt(V(SX, 0, SZ - 12.4), Math.PI, KF.fear, 0, false); FILL = 0.04; look(V(SX + 1.2, 1.3, SZ - 10.6), V(SX - 0.2, 2.0, SZ - 14), 48);
  },
  ende3(u, D) {               // … sonst findest du Teil zwei nicht wieder.
    reset(); stollen(); katAt(V(SX, 0, SZ - 12.6), Math.PI, KF.fear); faceCam(katrin, lerp(0.9, 0.7, ease(u / (D + 2))), -0.3, 0.03, 42);
  },
};
window.HUDDRAW = (t) => {
  if (FLASHB) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,170,120,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (DARK) { ctx.fillStyle = 'rgba(0,0,0,0.97)'; ctx.fillRect(0, 0, W, H); }
};

// ================= Mäuseturm: Rheinufer bei Bingen, Turm im Fluss, Janas Haus =================
const FOGN = new THREE.Color(0x0a0f16), FOGF = new THREE.Color(0x2a1e12);
scene.fog = new THREE.FogExp2(0x0a0f16, 0.006); scene.background = new THREE.Color(0x05080c);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  water: ptex(32, 32, (x, y) => { const v = 22 + n() * 14 + (Math.sin(x * 0.8 + y * 0.3) > 0.85 ? 28 : 0); return [v * 0.55, v * 0.8, v * 1.1]; }),
  grass: ptex(32, 32, (x, y) => { const v = 34 + n() * 20; return [v * 0.7, v * 0.85, v * 0.55]; }),
  stone: ptex(32, 32, (x, y) => { const c = (y % 6 === 0 || (x + (Math.floor(y / 6) % 2) * 4) % 8 === 0) ? -22 : 0; const v = 92 + n() * 22 + c; return [v * 1.0, v * 0.86, v * 0.62]; }),
  plaster: ptex(16, 16, (x, y) => { const v = 150 + n() * 22; return [v * 0.95, v * 0.92, v * 0.86]; }),
  wood: ptex(16, 16, (x, y) => { const v = 80 + n() * 22 - (x % 4 === 0 ? 20 : 0); return [v * 0.85, v * 0.6, v * 0.4]; }),
  floor: ptex(16, 16, (x, y) => { const v = 70 + n() * 18 - (y % 4 === 0 ? 18 : 0); return [v * 0.9, v * 0.66, v * 0.45]; }),
  vine: ptex(16, 16, (x, y) => { const v = y % 4 < 2 ? 50 + n() * 20 : 30 + n() * 10; return [v * 0.6, v * 0.85, v * 0.45]; }),
};
// Fluss, Ufer
const WT = RW(TX.water, 80, 80); const WATER = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), new THREE.MeshLambertMaterial({ map: WT, color: 0x6a8aa8, emissive: 0x04080c })); WATER.rotation.x = -Math.PI / 2; scene.add(WATER);
box(400, 1.6, 120, M(RW(TX.grass, 60, 20), 0x8a9a7a), 0, 0, 68);       // nahes Ufer, Oberkante y 0.8, ab z = 8
box(400, 3, 160, M(RW(TX.vine, 60, 20), 0x7a8a6a), 0, 0.5, -196);       // fernes Ufer ab z = -116
for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(42, 50 + rnd() * 20, 6), M(RW(TX.vine, 6, 6), 0x5a6a4a)); h.position.set(-200 + i * 50, 22, -170 - rnd() * 20); scene.add(h); }
// Bingen-Lichter auf der anderen Seite (rechts)
for (let i = 0; i < 22; i++) { const x = 30 + i * 4 + rnd() * 2; box(3.4, 3 + rnd() * 3, 3, M(null, 0xa8a090), x, 3, -120 - rnd() * 6); if (rnd() < 0.6) box(0.6, 0.7, 0.1, BASIC(0xffc070), x, 3.4, -118.4); }
// Verstecktes Detail: glimmende Scheune am anderen Ufer (links vom Turm)
box(5, 3, 4, M(RW(TX.wood, 2, 1), 0x4a3a2a), -26, 2.5, -119); box(3.6, 1.1, 0.12, BASIC(0xff7a28, { fog: false }), -26, 2.4, -116.9); box(1.2, 1.8, 0.12, BASIC(0xff9a40, { fog: false }), -24.6, 1.9, -116.9);
// Mäuseturm auf der Insel
const TP = V(0, 0, -60);
const TWINM = BASIC(0x08090a);
{ const SM = M(RW(TX.stone, 2, 4), 0xd8b880);
  for (let i = 0; i < 12; i++) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(2 + rnd() * 2.5, 0), M(null, 0x5a5650)); d.position.set(TP.x - 7 + rnd() * 14, 0, TP.z - 7 + rnd() * 14); d.scale.y = 0.5; scene.add(d); }
  box(13, 1.4, 13, M(RW(TX.stone, 3, 1), 0x8a8478), TP.x, 0.3, TP.z);
  box(7, 14, 7, SM, TP.x, 7.5, TP.z); box(5.2, 7, 5.2, SM, TP.x - 0.4, 18, TP.z - 0.4);
  for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { const a = -3.2 + j * 2.1; const pos = [[a, 3.3], [a, -3.3], [3.3, a], [-3.3, a]][k]; box(0.9, 0.9, 0.9, SM, TP.x + pos[0], 14.9, TP.z + pos[1]); }
  for (let j = 0; j < 4; j++) box(0.7, 0.7, 0.7, SM, TP.x - 2.6 + j * 1.5, 21.8, TP.z + 2.2);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 6, 8), SM); tr.position.set(TP.x + 2.8, 19, TP.z + 2.8); scene.add(tr);
  const tc = new THREE.Mesh(new THREE.ConeGeometry(1.4, 2.6, 8), M(null, 0x3a4a5a)); tc.position.set(TP.x + 2.8, 23.3, TP.z + 2.8); scene.add(tc);
  for (const y of [5, 10]) box(0.7, 1.2, 0.1, TWINM, TP.x, y, TP.z + 3.53); }
const TOPWIN = box(1.0, 1.4, 0.1, BASIC(0x0a0a0a), TP.x - 0.4, 19.4, TP.z + 2.23);
const TOWL = new THREE.PointLight(0xffd080, 0, 26, 1.2); TOWL.position.set(TP.x - 0.4, 19.4, TP.z + 3.4); scene.add(TOWL);

// ================= Janas Haus am Ufer (Front Richtung Fluss = -z) =================
const FY = 0.8, HZF = 14;
const DOOR = new THREE.Group(); DOOR.position.set(-0.5, FY, HZF); scene.add(DOOR);
{ const PL = M(RW(TX.plaster, 2, 2), 0xe0d4c0), IN = M(RW(TX.plaster, 2, 2), 0xd8c8a8);
  // Vorderwand mit Tür (x -0.5..0.5) und Fenster (x 1.6..2.8, y +1.0..+2.0)
  box(3.5, 2.7, 0.2, PL, -2.25, FY + 1.35, HZF); box(1.1, 2.7, 0.2, PL, 1.05, FY + 1.35, HZF); box(1.2, 1.0, 0.2, PL, 2.2, FY + 0.5, HZF); box(1.2, 0.7, 0.2, PL, 2.2, FY + 2.35, HZF); box(1.2, 2.7, 0.2, PL, 3.4, FY + 1.35, HZF);
  box(1.0, 0.6, 0.2, PL, 0, FY + 2.4, HZF);
  box(8, 2.7, 0.2, IN, 0, FY + 1.35, HZF + 8); box(0.2, 2.7, 8, IN, -4, FY + 1.35, HZF + 4); box(0.2, 2.7, 8, IN, 4, FY + 1.35, HZF + 4);
  box(8.4, 0.2, 8.4, PL, 0, FY + 2.8, HZF + 4); box(8.4, 2.6, 8.4, PL, 0, FY + 4.2, HZF + 4);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 3, 4), M(RW(TX.wood, 3, 2), 0x5a3a30)); roof.rotation.y = Math.PI / 4; roof.position.set(0, FY + 7, HZF + 4); scene.add(roof);
  for (const x of [-2.2, 2.2]) box(1.0, 1.0, 0.1, BASIC(0xffc070), x, FY + 4.3, HZF - 0.22);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), M(RW(TX.floor, 4, 4), 0xffffff)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, FY + 0.01, HZF + 4); scene.add(fl);
  box(1.6, 0.25, 1.2, M(RW(TX.stone, 1, 1), 0x9a9488), 0, FY - 0.1, HZF - 0.7); // Stufe
  box(1.0, 2.1, 0.08, M(RW(TX.wood, 1, 2), 0x8a5a3a), 0.5, 1.08, 0, DOOR); box(0.06, 0.06, 0.12, M(null, 0xc0b080), 0.88, 1.0, 0.06, DOOR);
  // Küche rechts: Theke, Oberschrank (offen), Dosen
  box(1.4, 0.95, 3.4, M(RW(TX.wood, 1, 2), 0xb0a890), 3.25, FY + 0.47, HZF + 5); box(0.7, 0.9, 3.4, M(RW(TX.wood, 1, 2), 0xa09880), 3.6, FY + 1.95, HZF + 5);
  // Vorratsregal links
  const SH = M(RW(TX.wood, 1, 1), 0x9a7a5a); for (const y of [0.5, 1.1, 1.7, 2.3]) box(0.8, 0.06, 4, SH, -3.55, FY + y, HZF + 5);
  for (let i = 0; i < 44; i++) { const y = [0.5, 1.1, 1.7, 2.3][i % 4], z = HZF + 3.2 + Math.floor(i / 4) * 0.34; const k = i % 3;
    box(k === 0 ? 0.3 : 0.2, k === 2 ? 0.34 : 0.22, k === 0 ? 0.22 : 0.16, BASIC(k === 0 ? 0x9a6a3a : k === 1 ? 0xd8b850 : 0xe8e4dc).clone(), -3.5 + (i % 2) * 0.1, FY + y + 0.14, z).material = M(null, k === 0 ? 0xa0703a : k === 1 ? 0xd8b850 : 0xe8e4dc); }
  // Tisch mit Stuhl
  box(1.2, 0.06, 0.8, M(RW(TX.wood, 1, 1), 0xb08a60), -1.2, FY + 0.76, HZF + 4.2); for (const [x, z] of [[-1.7, 3.9], [-0.7, 3.9], [-1.7, 4.5], [-0.7, 4.5]]) box(0.06, 0.74, 0.06, M(null, 0x6a4a30), x, FY + 0.37, HZF + z);
  // Rohr an der Wand
  box(0.08, 2.6, 0.08, M(null, 0x8a8a8a), 3.85, FY + 1.3, HZF + 1.2); }
const CANS = []; for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.13, 8), M(null, [0xc03a2a, 0xd0d0c8, 0x3a6a9a][i % 3])); scene.add(c); CANS.push({ c, x0: 3.45, z0: HZF + 3.8 + i * 0.32, vx: -(0.5 + rnd() * 0.6), d: rnd() * 0.25 }); }
function cansAt(t) { const t0 = mark('dosen'); CANS.forEach(o => { const u = Math.max(0, t - t0 - o.d); const fall = Math.min(u, Math.sqrt(2 * 1.2 / 9.8)); const y = FY + 2.0 - 0.5 * 9.8 * fall * fall; const land = u > Math.sqrt(2 * 1.2 / 9.8);
  o.c.position.set(o.x0 + o.vx * Math.min(u, 0.9), Math.max(FY + 0.06, y), o.z0); o.c.rotation.set(0, 0, land ? Math.PI / 2 : u * 4); }); }
const SNOUT = new THREE.Group(); scene.add(SNOUT);
{ const gm = M(null, 0x8a8480); const s = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.11, 6), gm); s.rotation.x = Math.PI / 2; SNOUT.add(s); box(0.012, 0.012, 0.012, BASIC(0x2a1a1a), 0, 0.0, 0.058, SNOUT);
  for (const sx of [-1, 1]) box(0.06, 0.003, 0.003, M(null, 0xd0d0d0), sx * 0.03, 0, 0.03, SNOUT); }
box(0.9, 0.02, 0.06, BASIC(0x7a8aa0), 0, FY + 0.012, HZF - 0.16);
const GAPSH = box(0.9, 0.025, 0.02, BASIC(0x020202), 0, FY + 0.02, HZF - 0.12);

// ================= Mäuse (Instanzen) =================
const NM = 420;
const MM = M(null, 0x5a5450);
const MB = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.08, 0.2), MM, NM), MH = new THREE.InstancedMesh(new THREE.ConeGeometry(0.05, 0.14, 5), MM, NM), MT = new THREE.InstancedMesh(new THREE.BoxGeometry(0.015, 0.015, 0.24), M(null, 0xb09a90), NM);
const ME = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.025, 0.02), BASIC(0x050505), NM);
[MB, MH, MT, ME].forEach(m => { m.frustumCulled = false; scene.add(m); });
const MLB = new THREE.Matrix4().makeTranslation(0, 0.06, 0), MLH = new THREE.Matrix4().makeRotationX(Math.PI / 2).premultiply(new THREE.Matrix4().makeTranslation(0, 0.07, 0.17)), MLT = new THREE.Matrix4().makeTranslation(0, 0.03, -0.22), MLE = new THREE.Matrix4().makeTranslation(0, 0.1, 0.13);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
function setMice(list) { for (let i = 0; i < NM; i++) { const o = list[i]; if (!o) { _m.makeScale(0, 0, 0); MB.setMatrixAt(i, _m); MH.setMatrixAt(i, _m); MT.setMatrixAt(i, _m); ME.setMatrixAt(i, _m); continue; }
  _q.setFromEuler(_e.set(0, o[3], 0)); _m.compose(V(o[0], o[1], o[2]), _q, V(o[4], o[4], o[4]));
  MB.setMatrixAt(i, _m.clone().multiply(MLB)); MH.setMatrixAt(i, _m.clone().multiply(MLH)); MT.setMatrixAt(i, _m.clone().multiply(MLT)); ME.setMatrixAt(i, _m.clone().multiply(MLE)); }
  [MB, MH, MT, ME].forEach(m => m.instanceMatrix.needsUpdate = true); }
const BANK = []; { for (let r = 0; r < 8; r++) for (let c = 0; c < 46; c++) BANK.push([-17 + c * 0.75 + (r % 2) * 0.37 + (rnd() - 0.5) * 0.1, FY, 8.6 + r * 0.62 + (rnd() - 0.5) * 0.08]); }
function bankMice(t) { const vis = t > mark('maeuse') - 0.6; if (!vis) return setMice([]); const k = ease(clamp((t - mark('dreh')) / 0.7, 0, 1)); const yaw = lerp(Math.PI, 0, k);
  setMice(BANK.slice(0, NM).filter(p => Math.abs(p[0]) > 1.0 || p[2] < 12.4).map(p => [p[0], p[1], p[2], yaw, 1.2])); }
const MR = []; for (let i = 0; i < NM; i++) MR.push([rnd(), rnd(), rnd()]);

// ================= Menschen =================
const JF = { calm: faceTex({ skin: '#e0b898', hair: '#8a6a3a', female: true, lid: 0.2 }), worry: faceTex({ skin: '#e0b898', hair: '#8a6a3a', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e0b898', hair: '#8a6a3a', female: true, fear: 0.95 }), stare: faceTex({ skin: '#e0b898', hair: '#8a6a3a', female: true, lid: 0.0, fear: 0.25 }) };
const jana = person({ face: JF.calm, top: 0x7a4a6a, pants: 0x2a2e3a, skinHex: 0xe0b898, hairHex: 0x8a6a3a, shoe: 0x3a3a3a, longHair: true });
const hatto = person({ face: faceTex({ skin: '#d8b090', hair: '#9a9a9a', lid: 0.45, smile: 0.4 }), top: 0x5a1a30, pants: 0x5a1a30, skinHex: 0xd8b090, hairHex: 0x9a9a9a, shoe: 0x1a1a1a });
{ const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.42, 1.0, 8, 1, true), M(null, 0x5a1a30, { side: THREE.DoubleSide })); sk.position.y = -0.42; hatto.hips.add(sk);
  const mi = box(0.17, 0.24, 0.13, M(null, 0xf0e8d8), 0, 0.2, 0, hatto.head); box(0.04, 0.24, 0.135, M(null, 0xd8b040), 0, 0, 0, mi); }
const oldw = person({ face: faceTex({ skin: '#c8a890', hair: '#b0b0b0', female: true, lid: 0.3 }), top: 0x3a3430, pants: 0x3a3430, skinHex: 0xc8a890, hairHex: 0xb0b0b0, shoe: 0x1a1a1a, hoodUp: true });
const poor = [0, 1, 2].map(i => person({ face: faceTex({ skin: '#c8a080', hair: '#4a3a2a', fear: 0.5 }), top: [0x5a4a38, 0x4a4438, 0x6a5440][i], pants: 0x3a3028, skinHex: 0xc8a080, hairHex: 0x4a3a2a, shoe: 0x2a1e14, hood: true }));
const ALLP = [jana, hatto, oldw, ...poor]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// Rückblende-Kulisse (weit weg)
const VX = 400;
const BOAT = new THREE.Group(); scene.add(BOAT); { const wm = M(RW(TX.wood, 3, 1), 0xffffff); box(1.4, 0.5, 4, wm, 0, 0.25, 0, BOAT); }
{ const wm = M(RW(TX.wood, 3, 2), 0x8a6a4a), st = M(RW(TX.stone, 2, 2), 0xc0b0a0);
  box(200, 0.2, 200, M(RW(TX.grass, 30, 30), 0x8a8a6a), VX, 0, 0);
  // Saal: Tisch mit Brot und Becher
  box(2.4, 0.08, 1.0, M(RW(TX.wood, 2, 1), 0xb08050), VX, 0.8, 0); box(2.2, 0.8, 0.8, M(null, 0x4a2a1a), VX, 0.4, 0); box(14, 6, 0.3, st, VX, 3, -2.5);
  for (let i = 0; i < 4; i++) box(0.34, 0.18, 0.22, M(null, 0xa0703a), VX - 0.8 + i * 0.45, 0.93, -0.15); box(0.12, 0.25, 0.12, M(null, 0xd0b040), VX + 0.8, 0.97, 0.1);
  // Kornkammer
  box(10, 0.2, 8, wm, VX + 30, 0.1, 0); box(10, 5, 0.3, wm, VX + 30, 2.5, -4); box(0.3, 5, 8, wm, VX + 25, 2.5, 0); box(0.3, 5, 8, wm, VX + 35, 2.5, 0);
  for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 0), M(null, 0xd8c8a0)); s.scale.y = 0.75; s.position.set(VX + 26 + (i % 8) * 1.0, 0.45 + Math.floor(i / 16) * 0.6, -3 + (Math.floor(i / 8) % 2) * 1.0 + Math.floor(i / 16) * 0.4); scene.add(s); }
  box(0.2, 2.4, 0.2, wm, VX + 27, 1.2, 4.5); box(0.2, 2.4, 0.2, wm, VX + 33, 1.2, 4.5); for (let i = 0; i < 8; i++) box(0.08, 2.2, 0.08, M(null, 0x3a2a1a), VX + 27.5 + i * 0.7, 1.1, 4.5);
  // Scheune (verschlossen, Balken)
  box(9, 5, 7, wm, VX + 60, 2.5, -20); box(0.4, 0.3, 4, M(null, 0x3a2a1a), VX + 55.4, 2.2, -20); }
const BARNG = box(9.2, 0.25, 7.2, BASIC(0xff8a30), VX + 60, 0.15, -20); const BARNW = [0, 1, 2].map(i => box(1.0, 0.5, 0.05, BASIC(0xffa040), VX + 57 + i * 3, 3.5, -16.45));
const BARNL = new THREE.PointLight(0xff8a30, 0, 30, 1.2); BARNL.position.set(VX + 60, 4, -14); scene.add(BARNL);
const SMOKE = []; for (let i = 0; i < 10; i++) { const s = box(3, 3, 3, new THREE.MeshLambertMaterial({ color: 0x5a5450, transparent: true, opacity: 0.35, depthWrite: false }), VX + 60, 6, -20); SMOKE.push(s); }

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a80a8, 0x1a1e24, 1.1); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xb0c0e0, 1.2); moonL.position.set(-50, 80, -60); scene.add(moonL);
const LAMP = new THREE.PointLight(0xffc890, 1.6, 12, 1.2); LAMP.position.set(0, FY + 2.4, HZF + 3.5); scene.add(LAMP);
const PORCH = new THREE.PointLight(0xffc890, 0.8, 6, 1.4); PORCH.position.set(0.9, FY + 2.3, HZF - 0.8); scene.add(PORCH);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#02040a'); gr.addColorStop(1, '#162232'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 20), BASIC(0xeeeee4, { fog: false })); moon.position.set(160, 200, -380); moon.lookAt(0, 0, 0); scene.add(moon); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
function janaAt(x, z, yaw, face) { const p = jana; resetP(p); p.root.position.set(x, FY, z); p.root.rotation.set(0, yaw, 0); p.faceMat.map = face || JF.calm; }
function tint(fb) { FLASHB = fb; scene.fog.color.copy(fb ? FOGF : FOGN); hemi.color.setHex(fb ? 0xb08a60 : 0x6a80a8); }
function world(t) { WT.offset.y = t * 0.03; const on = t > mark('licht'); TOWL.intensity = on ? 3.0 : 0; TOPWIN.material.color.setHex(on ? 0xffd080 : 0x0a0a0a);
  DOOR.rotation.y = (t > mark('auf') && t < mark('dosen')) ? -1.35 * ease(clamp((t - mark('auf')) / 1.0, 0, 1)) : 0;
  cansAt(t); bankMice(t);
  const sk = clamp((t - mark('schnauze')) / 1.6, 0, 1); SNOUT.visible = t > mark('schnauze') - 0.2; SNOUT.position.set(0.05, FY + 0.04, HZF - 0.12 + lerp(-0.05, 0.34, ease(sk))); SNOUT.rotation.y = Math.sin(t * 3) * 0.15;
  GAPSH.visible = t > mark('kratz') && t < mark('auf'); GAPSH.position.x = Math.sin(t * 2.3) * 0.25; }
function resetAll() { for (const p of ALLP) p.root.visible = false; BOAT.visible = false; tint(false); FILL = 0.25; scene.fog.density = 0.006; hemi.intensity = 1.1; fire(false, 0); world(TT); }
const reset = resetAll;
function flashback() { tint(true); scene.fog.density = 0.01; }
function fire(on, t) { BARNL.intensity = on ? 3 : 0; BARNG.visible = on; BARNW.forEach(w => w.visible = on); SMOKE.forEach((s, i) => { s.visible = on; const ph = ((t * 0.12 + i / 10) % 1); s.position.set(VX + 60 + Math.sin(i * 1.7) * 1.2 + ph * 4, 6 + ph * 18, -20 + Math.cos(i) * 1.0); s.scale.setScalar(0.8 + ph * 1.8); }); }
const JH = () => headW(jana);

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Vorblende: Mäuse am Ufer sehen zum Haus, Licht im Turm
    reset(); const tt = mark('dreh') + 3 + u; world(tt); look(V(0.4, FY + 0.5, 13.4), V(0, FY + 1.6, 4), 52);
  },
  turm_weit(u, D) {         // In Bingen steht mitten im Rhein ein Turm. (Detail: Glühen am anderen Ufer)
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-6, -4, k), 4, 30), V(-4, 8, -60), 50);
  },
  turm_nah(u, D) {          // Der Mäuseturm.
    reset(); const k = ease(u / (D + 1)); look(V(9, 2.5, -36 + k * 1.5), V(TP.x, 13, TP.z), 48);
  },
  hatto(u, D) {             // Man erzählt sich … Bischof Hatto
    reset(); flashback(); const h = hatto; resetP(h); sitPose(h); h.root.position.set(VX, 0, -0.9); h.faceMat.map = h.faceMat.map; FILL = 0.3; const hw = headW(h); look(hw.clone().add(V(0.9, 0.15, 1.6)), hw.clone().add(V(0, -0.25, 0)), 44);
  },
  korn(u, D) {              // In einer Hungersnot waren seine Kornkammern voll.
    reset(); flashback(); const k = ease(u / (D + 1)); look(V(VX + 30 + lerp(-1, 1, k), 2.2, 6.5), V(VX + 30, 0.8, -2), 50);
  },
  arme(u, D) {              // Und er gab den Armen nichts.
    reset(); flashback(); poor.forEach((p, i) => { resetP(p); p.root.position.set(VX + 28.5 + i * 1.4, 0, 5.6 + (i % 2) * 0.4); p.root.rotation.set(0, Math.PI, 0); p.head.rotation.x = 0.25; p.R.sh.rotation.x = -1.2 * (i === 1); });
    look(V(VX + 30, 1.6, 0.5), V(VX + 30, 1.3, 6), 46);
  },
  scheune_alt(u, D) {       // Als sie bettelten … in eine Scheune sperren.
    reset(); flashback(); look(V(VX + 48, 1.8, -10), V(VX + 56, 2.2, -20), 48);
  },
  brand(u, D) {             // Und die Scheune brannte.
    reset(); flashback(); fire(true, TT); const h = hatto; resetP(h); h.root.position.set(VX + 44, 0, -4); h.root.rotation.set(0, Math.PI * 0.8, 0); look(V(VX + 41, 1.8, 2), V(VX + 58, 4, -20), 50);
  },
  hatto_sagt(u, D) {        // Hört ihr, wie die Mäuse pfeifen?
    reset(); flashback(); fire(true, TT); const h = hatto; resetP(h); h.root.position.set(VX + 44, 0, -4); h.root.rotation.set(0, Math.PI * 0.8, 0); h.head.rotation.y = -0.5; faceCam(h, 0.85, 0.3, 0.03, 42);
  },
  maeuse_kommen(u, D) {     // Dann kamen die Mäuse. Tausende.
    reset(); flashback(); setMice(MR.map(([a, b, c], i) => [VX + 44 + (a - 0.5) * 7, 0.1, -30 + (u + 2) * 4.5 + b * 34 - 10, 0, 1.6])); look(V(VX + 44.5, 0.5, 2), V(VX + 44, 0.4, -10), 52);
  },
  turm_flucht(u, D) {       // Er floh in den Turm im Rhein.
    reset(); flashback(); BOAT.visible = true; BOAT.position.set(TP.x + 3, 0, TP.z + 12 - u * 0.8); const h = hatto; resetP(h); h.root.position.set(TP.x + 3, 0.2, TP.z + 12.5 - u * 0.8); h.root.rotation.set(0, Math.PI, 0); h.head.rotation.y = 2.4;
    look(V(TP.x + 10, 2.5, TP.z + 22), V(TP.x + 2, 4, TP.z + 6), 50);
  },
  schwimmen(u, D) {         // Und sie schwammen ihm nach.
    reset(); flashback(); setMice(MR.map(([a, b, c]) => [TP.x + (a - 0.5) * 12, -0.02, TP.z + 14 + b * 20 - u * 1.0, Math.PI, 1.6])); look(V(TP.x + 1, 0.6, TP.z + 34), V(TP.x, 4, TP.z), 50);
  },
  jana_tuer(u, D) {         // „Hallo? Ist da jemand?“
    reset(); janaAt(0, HZF + 0.9, Math.PI, JF.worry); jana.head.rotation.x = 0.1; faceCam(jana, 0.85, 0.35, 0.02, 44);
  },
  haus_ufer(u, D) {         // Jana wohnte direkt am Ufer, gegenüber vom Turm.
    reset(); janaAt(-1.2, HZF + 4.8, Math.PI, JF.calm); sitPose(jana); jana.root.position.y = FY + 0.0; const k = ease(u / (D + 1)); look(V(lerp(5, 3, k), 2.6, lerp(1, 3, k)), V(0, FY + 1.8, HZF), 48);
  },
  frau_klopft(u, D) {       // Am Abend hatte eine alte Frau geklopft …
    reset(); hemi.intensity = 1.7; const w = oldw; resetP(w); w.root.position.set(0.1, FY, HZF - 0.85); w.root.rotation.set(0, 0, 0); w.chest.rotation.x = 0.25; w.head.rotation.x = -0.2; w.R.sh.rotation.x = -1.3 + Math.max(0, Math.sin(u * 4)) * 0.2;
    look(V(1.6, FY + 1.5, HZF - 4.2), V(0, FY + 1.3, HZF), 46);
  },
  jana_innen(u, D) {        // Jana hatte nicht aufgemacht.
    reset(); janaAt(-1.2, HZF + 4.8, Math.PI, JF.calm); sitPose(jana); jana.head.rotation.y = -0.3; FILL = 0.3; look(V(1.6, FY + 1.6, HZF + 6.8), V(-0.8, FY + 1.0, HZF + 3.6), 50);
  },
  tuer_kratzt(u, D) {       // Jetzt, in der Nacht, kratzte es an der Tür.
    reset(); FILL = 0.35; look(V(0.55, FY + 0.55, HZF + 1.3), V(0, FY + 0.15, HZF), 46);
  },
  jana_blick(u, D) {        // Bevor Jana die Tür öffnet:
    reset(); janaAt(0, HZF + 0.75, Math.PI, JF.worry); jana.R.sh.rotation.x = -0.9; jana.R.el.rotation.x = -0.3; FILL = 0.3; look(V(1.3, FY + 1.6, HZF + 1.6), JH(), 44);
  },
  jana_cta(u, D) {          // Folg Mystery Lost.
    reset(); janaAt(0, HZF + 0.75, Math.PI, JF.worry); faceCam(jana, lerp(0.85, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  tuer_nacht(u, D) {        // Denn was in dieser Nacht kratzt …
    reset(); janaAt(0, HZF + 0.75, Math.PI, JF.worry); jana.R.sh.rotation.x = -0.9; look(V(-0.4, FY + 1.7, HZF + 3.6 - u * 0.15), V(0, FY + 1.0, HZF), 50);
  },
  tuer_offen(u, D) {        // Vor der Tür war niemand.
    reset(); janaAt(0, HZF + 0.75, Math.PI, JF.worry); look(V(0.35, FY + 1.75, HZF + 2.0), V(-0.6, FY + 3.0, -40), 52);
  },
  wand(u, D) {              // Nur ein leises Pfeifen. Aus den Wänden. Aus dem Boden.
    reset(); FILL = 0.3; const k = ease(u / (D + 1)); look(V(2.8, FY + 1.5, HZF + lerp(1.4, 1.8, k)), V(3.9, FY + lerp(1.6, 0.4, k), HZF + 1.6), 50);
  },
  ufer_maeuse(u, D) {       // Unten am Ufer saßen Mäuse. Hunderte.
    reset(); janaAt(0, HZF - 0.6, Math.PI, JF.fear); const k = ease(u / (D + 1)); look(V(0.8, FY + 2.4, HZF + 0.6), V(lerp(-1, 1, k), FY, 9.8), 52);
  },
  maeuse_turm(u, D) {       // Und alle sahen hinüber zum Turm.
    reset(); look(V(1.2, FY + 0.5, 13.4), V(TP.x, 9, TP.z), 46);
  },
  turm_licht(u, D) {        // Im Turm ging ein Licht an. Ganz oben …
    reset(); look(V(2, FY + 1.6, 12.8), V(TP.x - 0.4, 19.4, TP.z), lerp(22, 16, ease(u / (D + 1))));
  },
  maeuse_drehen(u, D) {     // Die Mäuse drehten sich um. Alle auf einmal.
    reset(); look(V(0.4, FY + 0.45, 13.4), V(0, FY + 0.5, 8), 52);
  },
  jana_starr(u, D) {        // Und sahen Jana an.
    reset(); janaAt(0, HZF - 0.6, Math.PI, JF.stare); jana.head.rotation.x = 0.3; faceCam(jana, lerp(0.8, 0.6, ease(u / (D + 1))), 0.1, -0.05, 40);
  },
  jana_ruft(u, D) {         // „Ich hab doch gar nichts getan!“
    reset(); janaAt(0, HZF - 0.6, Math.PI, JF.fear); jana.head.rotation.x = 0.25; faceCam(jana, 0.75, -0.25, -0.03, 42);
  },
  kueche(u, D) {            // In der Küche fielen die Dosen aus dem Schrank.
    reset(); look(V(1.4, FY + 1.5, HZF + 4.9), V(3.3, FY + 1.1, HZF + 4.6), 52); fill.intensity = 1.6;
  },
  vorrat(u, D) {            // Die Vorratskammer war voll. Brot, Nudeln, Mehl.
    reset(); FILL = 0.3; const k = ease(u / (D + 1)); look(V(-1.6, FY + 1.6, HZF + lerp(3.4, 4.2, k)), V(-3.6, FY + 1.3, HZF + 5), 52);
  },
  jana_vorrat(u, D) {       // Viel mehr, als Jana je essen konnte.
    reset(); janaAt(-1.6, HZF + 4.5, -Math.PI / 2, JF.worry); faceCam(jana, 0.85, 0.3, 0.02, 44);
  },
  pfeifen(u, D) {           // Das Pfeifen wurde lauter.
    reset(); janaAt(-0.6, HZF + 4.0, Math.PI, JF.fear); const k = ease(u / (D + 1)); look(V(2.6, FY + 2.3, HZF + 7.4), V(-0.6, FY + 1.0, HZF + 3.6), lerp(56, 48, k));
  },
  wasser_stimme(u, D) {     // Vom Wasser her sagte eine Stimme leise …
    reset(); const k = ease(u / (D + 1)); look(V(3, FY + 0.6, 8.2), V(TP.x, lerp(6, 12, k), TP.z), 44);
  },
  flur_still(u, D) {        // Dann wurde es still.
    reset(); janaAt(0.2, HZF + 2.6, Math.PI, JF.fear); look(V(0.8, FY + 1.7, HZF + 5.4), V(0, FY + 1.0, HZF), 48);
  },
  schnauze(u, D) {          // Und unter der Tür schob sich die erste kleine graue Schnauze herein.
    reset(); FILL = 0.45; look(V(0.3, FY + 0.18, HZF + 0.75), V(0.05, FY + 0.05, HZF + 0.05), 40); fill.intensity = 2.2;
  },
  ende(u, D) {              // Würdest du der alten Frau jetzt noch aufmachen?
    reset(); const k = ease(u / (D + 2)); look(V(lerp(6, 4, k), lerp(5, 7, k), lerp(1, -1, k)), V(0, FY + 1.2, HZF), 50);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

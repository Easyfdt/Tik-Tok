// ================= Die weiße Lilie: Kloster Lehnin (Brandenburg), Backsteinkirche bei Nacht, Chorgestühl, Kreuzgang, Morgen =================
scene.fog = new THREE.FogExp2(0x101420, 0.03); scene.background = new THREE.Color(0x101420);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  brick: ptex(32, 32, (x, y) => { const off = (Math.floor(y / 4) % 2) * 4; const m = (y % 4 === 0 || (x + off) % 8 === 0); const v = m ? 120 : 100 + n() * 30; return m ? [v, v * 0.95, v * 0.9] : [v * 1.15, v * 0.5, v * 0.35]; }),
  floor: ptex(32, 32, (x, y) => { const m = (x % 16 === 0 || y % 16 === 0); const v = m ? 50 : 100 + n() * 25; return [v, v * 0.92, v * 0.84]; }),
  wood: ptex(32, 16, (x, y) => { const v = 60 + n() * 20 + (y % 4 === 0 ? -15 : 0); return [v * 0.8, v * 0.55, v * 0.35]; }),
  grass: ptex(16, 16, () => { const v = 40 + n() * 25; return [v * 0.6, v * 0.85, v * 0.5]; }),
  white: ptex(16, 16, () => { const v = 210 + n() * 30; return [v, v, v * 0.98]; }),
  black: ptex(4, 4, () => [5, 5, 8]),
};
const brick = M(RW(TX.brick, 6, 6), 0xd09080); const W_WIN = [];
// ---------- Kirche innen (bei 0) ----------
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 30), M(RW(TX.floor, 5, 15), 0xb0a090)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -2); scene.add(fl);
  box(0.6, 12, 30, brick, -5, 6, -2); box(0.6, 12, 30, brick, 5, 6, -2); box(10, 12, 0.6, brick, 0, 6, -15); box(10, 12, 0.6, brick, 0, 6, 12);
  for (const x of [-4.68, 4.68]) for (let i = 0; i < 4; i++) { const w = box(0.05, 4, 1.1, new THREE.MeshBasicMaterial({ color: 0x1a2a4a }), x, 6, 5 - i * 5); W_WIN.push(w); }
  box(2.4, 1.0, 1.0, M(RW(TX.white), 0xe0d8c8), 0, 0.5, -13); box(0.1, 1.4, 0.1, M(null, 0xc8a040), 0, 1.7, -13); box(0.6, 0.1, 0.1, M(null, 0xc8a040), 0, 2.05, -13);
  for (const x of [-3.2, 3.2]) for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 12, 8), brick); c.position.set(x, 6, 6 - i * 5); scene.add(c); }
  box(1.6, 3, 0.15, M(RW(TX.wood, 1, 2), 0x5a3a20), 0, 1.5, 11.65); }
// Chorgestühl: zwei Reihen à 6 Plätze
const STALLS = []; const wood = M(RW(TX.wood, 2, 1), 0xa07050);
for (const side of [-1, 1]) for (let i = 0; i < 6; i++) { const x = side * 2.4, z = -3 - i * 0.8; box(0.6, 0.08, 0.7, wood, x, 0.5, z); box(0.08, 1.6, 0.7, wood, x + side * 0.34, 0.8, z); box(0.06, 0.9, 0.06, wood, x, 0.95, z - 0.36);
  box(0.6, 0.5, 0.06, wood, x, 0.25, z + 0.33); STALLS.push(V(x, 0.54, z)); }
box(0.1, 1.0, 5, wood, -1.9, 0.5, -5); box(0.1, 1.0, 5, wood, 1.9, 0.5, -5);
const MYSEAT = 3;  // Anselms Platz (linke Reihe, vierter)
function lily() { const g = new THREE.Group(); box(0.015, 0.4, 0.015, M(null, 0x3a7a3a), 0, 0.2, 0, g).rotation.z = 0.05; const b = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xf4f4ec, side: THREE.DoubleSide })); b.position.y = 0.44; b.rotation.x = Math.PI; g.add(b);
  for (let i = 0; i < 2; i++) box(0.06, 0.012, 0.025, M(null, 0x3a7a3a), 0.03 * (i ? 1 : -1), 0.15 + i * 0.06, 0, g); scene.add(g); return g; }
const SEATL = STALLS.map((p, i) => { const l = lily(); l.position.copy(p).add(V(0, 0.03, 0.2)); l.rotation.set(-Math.PI / 2, 0, 0.25 * (i % 3 - 1)); return l; });
const HANDL = lily();
// ---------- Außen (x=-200): Backsteinfassade ----------
const AX = -200;
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M(RW(TX.grass, 20, 20), 0x6a7a5a)); gr.rotation.x = -Math.PI / 2; gr.position.set(AX, 0, 0); scene.add(gr);
  box(12, 14, 1, M(RW(TX.brick, 10, 12), 0xd09080), AX, 7, -10); for (let i = 0; i < 5; i++) box(12 - i * 2.4, 1.6, 1, M(RW(TX.brick, 6, 1), 0xd09080), AX, 14.8 + i * 1.6, -10);
  box(2.4, 4.4, 0.2, M(RW(TX.wood, 1, 2), 0x4a2a18), AX, 2.2, -9.45); const rose = new THREE.Mesh(new THREE.CircleGeometry(1.4, 12), new THREE.MeshBasicMaterial({ color: 0x2a3a5a })); rose.position.set(AX, 9.5, -9.45); scene.add(rose);
  for (const x of [-4, 4]) box(1.2, 5, 0.1, new THREE.MeshBasicMaterial({ color: 0x2a3a5a }), AX + x, 6, -9.45);
  box(30, 10, 1, M(RW(TX.brick, 20, 6), 0xc08070), AX + 20, 5, -16); box(8, 8, 8, M(RW(TX.brick, 6, 6), 0xc08070), AX - 12, 4, -14);
  for (const [x, z] of [[-10, 2], [10, 4], [-16, -4], [15, -2]]) { box(0.4, 4, 0.4, M(null, 0x3a2a1a), AX + x, 2, z); const c = new THREE.Mesh(new THREE.SphereGeometry(2.2, 7, 5), M(null, 0x2a3a2a)); c.position.set(AX + x, 5, z); scene.add(c); } }
const MOON = new THREE.Mesh(new THREE.CircleGeometry(1.5, 16), BASIC(0xe8ecf8)); MOON.position.set(AX + 12, 22, -40); scene.add(MOON);
// ---------- Kreuzgang (x=200) ----------
const KX = 200;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), M(RW(TX.floor, 8, 8), 0xa09080)); fl.rotation.x = -Math.PI / 2; fl.position.set(KX, 0, 0); scene.add(fl);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), M(RW(TX.grass, 6, 6), 0x7a9a6a)); g.rotation.x = -Math.PI / 2; g.position.set(KX, 0.01, 0); scene.add(g);
  for (const [sx, sz, rot] of [[0, -6.5, 0], [0, 6.5, 0], [-6.5, 0, 1], [6.5, 0, 1]]) { const w = box(rot ? 0.5 : 16, 4.2, rot ? 16 : 0.5, brick, KX + sx * 1.15, 2.1, sz * 1.15); }
  for (let i = 0; i < 4; i++) { const t = -4.5 + i * 3; for (const [x, z] of [[t, -4.6], [t, 4.6], [-4.6, t], [4.6, t]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.6, 6), brick); c.position.set(KX + x, 1.3, z); scene.add(c); } }
  for (const [x, z, w, d] of [[0, -4.6, 9.6, 0.4], [0, 4.6, 9.6, 0.4], [-4.6, 0, 0.4, 9.6], [4.6, 0, 0.4, 9.6]]) box(w, 1.2, d, brick, KX + x, 3.2, z);
  for (const [x, z, w, d] of [[0, -6.1, 12.4, 3.2], [0, 6.1, 12.4, 3.2], [-6.1, 0, 3.2, 12.4], [6.1, 0, 3.2, 12.4]]) box(w, 0.2, d, M(null, 0x5a3a2a), KX + x, 4.0, z); }
// Kerzen im Umgang
const CANDLES = []; const CFL = new THREE.MeshBasicMaterial({ color: 0xffd890 });
for (let i = 0; i < 16; i++) { const a = i / 16; let x, z; if (a < 0.25) { x = -5 + a * 40; z = -5.4; } else if (a < 0.5) { x = 5.4; z = -5 + (a - 0.25) * 40; } else if (a < 0.75) { x = 5 - (a - 0.5) * 40; z = 5.4; } else { x = -5.4; z = 5 - (a - 0.75) * 40; }
  const c = box(0.06, 0.25, 0.06, M(null, 0xf0e8d8), KX + x, 0.125, z); const f = box(0.03, 0.06, 0.03, CFL, KX + x, 0.28, z); CANDLES.push([c, f]); }
const CL = [0, 1, 2, 3].map(i => { const l = new THREE.PointLight(0xffb060, 0, 7, 1.2); l.position.set(KX + [-5.4, 5.4, 5.4, -5.4][i], 0.6, [-5.4, -5.4, 5.4, 5.4][i]); scene.add(l); return l; });
// versteckt: weiße Hirschkuh im Klostergarten (Gründungssage von Lehnin)
const HIND = new THREE.Group(); scene.add(HIND); HIND.position.set(KX + 1.6, 0, -1.2); HIND.rotation.y = -0.7;
{ const wm = new THREE.MeshLambertMaterial({ color: 0xf4f4f0, emissive: 0x3a3a3a }); box(0.32, 0.3, 0.75, wm, 0, 0.75, 0, HIND); for (const [x, z] of [[-0.11, 0.28], [0.11, 0.28], [-0.11, -0.28], [0.11, -0.28]]) box(0.06, 0.6, 0.06, wm, x, 0.3, z, HIND);
  const nk = box(0.12, 0.4, 0.12, wm, 0, 1.0, 0.36, HIND); nk.rotation.x = 0.5; box(0.13, 0.13, 0.26, wm, 0, 1.2, 0.5, HIND); box(0.04, 0.12, 0.03, wm, -0.06, 1.33, 0.44, HIND); box(0.04, 0.12, 0.03, wm, 0.06, 1.33, 0.44, HIND); }
// ================= Figuren =================
const AF = { calm: faceTex({ skin: '#e0b8a0', hair: '#b8b8b8' }), worry: faceTex({ skin: '#e0b8a0', hair: '#b8b8b8', fear: 0.45 }), fear: faceTex({ skin: '#e0b8a0', hair: '#b8b8b8', fear: 1 }), blank: faceTex({ skin: '#d8b4a0', hair: '#b8b8b8', creepy: true }) };
const ans = person({ face: AF.calm, top: 0x1c1a1e, pants: 0x1c1a1e, skinHex: 0xe0b8a0, hairHex: 0xb8b8b8, shoe: 0x1a1410, hood: true });
{ const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 0.95, 8), M(null, 0x1c1a1e)); robe.position.y = -0.45; ans.hips.add(robe); }
const LANT = new THREE.Group(); ans.L.el.add(LANT); LANT.position.set(0, -0.35, 0.08); box(0.12, 0.16, 0.12, new THREE.MeshBasicMaterial({ color: 0xffd090 }), 0, 0, 0, LANT); box(0.14, 0.03, 0.14, M(null, 0x2a2a2a), 0, 0.1, 0, LANT);
const LL = new THREE.PointLight(0xffc070, 0, 8, 1.2); scene.add(LL);
const NOFACE = TX.black; const OLDF = faceTex({ skin: '#d8b8a0', hair: '#6a5a4a' });
const MONKS = []; for (let i = 0; i < 6; i++) { const m = person({ face: faceTex({ skin: '#e8e8e8', hair: '#e8e8e8' }), top: 0xe8e8e4, pants: 0xe8e8e4, skinHex: 0xe0e4e4, hairHex: 0xe8e8e4, shoe: 0xd8d8d8, hood: true, hoodUp: true });
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 0.98, 8), new THREE.MeshLambertMaterial({ color: 0xeeeeea, emissive: 0x2a2a2a })); robe.position.y = -0.47; m.hips.add(robe); m.faceMat.map = NOFACE; m.faceMat.color && m.faceMat.color.setHex(0x111111); MONKS.push(m); }
const ALLP = [ans, ...MONKS]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8090c0, 0x2a2420, 0.9); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb0c0ff, 0.5); moon.position.set(-10, 20, 10); scene.add(moon);
const sunL = new THREE.DirectionalLight(0xffe0b0, 0); sunL.position.set(15, 12, 8); scene.add(sunL);
const fill = new THREE.PointLight(0xf0e8e0, 0, 4, 1.4); scene.add(fill);
const CHL = new THREE.PointLight(0xffc080, 0, 16, 1.0); CHL.position.set(0, 2.6, -5); scene.add(CHL); const CHL2 = new THREE.PointLight(0xffb070, 0, 10, 1.0); CHL2.position.set(0, 1.6, -12); scene.add(CHL2);
const DOORL = new THREE.PointLight(0xffc890, 3, 12, 1.0); DOORL.position.set(AX, 4.5, -7); scene.add(DOORL);
let FILL = 0.3, SEPIA = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.visible = true; o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.4 : 0); }
function ansAt(p, yaw, face, walk = 0, lantern = true) { pAt(ans, p, yaw, walk); ans.faceMat.map = face || AF.calm; LANT.visible = lantern; if (lantern) { ans.L.sh.rotation.x = -0.5; LL.intensity = 2.4; LL.position.copy(W2(LANT, 0, 0, 0)); } }
function lilies(all) { SEATL.forEach((l, i) => l.visible = all ? i !== MYSEAT : i === 8); }
function cloister() { scene.fog.color.setHex(0x0a0c14); scene.fog.density = 0.05; scene.background.copy(scene.fog.color); CL.forEach(l => l.intensity = 1.6); CANDLES.forEach(c => c[0].visible = c[1].visible = true); }
function procession(u, stopLast) { MONKS.forEach((m, i) => { let s = (u * 0.55 + i * 1.3) % 20; let x, z; const P = 4.0;
  if (stopLast && i === 5) { pAt(m, V(KX, 0, -5.4), Math.PI / 2); return; }
  if (s < 8) { x = -P + s; z = -5.4; } else if (s < 16) { x = P; z = -5.4 + (s - 8) * 0; x = -P + s; } else { x = P; z = -5.4; }
  pAt(m, V(KX - 6 + ((u * 0.55 + i * 1.3) % 12), 0, -5.4), Math.PI / 2, u + i); m.head.rotation.x = 0.25; }); }
function reset() { for (const p of ALLP) p.root.visible = false; SEPIA = false; FILL = 0.3; hemi.intensity = 0.9; hemi.color.setHex(0x8090c0); moon.intensity = 0.5; sunL.intensity = 0; LL.intensity = 0; CL.forEach(l => l.intensity = 0); CHL.intensity = 2.2; CHL2.intensity = 1.6;
  scene.fog.color.setHex(0x101420); scene.fog.density = 0.03; scene.background.copy(scene.fog.color); HANDL.visible = false; lilies(false); W_WIN.forEach(w => w.material.color.setHex(0x1a2a4a)); }
function morning() { sunL.intensity = 1.4; hemi.intensity = 1.5; hemi.color.setHex(0xf0e8d8); scene.fog.color.setHex(0x8a8070); scene.fog.density = 0.02; scene.background.copy(scene.fog.color); W_WIN.forEach(w => w.material.color.setHex(0xfff0c8)); FILL = 0.4; }
function seated(face) { const p = STALLS[MYSEAT]; ansAt(V(p.x + 0.05, 0.05, p.z), Math.PI / 2, face || AF.blank, 0, false); sitPose(ans); HANDL.visible = true; HANDL.position.set(p.x + 0.32, 0.72, p.z + 0.05); HANDL.rotation.set(0, 0, -1.1); ans.R.sh.rotation.x = -0.6; ans.L.sh.rotation.x = -0.6; }
const AP = V(0, 0, 0.5);
const SHOT = {
  flash(u, D) {               // Vorblende: Kapuze ohne Gesicht im Kerzenlicht
    reset(); cloister(); procession(0, true); const m = MONKS[5]; m.root.rotation.y = 0; faceCam(m, 0.8, 0, 0, 40);
  },
  kloster_weit(u, D) {        // Im Kloster Lehnin in Brandenburg
    reset(); const k = ease(u / (D + 1)); look(V(AX + lerp(8, 5, k), 2.2, 18), V(AX, 9, -10), 54);
  },
  kirche_aussen(u, D) {       // erzählt man sich seit siebenhundert Jahren
    reset(); const k = ease(u / (D + 1)); look(V(AX - 2, 1.4, lerp(6, 3, k)), V(AX, 10, -10), 56);
  },
  tor(u, D) {                 // von einer weißen Lilie.
    reset(); look(V(AX + 2, 1.6, -3), V(AX, 4, -9.5), 50);
  },
  legende(u, D) {             // Wenn ein Mönch bald sterben sollte,
    reset(); SEPIA = true; hemi.intensity = 1.4; MONKS.slice(0, 3).forEach((m, i) => { const p = STALLS[i + 1]; pAt(m, V(p.x + 0.05, 0.05, p.z), Math.PI / 2); sitPose(m); m.faceMat.map = OLDF; });
    look(V(0.4, 1.6, -1.2), V(-2.4, 0.9, -4.5), 48);
  },
  lilie_alt(u, D) {           // lag drei Tage vorher eine weiße Lilie
    reset(); SEPIA = true; hemi.intensity = 1.4; SEATL[8].visible = true; const p = STALLS[8]; const k = ease(u / (D + 1)); look(V(p.x - 0.6, lerp(1.7, 1.5, k), p.z + 0.7), p.clone().add(V(0, 0, -0.2)), 42);
  },
  platz_alt(u, D) {           // auf seinem Platz im Chorgestühl.
    reset(); SEPIA = true; hemi.intensity = 1.4; SEATL[8].visible = true; look(V(-0.2, 1.8, -1.0), V(2.4, 0.6, -5), 48);
  },
  niemand(u, D) {             // Niemand wusste, wer sie dorthin legte.
    reset(); SEPIA = true; hemi.intensity = 1.0; look(V(0, 1.6, 9), V(0, 2.5, -14), 52);
  },
  anselm(u, D) {              // Bruder Anselm ist der Letzte,
    reset(); ansAt(V(0, 0, lerp(6, 3, ease(clamp(u / D, 0, 1)))), Math.PI, AF.calm, u); look(V(1.4, 1.6, 0), headW(ans).add(V(0, -0.4, 0)), 46);
  },
  anselm2(u, D) {             // der sich noch um die alte Klosterkirche kümmert.
    reset(); ansAt(V(0, 0, 3), Math.PI, AF.calm); faceCam(ans, lerp(1.0, 0.8, ease(u / (D + 1))), 0.3, 0, 42);
  },
  abschliessen(u, D) {        // Jeden Abend schließt er ab.
    reset(); ansAt(V(0.2, 0, 10.9), 0, AF.calm); ans.R.sh.rotation.x = -1.3; look(V(1.6, 1.5, 8.6), V(0.2, 1.2, 11.4), 46);
  },
  gestuehl(u, D) {            // Doch an diesem Abend
    reset(); lilies(true); ansAt(V(0.2, 0, 9.5), Math.PI, AF.worry); faceCam(ans, 0.9, 0.2, 0, 42);
  },
  gestuehl_b(u, D) {          // lag auf jedem Platz im Chorgestühl
    reset(); lilies(true); LL.intensity = 5; LL.position.set(0, 1.5, -3); const k = ease(clamp(u / D, 0, 1)); look(V(0, 1.4, lerp(-1.5, -4.5, k)), V(-2.4, 0.6, lerp(-3.5, -7, k)), 46);
  },
  gestuehl2(u, D) {           // eine Lilie.
    reset(); lilies(true); LL.intensity = 5; LL.position.set(-1, 1.5, -4); const p = STALLS[1]; look(V(p.x + 0.7, 1.55, p.z + 0.5), p.clone().add(V(0, 0, -0.2)), 40);
  },
  lilien(u, D) {              // Auf jedem.
    reset(); lilies(true); LL.intensity = 6; LL.position.set(0, 2.5, -5); look(V(0, 2.8, -0.8), V(0, 0.4, -6), 52);
  },
  sein_platz(u, D) {          // Außer auf seinem.
    reset(); lilies(true); LL.intensity = 5; LL.position.set(-1, 1.5, -5); const p = STALLS[MYSEAT]; const k = ease(u / (D + 1)); look(V(p.x + lerp(1.2, 0.8, k), 1.7, p.z + 0.4), p, 42);
  },
  licht(u, D) {               // Bevor Anselm das Licht löscht:
    reset(); lilies(true); ansAt(V(0.4, 0, -2.6), Math.PI * 1.25, AF.fear); faceCam(ans, 0.8, 0.3, 0, 42);
  },
  anselm_cta(u, D) {          // Folg Mystery Lost.
    reset(); lilies(true); ansAt(V(0.4, 0, -2.6), Math.PI * 1.25, AF.fear); faceCam(ans, lerp(0.8, 0.62, ease(u / (D + 1))), 0, 0, 42);
  },
  kerzen(u, D) {              // Denn im Kreuzgang
    reset(); cloister(); const k = ease(u / (D + 1)); look(V(KX - 5.4, 1.5, lerp(4.5, 3.5, k)), V(KX - 5.4, 0.6, -5), 48);
  },
  kerzen2(u, D) {             // brannten plötzlich Kerzen.
    reset(); cloister(); CANDLES.forEach((c, i) => { const on = u > i * 0.12; c[1].visible = on; }); look(V(KX - 3, 0.6, -4.6), V(KX + 4, 0.2, -5.4), 48);
  },
  wer_da(u, D) {              // „Wer ist da?“
    reset(); cloister(); ansAt(V(KX - 5.4, 0, 3.5), Math.PI, AF.fear); look(V(KX - 4.6, 1.5, 5.6), headW(ans).add(V(0, -0.3, -1)), 46);
  },
  wer_da2(u, D) {             // „Die Kirche ist geschlossen.“
    reset(); cloister(); ansAt(V(KX - 5.4, 0, 3.5), Math.PI, AF.fear); faceCam(ans, 0.8, 0.25, 0, 42);
  },
  kreuzgang(u, D) {           // Durch den Kreuzgang (Detail: weiße Hirschkuh im Garten)
    reset(); cloister(); procession(u); look(V(KX - 1.2, 1.5, 3.6), V(KX + 1.2, 0.8, -3.5), 50);
  },
  kreuzgang2(u, D) {          // zog eine Reihe weißer Mönche.
    reset(); cloister(); procession(u + 2.6); const k = ease(u / (D + 1)); look(V(KX + lerp(-3.4, -2.6, k), 1.5, 2.8), V(KX + 0.5, 0.9, -5), 50);
  },
  prozession(u, D) {          // Lautlos.
    reset(); cloister(); procession(u + 5.6); look(V(KX - 1, 0.3, -4.1), V(KX - 1, 0.4, -5.6), 54);
  },
  kapuzen(u, D) {             // Ohne Gesichter unter den Kapuzen.
    reset(); cloister(); procession(u + 7); const m = MONKS[3]; const h = headW(m); look(h.clone().add(V(0.3, -0.05, 0.75)), h, 40);
  },
  letzter(u, D) {             // Und der letzte
    reset(); cloister(); ansAt(V(KX, 0, -4.4), Math.PI, AF.fear); procession(u + 10, true); const m = MONKS[5]; m.root.position.x = lerp(KX - 1.9, KX, ease(clamp(u / D, 0, 1))); walkPose(m, u * 6, 0.4);
    look(V(KX + 2.2, 1.4, -3.0), V(KX - 0.6, 1.1, -5), 48);
  },
  letzter2(u, D) {            // blieb vor Anselm stehen.
    reset(); cloister(); ansAt(V(KX, 0, -4.4), Math.PI, AF.fear); procession(0, true); const h = headW(ans); look(h.clone().add(V(0.35, 0.15, 0.6)), headW(MONKS[5]), 44);
  },
  moench_spricht(u, D) {      // „Wir haben auf dich gewartet,
    reset(); cloister(); procession(0, true); MONKS[5].root.rotation.y = 0; faceCam(MONKS[5], lerp(0.9, 0.7, ease(u / (D + 1))), 0, 0, 40);
  },
  moench2(u, D) {             // Bruder.“
    reset(); cloister(); ansAt(V(KX, 0, -4.4), Math.PI, AF.fear); faceCam(ans, 0.75, 0.2, 0, 42);
  },
  anselm_angst(u, D) {        // „Ich gehöre nicht zu euch.
    reset(); cloister(); ansAt(V(KX, 0, -4.4), Math.PI, AF.fear); ans.head.rotation.y = 0.3 * Math.sin(u * 1.2); faceCam(ans, 0.65, 0, 0, 40);
  },
  anselm_angst2(u, D) {       // Ich wohne nur hier.“
    reset(); cloister(); ansAt(V(KX, 0, -4.4), Math.PI, AF.fear); procession(0, true); MONKS[5].root.rotation.y = 0; look(V(KX + 2.0, 1.3, -4.9), V(KX, 1.2, -4.9), 46);
  },
  hand(u, D) {                // Der Mönch hob die Hand.
    reset(); cloister(); procession(0, true); const m = MONKS[5]; m.root.rotation.y = 0; m.R.sh.rotation.x = -1.3 * ease(clamp(u / 1.4, 0, 1)); look(V(KX + 1.0, 1.3, -3.6), V(KX, 1.1, -5.2), 46);
  },
  lilie_hand(u, D) {          // Darin lag eine Lilie. Kalt wie Eis.
    reset(); cloister(); procession(0, true); const m = MONKS[5]; m.root.rotation.y = 0; m.R.sh.rotation.x = -1.3; HANDL.visible = true; const hp = W2(m.R.el, 0, -0.32, 0.05); HANDL.position.copy(hp); HANDL.rotation.set(Math.PI / 2, 0, 0);
    const k = ease(u / (D + 1)); look(hp.clone().add(V(0.35, 0.2, lerp(0.7, 0.5, k))), hp.clone().add(V(0, 0, 0.2)), 40);
  },
  nimmt(u, D) {               // Und Anselm nahm sie.
    reset(); cloister(); ansAt(V(KX, 0, -4.4), Math.PI, AF.blank, 0, false); procession(0, true); MONKS[5].root.rotation.y = 0; MONKS[5].R.sh.rotation.x = -1.3; ans.R.sh.rotation.x = -1.2 * ease(clamp(u / 1.5, 0, 1));
    HANDL.visible = true; const hp = W2(MONKS[5].R.el, 0, -0.32, 0.05); HANDL.position.copy(hp); HANDL.rotation.set(Math.PI / 2, 0, 0); look(V(KX + 1.2, 1.4, -3.7), V(KX, 1.1, -4.9), 46);
  },
  morgen(u, D) {              // Am Morgen
    reset(); morning(); lilies(false); const k = ease(u / (D + 1)); look(V(0, 2, lerp(10, 8, k)), V(0, 2, -14), 52);
  },
  morgen2(u, D) {             // fanden sie Bruder Anselm in der Kirche.
    reset(); morning(); seated(); look(V(1.2, 1.7, 2.5), V(-2.4, 0.8, -5.4), 48);
  },
  sitzt(u, D) {               // Er saß auf seinem Platz im Chorgestühl,
    reset(); morning(); seated(); const p = STALLS[MYSEAT]; const k = ease(u / (D + 1)); look(V(p.x + lerp(2.4, 1.9, k), 1.5, p.z + 0.6), V(p.x, 0.9, p.z), 46);
  },
  sitzt2(u, D) {              // die Lilie in der Hand.
    reset(); morning(); seated(); const hp = HANDL.position.clone(); look(hp.clone().add(V(0.55, 0.3, 0.3)), hp.clone().add(V(0.1, 0.05, 0)), 40);
  },
  lebt(u, D) {                // Er lebt.
    reset(); morning(); seated(); faceCam(ans, 0.8, 0.2, 0, 42);
  },
  stumm(u, D) {               // Aber seitdem hat er
    reset(); morning(); seated(); faceCam(ans, lerp(0.75, 0.55, ease(u / (D + 1))), 0, 0, 40);
  },
  stumm2(u, D) {              // kein einziges Wort mehr gesagt.
    reset(); morning(); seated(); look(V(0, 3.5, 6), V(-1.2, 0.6, -5), 50);
  },
  ende(u, D) {                // Würdest du die Lilie annehmen?
    reset(); cloister(); procession(0, true); const m = MONKS[5]; m.root.rotation.y = 0; m.R.sh.rotation.x = -1.3; HANDL.visible = true; const hp = W2(m.R.el, 0, -0.32, 0.05); HANDL.position.copy(hp); HANDL.rotation.set(Math.PI / 2, 0, 0);
    look(V(KX + 0.2, 1.3, lerp(-2.8, -3.4, ease(u / (D + 1)))), V(KX, 1.15, -5.2), 44);
  },
  ende2(u, D) {               // Schreib es in die Kommentare.
    reset(); lilies(true); LL.intensity = 5; LL.position.set(-1, 1.5, -5); const p = STALLS[MYSEAT]; look(V(p.x + 1.0, 1.8, p.z + 0.4), p, 44);
  },
  ende3(u, D) {               // Und folg, sonst findest du Teil zwei nicht wieder.
    reset(); cloister(); procession(u * 0.6); look(V(KX - 1.2, 1.5, 3.6), V(KX + 0.8, 0.9, -5), lerp(50, 44, ease(u / (D + 2))));
  },
};
window.HUDDRAW = (t) => {
  if (SEPIA) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,180,130,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

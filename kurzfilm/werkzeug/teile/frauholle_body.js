// ================= Frau Holle: Hoher Meißner (Nordhessen), Frau-Holle-Teich im Winter, Auto, Legende =================
const FOGC = new THREE.Color(0x3a4050);
scene.fog = new THREE.FogExp2(0x3a4050, 0.03); scene.background = FOGC.clone();
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  snow: ptex(32, 32, () => { const v = 200 + n() * 30; return [v * 0.92, v * 0.95, v]; }),
  leaf: ptex(16, 16, () => { const v = 20 + n() * 22; return [v * 0.45, v * 0.62, v * 0.5]; }),
  bark: ptex(8, 16, () => { const v = 50 + n() * 22; return [v * 0.9, v * 0.75, v * 0.6]; }),
  mud: ptex(32, 32, () => { const v = 20 + n() * 16; return [v * 0.8, v * 0.75, v * 0.6]; }),
  reed: ptex(8, 16, () => { const v = 90 + n() * 40; return [v * 0.85, v * 0.75, v * 0.5]; }),
  wood: ptex(32, 16, (x, y) => { const v = 80 + n() * 20 + (y % 4 === 0 ? -20 : 0); return [v * 0.9, v * 0.65, v * 0.42]; }),
  plaster: ptex(16, 16, () => { const v = 190 + n() * 25; return [v, v * 0.95, v * 0.86]; }),
  seat: ptex(16, 16, () => { const v = 40 + n() * 14; return [v, v, v * 1.1]; }),
};
const WD = M(RW(TX.wood, 1, 2), 0xb08a60);
function canvasPlane(w, h, draw, cw = 128, ch = 64) { const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d'); draw(g, cw, ch); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); }
// ---------- Plateau mit Teichloch ----------
const PZ = -10, PR = 4;
{ const sh = new THREE.Shape(); sh.moveTo(-150, -150); sh.lineTo(150, -150); sh.lineTo(150, 150); sh.lineTo(-150, 150); sh.lineTo(-150, -150);
  const hole = new THREE.Path(); hole.absarc(0, -PZ, PR, 0, Math.PI * 2, true); sh.holes.push(hole);
  const g = new THREE.Mesh(new THREE.ShapeGeometry(sh, 24), M(RW(TX.snow, 0.15, 0.15), 0xc8d0e0)); g.rotation.x = -Math.PI / 2; scene.add(g); }
const BASIN = new THREE.Mesh(new THREE.CylinderGeometry(PR, PR * 0.7, 3, 24, 1, true), M(RW(TX.mud, 6, 2), 0x5a5448, { side: THREE.BackSide })); BASIN.position.set(0, -1.5, PZ); scene.add(BASIN);
const BOTTOM = new THREE.Mesh(new THREE.CircleGeometry(PR * 0.7, 20), M(RW(TX.mud, 3, 3), 0x4a4438)); BOTTOM.rotation.x = -Math.PI / 2; BOTTOM.position.set(0, -3, PZ); scene.add(BOTTOM);
const WATERM = new THREE.MeshLambertMaterial({ color: 0x0c1420, transparent: true, opacity: 0.72 });
const WATER = new THREE.Mesh(new THREE.CircleGeometry(PR + 0.05, 32), WATERM); WATER.rotation.x = -Math.PI / 2; WATER.position.set(0, -0.12, PZ); scene.add(WATER);
const RINGS = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.25, 20), new THREE.MeshBasicMaterial({ color: 0x8a9ab0, transparent: true, opacity: 0.6 })); r.rotation.x = -Math.PI / 2; r.position.set(0.4, -0.1, PZ + 2.4); scene.add(r); return r; });
for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < 0.5) continue; const r = PR + 0.1 + rnd() * 0.5; const h = 0.6 + rnd() * 0.7; box(0.04, h, 0.04, M(RW(TX.reed, 1, 2), 0xc0a070), Math.cos(a) * r, h / 2, PZ + Math.sin(a) * r).rotation.z = (rnd() - 0.5) * 0.3; }
for (let i = 0; i < 90; i++) { const a = rnd() * Math.PI * 2, r = 9 + rnd() * 45; const x = Math.cos(a) * r, z = PZ + Math.sin(a) * r; if (Math.abs(x) < 2.5 && z > PZ + 4 && z < PZ + 30) continue; const h = 7 + rnd() * 6;
  const tr = new THREE.Mesh(new THREE.ConeGeometry(1.5 + rnd(), h, 6), M(RW(TX.leaf, 2, 2), 0x6a8a74)); tr.position.set(x, h / 2 + 0.8, z); scene.add(tr); box(0.3, 1.6, 0.3, M(RW(TX.bark), 0x8a7060), x, 0.8, z); }
const STONE = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6, 0), M(null, 0x7a7a74)); STONE.scale.set(1.2, 0.8, 0.6); STONE.position.set(-2.6, 0.4, PZ + 5.2); scene.add(STONE);
const SIGNP = canvasPlane(1.0, 0.36, (g, w, h) => { g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e0d0a8'; g.font = 'bold 14px serif'; g.textAlign = 'center'; g.fillText('FRAU-HOLLE-TEICH', w / 2, 38); }); SIGNP.position.set(-2.6, 1.2, PZ + 5.6); scene.add(SIGNP); box(0.08, 1.0, 0.08, WD, -2.6, 0.5, PZ + 5.55);
const BENCH = new THREE.Group(); scene.add(BENCH); BENCH.position.set(2.8, 0, PZ + 5.4); box(1.4, 0.06, 0.4, WD, 0, 0.45, 0, BENCH); box(0.08, 0.45, 0.35, WD, -0.6, 0.22, 0, BENCH); box(0.08, 0.45, 0.35, WD, 0.6, 0.22, 0, BENCH);
// Weg und Fußspuren
for (let i = 0; i < 26; i++) box(0.12, 0.02, 0.2, M(null, 0xa8b0c0), (i % 2 ? 0.15 : -0.15) + Math.sin(i * 0.3) * 0.3, 0.01, PZ + 5 + i * 0.7);
// Unter Wasser: Handy (leuchtend) und Spindel (verstecktes Detail)
const PHONEW = new THREE.Group(); scene.add(PHONEW); PHONEW.position.set(0.3, -1.4, PZ + 2.0); PHONEW.rotation.set(-Math.PI / 2 + 0.2, 0, 0.4);
box(0.08, 0.16, 0.01, M(null, 0x101010), 0, 0, 0, PHONEW); const PSCR = box(0.07, 0.14, 0.002, BASIC(0xb8d8ff), 0, 0, 0.006, PHONEW);
const PGLOW = new THREE.PointLight(0x8ab8ff, 0, 2.2, 1.5); PGLOW.position.set(0.3, -1.2, PZ + 2.0); scene.add(PGLOW);
const SPINDLE = new THREE.Group(); scene.add(SPINDLE); SPINDLE.position.set(0.62, -1.42, PZ + 1.85); SPINDLE.rotation.set(0, 0.9, Math.PI / 2 - 0.1);
{ const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.004, 0.34, 6), M(null, 0xc8a060)); SPINDLE.add(sp); const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 8), M(null, 0x9a7040)); wh.position.y = -0.1; SPINDLE.add(wh);
  const yarn = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), M(null, 0xe8e0d0)); yarn.scale.y = 1.6; yarn.position.y = 0.04; SPINDLE.add(yarn); }
// ---------- Schnee (fällt / steigt) ----------
const NS = 400; const SNOW = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), BASIC(0xf4f6ff), NS); SNOW.frustumCulled = false; scene.add(SNOW); const _sm = new THREE.Matrix4();
const SSEED = [...Array(NS)].map(() => [rnd(), rnd(), rnd()]);
function snowAt(c, dir, amt = 1, rx = 6, ry = 5) { SNOW.visible = amt > 0; if (!SNOW.visible) return; SNOW.count = Math.floor(NS * amt);
  for (let i = 0; i < NS; i++) { const [a, b, d] = SSEED[i]; const ph = ((TT * 0.18 * (0.6 + d)) + b) % 1; const y = dir > 0 ? ph * ry : (1 - ph) * ry;
    const px = c.x + (a - 0.5) * rx * 2 + Math.sin(TT + i) * 0.1, py = c.y + y, pz = c.z + (d - 0.5) * rx * 2; _sm.makeTranslation(px, py, pz); if ((px - cam.position.x) ** 2 + (py - cam.position.y) ** 2 + (pz - cam.position.z) ** 2 < 1.0) _sm.makeScale(0, 0, 0); SNOW.setMatrixAt(i, _sm); } SNOW.instanceMatrix.needsUpdate = true; }
// ---------- Auto (Innenraum) ----------
const CX = 300, CZ = 0;
const CAR = new THREE.Group(); scene.add(CAR); CAR.position.set(CX, 0, CZ);
{ const sm = M(RW(TX.seat, 2, 2), 0x6a6a78), dm = M(null, 0x1a1a20);
  box(1.6, 0.05, 2.6, dm, 0, 0.3, 0, CAR); box(1.6, 0.6, 0.1, dm, 0, 0.95, -1.15, CAR); box(1.6, 0.25, 0.5, dm, 0, 1.0, -0.95, CAR);
  for (const sx of [-0.4, 0.4]) { box(0.55, 0.15, 0.55, sm, sx, 0.5, 0, CAR); box(0.55, 0.7, 0.12, sm, sx, 0.9, 0.3, CAR); box(0.3, 0.18, 0.1, sm, sx, 1.35, 0.33, CAR); }
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 4, 12), dm); wheel.position.set(-0.4, 1.05, -0.65); wheel.rotation.x = -0.5; CAR.add(wheel);
  box(1.6, 0.05, 2.0, dm, 0, 1.55, 0.1, CAR); box(0.05, 0.5, 2.0, dm, -0.8, 0.6, 0, CAR); box(0.05, 0.5, 2.0, dm, 0.8, 0.6, 0, CAR);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.55), new THREE.MeshBasicMaterial({ color: 0x1a2030 })); ws.position.set(0, 1.3, -1.05); ws.rotation.x = 0.4; CAR.add(ws);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.6), new THREE.MeshBasicMaterial({ color: 0x141a26, side: THREE.DoubleSide })); w.rotation.y = Math.PI / 2; w.position.set(sx * 0.8, 1.15, 0.1); CAR.add(w); } }
const CARL = new THREE.PointLight(0xa8c0ff, 0, 3, 1.5); scene.add(CARL);
function screenTex(lines, bg = '#0a1420') { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 64, 128); g.textAlign = 'center';
  lines.forEach(([txt, y, col, f]) => { g.fillStyle = col; g.font = f; g.fillText(txt, 32, y); }); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; return t; }
const TX_RING = screenTex([['Unbekannte', 46, '#e8f0ff', 'bold 10px sans-serif'], ['Nummer', 60, '#e8f0ff', 'bold 10px sans-serif'], ['●', 100, '#40d060', '18px sans-serif']], '#163050');
const TX_MSG = screenTex([['Mira', 22, '#9ab0d0', 'bold 9px sans-serif'], ['Ich bin', 56, '#ffffff', 'bold 11px sans-serif'], ['noch', 70, '#ffffff', 'bold 11px sans-serif'], ['unten.', 84, '#ffffff', 'bold 11px sans-serif']], '#0a1420');
const PHONE = new THREE.Group(); scene.add(PHONE); box(0.09, 0.18, 0.012, M(null, 0x101010), 0, 0, 0, PHONE);
const PHS = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.16), new THREE.MeshBasicMaterial({ map: TX_MSG })); PHS.position.z = 0.007; PHONE.add(PHS);
// ---------- Legende (Sepia): Haus mit Fenster, Dorf ----------
const LX = -300, LZ = 0;
{ const pl = M(RW(TX.plaster, 2, 2), 0xe8dcc8); box(6, 5, 0.4, pl, LX, 2.5, LZ - 2); box(6.6, 0.4, 2.4, M(null, 0x6a3a2a), LX, 5.2, LZ - 2.6);
  box(1.4, 1.2, 0.1, BASIC(0x2a1a10), LX, 3.0, LZ - 1.78); box(1.5, 1.6, 0.3, pl, LX, 1.55, LZ - 1.45); box(1.6, 0.12, 0.6, WD, LX, 2.35, LZ - 1.8); box(0.08, 1.2, 0.5, WD, LX - 0.75, 3.0, LZ - 1.8); box(0.08, 1.2, 0.5, WD, LX + 0.75, 3.0, LZ - 1.8);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), M(RW(TX.snow, 10, 10), 0xd0d8e0)); gr.rotation.x = -Math.PI / 2; gr.position.set(LX, 0.01, LZ); scene.add(gr);
  for (let i = 0; i < 6; i++) { const hx = LX - 8 + i * 3.2, hz = LZ + 12 + (i % 2) * 2; box(2.2, 1.8, 2.2, pl, hx, 0.9, hz); const r = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.2, 4), M(null, 0x6a3a2a)); r.position.set(hx, 2.4, hz); r.rotation.y = Math.PI / 4; scene.add(r); } }
const PILLOW = box(0.9, 0.12, 0.6, M(null, 0xf0ece0), LX, 2.6, LZ - 1.1);
const LIGHTL = new THREE.PointLight(0xffd8a0, 0, 10, 1.3); LIGHTL.position.set(LX, 3, LZ + 1); scene.add(LIGHTL);
const GOLD = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), BASIC(0xffd040), 120); GOLD.frustumCulled = false; scene.add(GOLD);
function goldRain(c, on) { GOLD.visible = on; if (!on) return; for (let i = 0; i < 120; i++) { const [a, b, d] = SSEED[i]; const ph = (TT * 0.5 * (0.6 + d) + b) % 1; _sm.makeTranslation(c.x + (a - 0.5) * 2.4, c.y + (1 - ph) * 3, c.z + (d - 0.5) * 2.4); GOLD.setMatrixAt(i, _sm); } GOLD.instanceMatrix.needsUpdate = true; }
// ================= Figuren =================
const MF = { calm: faceTex({ skin: '#e8c0a0', hair: '#2a1a14', female: true }), worry: faceTex({ skin: '#e8c0a0', hair: '#2a1a14', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e8c0a0', hair: '#2a1a14', female: true, fear: 0.95 }),
  smile: faceTex({ skin: '#c8b0a8', hair: '#1a1210', female: true, smile: 1, creepy: true }) };
const mira = person({ face: MF.calm, top: 0xa02a2a, pants: 0x2a2a34, skinHex: 0xe8c0a0, hairHex: 0x2a1a14, shoe: 0x3a2a20, longHair: true });
const refl = person({ face: MF.smile, top: 0x6a1a1a, pants: 0x1a1a24, skinHex: 0xc8b0a8, hairHex: 0x1a1210, shoe: 0x2a2018, longHair: true });
const holle = person({ face: faceTex({ skin: '#e8c8b0', hair: '#e8e8e8', female: true, smile: 0.4 }), top: 0x5a6a8a, pants: 0x4a4a5a, skinHex: 0xe8c8b0, hairHex: 0xe8e8e8, shoe: 0x2a2018, bun: true, apron: 0xe8e0d0 });
const marie = person({ face: faceTex({ skin: '#f0c8a8', hair: '#d8a850', female: true, smile: 0.6 }), top: 0x8a6a3a, pants: 0x6a4a2a, skinHex: 0xf0c8a8, hairHex: 0xd8a850, shoe: 0x3a2a1a, longHair: true, apron: 0xe8e0d0 }); marie.root.scale.setScalar(0.85);
const ALLP = [mira, refl, holle, marie]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0xb0bcd8, 0x5a5a60, 2.2); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xc8d4ff, 0.9); moon.position.set(-30, 40, 30); scene.add(moon);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25, FLASHB = false, DARK = 0;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); }
function miraAt(p, yaw, face, walk = 0) { pAt(mira, p, yaw, walk); mira.faceMat.map = face || MF.calm; }
function kneel(o) { o.LL.th.rotation.x = -0.2; o.LL.sh.rotation.x = 1.6; o.RL.th.rotation.x = -1.5; o.RL.sh.rotation.x = 1.5; o.hips.position.y = 0.42; o.chest.rotation.x = 0.55; o.head.rotation.x = 0.5; }
function miraKneel(face) { miraAt(V(0, 0, PZ + PR + 0.35), Math.PI, face); kneel(mira); }
function reflAt(smile) { const o = refl; resetP(o); o.root.position.set(0, -0.42, PZ + PR + 0.75); o.root.rotation.set(-Math.PI / 2, 0, 0); o.faceMat.map = smile ? MF.smile : MF.fear; }
function dusk(k = 0) { hemi.intensity = lerp(2.2, 1.0, k); moon.intensity = lerp(0.9, 0.4, k); scene.fog.color.setHex(k > 0.5 ? 0x1e2430 : 0x3a4050); scene.background.copy(scene.fog.color); }
function resetAll() { for (const p of ALLP) p.root.visible = false; FLASHB = false; FILL = 0.25; DARK = 0; dusk(0); snowAt(V(0, 0, 0), -1, 0); GOLD.visible = false; PGLOW.intensity = 0; PSCR.material.color.setHex(0x2a3440);
  PHONEW.visible = TT > TL.marks.platsch; SPINDLE.visible = true; PHONE.visible = false; CARL.intensity = 0; LIGHTL.intensity = 0; RINGS.forEach(r => r.visible = false); WATERM.opacity = 0.72; }
const reset = resetAll;
function legend() { FLASHB = true; LIGHTL.intensity = 2.0; }
function phoneOn(c = 0xb8d8ff) { PGLOW.intensity = 1.6; PSCR.material.color.setHex(c); }
const SHOT = {
  flash(u, D) {               // Vorblende: Spiegelbild lächelt im schwarzen Wasser
    reset(); dusk(1); reflAt(true); WATERM.opacity = 0.45; FILL = 0.3; const h = headW(refl); look(h.clone().add(V(0.02, 1.1, 0.2)), h, 40);
  },
  meissner_weit(u, D) {       // Auf dem Hohen Meißner in Nordhessen …
    reset(); snowAt(V(4, 0, 6), -1, 0.6, 12, 8); const k = ease(u / (D + 1)); look(V(lerp(12, 8, k), 6, lerp(22, 16, k)), V(0, 2, PZ), 50);
  },
  teich_weit(u, D) {          // … liegt ein kleiner, dunkler Teich.
    reset(); snowAt(V(0, 0, PZ + 4), -1, 0.6); const k = ease(u / (D + 1)); look(V(1.5, 2.2, PZ + lerp(12, 10, k)), V(0, 0, PZ), 48);
  },
  teich_nah(u, D) {           // Man erzählt sich, dass er keinen Grund hat. Und dass unten jemand wohnt.
    reset(); snowAt(V(0, 0, PZ + 3), -1, 0.4); WATERM.opacity = 0.6; const k = ease(u / (D + 1)); look(V(0.4, lerp(2.4, 1.6, k), PZ + 5.2), V(0, -1.5, PZ + 1.0), 48);
  },
  holle_fenster(u, D) {       // Frau Holle.
    reset(); legend(); pAt(holle, V(LX, 1.55, LZ - 1.5), 0); holle.L.sh.rotation.x = -1.4; holle.R.sh.rotation.x = -1.4; PILLOW.position.set(LX, 2.65 + 0.08 * Math.sin(u * 9), LZ - 1.05); snowAt(V(LX, 0, LZ), -1, 0.5, 4, 3);
    faceCam(holle, 1.6, 0, 0.2, 44);
  },
  betten(u, D) {              // Wenn sie ihre Betten ausschüttelt, schneit es auf der Welt.
    reset(); legend(); pAt(holle, V(LX, 1.55, LZ - 1.5), 0); holle.L.sh.rotation.x = -1.4; holle.R.sh.rotation.x = -1.4; PILLOW.position.set(LX, 2.65 + 0.1 * Math.sin(u * 9), LZ - 1.05); snowAt(V(LX, 0, LZ + 6), -1, 1, 10, 6);
    const k = ease(u / (D + 1)); look(V(LX + 1.5, lerp(1.2, 1.8, k), LZ + 6), V(LX, 2.8, LZ - 1), 52);
  },
  gold(u, D) {                // Den Fleißigen schenkt sie Gold.
    reset(); legend(); pAt(marie, V(LX + 1, 0, LZ + 4), 0); marie.L.sh.rotation.x = -2.6; marie.R.sh.rotation.x = -2.6; goldRain(V(LX + 1, 1.4, LZ + 4), true); faceCam(marie, 1.6, 0.3, 0.2, 46);
  },
  hinab(u, D) {               // Aber wer in den Teich hinabgezogen wird, sagt man,
    reset(); legend(); const k = ease(u / (D + 1)); look(V(-2, lerp(1.2, 0.6, k), PZ + 5.5), V(0, -0.3, PZ), 46);
  },
  teich_still(u, D) {         // … der kommt nicht als derselbe zurück.
    reset(); dusk(0.3); look(V(-3.2, 0.5, PZ + 4.2), V(1, -0.1, PZ - 1), 46);
  },
  mira_wandert(u, D) {        // Mira wanderte im Dezember allein zum Teich.
    reset(); snowAt(V(0, 0, PZ + 12), -1, 0.5); miraAt(V(Math.sin(u) * 0.2, 0, PZ + 16 - u * 1.2), Math.PI, MF.calm, u); look(V(1.4, 1.5, PZ + 11), headW(mira).clone().add(V(0, -0.3, 0)), 46);
  },
  stille(u, D) {              // Kein Wind. Kein Vogel. Nur der Schnee.
    reset(); snowAt(V(0, 0, PZ + 3), -1, 0.4); const k = ease(u / (D + 1)); look(V(-1, 1.8, PZ + 7 - k), V(4, 3, PZ - 6), 50);
  },
  handy_faellt(u, D) {        // Und dann fiel ihr Handy aus der Jackentasche.
    reset(); miraAt(V(0.2, 0, PZ + PR + 0.6), Math.PI + 0.3, MF.calm); mira.head.rotation.x = 0.3; PHONE.visible = true; const pk = W2(mira.hips, 0.14, 0.05, 0.05); const f = clamp((u - 0.6) / 0.8, 0, 1);
    PHONE.position.set(pk.x + f * 0.3, pk.y - f * f * 1.0, pk.z - f * 0.8); PHONE.rotation.set(f * 3, f * 2, 0); PHS.material.map = TX_MSG; PHS.material.color.setHex(0x303030); look(V(1.4, 1.1, PZ + PR + 1.6), V(0.3, 0.5, PZ + PR), 48);
  },
  ringe(u, D) {               // Direkt ins Wasser.
    reset(); RINGS.forEach((r, i) => { r.visible = true; const s = 1 + ((u * 1.4 + i * 0.33) % 1) * 5; r.scale.set(s, s, s); r.material.opacity = 0.6 * (1 - ((u * 1.4 + i * 0.33) % 1)); }); look(V(0.6, 1.4, PZ + PR + 1.2), V(0.4, -0.1, PZ + 2.4), 46);
  },
  mira_blick(u, D) {          // Bevor Mira hinunterschaut:
    reset(); miraAt(V(0.2, 0, PZ + PR + 0.6), Math.PI, MF.worry); mira.head.rotation.x = 0.35; faceCam(mira, 0.9, 0.3, -0.05, 42);
  },
  mira_cta(u, D) {            // Folg Mystery Lost.
    reset(); miraAt(V(0.2, 0, PZ + PR + 0.6), Math.PI, MF.worry); mira.head.rotation.x = 0.2; faceCam(mira, lerp(0.8, 0.62, ease(u / (D + 1))), 0.1, 0.0, 42);
  },
  teich_dunkel(u, D) {        // Denn dieser Teich gibt nichts einfach so zurück.
    reset(); dusk(0.5); const k = ease(u / (D + 1)); look(V(0, lerp(3.5, 2.4, k), PZ + 2.5), V(0, -2, PZ - 0.5), 50);
  },
  mira_ufer(u, D) {           // „Nein, nein, nein. Mein Handy.“
    reset(); dusk(0.5); miraKneel(MF.worry); faceCam(mira, 0.9, -0.5, -0.1, 42);
  },
  knien(u, D) {               // Sie kniete sich ans Ufer. Das Wasser war schwarz.
    reset(); dusk(0.6); miraKneel(MF.worry); look(V(2.0, 1.0, PZ + PR + 1.6), V(0, 0.2, PZ + PR - 0.4), 48);
  },
  display(u, D) {             // Aber unter der Oberfläche leuchtete ihr Display. (Detail: Spindel neben dem Handy)
    reset(); dusk(0.6); phoneOn(); WATERM.opacity = 0.5; const k = ease(u / (D + 1)); look(V(0.5, lerp(0.7, 0.4, k), PZ + 3.0), V(0.42, -1.4, PZ + 1.95), 44);
  },
  klingeln(u, D) {            // Und es klingelte. Unbekannte Nummer.
    reset(); dusk(0.6); phoneOn(0xc8e0ff); WATERM.opacity = 0.45; look(V(0.32, -0.5, PZ + 2.25), V(0.3, -1.4, PZ + 2.0), 40);
  },
  wasser_stimme(u, D) {       // „Komm herunter, Kind. Hier unten ist es warm.“
    reset(); dusk(0.7); phoneOn(); WATERM.opacity = 0.6; const k = ease(u / (D + 1)); look(V(0, lerp(1.8, 1.0, k), PZ + 4.6), V(0, -1.2, PZ + 1.0), 46);
  },
  hand_zurueck(u, D) {        // Mira zog die Hand zurück.
    reset(); dusk(0.5); FILL = 0.5; miraKneel(MF.fear); mira.R.sh.rotation.x = -1.2 + 0.8 * ease(clamp(u / 0.8, 0, 1)); look(V(1.4, 0.9, PZ + PR + 0.8), V(0, 0.4, PZ + PR - 0.2), 46);
  },
  spiegel(u, D) {             // Und da sah sie es. Ihr Spiegelbild im Wasser.
    reset(); dusk(0.7); miraKneel(MF.fear); reflAt(false); WATERM.opacity = 0.5; const h = headW(refl); look(h.clone().add(V(0.1, 1.5, 0.5)), h, 44);
  },
  spiegel_laecheln(u, D) {    // Aber ihr Spiegelbild lächelte.
    reset(); dusk(0.8); reflAt(true); WATERM.opacity = 0.42; FILL = 0.3; const h = headW(refl); look(h.clone().add(V(0.05, lerp(1.2, 0.9, ease(u / (D + 1))), 0.3)), h, 40);
  },
  mira_ernst(u, D) {          // Und Mira lächelte nicht.
    reset(); dusk(0.8); miraKneel(MF.fear); faceCam(mira, 0.7, 0.0, -0.15, 40, -0.05);
  },
  mira_frage(u, D) {          // „Wer bist du?“
    reset(); dusk(0.8); miraKneel(MF.fear); faceCam(mira, 0.85, 0.5, -0.1, 42);
  },
  schnee_beginnt(u, D) {      // Es begann zu schneien. Dicke, weiße Flocken.
    reset(); dusk(0.8); miraKneel(MF.fear); mira.head.rotation.x = -0.3; snowAt(V(0, 0, PZ + PR), -1, 0.8, 4, 4); look(V(-1.5, 1.6, PZ + PR + 2.2), V(0, 1.2, PZ + PR - 1), 48);
  },
  flocken_teich(u, D) {       // Aber sie fielen nicht vom Himmel.
    reset(); dusk(0.9); snowAt(V(0, -0.2, PZ), 1, 0.8, 3.2, 4); look(V(0.5, 0.6, PZ + 5.2), V(0, 0.5, PZ), 48);
  },
  flocken_hoch(u, D) {        // Sie stiegen aus dem Teich nach oben.
    reset(); dusk(0.9); miraKneel(MF.fear); mira.head.rotation.x = -0.4; snowAt(V(0, -0.2, PZ + 1), 1, 1, 3.5, 5); const k = ease(u / (D + 1)); look(V(0.8, lerp(0.4, 1.4, k), PZ + PR + 1.8), V(0, lerp(1, 3, k), PZ), 54);
  },
  flucht(u, D) {              // Mira rannte zurück zum Parkplatz.
    reset(); dusk(1); snowAt(V(0, -0.2, PZ + 6), 1, 0.6, 5, 5); miraAt(V(Math.sin(u * 3) * 0.2, 0, PZ + 6 + u * 3), 0, MF.fear, u * 2); look(V(1.2, 1.5, PZ + 13 + u * 1.5), headW(mira).clone().add(V(0, -0.2, 0)), 50);
  },
  auto(u, D) {                // Im Auto atmete sie durch.
    reset(); dusk(1); FILL = 0.3; miraAt(V(CX - 0.4, 0.15, CZ - 0.05), Math.PI, MF.worry); sitPose(mira); mira.chest.rotation.x = -0.1 + 0.05 * Math.sin(u * 4); mira.head.rotation.x = -0.15; faceCam(mira, 0.75, 0.25, 0.0, 44);
  },
  beifahrer(u, D) {           // Ihr Handy lag auf dem Beifahrersitz. Trocken.
    reset(); dusk(1); FILL = 0.3; PHONE.visible = true; PHONE.position.set(CX + 0.4, 0.585, CZ); PHONE.rotation.set(-Math.PI / 2, 0, 0.3); PHS.material.map = TX_MSG; PHS.material.color.setHex(0x141414); FILL = 0.6; CARL.position.set(CX + 0.2, 1.2, CZ + 0.2); CARL.intensity = 2.5;
    look(V(CX + 0.05, 1.2, CZ - 0.55), V(CX + 0.4, 0.58, CZ + 0.02), 46);
  },
  nachricht(u, D) {           // Und auf dem Display stand eine neue Nachricht.
    reset(); dusk(1); PHONE.visible = true; PHONE.position.set(CX + 0.4, 0.585, CZ); PHONE.rotation.set(-Math.PI / 2, 0, 0.3); PHS.material.map = TX_MSG; PHS.material.color.setHex(0xffffff); CARL.position.set(CX + 0.4, 0.8, CZ); CARL.intensity = 1.2;
    look(V(CX + 0.38, 0.95, CZ + 0.02), V(CX + 0.4, 0.58, CZ), 40);
  },
  mira_auto(u, D) {           // Von ihr selbst: Ich bin noch unten.
    reset(); dusk(1); FILL = 0.15; miraAt(V(CX - 0.4, 0.15, CZ - 0.05), Math.PI, MF.fear); sitPose(mira); mira.head.rotation.y = -0.6; mira.head.rotation.x = 0.35; CARL.position.set(CX + 0.1, 0.8, CZ - 0.2); CARL.intensity = 1.2; faceCam(mira, lerp(0.7, 0.5, ease(u / (D + 1))), 0.1, -0.05, 40);
  },
  ende(u, D) {                // Wer ist da aus dem Teich zurückgekommen?
    reset(); dusk(1); FILL = 0.3; miraAt(V(CX - 0.4, 0.15, CZ - 0.05), Math.PI, MF.fear); sitPose(mira); mira.head.rotation.y = -0.6; mira.head.rotation.x = 0.35; CARL.position.set(CX + 0.1, 0.9, CZ - 0.3); CARL.intensity = 2.0;
    faceCam(mira, lerp(1.0, 0.8, ease(u / (D + 2))), 0.6, 0.05, 46);
  },
  ende2(u, D) {               // Schreib deine Theorie in die Kommentare.
    reset(); dusk(0.7); phoneOn(0x6a8ab0); PGLOW.intensity = 1.4; WATERM.opacity = 0.6; snowAt(V(0, -0.2, PZ), 1, 0.4, 3.2, 4); const k = ease(u / (D + 2)); look(V(0, lerp(2.6, 2.0, k), PZ + 6 - k), V(0, -0.8, PZ + 1), 46);
  },
  ende3(u, D) {               // Die beste Theorie wird Teil zwei.
    reset(); dusk(1); reflAt(true); WATERM.opacity = 0.5; FILL = 0.25; const h = headW(refl); look(h.clone().add(V(0.1, lerp(1.6, 1.2, ease(u / (D + 2))), 0.5)), h, 42);
  },
  teich_tief(u, D) {          // Und dass unten jemand wohnt.
    reset(); snowAt(V(0, 0, PZ + 3), -1, 0.5); const k = ease(u / (D + 1)); look(V(-1.2, lerp(1.4, 0.9, k), PZ + PR + 1.4), V(0.5, -0.3, PZ), 48);
  },
  ufer_leer(u, D) {           // … gibt nichts einfach so zurück.
    reset(); dusk(0.5); look(V(3.2, 0.7, PZ + 3.4), V(-1, 0.2, PZ + PR), 46);
  },
  wasser_nah(u, D) {          // „Hier unten ist es warm.“
    reset(); dusk(0.7); phoneOn(); WATERM.opacity = 0.45; look(V(0.35, -0.2, PZ + 2.3), V(0.4, -1.4, PZ + 1.9), 46);
  },
};
window.HUDDRAW = (t) => {
  if (FLASHB) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,170,120,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

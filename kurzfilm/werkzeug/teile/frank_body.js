// ================= Burg Frankenstein: Ruine im Gewitter, Dippels Keller =================
scene.fog = new THREE.FogExp2(0x0b0e14, 0.03); scene.background = new THREE.Color(0x07090e);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  stone: ptex(32, 32, (x, y) => { const row = y >> 3; const j = y % 8 === 0 || (x + row * 11) % 16 === 0; const v = j ? 55 : 105 + n() * 26 - (n() < 0.05 ? 25 : 0); return [v * 0.86, v * 0.84, v * 0.78]; }),
  grass: ptex(32, 32, () => { const v = 40 + n() * 30; return [v * 0.55, v * 0.8, v * 0.45]; }),
  dirt: ptex(32, 32, () => { const v = 55 + n() * 25; return [v * 0.8, v * 0.68, v * 0.52]; }),
  floor: ptex(32, 32, (x, y) => { const j = x % 16 === 0 || y % 16 === 0; const v = j ? 40 : 80 + n() * 20; return [v * 0.85, v * 0.8, v * 0.72]; }),
  cloth: ptex(32, 32, (x, y) => { const v = 175 + n() * 20 - ((x + y) % 9 === 0 ? 18 : 0); return [v * 0.95, v * 0.92, v * 0.82]; }),
  shelf: ptex(16, 32, (x, y) => { const v = 70 + n() * 18 - (x % 8 === 0 ? 20 : 0); return [v * 0.8, v * 0.58, v * 0.4]; }),
};
// Inschrift über der Kellertür (verstecktes Detail)
const lintelT = ctex(128, 32, (g) => { g.fillStyle = '#6a645a'; g.fillRect(0, 0, 128, 32); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.12})`; g.fillRect(n() * 128, n() * 32, 2, 2); }
  g.font = 'bold 15px serif'; g.textAlign = 'center'; g.fillStyle = '#2c2822'; g.fillText('J · C · D   1673', 64, 22); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillText('J · C · D   1673', 64, 21); });

// ================= Gelände, Ruine =================
{ const g = new THREE.Mesh(new THREE.CircleGeometry(80, 24), M(RW(TX.grass, 30, 30), 0x5a6a50)); g.rotation.x = -Math.PI / 2; g.position.y = -0.02; scene.add(g);
  const hof = new THREE.Mesh(new THREE.CircleGeometry(13, 18), M(RW(TX.dirt, 6, 6), 0x7a7060)); hof.rotation.x = -Math.PI / 2; hof.position.y = 0.0; scene.add(hof);
  // Hang außerhalb der Mauer
  const hang = new THREE.Mesh(new THREE.CylinderGeometry(16, 60, 22, 18, 1, true), M(RW(TX.grass, 20, 4), 0x46523e, { side: THREE.DoubleSide })); hang.position.y = -11.05; scene.add(hang); }
const SM = M(RW(TX.stone, 3, 3), 0x9a948a), SM2 = M(RW(TX.stone, 1, 2), 0x8a847a);
// Ringmauer mit Zinnen, Tor im Süden (+z)
for (let i = 0; i < 18; i++) { const a0 = i / 18 * Math.PI * 2, a1 = (i + 1) / 18 * Math.PI * 2, am = (a0 + a1) / 2; if (Math.abs(Math.sin(am)) < 0.18 && Math.cos(am) > 0) continue; // Tor
  const R = 14, len = 2 * R * Math.sin(Math.PI / 18) + 0.3, hgt = 6 + (i % 4 === 1 ? -1.6 : 0) + (i % 5 === 3 ? -2.4 : 0);
  const w = box(len, hgt, 1.2, SM, Math.sin(am) * R, hgt / 2, Math.cos(am) * R); w.rotation.y = am;
  for (let k = -2; k <= 2; k++) { const z = box(0.6, 0.7, 1.25, SM2, 0, hgt / 2 + 0.35, 0, w); z.position.x = k * len / 5; } }
// Torbogen
{ const gate = new THREE.Group(); gate.position.set(0, 0, 14); scene.add(gate); box(1.4, 7.5, 1.6, SM, -2.0, 3.75, 0, gate); box(1.4, 7.5, 1.6, SM, 2.0, 3.75, 0, gate); box(5.4, 2.2, 1.6, SM, 0, 6.4, 0, gate);
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 1.6, 10, 1, false, 0, Math.PI), SM2); arch.rotation.set(Math.PI / 2, 0, Math.PI / 2); arch.position.y = 5.0; arch.scale.set(1, 1, 0.7); gate.add(arch); }
// Turm A (Westturm, ohne Dach, Licht oben) und Turm B
const TA = V(-7.5, 0, -6.5), TB = V(8, 0, -8.5);
function tower(p, r, h, lit) { const g = new THREE.Group(); g.position.copy(p); scene.add(g);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, h, 14, 1, true), M(RW(TX.stone, 6, 6), 0x968f84, { side: THREE.DoubleSide })); c.position.y = h / 2; g.add(c);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const z = box(0.9, 0.8, 0.7, SM2, Math.sin(a) * r, h + 0.4, Math.cos(a) * r, g); z.rotation.y = a; }
  // Fenster (schwarz) als Schlitze
  for (const [y, a] of [[4, 0.6], [8, -0.2], [11.5, 0.9], [h - 3, 0.35]]) { const s = plane(0.35, 1.0, BASIC(0x050506), Math.sin(a) * (r + 0.02), y, Math.cos(a) * (r + 0.02), a, g); }
  return g; }
const TWA = tower(TA, 3.0, 16, true), TWB = tower(TB, 2.5, 13, false);
// beleuchtetes Fenster in Turm A (zum Hof gerichtet)
const LITA = Math.atan2(7.5, 6.5) * 0 + 0.75;
const LITWIN = plane(0.55, 1.2, BASIC(0x000000), TA.x + Math.sin(LITA) * 3.03, 12.0, TA.z + Math.cos(LITA) * 3.03, LITA);
const LITGLOW = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffa040, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); LITGLOW.scale.set(3, 3, 1); LITGLOW.position.copy(LITWIN.position).add(V(Math.sin(LITA) * 0.3, 0, Math.cos(LITA) * 0.3)); scene.add(LITGLOW);
const TOPL = new THREE.PointLight(0xff9030, 0, 9, 1.4); TOPL.position.set(TA.x, 15.5, TA.z); scene.add(TOPL);
const TOPGLOW = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xff8a30, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); TOPGLOW.scale.set(9, 5, 1); TOPGLOW.position.set(TA.x, 16.6, TA.z); scene.add(TOPGLOW);
function towerLight(k) { LITWIN.material.color.setRGB(1.0 * k, 0.62 * k, 0.25 * k); LITGLOW.material.opacity = 0.8 * k; TOPL.intensity = 3 * k; TOPGLOW.material.opacity = 0.55 * k; }
// Turmtür zum Hof (offen, Licht von unten)
const DOORA = LITA; const DPOS = V(TA.x + Math.sin(DOORA) * 3.02, 0, TA.z + Math.cos(DOORA) * 3.02);
{ const fr = new THREE.Group(); fr.position.copy(DPOS); fr.rotation.y = DOORA; scene.add(fr); box(0.35, 2.4, 0.4, SM2, -0.75, 1.2, 0, fr); box(0.35, 2.4, 0.4, SM2, 0.75, 1.2, 0, fr); box(1.85, 0.4, 0.4, SM2, 0, 2.55, 0, fr);
  plane(1.15, 2.35, BASIC(0x1a0e06), 0, 1.18, 0.01, 0, fr); const leaf = box(0.08, 2.3, 1.1, M(T.wood, 0x4a3a2a), 0.62, 1.15, 0.55, fr); leaf.rotation.y = 0.2; }
const DOORGLOW = new THREE.PointLight(0xff9a40, 0, 5, 1.6); DOORGLOW.position.copy(DPOS).add(V(Math.sin(DOORA) * 0.9, 0.6, Math.cos(DOORA) * 0.9)); scene.add(DOORGLOW);
// Kapellenruine im Norden
{ const ch = new THREE.Group(); ch.position.set(2, 0, -11); scene.add(ch); box(7, 5, 0.8, SM, 0, 2.5, -1.5, ch); box(0.8, 4, 4, SM, -3.4, 2, 0.4, ch); box(0.8, 3.2, 4, SM, 3.4, 1.6, 0.4, ch);
  for (const x of [-1.6, 0, 1.6]) plane(0.6, 1.6, BASIC(0x08090c), x, 3.0, -1.08, 0, ch); }
// Mauerreste, Steine, Gras im Hof, Bank, Infotafel
scatter(new THREE.IcosahedronGeometry(0.3, 0), M(null, 0x6a665e), Array.from({ length: 40 }, () => [(rnd() - 0.5) * 22, 0.1, (rnd() - 0.5) * 22]), (o, p) => { o.position.set(...p); o.scale.setScalar(0.5 + rnd() * 1.2); o.rotation.set(rnd(), rnd(), rnd()); });
box(2.2, 0.08, 0.5, M(T.wood, 0x6a5a48), 5, 0.5, 6, scene); for (const x of [4.1, 5.9]) box(0.1, 0.5, 0.4, M(null, 0x2a2a2a), x, 0.25, 6, scene);
// Wald unten am Hang
scatter(new THREE.ConeGeometry(1.6, 7, 6), M(null, 0x1a2a1e), Array.from({ length: 120 }, (_, i) => { const a = rnd() * Math.PI * 2, r = 20 + rnd() * 40; return [Math.sin(a) * r, -(r - 16) * 0.42 + 3, Math.cos(a) * r]; }), (o, p) => { o.position.set(...p); o.scale.setScalar(0.8 + rnd() * 0.7); });
// Himmel mit Wolken
{ const sky = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#030408'); gr.addColorStop(0.6, '#10141e'); gr.addColorStop(1, '#1c202a'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  sky.magFilter = sky.minFilter = THREE.LinearFilter; scene.add(new THREE.Mesh(new THREE.SphereGeometry(150, 20, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const cl = []; for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x2a303c, transparent: true, opacity: 0.55, depthWrite: false, fog: false })); const a = rnd() * Math.PI * 2; s.position.set(Math.sin(a) * 110, 35 + rnd() * 40, Math.cos(a) * 110); s.scale.set(60 + rnd() * 50, 20 + rnd() * 15, 1); scene.add(s); cl.push(s); }
  const moon = new THREE.Mesh(new THREE.CircleGeometry(2.6, 20), BASIC(0xd8dce0, { fog: false })); moon.position.set(-30, 70, -95); moon.lookAt(0, 0, 0); scene.add(moon); }
// Regen
const RAIN = new THREE.Group(); scene.add(RAIN); const RD0 = [];
{ const rm = new THREE.MeshBasicMaterial({ color: 0x8a96a8, transparent: true, opacity: 0.4 }); for (let i = 0; i < 700; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.5, 0.012), rm); RAIN.add(r); RD0.push([(rnd() - 0.5) * 30, rnd() * 20, (rnd() - 0.5) * 30]); } }
function rain(on, c = V(0, 0, 0)) { RAIN.visible = on; if (on) RAIN.children.forEach((r, i) => { const p = RD0[i]; r.position.set(c.x + p[0], ((p[1] - TT * 11) % 20 + 20) % 20, c.z + p[2]); r.rotation.z = 0.12; }); }

// ================= Friedhof (Rückblende, x = -60) =================
const FRIED = V(-60, 0, 0);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), M(RW(TX.grass, 10, 10), 0x4a5640)); g.rotation.x = -Math.PI / 2; g.position.copy(FRIED).add(V(0, 0.01, 0)); scene.add(g);
  for (let i = 0; i < 18; i++) { const x = FRIED.x - 6 + (i % 6) * 2.2 + (rnd() - 0.5) * 0.4, z = FRIED.z - 5 + Math.floor(i / 6) * 3; const t = rnd() < 0.5;
    if (t) { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.set(0, (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.2); scene.add(c); box(0.14, 1.3, 0.14, M(null, 0x3a3630), 0, 0.65, 0, c); box(0.7, 0.14, 0.14, M(null, 0x3a3630), 0, 0.95, 0, c); }
    else { const s = box(0.7, 0.9, 0.18, M(RW(TX.stone, 1, 1), 0x7a766e), x, 0.42, z); s.rotation.set(0, (rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.15); } }
  const hole = box(1.0, 0.05, 2.0, BASIC(0x0a0806), FRIED.x + 1.2, 0.03, FRIED.z + 3.5); box(1.0, 0.5, 0.6, M(RW(TX.dirt, 1, 1), 0x5a4a3a), FRIED.x + 2.2, 0.25, FRIED.z + 3.5);
  for (let i = 0; i < 10; i++) { const tr = box(0.4, 8, 0.4, M(T.bark, 0x3a3028), FRIED.x - 12 + rnd() * 24, 4, FRIED.z - 10 - rnd() * 4); } }
const LANT = new THREE.PointLight(0xffa040, 0, 6, 1.5); scene.add(LANT);
const LANTM = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.14), BASIC(0xffc070)); scene.add(LANTM);

// ================= Dippels Labor (Keller, x = 60) =================
const LAB = V(60, 0, 0);
{ const sm = M(RW(TX.stone, 4, 2), 0x8a8076);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 9), M(RW(TX.floor, 4, 4), 0x7a7066)); fl.rotation.x = -Math.PI / 2; fl.position.copy(LAB); scene.add(fl);
  plane(8, 3.0, sm, LAB.x, 1.5, LAB.z - 4.5, 0); plane(9, 3.0, sm, LAB.x - 4, 1.5, LAB.z, Math.PI / 2); plane(9, 3.0, sm, LAB.x + 4, 1.5, LAB.z, -Math.PI / 2);
  // Vorderwand mit Tür (z = +4.5)
  box(3.3, 3.0, 0.3, sm, LAB.x - 2.35, 1.5, LAB.z + 4.5); box(3.3, 3.0, 0.3, sm, LAB.x + 2.35, 1.5, LAB.z + 4.5); box(1.4, 0.6, 0.3, sm, LAB.x, 2.7, LAB.z + 4.5);
  const lin = box(1.6, 0.38, 0.06, M(lintelT, 0xffffff), LAB.x, 2.25, LAB.z + 4.33); lin.rotation.y = Math.PI;
  // Gewölbe
  const v = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 9, 14, 1, true, Math.PI / 2, Math.PI), M(RW(TX.stone, 6, 4), 0x7a7268, { side: THREE.DoubleSide })); v.rotation.x = Math.PI / 2; v.scale.set(1, 1, 0.45); v.position.set(LAB.x, 3.0, LAB.z); scene.add(v);
  // Treppe hinter der Tür nach oben
  for (let i = 0; i < 10; i++) box(1.3, 0.3, 0.45, M(RW(TX.stone, 1, 1), 0x7a7268), LAB.x, 0.15 + i * 0.3, LAB.z + 5.0 + i * 0.42);
  box(0.3, 6, 6, sm, LAB.x - 0.8, 3, LAB.z + 7); box(0.3, 6, 6, sm, LAB.x + 0.8, 3, LAB.z + 7);
  // Regale mit Flaschen an drei Wänden
  const shm = M(RW(TX.shelf, 1, 1), 0x8a6a4a);
  const BOT = [];
  for (const [cx, cz, ry, len] of [[LAB.x, LAB.z - 4.25, 0, 7.2], [LAB.x - 3.75, LAB.z - 0.5, Math.PI / 2, 6], [LAB.x + 3.75, LAB.z - 0.5, -Math.PI / 2, 6]]) {
    const sg = new THREE.Group(); sg.position.set(cx, 0, cz); sg.rotation.y = ry; scene.add(sg);
    for (const y of [0.5, 1.1, 1.7, 2.3]) { box(len, 0.05, 0.4, shm, 0, y, 0, sg); for (let x = -len / 2 + 0.2; x < len / 2 - 0.1; x += 0.22 + rnd() * 0.12) BOT.push([sg, x, y, 0.08 + rnd() * 0.1]); }
    for (const x of [-len / 2, 0, len / 2]) box(0.06, 2.4, 0.4, shm, x, 1.2, 0, sg); }
  const bg = new THREE.CylinderGeometry(0.06, 0.07, 1, 7);
  const bc = [0x4a8a5a, 0x7a9a4a, 0x6a7a8a, 0x8a7a4a, 0x5a8a7a];
  for (const [sg, x, y, h] of BOT) { const b = new THREE.Mesh(bg, new THREE.MeshLambertMaterial({ color: pick(bc), transparent: true, opacity: 0.6, emissive: 0x0a1a0e, flatShading: true })); b.scale.set(1, h * 3, 1); b.position.set(x, y + h * 1.5 + 0.03, 0.02); sg.add(b);
    if (rnd() < 0.7) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 0), M(null, pick([0xb8a890, 0x8a6a5a, 0xc8c0b0]))); s.position.set(x, y + h * 1.4, 0.02); s.scale.set(1, 1.3 + rnd(), 1); sg.add(s); } }
  // Arbeitstisch an der Wand: Kolben, Mörser, Knochen, Buch
  box(2.2, 0.08, 0.8, M(T.wood, 0x6a5040), LAB.x + 2.5, 0.95, LAB.z - 3.2); for (const x of [1.5, 3.5]) box(0.08, 0.95, 0.7, M(null, 0x3a2a20), LAB.x + x, 0.47, LAB.z - 3.2);
  const fl2 = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshLambertMaterial({ color: 0x9ab84a, transparent: true, opacity: 0.7, emissive: 0x1a2a08 })); fl2.position.set(LAB.x + 2.2, 1.15, LAB.z - 3.1); scene.add(fl2);
  for (let i = 0; i < 4; i++) { const b = box(0.35, 0.05, 0.05, M(null, 0xd8d0b8), LAB.x + 2.8 + rnd() * 0.4, 1.01, LAB.z - 3.3 + rnd() * 0.3); b.rotation.y = rnd() * 3; }
  box(0.35, 0.08, 0.26, M(null, 0x4a2a1a), LAB.x + 3.1, 1.03, LAB.z - 3.0); }
// Der Tisch mit dem Tuch (Mitte)
const TBL = V(LAB.x, 0, LAB.z - 0.4);
box(1.0, 0.1, 2.3, M(T.wood, 0x5a4434), TBL.x, 0.85, TBL.z); for (const [x, z] of [[-0.42, -1.0], [0.42, -1.0], [-0.42, 1.0], [0.42, 1.0]]) box(0.09, 0.85, 0.09, M(null, 0x3a2a20), TBL.x + x, 0.42, TBL.z + z);
const SHEET = new THREE.Group(); SHEET.position.set(TBL.x, 0.9, TBL.z); scene.add(SHEET);
const shM = M(RW(TX.cloth, 2, 2), 0xd8d0c0);
const BODY = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 1.55, 9, 1), shM); BODY.rotation.x = Math.PI / 2; BODY.scale.set(1.25, 1, 0.55); BODY.position.set(0, 0.13, 0.1); SHEET.add(BODY);
const HEADS = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), shM); HEADS.position.set(0, 0.15, -0.85); HEADS.scale.set(1, 0.85, 1.05); SHEET.add(HEADS);
const DRAPE = box(1.12, 0.02, 2.3, shM, 0, 0.02, 0, SHEET);
for (const s of [-1, 1]) { const d = box(0.02, 0.32, 2.2, shM, s * 0.56, -0.12, 0, SHEET); }
function breathe(k = 1) { const b = 1 + Math.sin(TT * 1.3) * 0.12 * k; BODY.scale.set(1.25, 1, 0.55 * b); BODY.position.y = 0.13 + (b - 1) * 0.12; }
// graue, genähte Hand mit Ring
const HAND = new THREE.Group(); scene.add(HAND); HAND.visible = false;
{ const hm = M(null, 0x8a8c86); const fa = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.4, 7), hm); fa.rotation.z = Math.PI / 2; fa.position.x = -0.2; HAND.add(fa);
  box(0.12, 0.035, 0.1, hm, 0.04, 0, 0, HAND); for (let i = 0; i < 4; i++) { const f = box(0.1, 0.022, 0.02, hm, 0.15, 0, -0.035 + i * 0.024, HAND); f.rotation.z = -0.5 - i * 0.05; }
  const th = box(0.07, 0.022, 0.022, hm, 0.07, 0, 0.065, HAND); th.rotation.y = -0.6;
  for (const x of [-0.12, -0.02]) box(0.004, 0.06, 0.09, BASIC(0x2a1a18), x, 0.0, 0, HAND); // Naht
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.006, 5, 10), new THREE.MeshLambertMaterial({ color: 0xd8d8e0, emissive: 0x303038 })); ring.rotation.y = Math.PI / 2; ring.position.set(0.17, -0.005, 0.001); HAND.add(ring); }
function handOut(k) { HAND.visible = true; HAND.position.set(TBL.x + 0.5 + 0.12 * k, 0.93 - 0.18 * k, TBL.z - 0.1); HAND.rotation.set(0, 0, -0.9 * k); }
// Kerzen
const CAND = [];
for (const [x, z, y] of [[-3.0, -3.8, 0.0], [2.0, -3.0, 1.0], [-0.55, 0.6, 0.9], [3.2, 1.5, 0.0], [-3.2, 2.5, 0.0]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.25, 6), M(null, 0xe8dcc0)); c.position.set(LAB.x + x, y + 0.13, LAB.z + z); scene.add(c);
  const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffb050, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })); f.scale.set(0.14, 0.24, 1); f.position.set(LAB.x + x, y + 0.33, LAB.z + z); scene.add(f); CAND.push(f); }
const labL = new THREE.PointLight(0xff9a50, 0, 9, 1.3); labL.position.set(LAB.x, 2.2, LAB.z - 0.5); scene.add(labL);
const labL2 = new THREE.PointLight(0xffa050, 0, 5, 1.5); labL2.position.set(LAB.x + 2.2, 1.6, LAB.z - 2.6); scene.add(labL2);
const greenL = new THREE.PointLight(0x7ab860, 0, 6, 1.5); greenL.position.set(LAB.x, 1.5, LAB.z - 3.6); scene.add(greenL);

// ================= Figuren =================
const TF = { calm: faceTex({ skin: '#c89a74', hair: '#120e0c' }), worry: faceTex({ skin: '#c89a74', hair: '#120e0c', fear: 0.45 }), fear: faceTex({ skin: '#c89a74', hair: '#120e0c', fear: 0.9 }) };
const tarek = person({ face: TF.calm, top: 0x2a3a2e, pants: 0x22242a, skinHex: 0xc89a74, hairHex: 0x120e0c, shoe: 0xd8d8d8, hood: true });
const RINGT = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.007, 5, 10), new THREE.MeshLambertMaterial({ color: 0xd8d8e0, emissive: 0x303038 })); RINGT.rotation.x = Math.PI / 2; RINGT.position.set(0.0, -0.07, 0.0); tarek.L.hand.add(RINGT);
const PHONE = box(0.075, 0.15, 0.01, M(null, 0x111114), 0, -0.1, 0.03, tarek.R.hand); const PSCR = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.135), BASIC(0x8aa0c8)); PSCR.position.z = -0.006; PSCR.rotation.y = Math.PI; PHONE.add(PSCR);
const PHL = new THREE.PointLight(0xb8c8ff, 0, 1.4, 1.5); scene.add(PHL);
const dippel = person({ face: faceTex({ skin: '#d0b8a0', hair: '#d8d4cc', lid: 0.25 }), top: 0x2a2220, pants: 0x1a1614, skinHex: 0xd0b8a0, hairHex: 0xd8d4cc, shoe: 0x111111, longHair: true });
{ const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 0.9, 8, 1, true), M(null, 0x2a2220, { side: THREE.DoubleSide })); coat.position.y = -0.2; dippel.hips.add(coat); }
const ALLP = [tarek, dippel]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a7898, 0x1c1a16, 0.7); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x8090b0, 0.55); moonL.position.set(-45, 55, 70); moonL.target.position.set(0, 0, 0); scene.add(moonL, moonL.target);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.16); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ---------- Stellungen ----------
let MODE = 'out';
function setMode(m) { MODE = m; const lab = m === 'lab';
  scene.fog.color.setHex(lab ? 0x0a0806 : 0x1a2030); scene.fog.density = lab ? 0.05 : 0.018; hemi.intensity = lab ? 0.25 : 1.25; hemi.color.setHex(lab ? 0x6a5a48 : 0x5a6888); moonL.intensity = lab ? 0 : 0.9;
  labL.intensity = lab ? 2.2 : 0; labL2.intensity = lab ? 1.2 : 0; greenL.intensity = lab ? 0.9 : 0; for (const c of CAND) c.material.opacity = 0.75 + Math.sin(TT * 7 + c.position.x) * 0.05; }
function resetAll() { RINGT.visible = !(TT >= mark('ring')); for (const p of ALLP) p.root.visible = false; rain(false); FILL = 0.25; PHL.intensity = 0; PHUD = 0; towerLight(0); DOORGLOW.intensity = 0; HAND.visible = false; LANT.intensity = 0; LANTM.visible = false; breathe(0); setMode('out'); }
// Tarek mit Handy (Selfie-Haltung)
function tarekPhone(pos, ry, face = TF.calm, selfie = true) { const p = tarek; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.faceMat.map = face;
  p.R.sh.rotation.x = selfie ? -1.45 : -1.1; p.R.sh.rotation.z = selfie ? 0.25 : 0.1; p.R.el.rotation.x = selfie ? -0.35 : -0.7; PHONE.rotation.set(selfie ? 0.2 : -0.3, 0, 0);
  p.L.sh.rotation.x = -0.2; p.L.el.rotation.x = -0.3; p.R.hand.updateWorldMatrix(true, false); PHL.position.copy(W2(p.R.hand, 0, -0.1, 0.25)); PHL.intensity = 0.5; }
const HOFP = V(0.5, 0, 5.5);
// Hof-Richtung zum Turm
const dirTA = Math.atan2(DPOS.x - HOFP.x, DPOS.z - HOFP.z);
function dippelPose() { const p = dippel; resetP(p); p.root.visible = true; p.root.position.set(FRIED.x + 0.6, 0, FRIED.z + 2.7); p.root.rotation.set(0, 0.6, 0); walkPose(p, TT * 1.4, 0.25); p.chest.rotation.x = 0.25; p.head.rotation.x = 0.2;
  p.R.sh.rotation.x = -0.5; p.R.el.rotation.x = -0.5; p.R.hand.updateWorldMatrix(true, false); const lp = W2(p.R.hand, 0, -0.18, 0.05); LANTM.visible = true; LANTM.position.copy(lp); LANT.position.copy(lp).add(V(0, 0.2, 0)); LANT.intensity = 2.2; }

// ---------- Handy-Anzeige (Livestream) ----------
let PHUD = 0;
window.HUDDRAW = (t) => { if (!PHUD) return; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.62)'; ctx.fillRect(0, 0, W, H);
  const pw = 700, ph = 1300, x0 = W / 2 - pw / 2, y0 = H / 2 - ph / 2 - 40, g = ctx;
  g.fillStyle = '#0c0d10'; g.beginPath(); g.roundRect(x0 - 24, y0 - 50, pw + 48, ph + 100, 66); g.fill(); g.strokeStyle = '#2a2c30'; g.lineWidth = 6; g.stroke();
  g.save(); g.beginPath(); g.rect(x0, y0, pw, ph); g.clip(); g.drawImage(renderer.domElement, 0, 0, LW, LH, x0, y0, pw, ph); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x0, y0, pw, ph); g.restore();
  g.textAlign = 'left'; g.textBaseline = 'middle';
  if (PHUD === 1) { g.fillStyle = '#e8283a'; g.beginPath(); g.roundRect(x0 + 30, y0 + 40, 130, 56, 12); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 34px "DejaVu Sans", sans-serif'; g.fillText('LIVE', x0 + 52, y0 + 69);
    g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.roundRect(x0 + 175, y0 + 40, 150, 56, 12); g.fill(); g.fillStyle = '#fff'; g.font = '32px "DejaVu Sans", sans-serif'; g.fillText('👁 4', x0 + 195, y0 + 69);
    const msgs = [['jannik_07', 'bro du traust dich nie 😂'], ['mel.ina', 'ist das echt die burg?'], ['jannik_07', 'noch 8 minuten'], ['dippel_1673', 'Hinter dir.']];
    const shown = Math.min(msgs.length, 3 + (t > mark('chat') ? 1 : 0));
    msgs.slice(0, shown).forEach(([u, m], i) => { const y = y0 + ph - 420 + i * 95; g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.roundRect(x0 + 24, y - 38, pw - 48, 82, 22); g.fill();
      g.fillStyle = u === 'dippel_1673' ? '#ff6a5a' : '#9ad0ff'; g.font = 'bold 28px "DejaVu Sans", sans-serif'; g.fillText(u, x0 + 46, y - 12); g.fillStyle = '#fff'; g.font = (u === 'dippel_1673' ? 'bold 34px' : '30px') + ' "DejaVu Sans", sans-serif'; g.fillText(m, x0 + 46, y + 22); }); }
  else { g.fillStyle = 'rgba(8,8,10,0.86)'; g.fillRect(x0, y0, pw, ph); g.textAlign = 'center'; g.fillStyle = '#e8eaee'; g.font = 'bold 46px "DejaVu Sans", sans-serif'; g.fillText('Livestream beendet', W / 2, y0 + 420);
    g.fillStyle = '#9aa0ac'; g.font = '32px "DejaVu Sans", sans-serif'; g.fillText('Dauer 10:00', W / 2, y0 + 480);
    g.fillStyle = 'rgba(40,40,46,0.95)'; g.beginPath(); g.roundRect(x0 + 60, y0 + 600, pw - 120, 220, 28); g.fill();
    g.fillStyle = '#ff6a5a'; g.font = 'bold 40px "DejaVu Sans", sans-serif'; g.fillText('● 1 Zuschauer', W / 2, y0 + 670);
    if (PHUD === 3) { g.fillStyle = '#ffffff'; g.font = 'bold 44px "DejaVu Sans", sans-serif'; g.fillText('dippel_1673', W / 2, y0 + 745); g.fillStyle = '#9aa0ac'; g.font = '28px "DejaVu Sans", sans-serif'; g.fillText('schaut noch zu', W / 2, y0 + 795); } }
  ctx.restore(); };
function reset() { resetAll(); }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // die Hand mit dem Ring rutscht unter dem Tuch hervor
    reset(); setMode('lab'); breathe(1); handOut(ease(u / D)); FILL = 0.15; look(V(TBL.x + 1.9, 1.5, TBL.z + 1.1), V(TBL.x + 0.4, 0.85, TBL.z - 0.2), 40);
  },
  burg_nacht(u, D) {        // Auf Burg Frankenstein im Odenwald
    reset(); rain(true, V(-20, 0, 26)); const k = ease(u / (D + 1)); look(V(lerp(-24, -20, k), 3.5, lerp(28, 25, k)), V(0, 7, 0), 50);
  },
  dippel_labor(u, D) {      // Johann Konrad Dippel
    reset(); setMode('lab'); dippel.root.visible = true; resetP(dippel); dippel.root.position.set(LAB.x + 2.4, 0, LAB.z - 2.4); dippel.root.rotation.set(0, Math.PI, 0); dippel.chest.rotation.x = 0.3; dippel.head.rotation.x = 0.35;
    dippel.R.sh.rotation.x = -0.9; dippel.R.el.rotation.x = -0.6; dippel.L.sh.rotation.x = -0.7; dippel.L.el.rotation.x = -0.8; const k = ease(u / (D + 1)); look(V(LAB.x + lerp(0.8, 1.0, k), 1.7, LAB.z - 0.4), V(LAB.x + 2.4, 1.1, LAB.z - 3.0), 40);
  },
  friedhof(u, D) {          // Knochen vom Friedhof
    reset(); dippelPose(); hemi.intensity = 0.45; const k = ease(u / (D + 1)); look(V(FRIED.x + lerp(-3.5, -3.0, k), 1.3, FRIED.z + 6.5), V(FRIED.x + 0.8, 0.9, FRIED.z + 2.8), 44);
  },
  turm_licht0(u, D) {       // nie wirklich gegangen
    reset(); rain(true, V(0, 0, 8)); towerLight(ease(u / 1.5)); const k = ease(u / (D + 1)); look(V(3, 1.6, 9), V(TA.x, lerp(10, 12, k), TA.z), lerp(34, 26, k));
  },
  tarek_ruine(u, D) {       // 300 Jahre später stand Tarek vor der Ruine
    reset(); rain(true, V(0, 0, 18)); tarekPhone(V(0, 0, 16.2), Math.PI, TF.calm, false); walkPose(tarek, 0, 0); const k = ease(u / (D + 1)); look(V(lerp(1.6, 1.2, k), 1.7, 20.5), V(0, 2.4, 14), 46);
  },
  tarek_handy(u, D) {       // er hatte eine Wette verloren
    reset(); rain(true, V(0, 0, 16)); tarekPhone(V(0, 0, 16.5), 0, TF.worry); faceCam(tarek, lerp(1.0, 0.85, ease(u / (D + 1))), 0.4, 0.04, 40, -0.03);
  },
  burghof(u, D) {           // zehn Minuten allein im Burghof
    reset(); rain(true, HOFP); tarekPhone(HOFP, 0, TF.worry); const k = ease(u / (D + 1)); look(V(lerp(-2.6, -2.2, k), 2.6, 9.8), V(0.5, 1.2, 5), 46);
  },
  tarek_live(u, D) {        // „Okay, Leute. Ich bin drin.“
    reset(); rain(true, HOFP); tarekPhone(HOFP, 0, TF.worry); faceCam(tarek, lerp(0.85, 0.72, ease(u / (D + 1))), -0.15, 0.03, 40, -0.03);
  },
  chat_hud(u, D) {          // im Chat: „Hinter dir.“
    reset(); rain(true, HOFP); tarekPhone(HOFP, 0, TF.worry); PHUD = 1; faceCam(tarek, 0.8, 0.0, 0.0, 44, -0.02);
  },
  tarek_dreht(u, D) {       // Tarek drehte die Kamera
    reset(); rain(true, HOFP); const r = ease(u / 1.6); tarekPhone(HOFP, lerp(0, dirTA + Math.PI * 0, r) * 1, TF.fear, false); tarek.root.rotation.y = lerp(0, dirTA, r);
    look(HOFP.clone().add(V(1.6, 1.6, 2.2)), HOFP.clone().add(V(-0.4, 1.3, -1)), 46);
  },
  turm_licht(u, D) {        // oben im Turm brannte ein Licht
    reset(); rain(true, HOFP); towerLight(1); const k = ease(u / (D + 1)); look(HOFP.clone().add(V(0.1, 1.6, 0.3)), V(TA.x, 12, TA.z), lerp(30, 20, k));
  },
  turm_oben(u, D) {         // in einem Turm, der seit Jahrhunderten kein Dach hatte
    reset(); towerLight(1); const k = ease(u / (D + 1)); look(V(lerp(-2, -1, k), 14, 8), V(TA.x, 15.5, TA.z), 40);
  },
  tarek_turm(u, D) {        // bevor du mit Tarek in diesen Turm gehst
    reset(); rain(true, HOFP); towerLight(1); DOORGLOW.intensity = 1.5; tarekPhone(HOFP.clone().lerp(DPOS, ease(u / (D + 2)) * 0.35), dirTA, TF.fear, false); walkPose(tarek, TT * 5, 0.3);
    look(tarek.root.position.clone().add(V(Math.sin(dirTA) * -2.5 + 0.6, 1.8, Math.cos(dirTA) * -2.5)), DPOS.clone().add(V(0, 2, 0)), 46);
  },
  turm_tuer(u, D) {         // Folg Mystery Lost
    reset(); rain(true, DPOS); towerLight(1); DOORGLOW.intensity = 1.8; const k = ease(u / (D + 1)); const f = V(Math.sin(DOORA), 0, Math.cos(DOORA)); look(DPOS.clone().addScaledVector(f, lerp(5, 4, k)).add(V(0, 1.4, 0)), DPOS.clone().add(V(0, 1.4, 0)), 42);
  },
  tarek_angst(u, D) {       // denn was er dort fand …
    reset(); rain(true, DPOS); DOORGLOW.intensity = 1.8; const f = V(Math.sin(DOORA), 0, Math.cos(DOORA)); tarekPhone(DPOS.clone().addScaledVector(f, 1.6), DOORA + Math.PI, TF.fear, false); faceCam(tarek, lerp(0.95, 0.8, ease(u / (D + 1))), 0.35, 0.03, 40, -0.03);
  },
  cta_hof(u, D) {           // er irrte sich
    reset(); rain(true, HOFP); tarekPhone(HOFP, 0, TF.calm); const k = ease(u / (D + 1)); look(V(lerp(4.5, 4, k), 5.5, lerp(10, 9.5, k)), V(0.5, 0.9, 5), 44);
  },
  cta_nah(u, D) {           // Folg Mystery Lost
    reset(); rain(true, HOFP); tarekPhone(HOFP, 0, TF.calm); faceCam(tarek, lerp(1.1, 0.9, ease(u / (D + 1))), 0.45, 0.04, 40, -0.03);
  },
  turm_dunkel(u, D) {       // es waren nicht nur seine Freunde
    reset(); rain(true, HOFP); tarekPhone(HOFP, 0, TF.calm); const k = ease(u / (D + 1)); look(HOFP.clone().add(V(0.6, 1.4, 1.4)), V(TA.x, lerp(6, 9, k), TA.z), 40);
  },
  tuer_offen(u, D) {        // die Tür war offen (Inschrift J·C·D 1673)
    reset(); setMode('lab'); const k = ease(u / (D + 1)); look(V(LAB.x + 0.4, 1.5, LAB.z + lerp(0.2, 0.7, k)), V(LAB.x, 1.9, LAB.z + 4.4), 46);
  },
  treppe(u, D) {            // dahinter führte eine Treppe nach unten
    reset(); setMode('lab'); tarekPhone(V(LAB.x, lerp(2.4, 1.2, ease(u / (D + 1))), LAB.z + lerp(8.6, 7.4, ease(u / (D + 1)))), Math.PI, TF.fear, false); walkPose(tarek, TT * 4, 0.25);
    look(V(LAB.x + 0.2, 1.4, LAB.z + 3.2), V(LAB.x, 2.0, LAB.z + 7), 46);
  },
  keller_weit(u, D) {       // es roch nach verbranntem Horn
    reset(); setMode('lab'); breathe(0.3); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 3.4), Math.PI, TF.fear, false); const k = ease(u / (D + 1)); look(V(LAB.x + lerp(3.0, 2.6, k), 2.5, LAB.z + 3.8), V(LAB.x - 0.5, 0.9, LAB.z - 1.5), 54);
  },
  regale(u, D) {            // Hunderte Glasflaschen
    reset(); setMode('lab'); const k = ease(u / (D + 1)); look(V(LAB.x + lerp(-2, 1.5, k), 1.4, LAB.z - 2.2), V(LAB.x + lerp(-2, 1.5, k), 1.3, LAB.z - 4.3), 46);
  },
  flasche_nah(u, D) {       // in jeder schwamm etwas
    reset(); setMode('lab'); const k = ease(u / (D + 1)); look(V(LAB.x + 0.2, 1.42, LAB.z - lerp(3.3, 3.55, k)), V(LAB.x + 0.25, 1.38, LAB.z - 4.3), 30);
  },
  tarek_keller(u, D) {      // „Das ist nicht echt.“
    reset(); setMode('lab'); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 2.6), Math.PI, TF.fear, false); FILL = 0.12; faceCam(tarek, lerp(0.9, 0.75, ease(u / (D + 1))), -0.3, 0.03, 40, -0.03);
  },
  tisch_weit(u, D) {        // in der Mitte stand ein Tisch
    reset(); setMode('lab'); breathe(0.3); const k = ease(u / (D + 1)); look(V(LAB.x - lerp(2.4, 2.0, k), 2.0, LAB.z + 2.8), V(TBL.x, 0.9, TBL.z), 44);
  },
  tuch(u, D) {              // etwas unter einem Leinentuch, lang wie ein Mensch
    reset(); setMode('lab'); breathe(0.5); const k = ease(u / (D + 1)); look(V(TBL.x + 1.7, 1.8, TBL.z + lerp(2.2, 1.2, k)), V(TBL.x, 0.95, TBL.z + lerp(0.4, -0.4, k)), 42);
  },
  tuch_atmet(u, D) {        // das Tuch hob sich und senkte sich
    reset(); setMode('lab'); breathe(1.2); FILL = 0.1; const k = ease(u / (D + 1)); look(V(TBL.x + 1.4, 1.45, TBL.z + lerp(0.9, 0.6, k)), V(TBL.x, 1.0, TBL.z - 0.2), 38);
  },
  handy_summt(u, D) {       // Tareks Handy summte; Livestream beendet
    reset(); setMode('lab'); breathe(1); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 1.9), Math.PI, TF.fear, false); PHUD = 2; look(V(LAB.x + 0.3, 1.6, LAB.z + 1.4), V(LAB.x + 0.3, 1.2, LAB.z + 1.0), 40);
  },
  hud_zuschauer(u, D) {     // aber ein Zuschauer war noch da
    reset(); setMode('lab'); breathe(1); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 1.9), Math.PI, TF.fear, false); PHUD = 2; look(V(LAB.x + 0.3, 1.6, LAB.z + 1.4), V(LAB.x + 0.3, 1.2, LAB.z + 1.0), 40);
  },
  hud_name(u, D) {          // sein Name war Dippel
    reset(); setMode('lab'); breathe(1); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 1.9), Math.PI, TF.fear, false); PHUD = 3; look(V(LAB.x + 0.3, 1.6, LAB.z + 1.4), V(LAB.x + 0.3, 1.2, LAB.z + 1.0), 40);
  },
  tarek_frage(u, D) {       // „Wer bist du?“
    reset(); setMode('lab'); breathe(1); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 1.9), Math.PI, TF.fear, false); FILL = 0.12; faceCam(tarek, lerp(0.8, 0.65, ease(u / (D + 1))), 0.3, 0.03, 40, -0.03);
  },
  tuch_hand(u, D) {         // unter dem Tuch rutschte eine Hand hervor
    reset(); setMode('lab'); breathe(1); handOut(ease(u / 2.5)); const k = ease(u / (D + 1)); look(V(TBL.x + lerp(2.0, 1.7, k), 1.5, TBL.z + 1.2), V(TBL.x + 0.45, 0.85, TBL.z - 0.1), 40);
  },
  ring_nah(u, D) {          // an einem Finger steckte ein Ring
    reset(); setMode('lab'); breathe(1); handOut(1); FILL = 0.2; HAND.updateWorldMatrix(true, true); const hp = W2(HAND, 0.15, 0, 0); const k = ease(u / (D + 1)); look(hp.clone().add(V(lerp(0.6, 0.48, k), 0.22, 0.35)), hp, 36);
  },
  tarek_hand(u, D) {        // Tareks Ring. Den er eben noch selbst getragen hatte.
    reset(); setMode('lab'); breathe(1); handOut(1); tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 1.9), Math.PI, TF.fear, false); RINGT.visible = false;
    tarek.L.sh.rotation.x = -1.3; tarek.L.el.rotation.x = -0.7; FILL = 0.3; const hp = W2(tarek.L.hand, 0, -0.05, 0); look(hp.clone().add(V(0.15, 0.12, -0.6)), hp, 38);
  },
  ende(u, D) {              // was hat Dippel da unten gebaut?
    reset(); setMode('lab'); breathe(1.3); handOut(1); RINGT.visible = false; tarekPhone(V(LAB.x + 0.3, 0, LAB.z + 1.9), Math.PI, TF.fear, false); const k = ease(u / (D + 2)); look(V(LAB.x - lerp(1.6, 1.3, k), 2.1, LAB.z + lerp(3.4, 3.0, k)), V(TBL.x + 0.2, 0.9, TBL.z), 46);
  },
};

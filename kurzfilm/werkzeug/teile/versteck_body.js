
// ================= Verstecken: Omas Haus, der Schrank, die gelben Räume =================
scene.fog = new THREE.FogExp2(0x101010, 0.03); scene.background = new THREE.Color(0x101010);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const at = name => TL.shots.find(s => s.name === name);
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  yellow: ptex(32, 32, (x, y) => { const st = x % 8 === 0 ? -16 : 0; const dia = ((x + y * 2) % 16 === 0 || (x - y * 2 + 64) % 16 === 0) ? -10 : 0; const v = 0.92 + n() * 0.06; const stain = y > 26 ? -(y - 26) * 4 : 0;
    return [(206 + st + dia + stain) * v, (184 + st + dia + stain) * v, (104 + st * 0.6 + dia + stain) * v]; }),
  carpet: ptex(64, 64, (x, y) => { const wet = Math.sin(x * 0.09 + Math.sin(y * 0.07) * 2) * Math.cos(y * 0.06) > 0.45; const v = 0.85 + n() * 0.25; return wet ? [96 * v, 82 * v, 44 * v] : [150 * v, 128 * v, 70 * v]; }),
  flower: ctex(64, 64, (g) => { g.fillStyle = '#b8c4a4'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 6; i++) { const x = (i % 3) * 22 + (i > 2 ? 11 : 0) + 6, y = i > 2 ? 40 : 10;
    g.fillStyle = '#c87a7a'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(x + Math.cos(k * 1.26) * 3.5, y + Math.sin(k * 1.26) * 3.5, 2.6, 0, 7); g.fill(); } g.fillStyle = '#e8d070'; g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill();
    g.strokeStyle = '#6a8a5a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + 2, y + 12); g.stroke(); } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.05})`; g.fillRect(n() * 64, n() * 64, 2, 2); } }),
  oak: ptex(16, 64, (x, y) => { const v = 70 + n() * 14 + Math.sin(y * 0.5 + x * 0.9) * 8; return [v * 0.95, v * 0.62, v * 0.38]; }),
  knit: ptex(16, 16, (x, y) => { const v = 0.8 + ((x + (y >> 1)) % 4 < 2 ? 0.12 : 0) + n() * 0.1; return [150 * v, 96 * v, 74 * v]; }),
  blanket: ptex(32, 32, (x, y) => { const c = ((x >> 3) + (y >> 3)) % 2; const v = 0.85 + n() * 0.15; return c ? [190 * v, 170 * v, 140 * v] : [120 * v, 60 * v, 60 * v]; }),
  snow: ptex(64, 64, () => { const v = 200 + n() * 40; return [v * 0.9, v * 0.94, v]; }),
  siding: ptex(32, 32, (x, y) => { const v = y % 8 === 0 ? 70 : 140 + n() * 14; return [v * 0.95, v * 0.88, v * 0.8]; }),
  roof: ptex(32, 32, (x, y) => { const v = y % 6 === 0 ? 40 : 70 + n() * 16 + ((x + (y / 6 | 0) * 5) % 10 === 0 ? -20 : 0); return [v * 0.8, v * 0.5, v * 0.45]; }),
};
const MAT = { yellow: M(RW(TX.yellow, 2, 1)), carpet: M(RW(TX.carpet, 24, 24)), flower: M(RW(TX.flower, 4, 3)), oak: M(TX.oak), floor: M(RW(T.wood, 4, 4)), ceilW: M(null, 0xe8e4dc) };
// Kinderbild auf der Tür (Wachsmalstift): ein Mädchen, das Haus, eine viel zu große Gestalt
const drawingT = ctex(256, 320, (g) => { g.fillStyle = '#f4f0e4'; g.fillRect(0, 0, 256, 320); g.lineCap = 'round'; g.lineJoin = 'round';
  const crayon = (c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x + (n() - 0.5) * 2, y + (n() - 0.5) * 2) : g.moveTo(x, y)); g.stroke(); };
  crayon('#3a6ac8', 3, [[0, 250], [256, 252]]); crayon('#f0c020', 4, [[214, 40], [226, 52], [238, 40], [226, 28], [214, 40]]);
  crayon('#b04040', 3, [[20, 250], [20, 170], [70, 130], [120, 170], [120, 250]]); crayon('#6a4a2a', 3, [[60, 250], [60, 210], [82, 210], [82, 250]]);
  crayon('#e07aa0', 3, [[160, 210], [148, 250], [176, 250], [160, 210]]); g.fillStyle = '#f0c8a8'; g.beginPath(); g.arc(160, 198, 10, 0, 7); g.fill(); crayon('#3a2010', 3, [[150, 194], [146, 214]]); crayon('#3a2010', 3, [[170, 194], [174, 214]]);
  crayon('#7a5040', 4, [[210, 250], [208, 120], [228, 120], [226, 250]]); crayon('#7a5040', 3, [[208, 130], [176, 196]]); crayon('#7a5040', 3, [[228, 130], [246, 210]]);
  g.fillStyle = '#e8dcc8'; g.beginPath(); g.ellipse(218, 100, 12, 20, 0, 0, 7); g.fill(); g.fillStyle = '#101010'; g.beginPath(); g.arc(213, 96, 3, 0, 7); g.arc(223, 96, 3, 0, 7); g.fill(); crayon('#101010', 2, [[208, 108], [218, 114], [228, 108]]);
  g.font = 'bold 34px "DejaVu Sans", sans-serif'; g.fillStyle = '#c83a3a'; g.save(); g.translate(30, 300); g.rotate(-0.05); g.fillText('L', 0, 0); g.fillText('I', 26, 4); g.fillText('N', 44, -2); g.fillText('A', 74, 3); g.restore(); });
drawingT.magFilter = THREE.LinearFilter; drawingT.wrapS = drawingT.wrapT = THREE.ClampToEdgeWrapping;

// ================= Omas Haus (Gästezimmer + Flur) =================
const HOUSE = new THREE.Group(); scene.add(HOUSE);
const RX = 2.0, RZ0 = -2.4, RZ1 = 2.0, RH = 2.5;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 7), MAT.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 0.6); HOUSE.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(10, 7), MAT.ceilW); ce.rotation.x = Math.PI / 2; ce.position.set(0, RH, 0.6); HOUSE.add(ce);
  const wall = (w, x, z, ry, holes = []) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, RH); s.lineTo(-w / 2, RH); s.lineTo(-w / 2, 0);
    for (const [hx, hy, hw, hh] of holes) { const p = new THREE.Path(); p.moveTo(hx - hw / 2, hy); p.lineTo(hx + hw / 2, hy); p.lineTo(hx + hw / 2, hy + hh); p.lineTo(hx - hw / 2, hy + hh); p.lineTo(hx - hw / 2, hy); s.holes.push(p); }
    const g = new THREE.ShapeGeometry(s); const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 2.5, pos.getY(i) / 2.5);
    const m = new THREE.Mesh(g, MAT.flower); m.material = MAT.flower; m.material.side = THREE.DoubleSide; m.position.set(x, 0, z); m.rotation.y = ry; HOUSE.add(m); return m; };
  const flowerT = TX.flower.clone(); flowerT.needsUpdate = true; flowerT.wrapS = flowerT.wrapT = THREE.RepeatWrapping; MAT.flower.map = flowerT;
  wall(4, 0, RZ0, 0, [[-0.5, 0, 1.4, 2.2]]);            // Rückwand mit Öffnung hinter dem Schrank
  wall(4.4, -RX, -0.2, Math.PI / 2, [[0, 0.9, 1.0, 1.1]]); // Fensterwand
  wall(4.4, RX, -0.2, -Math.PI / 2);
  wall(4, 0, RZ1, Math.PI, [[-1.0, 0, 0.9, 2.05]]);      // Tür zum Flur
  // Flur
  wall(9, 0, 3.6, Math.PI); for (const [x, ry] of [[-4.5, Math.PI / 2], [4.5, -Math.PI / 2]]) wall(1.6, x, 2.8, ry);
  const fw = (x0, x1) => { const m = wall(x1 - x0, (x0 + x1) / 2, RZ1 + 0.001, 0); }; fw(-4.5, -2); fw(2, 4.5);
  // Fußleisten, Türrahmen
  for (const [x, z, w, ry] of [[0, RZ0 + 0.02, 4, 0], [-RX + 0.02, -0.2, 4.4, Math.PI / 2], [RX - 0.02, -0.2, 4.4, Math.PI / 2], [0, 3.58, 9, 0]]) { const b = box(w, 0.1, 0.02, MAT.oak, x, 0.05, z, HOUSE); b.rotation.y = ry; }
  for (const sx of [-1, 1]) box(0.08, 2.1, 0.12, MAT.oak, 1.0 + sx * 0.49, 1.05, RZ1, HOUSE).position.x = -1.0 + sx * 0.49; box(1.06, 0.08, 0.12, MAT.oak, -1.0, 2.09, RZ1, HOUSE);
  // Fenster (Nacht, Mond)
  const winT = ctex(64, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#0a1428'); gr.addColorStop(1, '#1c2a40'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.fillStyle = '#e8ecf0'; g.beginPath(); g.arc(46, 16, 6, 0, 7); g.fill();
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(n() * 64, n() * 40, 1, 1); } g.fillStyle = '#0a0e16'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(i * 12, 64); g.lineTo(i * 12 + 6, 40 - n() * 10); g.lineTo(i * 12 + 12, 64); g.fill(); } });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), BASIC(0xffffff, { map: winT })); win.rotation.y = Math.PI / 2; win.position.set(-RX - 0.05, 1.45, -0.2); HOUSE.add(win);
  box(0.06, 1.2, 0.06, MAT.oak, -RX + 0.01, 1.45, -0.2, HOUSE); box(0.06, 0.06, 1.1, MAT.oak, -RX + 0.01, 1.45, -0.2, HOUSE);
  for (const s of [-1, 1]) { const cu = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 1.7), M(null, 0x8a3a3a, { side: THREE.DoubleSide })); cu.rotation.y = Math.PI / 2; cu.position.set(-RX + 0.08, 1.35, -0.2 + s * 0.72); HOUSE.add(cu); }
  box(1.6, 0.04, 0.04, MAT.oak, -RX + 0.08, 2.25, -0.2, HOUSE).rotation.y = Math.PI / 2;
  // Bett
  const bed = new THREE.Group(); bed.position.set(1.15, 0, 0.3); HOUSE.add(bed);
  box(1.1, 0.1, 2.0, MAT.oak, 0, 0.33, 0, bed); for (const sx of [-1, 1]) box(0.04, 0.1, 2.0, MAT.oak, sx * 0.53, 0.33, 0, bed); box(1.05, 0.16, 1.95, M(null, 0xeae4d8), 0, 0.45, 0, bed); box(1.08, 0.1, 1.4, M(TX.blanket), 0, 0.55, 0.28, bed); box(0.7, 0.14, 0.38, M(null, 0xf4f0e8), 0, 0.6, -0.72, bed);
  box(1.12, 0.9, 0.08, MAT.oak, 0, 0.5, -1.0, bed); for (const sx of [-1, 1]) for (const sz of [-0.98, 0.98]) box(0.06, 0.3, 0.06, MAT.oak, sx * 0.52, 0.15, sz, bed);
  // Nachttisch + Lampe
  box(0.45, 0.55, 0.4, MAT.oak, 1.6, 0.275, -1.05, HOUSE); const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.2, 10, 1, true), BASIC(0xf0c890, { side: THREE.DoubleSide })); shade.position.set(1.6, 0.85, -1.05); HOUSE.add(shade);
  box(0.03, 0.22, 0.03, M(null, 0x6a5a40), 1.6, 0.66, -1.05, HOUSE);
  // Bilder an der Wand, Teppich, Stuhl
  for (const [x, y, z, ry, c] of [[RX - 0.02, 1.55, -0.6, -Math.PI / 2, 0x5a6a4a], [RX - 0.02, 1.6, 0.6, -Math.PI / 2, 0x7a5a5a], [-2.8, 1.6, 3.58, Math.PI, 0x4a5a6a], [0.6, 1.55, 3.58, Math.PI, 0x6a5a4a], [3.0, 1.5, 3.58, Math.PI, 0x5a4a5a]]) {
    const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; HOUSE.add(f); box(0.5, 0.4, 0.03, MAT.oak, 0, 0, 0, f); box(0.42, 0.32, 0.01, M(null, c), 0, 0, 0.02, f); }
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), M(T.rug)); rug.rotation.x = -Math.PI / 2; rug.position.set(-0.4, 0.005, 0.4); HOUSE.add(rug);
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.7), M(T.rug)); runner.rotation.x = -Math.PI / 2; runner.position.set(-1, 0.005, 2.8); HOUSE.add(runner);
  box(0.4, 0.05, 0.4, MAT.oak, -1.4, 0.45, 1.3, HOUSE); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 0.45, 0.04, MAT.oak, -1.4 + sx * 0.17, 0.225, 1.3 + sz * 0.17, HOUSE); box(0.4, 0.5, 0.04, MAT.oak, -1.4, 0.72, 1.48, HOUSE);
  // Flurlampe
  const fl2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), BASIC(0xf8e0b0, { side: THREE.DoubleSide })); fl2.rotation.x = Math.PI; fl2.position.set(-2.2, RH - 0.02, 2.8); HOUSE.add(fl2);
}
const LAMP = new THREE.PointLight(0xffb870, 3.5, 7, 1.3); LAMP.position.set(1.6, 1.0, -1.0); HOUSE.add(LAMP);
const HALL = new THREE.PointLight(0xffc888, 3.0, 6, 1.3); HALL.position.set(-2.2, 2.2, 2.8); HOUSE.add(HALL);
// Schrank (viel zu groß)
const WARD = new THREE.Group(); WARD.position.set(-0.5, 0, RZ0 + 0.38); HOUSE.add(WARD);
const WDOORS = [];
{ for (const sx of [-1, 1]) box(0.06, 2.35, 0.76, MAT.oak, sx * 0.86, 1.175, 0, WARD); box(1.78, 0.06, 0.76, MAT.oak, 0, 2.35, 0, WARD); box(1.78, 0.1, 0.76, MAT.oak, 0, 0.05, 0, WARD);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.2, 3, 1), MAT.oak); crown.rotation.set(Math.PI / 2, 0, Math.PI / 2); crown.scale.set(0.35, 0.4, 1); crown.position.set(0, 2.45, 0.34); WARD.add(crown);
  for (const sx of [-1, 1]) { const d = new THREE.Group(); d.position.set(sx * 0.86, 0, 0.38); WARD.add(d); const pn = box(0.84, 2.18, 0.04, MAT.oak, -sx * 0.42, 1.17, 0, d);
    box(0.66, 0.85, 0.02, M(TX.oak, 0xc09070), -sx * 0.42, 1.65, 0.025, d); box(0.66, 0.75, 0.02, M(TX.oak, 0xc09070), -sx * 0.42, 0.6, 0.025, d); box(0.025, 0.12, 0.03, M(null, 0xb09040), -sx * 0.78, 1.2, 0.05, d); WDOORS.push([d, sx]); }
  box(1.7, 0.03, 0.03, M(null, 0x8a8a80), 0, 1.85, 0, WARD); }
// Mäntelgang hinter dem Schrank (z -2.4 … -6.3)
const CZ0 = RZ0, CZ1 = -6.3;
{ const L = CZ0 - CZ1, zc = (CZ0 + CZ1) / 2; const dark = M(TX.oak, 0x6a5040, { side: THREE.DoubleSide });
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.35), dark); w.rotation.y = Math.PI / 2; w.position.set(-0.5 + sx * 0.84, 1.175, zc); scene.add(w); }
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, L), dark); fl.rotation.x = -Math.PI / 2; fl.position.set(-0.5, 0.005, zc); scene.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(1.7, L), dark); ce.rotation.x = Math.PI / 2; ce.position.set(-0.5, 2.3, zc); scene.add(ce);
  box(0.03, 0.03, L, M(null, 0x8a8a80), -0.5, 1.85, zc);
  const cols = [0x3a3a44, 0x5a3a2a, 0x2a3a2a, 0x6a5a4a, 0x2a2a2a, 0x4a2a2a, 0x5a5048];
  for (let z = CZ0 - 0.1, i = 0; z > CZ1 + 1.8; z -= 0.17, i++) { const c = new THREE.Group(); c.position.set(-0.5 + (rnd() - 0.5) * 0.3, 1.85, z); c.rotation.y = (rnd() - 0.5) * 0.4; scene.add(c);
    const m = M(T.fabric, cols[i % cols.length]); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 1.1, 6, 1, true), M(T.fabric, cols[i % cols.length], { side: THREE.DoubleSide })); body.scale.z = 0.3; body.position.y = -0.62; c.add(body);
    box(0.44, 0.06, 0.08, m, 0, -0.07, 0, c); box(0.02, 0.1, 0.02, M(null, 0x8a8a80), 0, -0.02, 0, c); }
  // Gelbe Tapete am Ende mit Tür
  const yw = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.35), MAT.yellow); yw.position.set(-0.5, 1.175, CZ1 + 0.01); scene.add(yw); }
const BDOOR = new THREE.Group(); BDOOR.position.set(-0.85, 0, CZ1 + 0.03); scene.add(BDOOR);
box(0.7, 1.85, 0.04, M(null, 0xd8d0b8), 0.35, 0.925, 0, BDOOR); box(0.03, 0.06, 0.04, M(null, 0x9a8a50), 0.62, 0.95, 0.04, BDOOR);
const DRAW = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.45), M(drawingT)); DRAW.position.set(0.35, 1.05, 0.025); BDOOR.add(DRAW);
for (let i = 0; i < 4; i++) box(0.05, 0.015, 0.002, M(null, 0xd8d4a0), 0.35 + (i % 2 ? 0.17 : -0.17), 1.05 + (i < 2 ? 0.22 : -0.22), 0.027, BDOOR);
box(0.7, 0.03, 0.01, BASIC(0xfff0a0), -0.5, 0.015, CZ1 + 0.02); const WL = new THREE.PointLight(0xffd890, 0, 4, 1.3); WL.position.set(-0.5, 0.3, CZ1 + 0.4); scene.add(WL);
const BDL = new THREE.PointLight(0xfff0b0, 0, 6, 1.2); BDL.position.set(-0.5, 1.6, CZ1 - 0.6); scene.add(BDL);   // Licht hinter der Tür

// ================= Die gelben Räume =================
const BR = new THREE.Group(); scene.add(BR); const BH = 2.45, BZ0 = CZ1 - 0.02;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), MAT.carpet); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.002, BZ0 - 30); BR.add(fl);
  const ceilT = RW(T.ceil, 40, 40); const ce = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), M(ceilT, 0xe8e0c0)); ce.rotation.x = Math.PI / 2; ce.position.set(0, BH, BZ0 - 30); BR.add(ce);
  // Lichtpaneele (ruhiges Licht, kein Flackern)
  const pan = []; for (let x = -22; x <= 22; x += 3) for (let z = BZ0 - 2; z > BZ0 - 58; z -= 3) pan.push([x + 0.5, z]);
  scatter(new THREE.BoxGeometry(1.1, 0.03, 0.55), BASIC(0xfff6d8), pan, (o, k) => o.position.set(k[0], BH - 0.015, k[1]), null, BR);
  // Wände: Raster, Abschnitte zufällig, Weg der Handlung frei
  const free = (x, z) => (Math.abs(x) < 3.2 && z < BZ0 - 0.5 && z > BZ0 - 26) || (z < -14.3 && z > -17.6 && x > -9.5 && x < 3.5);
  const segs = []; const yw = MAT.yellow;
  for (let gx = -24; gx <= 24; gx += 4) for (let gz = 0; gz <= 56; gz += 4) { const z = BZ0 - gz;
    if (rnd() < 0.55) { const L = 1.5 + rnd() * 2.5; const cx = gx + L / 2, cz = z; if (!free(cx, cz) && !free(gx, cz) && !free(gx + L, cz)) segs.push([cx, cz, L, 0]); }
    if (rnd() < 0.5) { const L = 1.5 + rnd() * 2.5; const cx = gx, cz = z - L / 2; if (!free(cx, cz) && !free(cx, z) && !free(cx, z - L)) segs.push([cx, cz, L, 1]); } }
  for (const [x, z, L, r] of segs) { const m = new THREE.Mesh(new THREE.BoxGeometry(L, BH, 0.15), M(RW(TX.yellow, L / 1.2, 1.6))); m.position.set(x, BH / 2, z); m.rotation.y = r ? Math.PI / 2 : 0; BR.add(m); }
  // Rahmen um die Eingangstür (gelbe Wand mit Tür auf der Raumseite)
  const s = new THREE.Shape(); s.moveTo(-8, 0); s.lineTo(8, 0); s.lineTo(8, BH); s.lineTo(-8, BH); s.lineTo(-8, 0); const h = new THREE.Path(); h.moveTo(-0.85, 0); h.lineTo(-0.15, 0); h.lineTo(-0.15, 1.85); h.lineTo(-0.85, 1.85); h.lineTo(-0.85, 0); s.holes.push(h);
  const g = new THREE.ShapeGeometry(s); const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 1.2, pos.getY(i) / 1.5);
  const fw = new THREE.Mesh(g, M(RW(TX.yellow, 1, 1), 0xffffff, { side: THREE.DoubleSide })); fw.position.set(0, 0, BZ0); BR.add(fw);
  // Säulen
  for (const [x, z] of [[-1.9, -12.9], [-2.0, -19.5], [2.2, -21], [-1.6, -27], [1.9, -29.5]]) { const p = box(0.6, BH, 0.6, M(RW(TX.yellow, 0.5, 1.6)), x, BH / 2, z, BR); }
  // Wasserflecken
  for (let i = 0; i < 14; i++) { const w = new THREE.Mesh(new THREE.CircleGeometry(0.5 + rnd() * 1.2, 10), new THREE.MeshLambertMaterial({ color: 0x5a4a22, transparent: true, opacity: 0.55, depthWrite: false })); w.rotation.x = -Math.PI / 2; w.scale.y = 0.6; w.position.set((rnd() - 0.5) * 6, 0.006, BZ0 - 2 - rnd() * 26); BR.add(w); }
}
const BLS = [[0, -9.5], [0.5, -14.5], [-0.5, -19.5], [0, -25], [3.5, -12], [-3.5, -16]].map(([x, z]) => { const l = new THREE.PointLight(0xfff0c8, 2.2, 9, 1.2); l.position.set(x, BH - 0.2, z); BR.add(l); return l; });
const PIL = V(-1.9, 0, -12.9);   // die Säule zum Verstecken

// ================= Außen: Omas Haus im Schnee =================
const OUT = new THREE.Group(); OUT.position.set(80, 0, 0); scene.add(OUT);
{ const skyT = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#03050c'); gr.addColorStop(0.5, '#142038'); gr.addColorStop(1, '#0a0e18'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  skyT.magFilter = skyT.minFilter = THREE.LinearFilter; skyT.wrapS = skyT.wrapT = THREE.ClampToEdgeWrapping;
  OUT.add(new THREE.Mesh(new THREE.SphereGeometry(150, 20, 12), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sp = []; for (let i = 0; i < 500; i++) { const a = rnd() * 6.28, e = 0.2 + rnd() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 140, Math.sin(e) * 140, Math.sin(a) * Math.cos(e) * 140); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); OUT.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d4e8, size: 1.5, sizeAttenuation: false, fog: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(5, 20), BASIC(0xeef0f4, { fog: false })); moon.position.set(-40, 50, -100); moon.lookAt(0, 0, 0); OUT.add(moon);
  const sn = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), M(RW(TX.snow, 30))); sn.rotation.x = -Math.PI / 2; OUT.add(sn);
  const hb = box(9, 4, 7, M(RW(TX.siding, 3, 2)), 0, 2, 0, OUT);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 7.4, 3, 1), M(RW(TX.roof, 4, 3))); roof.rotation.set(Math.PI / 2, 0, Math.PI / 2); roof.scale.set(0.62, 1, 1); roof.position.set(0, 4.0 + 1.42, 0); roof.rotation.z = Math.PI / 2; OUT.add(roof);
  const snowRoof = new THREE.Mesh(new THREE.CylinderGeometry(4.65, 4.65, 7.5, 3, 1, true), M(null, 0xe8ecf4)); snowRoof.rotation.copy(roof.rotation); snowRoof.scale.set(0.63, 1, 1.0); snowRoof.position.copy(roof.position); snowRoof.position.y += 0.05; OUT.add(snowRoof);
  box(0.8, 1.6, 0.8, M(null, 0x5a3a30), 2.6, 6.2, 1, OUT);
  for (const [x, y, lit] of [[-2.8, 1.5, 1], [2.8, 1.5, 0], [-2.8, 3.2, 0], [0.9, 3.2, 1]]) { box(1.0, 1.1, 0.05, BASIC(lit ? 0xffc870 : 0x1a2030, { fog: false }), x, y, 3.53, OUT); box(1.1, 0.08, 0.1, M(null, 0xe8e4dc), x, y - 0.6, 3.55, OUT); box(0.06, 1.1, 0.06, M(null, 0xe8e4dc), x, y, 3.56, OUT); }
  box(1.0, 2.1, 0.06, M(TX.oak), 0.6, 1.05, 3.53, OUT); box(1.4, 0.1, 0.8, M(null, 0x888888), 0.6, 0.05, 4.0, OUT);
  const tr = []; for (let i = 0; i < 70; i++) { const x = (rnd() - 0.5) * 70, z = -10 - rnd() * 40; tr.push([x, z, 5 + rnd() * 6]); } for (let i = 0; i < 20; i++) tr.push([(rnd() < 0.5 ? -1 : 1) * (8 + rnd() * 20), rnd() * 20, 4 + rnd() * 5]);
  scatter(new THREE.ConeGeometry(1, 1, 7), M(null, 0x1a2a22), tr, (o, k) => { o.position.set(k[0], k[2] * 0.5 + 0.5, k[1]); o.scale.set(k[2] * 0.3, k[2], k[2] * 0.3); }, null, OUT);
  scatter(new THREE.ConeGeometry(1, 1, 7), M(null, 0xe0e6f0), tr, (o, k) => { o.position.set(k[0], k[2] * 0.82 + 0.5, k[1]); o.scale.set(k[2] * 0.13, k[2] * 0.36, k[2] * 0.13); }, null, OUT);
  const fence = []; for (let x = -10; x <= 10; x += 0.5) fence.push(x); scatter(new THREE.BoxGeometry(0.08, 0.9, 0.04), M(null, 0x6a5a48), fence, (o, x) => o.position.set(x, 0.45, 9), null, OUT);
  box(20, 0.06, 0.04, M(null, 0x6a5a48), 0, 0.7, 9, OUT); }
const OUTL = new THREE.PointLight(0xffc070, 3, 9, 1.3); OUTL.position.set(80 - 2.8, 1.6, 4.5); scene.add(OUTL);
// Schneeflocken
const SNN = 600; const snG = new THREE.BufferGeometry(); const snP = new Float32Array(SNN * 3); snG.setAttribute('position', new THREE.BufferAttribute(snP, 3));
const SNOW = new THREE.Points(snG, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false })); SNOW.frustumCulled = false; scene.add(SNOW);
const SNS = [...Array(SNN)].map(() => [rnd() * 30 - 15, rnd() * 10, rnd() * 30 - 5, rnd() * 6]);
function snow() { for (let i = 0; i < SNN; i++) { const s = SNS[i]; snP[i * 3] = 80 + s[0] + Math.sin(TT * 0.5 + s[3]) * 0.4; snP[i * 3 + 1] = ((s[1] - TT * 0.6) % 10 + 10) % 10; snP[i * 3 + 2] = s[2]; } snG.attributes.position.needsUpdate = true; }

// ================= Figuren =================
const LIN = { skin: '#f2cfb4', hair: '#8a5a2a' };
const LF = { calm: faceTex({ ...LIN, female: true }), smile: faceTex({ ...LIN, female: true, smile: 0.22 }), uneasy: faceTex({ ...LIN, female: true, fear: 0.5 }), scared: faceTex({ ...LIN, female: true, fear: 1 }) };
const lina = person({ face: LF.calm, top: 0xc85a7a, pants: 0x4a5a8a, skinHex: 0xf2cfb4, hairHex: 0x8a5a2a, shoe: 0xe8e4dc, longHair: true });
lina.root.scale.setScalar(0.66); lina.head.scale.setScalar(1.32);
const MOMF = { calm: faceTex({ skin: '#e8c0a0', hair: '#4a3020', female: true }) };
const mama = person({ face: MOMF.calm, top: 0x8a5a48, pants: 0x3a3a40, skinHex: 0xe8c0a0, hairHex: 0x4a3020, shoe: 0x2a2020, bun: true });
const CF = { grin: faceTex({ skin: '#d8ccbc', hair: '#4a3020', female: true, smile: 0.9, creepy: true, black: true }), still: faceTex({ skin: '#d8ccbc', hair: '#4a3020', female: true, creepy: true, black: true }) };
const thing = person({ face: CF.still, top: 0x8a5a48, pants: 0x3a3a40, skinHex: 0xd8ccbc, hairHex: 0x4a3020, shoe: 0x2a2020, bun: true });
thing.root.scale.set(1.0, 1.42, 1.0); thing.head.scale.set(1.1, 0.85, 1.1); for (const a of [thing.L, thing.R]) { a.sh.scale.set(0.9, 1.25, 0.9); }
// Strickjacken-Textur für Mama und das Ding
for (const p of [mama, thing]) p.hips.children[0].material = M(RW(TX.knit, 2, 2), 0xffffff);
const ALLP = [lina, mama, thing]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0xfff0d0, 0x403020, 0.3); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x9aaad0, 0); moonL.position.set(40, 50, 40); moonL.target.position.set(80, 0, 0); scene.add(moonL, moonL.target);
const fill = new THREE.PointLight(0xfff0e0, 0, 5, 1.3); scene.add(fill);
let FILL = 0.35, ENV = 'house';
function look(p, t, fov = 50, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
function env(o) { ENV = o; const out = o === 'out', back = o === 'back', ward = o === 'ward';
  OUT.visible = out; SNOW.visible = out; moonL.intensity = out ? 1.1 : 0; OUTL.intensity = out ? 3 : 0;
  hemi.intensity = out ? 0.35 : back ? 0.75 : ward ? 0.14 : 0.25; WL.intensity = ward ? 1.6 : back ? 0.6 : 0; hemi.color.setHex(back ? 0xfff0c0 : out ? 0x8aa0c8 : 0xffe0c0);
  BR.visible = back || ward; BLS.forEach(l => l.intensity = back ? 2.2 : 0); LAMP.intensity = back ? 0 : ward ? 1.0 : 3.5; HALL.intensity = back || ward ? 0 : 3.0;
  const fc = back ? 0xb8a460 : out ? 0x0c1424 : 0x0a0806; scene.fog.color.setHex(fc); scene.background.setHex(fc); scene.fog.density = back ? 0.07 : out ? 0.02 : 0.03; if (out) snow(); }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.6, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
function pose(p, x, y, z, ry = 0) { resetP(p); p.root.position.set(x, y, z); p.root.rotation.y = ry; p.root.visible = true; return p; }
function crawl(p, ph) { p.hips.rotation.x = 1.15; p.hips.position.y = 0.42; const s = Math.sin(ph) * 0.25; p.LL.th.rotation.x = -1.4 + s; p.RL.th.rotation.x = -1.4 - s; p.LL.sh.rotation.x = 1.6; p.RL.sh.rotation.x = 1.6;
  p.L.sh.rotation.x = -1.2 - s; p.R.sh.rotation.x = -1.2 + s; p.head.rotation.x = -0.9; }
function crouch(p) { p.hips.position.y = 0.5; p.LL.th.rotation.x = -1.6; p.RL.th.rotation.x = -1.6; p.LL.sh.rotation.x = 1.9; p.RL.sh.rotation.x = 1.9; p.chest.rotation.x = 0.3; p.head.rotation.x = -0.25; }
function handMouth(p) { p.L.sh.rotation.x = -1.0; p.L.sh.rotation.z = 0.5; p.L.el.rotation.x = -2.0; p.L.el.rotation.y = 0.4; }
let HUD = 0; window.HUDDRAW = null;
function reset(o = 'house') { env(o); for (const p of ALLP) p.root.visible = false; lina.faceMat.map = LF.calm; thing.faceMat.map = CF.still; FILL = 0.35;
  for (const [d, sx] of WDOORS) d.rotation.y = 0; BDOOR.rotation.y = 0; BDL.intensity = 0; }
// Ding: Gang und Stellung (wird an Marken festgemacht)
const TSTOP = V(-0.15, 0, -15.9);
function thingAt() { const t0 = mark('step'), t1 = mark('stop'); const k = clamp((TT - t0) / Math.max(1, t1 - t0), 0, 1); return { p: V(lerp(-8.5, TSTOP.x, k), 0, TSTOP.z), k, walking: k > 0 && k < 1 }; }
function thingPose() { const { p, walking } = thingAt(); pose(thing, p.x, 0, p.z, Math.PI / 2); thing.chest.rotation.x = 0.38; thing.head.rotation.x = -0.3; if (walking) walkPose(thing, TT * 2.2, 0.3); thing.chest.rotation.x = 0.38;
  thing.L.sh.rotation.x = 0.1; thing.R.sh.rotation.x = -0.05; const r = ease((TT - mark('turn')) / 3.2); thing.head.rotation.y = -r * 2.15; return thing; }
const LHIDE = V(-2.2, 0, -12.36);
function linaHide() { pose(lina, LHIDE.x, 0, LHIDE.z, 2.62); crouch(lina); handMouth(lina); lina.faceMat.map = LF.scared; }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // der Kopf: viel zu weit gedreht
    reset('back'); pose(thing, TSTOP.x, 0, TSTOP.z, Math.PI / 2); thing.chest.rotation.x = 0.38; thing.head.rotation.x = -0.3; thing.head.rotation.y = -2.1 - u * 0.04; thing.faceMat.map = CF.grin; FILL = 0.4;
    const k = ease(u / (D + 0.4)); faceCam(thing, lerp(1.25, 1.0, k), 0.25, -0.35, 44, -0.1);
  },
  lina_spielt(u, D) {        // Lina, neun Jahre
    reset(); pose(lina, -1.45, 0, 0.85, Math.PI * 0.4); lina.faceMat.map = LF.smile; lina.head.rotation.y = -0.3; faceCam(lina, 0.85, 0.3, 0.02, 40);
  },
  versteck(u, D) {          // niemand fand sie: unter dem Bett
    reset(); pose(lina, 1.15, 0.0, 0.2, Math.PI / 2); lina.hips.rotation.x = 1.5; lina.hips.position.y = 0.12; lina.head.rotation.x = -1.2; lina.faceMat.map = LF.smile; lina.L.sh.rotation.x = -2.8; lina.R.sh.rotation.x = -2.8;
    lina.root.rotation.y = -Math.PI / 2; lina.root.position.set(1.45, -0.02, 0.35); const k = ease(u / (D + 1)); look(V(-0.35, 0.2, lerp(0.42, 0.36, k)), V(0.9, 0.14, 0.35), 46);
  },
  haus_aussen(u, D) {       // Omas Haus im Schnee
    reset('out'); const k = ease(u / (D + 1)); look(V(80 + lerp(-6, -5, k), 1.6, 15 - k * 1.2), V(80, 2.6, 0), 46);
  },
  mama_zaehlt(u, D) {       // Mama zählt im Flur
    reset(); pose(mama, -3.9, 0, 2.8, -Math.PI / 2); mama.head.rotation.x = 0.25; mama.L.sh.rotation.x = -2.2; mama.L.el.rotation.x = -1.6; mama.R.sh.rotation.x = -2.2; mama.R.el.rotation.x = -1.6; mama.L.sh.rotation.z = 0.5; mama.R.sh.rotation.z = -0.5;
    const k = ease(u / (D + 1)); look(V(-1.6, 1.5, lerp(3.25, 3.1, k)), V(-3.9, 1.5, 2.75), 46);
  },
  schleichen(u, D) {        // Lina schleicht ins Gästezimmer
    reset(); const z = lerp(2.6, 0.9, ease(u / (D + 0.4))); pose(lina, -1.0, 0, z, Math.PI); walkPose(lina, TT * 6, 0.22); lina.chest.rotation.x = 0.2; lina.faceMat.map = LF.smile;
    look(V(-0.2, 0.75, -0.9), V(-1.0, 0.65, z), 52);
  },
  schrank(u, D) {           // dort stand ein alter Schrank
    reset(); pose(lina, -0.5, 0, 0.6, Math.PI); const k = ease(u / (D + 1)); look(V(0.3, 0.55, lerp(1.4, 1.1, k)), V(-0.5, 1.4, RZ0), 54);
  },
  schrank_gross(u, D) {     // viel zu groß für den kleinen Raum
    reset(); pose(lina, -0.5, 0, -0.9, Math.PI); lina.head.rotation.x = -0.5; const k = ease(u / (D + 1)); look(V(-0.45, 0.25, lerp(0.4, 0.3, k)), V(-0.5, 2.3, RZ0 + 0.4), 64);
  },
  klettern(u, D) {          // sie kletterte hinein
    reset('ward'); for (const [d, sx] of WDOORS) d.rotation.y = sx * 1.5; pose(lina, -0.5, 0.1, lerp(-1.3, -1.9, ease(u / D)), Math.PI); crawl(lina, TT * 4); FILL = 0.25;
    look(V(-0.45, 0.65, -3.0), V(-0.5, 0.45, -1.4), 58);
  },
  maentel(u, D) {           // und schob sich weiter nach hinten
    reset('ward'); for (const [d, sx] of WDOORS) d.rotation.y = sx * 1.5; const z = lerp(-2.6, -3.4, ease(u / (D + 0.5))); pose(lina, -0.5, 0, z, Math.PI); crawl(lina, TT * 4); FILL = 0.3;
    look(V(-0.4, 0.7, z + 1.1), V(-0.5, 0.35, z - 0.8), 54);
  },
  endlos(u, D) {            // doch der Schrank hörte nicht auf
    reset('ward'); FILL = 0.15; LAMP.intensity = 1.5; const k = ease(u / (D + 1)); look(V(-0.5, 0.3, lerp(-1.6, -2.0, k)), V(-0.5, 0.3, -9), 52);
  },
  tapete(u, D) {            // hinter den Mänteln: gelbe Tapete
    reset('ward'); BDL.intensity = 0; pose(lina, -0.5, 0, CZ1 + 0.9, Math.PI); crawl(lina, 0); lina.head.rotation.x = -0.4; FILL = 0.4; const k = ease(u / (D + 1)); look(V(-0.3, 0.55, CZ1 + lerp(2.0, 1.8, k)), V(-0.5, 0.9, CZ1), 50);
  },
  tuer(u, D) {              // und eine Tür
    reset('ward'); pose(lina, -0.5, 0, CZ1 + 0.6, Math.PI); lina.faceMat.map = LF.uneasy; FILL = 0.5; const k = ease(u / (D + 1)); look(V(0.1, 1.25, CZ1 + lerp(1.5, 1.3, k)), V(-0.5, 1.0, CZ1), 48);
  },
  bild(u, D) {              // darauf klebte ein Bild
    reset('ward'); FILL = 0.6; const d = W2(DRAW, 0, 0, 0); const k = ease(u / (D + 0.5)); look(V(d.x, d.y, d.z + lerp(0.75, 0.58, k)), d, 42);
  },
  lina_bild(u, D) {         // aber Lina hatte es nie gemalt
    reset('ward'); pose(lina, -0.6, 0, CZ1 + 0.75, Math.PI); lina.faceMat.map = LF.scared; lina.head.rotation.x = -0.25; lina.head.rotation.y = -0.35; FILL = 0.55; const k = ease(u / (D + 1)); look(V(0.2, 0.95, CZ1 + lerp(0.5, 0.6, k)), headW(lina), 42);
  },
  lina_ruft(u, D) {         // „Mama? Ich will nicht mehr spielen.“
    reset('ward'); pose(lina, -0.5, 0, CZ1 + 0.55, 0); lina.faceMat.map = LF.scared; lina.head.rotation.x = -0.1; FILL = 0.5; faceCam(lina, 0.8, -0.25, 0.02, 40);
  },
  tuer_auf(u, D) {          // hinter der Tür lagen Räume
    reset('back'); env('back'); const r = ease((u - 0.2) / 1.6); BDOOR.rotation.y = -r * 1.6; pose(lina, -0.2, 0, CZ1 + 0.45, Math.PI); lina.L.sh.rotation.x = -1.2; FILL = 0.2;
    look(V(-0.55, 1.15, CZ1 + 1.5), V(-0.5, 0.9, CZ1 - 6), 54);
  },
  raeume(u, D) {            // gelb, leer, endlos
    reset('back'); BDOOR.rotation.y = -1.6; pose(lina, -0.45, 0, -7.6, Math.PI); const k = ease(u / (D + 1)); look(V(-0.05, 1.55, lerp(-6.6, -6.9, k)), V(0.3, 1.1, -22), 54);
  },
  lampen(u, D) {            // die Lampen summten
    reset('back'); const k = ease(u / (D + 1)); look(V(0.4, 1.4, -9.0), V(0.6 + k * 0.3, BH, -11.5), 50);
  },
  teppich(u, D) {           // und der Teppich war nass
    reset('back'); const z = lerp(-7.4, -8.2, ease(u / (D + 0.4))); pose(lina, -0.3, 0, z, Math.PI); walkPose(lina, TT * 5, 0.25); look(V(0.25, 0.18, z - 0.9), V(-0.3, 0.1, z), 52);
  },
  lina_lauscht(u, D) {      // dann hörte sie Mamas Stimme
    reset('back'); pose(lina, -0.3, 0, -8.6, Math.PI); lina.faceMat.map = LF.uneasy; lina.head.rotation.y = 0.35; FILL = 0.25; faceCam(lina, 0.85, -0.4, 0.02, 40);
  },
  raum_vorne(u, D) {        // sie zählte weiter
    reset('back'); const k = ease(u / (D + 1)); look(V(-0.2, 0.75, lerp(-9.1, -9.5, k)), V(0, 1.1, -26), 46);
  },
  stimme(u, D) {            // „Hundertzwanzig. Ich finde dich, Lina.“
    reset('back'); pose(lina, -0.3, 0, -8.6, Math.PI); const k = ease(u / (D + 0.5)); look(V(-0.8, 1.3, lerp(-7.5, -7.8, k)), V(-0.1, 1.0, -22), lerp(46, 36, k));
  },
  stimme_lina(u, D) {       // „Ich finde dich, Lina.“
    reset('back'); pose(lina, -0.3, 0, -8.6, Math.PI); lina.faceMat.map = LF.scared; lina.head.rotation.y = -0.15; FILL = 0.25; const k = ease(u / (D + 1)); faceCam(lina, lerp(0.72, 0.62, k), -0.1, 0.0, 38);
  },
  lina_angst(u, D) {        // aber Mama zählte nie über hundert
    reset('back'); pose(lina, -0.3, 0, -8.6, Math.PI); lina.faceMat.map = LF.scared; FILL = 0.25; const k = ease(u / (D + 1)); faceCam(lina, lerp(0.85, 0.72, k), 0.15, 0.0, 40);
  },
  tuer_hinten(u, D) {       // die Stimme kam nicht von hinten
    reset('back'); BDOOR.rotation.y = -1.6; pose(lina, -0.3, 0, -8.6, 0); lina.faceMat.map = LF.scared; look(V(0.2, 0.9, -9.6), V(-0.5, 0.95, CZ1), 46);
  },
  raum_vorne2(u, D) {       // sondern aus dem Raum vor ihr
    reset('back'); pose(lina, -0.3, 0, -8.6, Math.PI); const k = ease(u / (D + 1)); look(V(-0.9, 1.3, lerp(-7.6, -7.8, k)), V(0, 1.2, -24), lerp(40, 30, k));
  },
  saeule(u, D) {            // Lina versteckte sich hinter einer Säule
    reset('back'); const r = ease(u / 1.6); pose(lina, lerp(-0.3, LHIDE.x, r), 0, lerp(-9.2, LHIDE.z, r), Math.PI * 0.9); if (r < 1) walkPose(lina, TT * 9, 0.5); else { crouch(lina); } lina.faceMat.map = LF.scared;
    look(V(0.9, 1.3, -9.8), V(-2.0, 0.5, -12.4), 48);
  },
  atem(u, D) {              // sie hielt den Atem an
    reset('back'); linaHide(); FILL = 0.35; faceCam(lina, 0.75, 0.35, 0.03, 38);
  },
  fuesse(u, D) {            // Schritte. Langsam. Auf dem nassen Teppich.
    reset('back'); thingPose(); const { p } = thingAt(); look(V(p.x + 1.7, 0.2, p.z + 0.8), V(p.x, 0.35, p.z), 50);
  },
  ins_licht(u, D) {         // etwas trat ins Licht
    reset('back'); thingPose(); linaHide(); const { p } = thingAt(); look(V(-2.95, 0.95, -11.9), V(p.x, 1.6, p.z), 50);
  },
  jacke(u, D) {             // es trug Mamas Strickjacke
    reset('back'); thingPose(); const c = W2(thing.chest, 0, 0.1, 0); const k = ease(u / (D + 1)); look(c.clone().add(V(lerp(1.1, 0.9, k), -0.1, 0.4)), c, 44);
  },
  gross(u, D) {             // viel zu groß, es muss sich bücken
    reset('back'); thingPose(); const { p } = thingAt(); look(V(p.x + 1.3, 0.3, p.z + 2.6), V(p.x, 1.9, p.z), 60);
  },
  bleibt(u, D) {            // es blieb stehen
    reset('back'); thingPose(); linaHide(); look(V(-2.95, 1.0, -12.3), V(TSTOP.x, 2.0, TSTOP.z), 46);
  },
  kopf(u, D) {              // und drehte den Kopf
    reset('back'); thingPose(); thing.faceMat.map = CF.still; const h = headW(thing); look(h.clone().add(V(-0.55, -0.3, 1.0)), h, 42);
  },
  zuweit(u, D) {            // viel zu weit
    reset('back'); thingPose(); thing.faceMat.map = CF.grin; FILL = 0.3; const k = ease(u / (D + 0.5)); faceCam(thing, lerp(1.3, 1.0, k), 0.15, -0.3, 46, -0.15);
  },
  lina_dreht(u, D) {        // da rief jemand von weit hinten
    reset('back'); linaHide(); lina.head.rotation.y = 0.9; FILL = 0.3; faceCam(lina, 0.8, 0.0, 0.03, 40);
  },
  tuer_fern(u, D) {         // durch die Tür
    reset('back'); BDOOR.rotation.y = -1.6; BDL.intensity = 2.5; LAMP.intensity = 2.5; const k = ease(u / (D + 1)); look(V(-2.0, 0.6, -11.9), V(-0.5, 1.0, CZ1), lerp(30, 22, k));
  },
  tuer_licht(u, D) {        // „Lina? Wo bist du?“
    reset('back'); BDOOR.rotation.y = -1.6; BDL.intensity = 2.5; LAMP.intensity = 2.5; const k = ease(u / (D + 1)); look(V(-0.3, 1.0, lerp(-9.5, -9.0, k)), V(-0.5, 1.0, CZ1 - 1), 36);
  },
  zwischen(u, D) {          // zwei Stimmen
    reset('back'); BDOOR.rotation.y = -1.6; BDL.intensity = 2.5; thingPose(); linaHide(); const k = ease(u / (D + 1)); look(V(0.9, BH - 0.2, lerp(-10.0, -10.3, k)), V(-1.7, 0.3, -13.4), 70);
  },
  lina_nah(u, D) {          // beide riefen ihren Namen
    reset('back'); linaHide(); FILL = 0.35; faceCam(lina, 0.75, -0.15, 0.03, 38); lina.head.rotation.y = Math.sin(TT * 1.2) * 0.35;
  },
  ruft(u, D) {              // „Lina, komm raus. Ich bin's doch.“
    reset('back'); linaHide(); const r = ease((TT - mark('peek')) / 2.0); pose(thing, lerp(TSTOP.x, -1.3, r), 0, lerp(TSTOP.z, -13.55, r), -0.53); thing.chest.rotation.x = 0.38 + r * 0.3;
    thing.head.rotation.x = -0.1; thing.faceMat.map = CF.grin; FILL = 0.25;
    const k = ease(u / (D + 1)); look(V(lerp(-5.0, -4.7, k), 1.1, lerp(-14.4, -14.2, k)), V(-1.7, 1.45, -12.9), 64);
  },
  ende(u, D) {              // Vorne oder hinten?
    reset('back'); BDOOR.rotation.y = -1.6; BDL.intensity = 2.5; LAMP.intensity = 2.5; linaHide(); pose(thing, -1.3, 0, -13.55, -0.53); thing.chest.rotation.x = 0.68; thing.head.rotation.x = -0.1; thing.faceMat.map = CF.grin;
    const k = ease(u / (D + 2)); look(V(lerp(-5.3, -5.6, k), 1.0, lerp(-14.7, -15.0, k)), V(-1.6, 1.35, -12.8), 64);
  },
};

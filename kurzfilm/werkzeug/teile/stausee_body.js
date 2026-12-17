
// ================= Der Stausee: das versunkene Dorf =================
scene.fog = new THREE.FogExp2(0x071a1c, 0.06); scene.background = new THREE.Color(0x071a1c);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  mud: ptex(64, 64, (x, y) => { const v = 52 + n() * 18 + Math.sin(x * 0.2 + Math.sin(y * 0.15) * 3) * 6; return [v * 0.7, v * 0.78, v * 0.6]; }),
  plaster: ptex(32, 32, (x, y) => { const moss = Math.max(0, 1 - y / 12) * (0.5 + n() * 0.5); const v = 118 + n() * 16 - (y > 28 ? 25 : 0); return [v * (0.86 - moss * 0.3), v * (0.9 - moss * 0.05), v * (0.8 - moss * 0.35)]; }),
  roof: ptex(32, 32, (x, y) => { const v = y % 6 === 0 ? 30 : 58 + n() * 14 + ((x + (y / 6 | 0) * 5) % 10 === 0 ? -16 : 0); return [v * 0.55, v * 0.62, v * 0.5]; }),
  plank: ptex(16, 64, (x, y) => { const v = (x % 8 === 0 ? 40 : 82) + n() * 14 + Math.sin(y * 0.5 + x) * 5; return [v * 0.78, v * 0.66, v * 0.5]; }),
  paper: ptex(32, 32, (x, y) => { const st = x % 8 < 1 ? -12 : 0; const v = 0.9 + n() * 0.08 - (y > 22 ? (y - 22) * 0.03 : 0); return [(128 + st) * v, (138 + st) * v, (112 + st) * v]; }),
  stone: ptex(32, 32, (x, y) => { const j = (y % 8 === 0) || ((x + ((y >> 3) % 2) * 8) % 16 === 0); const v = j ? 45 : 92 + n() * 20; return [v * 0.85, v * 0.92, v * 0.86]; }),
  cloth: ptex(32, 32, (x, y) => { const v = 190 + n() * 30 - ((x + y) % 12 < 1 ? 30 : 0); return [v * 0.86, v * 0.9, v * 0.82]; }),
  water: ptex(64, 64, (x, y) => { const v = 14 + n() * 8 + Math.sin(x * 0.3 + y * 0.1) * 3; return [v * 0.7, v * 0.95, v * 1.3]; }),
};
const MAT = { mud: M(RW(TX.mud, 30)), plaster: M(RW(TX.plaster, 2, 1)), roof: M(RW(TX.roof, 3, 2)), plank: M(RW(TX.plank, 4, 1)), paper: M(RW(TX.paper, 3, 1)), stone: M(RW(TX.stone, 3, 3)), dark: M(null, 0x0a0c0c) };
const nameT = ctex(128, 64, (g) => { g.fillStyle = '#e8e2d0'; g.fillRect(0, 0, 128, 64); g.strokeStyle = '#8a7a5a'; g.lineWidth = 3; g.strokeRect(4, 4, 120, 56);
  g.fillStyle = '#2a2420'; g.font = 'italic 600 34px Corm, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Sara', 64, 34); });
nameT.magFilter = THREE.LinearFilter; nameT.minFilter = THREE.LinearMipmapLinearFilter; nameT.generateMipmaps = true; nameT.wrapS = nameT.wrapT = THREE.ClampToEdgeWrapping;

// ================= UNTER WASSER: Dorf =================
const UND = new THREE.Group(); scene.add(UND);
{ const g = new THREE.PlaneGeometry(140, 140, 40, 40); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); const street = Math.abs(x) < 3.2 && y > -50 && y < 20;
    p.setZ(i, street ? -0.02 : Math.sin(x * 0.21) * Math.cos(y * 0.17) * 0.35 + (Math.abs(x) > 30 ? (Math.abs(x) - 30) * 0.25 : 0)); } g.computeVertexNormals();
  const fl = new THREE.Mesh(g, MAT.mud); fl.rotation.x = -Math.PI / 2; UND.add(fl);
  const cob = new THREE.Mesh(new THREE.PlaneGeometry(6, 70), M(RW(TX.stone, 3, 30), 0x7a8a7a)); cob.rotation.x = -Math.PI / 2; cob.position.set(0, 0.01, -15); UND.add(cob); }
function gable(w, d, h, mat, parent) { const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.3, 0); s.lineTo(w / 2 + 0.3, 0); s.lineTo(0, h); s.lineTo(-w / 2 - 0.3, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d + 0.6, bevelEnabled: false }); g.translate(0, 0, -(d + 0.6) / 2); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.4, uv.getY(i) * 0.4);
  const m = new THREE.Mesh(g, mat); parent.add(m); return m; }
function house(x, z, ry, opt = {}) { const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = ry; UND.add(h); const w = opt.w || 6, d = opt.d || 6, H = 3.0;
  box(w, H, d, MAT.plaster, 0, H / 2, 0, h); const r = gable(w, d, 2.2, MAT.roof, h); r.position.y = H;
  // Fenster und Tür zur Straße (lokal +z)
  for (const wx of [-1.6, 1.6]) { box(0.95, 1.0, 0.06, MAT.dark, wx, 1.6, d / 2 + 0.01, h); box(1.1, 0.08, 0.14, MAT.plank, wx, 1.06, d / 2 + 0.05, h); box(0.06, 1.0, 0.08, MAT.plank, wx, 1.6, d / 2 + 0.03, h); }
  box(0.9, 2.0, 0.06, MAT.plank, 0, 1.0, d / 2 + 0.01, h); box(0.7, 1.6, 0.6, MAT.plank, 1.9, 5.0, -1, h).position.set(w * 0.25, H + 1.6, -0.8);
  if (opt.fence) for (let k = -w / 2; k <= w / 2; k += 0.45) { const f = box(0.07, 0.8 + rnd() * 0.15, 0.05, MAT.plank, k, 0.4, d / 2 + 1.4, h); f.rotation.z = (rnd() - 0.5) * 0.25; }
  return h; }
const HOUSES = [[-7, 6, Math.PI / 2], [7, 6, -Math.PI / 2], [-7, -4, Math.PI / 2], [7, -4, -Math.PI / 2], [-7, -14, Math.PI / 2], [-7, -24, Math.PI / 2], [7, -24, -Math.PI / 2], [-7, -34, Math.PI / 2], [7, -34, -Math.PI / 2], [-16, -9, Math.PI / 2], [16, -19, -Math.PI / 2]];
HOUSES.forEach(([x, z, r], i) => house(x, z, r, { fence: i % 2 === 0 }));
// Kirche am Ende der Straße
{ const c = new THREE.Group(); c.position.set(0, 0, -50); UND.add(c); box(8, 6, 14, MAT.stone, 0, 3, -4, c); const r = gable(8, 14, 3.5, MAT.roof, c); r.position.set(0, 6, -4);
  box(3.2, 14, 3.2, MAT.stone, 0, 7, 4, c); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.3, 6, 4), MAT.roof); sp.rotation.y = Math.PI / 4; sp.position.set(0, 17, 4); c.add(sp);
  box(1.4, 2.6, 0.1, MAT.dark, 0, 1.3, 5.62, c); for (const sx of [-1, 1]) box(0.6, 1.8, 0.1, MAT.dark, sx * 1.0, 10, 5.62, c); }
// Brunnen
{ const b = new THREE.Group(); b.position.set(-2.1, 0, -8.5); UND.add(b); const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.8, 0.8, 10, 1, true), M(RW(TX.stone, 2, 1), 0xffffff, { side: THREE.DoubleSide })); ring.position.y = 0.4; b.add(ring);
  box(0.16, 0.16, 0.16, MAT.dark, 0, 0.3, 0, b).scale.set(8, 1, 8); for (const sx of [-1, 1]) box(0.1, 1.9, 0.1, MAT.plank, sx * 0.7, 1.3, 0, b); const rf = gable(1.6, 1.0, 0.6, MAT.roof, b); rf.position.y = 2.2; rf.rotation.y = Math.PI / 2; }
// tote Bäume, Steine, Wasserpflanzen
{ for (const [x, z, s] of [[-11, 0, 1], [11, -10, 1.2], [-12, -19, 0.9], [12, 1, 1.1], [-3.9, 14, 0.8], [4, -29, 1]]) { const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); UND.add(t);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 4, 6), M(T.bark, 0x8a9a8a)); tr.position.y = 2; t.add(tr);
    for (let k = 0; k < 5; k++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 1.6, 5), M(T.bark, 0x8a9a8a)); br.position.set(0, 2.2 + k * 0.4, 0); br.rotation.set(0.9 * (k % 2 ? 1 : -1), k * 1.3, 0.6); br.translateY(0.7); t.add(br); } }
  const weed = []; for (let i = 0; i < 260; i++) { const x = (rnd() - 0.5) * 60, z = 18 - rnd() * 70; if (Math.abs(x) < 3.3) continue; weed.push([x, z, 0.4 + rnd() * 1.3, rnd() * 6]); }
  WEED = scatter(new THREE.ConeGeometry(0.07, 1, 4), M(null, 0x3a5a30), weed, (o, k) => { o.position.set(k[0], k[2] / 2, k[1]); o.scale.set(1, k[2], 1); o.rotation.set(Math.sin(k[3]) * 0.2, k[3], Math.cos(k[3]) * 0.2); }, [0x3a5a30, 0x2a4a2a, 0x4a5a28], UND);
  scatter(new THREE.DodecahedronGeometry(0.4, 0), M(null, 0x5a6458), [...Array(60)].map(() => [(rnd() - 0.5) * 50, 15 - rnd() * 60, 0.3 + rnd() * 0.8]).filter(k => Math.abs(k[0]) > 3.4),
    (o, k) => { o.position.set(k[0], k[2] * 0.15, k[1]); o.scale.setScalar(k[2]); o.rotation.set(k[0], k[1], 0); }, null, UND); }
var WEED;

// ---------- Das erleuchtete Haus (x 4…10, z -17…-11) ----------
const HH = 2.7;
const ROOM = new THREE.Group(); UND.add(ROOM);
{ const wallG = (w, holes = []) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, HH); s.lineTo(-w / 2, HH); s.lineTo(-w / 2, 0);
    for (const [hx, hy, hw, hh] of holes) { const p = new THREE.Path(); p.moveTo(hx - hw / 2, hy); p.lineTo(hx + hw / 2, hy); p.lineTo(hx + hw / 2, hy + hh); p.lineTo(hx - hw / 2, hy + hh); p.lineTo(hx - hw / 2, hy); s.holes.push(p); }
    const g = new THREE.ShapeGeometry(s); const uv = g.attributes.uv, pos = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 1.6, pos.getY(i) / 1.6); return g; };
  const outM = M(RW(TX.plaster, 1, 1), 0xffffff, { side: THREE.DoubleSide }), inM = M(RW(TX.paper, 1, 1), 0xffffff, { side: THREE.DoubleSide });
  const add = (g, x, z, ry) => { const o = new THREE.Mesh(g, outM); o.position.set(x, 0, z); o.rotation.y = ry; ROOM.add(o); const i = new THREE.Mesh(g, inM); i.position.set(x, 0, z); i.rotation.y = ry + Math.PI; i.scale.x = -1; ROOM.add(i);
    o.translateZ(0.06); i.translateZ(0.06); };
  add(wallG(6, [[0.0, 0.9, 1.3, 1.1]]), 4, -14, -Math.PI / 2);   // Westwand mit Fenster (zur Straße)
  add(wallG(6), 10, -14, Math.PI / 2); add(wallG(6), 7, -17, Math.PI); add(wallG(6, [[-1.2, 0, 0.9, 2.0]]), 7, -11, 0);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), M(RW(TX.plank, 6, 2), 0xb8a888)); fl.rotation.x = -Math.PI / 2; fl.position.set(7, 0.05, -14); ROOM.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), M(RW(TX.plank, 6, 2), 0x8a8070)); ce.rotation.x = Math.PI / 2; ce.position.set(7, HH, -14); ROOM.add(ce);
  const r = gable(6, 6, 2.2, MAT.roof, ROOM); r.position.set(7, HH, -14); r.rotation.y = Math.PI / 2;
  // Fensterrahmen
  const WF = new THREE.Group(); WF.position.set(3.97, 0, -14); ROOM.add(WF); for (const [w, h, y, z] of [[0.12, 1.3, 1.45, -0.65], [0.12, 1.3, 1.45, 0.65], [0.12, 0.1, 0.88, 0], [0.12, 0.1, 2.02, 0]]) box(0.16, h, w === 0.12 && h > 0.5 ? 0.1 : 1.4, MAT.plank, 0, y, z, WF);
  // Tisch, Tischtuch, Stühle
  box(1.0, 0.06, 3.3, MAT.plank, 7.3, 0.78, -14.15, ROOM); box(1.06, 0.02, 3.36, M(TX.cloth), 7.3, 0.815, -14.15, ROOM);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.07, 0.78, 0.07, MAT.plank, 7.3 + sx * 0.42, 0.39, -14.15 + sz * 1.55, ROOM);
  // Schrank, Bild, Uhr ohne Zeiger
  box(1.2, 2.0, 0.5, MAT.plank, 9.6, 1.0, -16.2, ROOM); const pic = box(0.6, 0.45, 0.03, M(null, 0x4a5444), 9.96, 1.7, -12.8, ROOM); pic.rotation.y = Math.PI / 2;
}
function chair(x, z, ry) { const c = new THREE.Group(); c.position.set(x, 0.05, z); c.rotation.y = ry; ROOM.add(c); box(0.42, 0.05, 0.42, MAT.plank, 0, 0.46, 0, c);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 0.46, 0.04, MAT.plank, sx * 0.18, 0.23, sz * 0.18, c); box(0.42, 0.5, 0.04, MAT.plank, 0, 0.74, -0.2, c); return c; }
const SEATZ = [-15.4, -14.9, -14.4, -13.9, -13.4, -12.9];
SEATZ.forEach(z => chair(6.45, z, Math.PI / 2));
const FREE = chair(8.15, -14.15, -Math.PI / 2);
// Gedeck
const TABLEY = 0.83;
for (const z of SEATZ) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.02, 12), M(null, 0xe8e6dc)); pl.position.set(7.0, TABLEY, z); ROOM.add(pl);
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.11, 8), new THREE.MeshLambertMaterial({ color: 0xc8e0e0, transparent: true, opacity: 0.55 })); gl.position.set(7.15, TABLEY + 0.055, z + 0.18); ROOM.add(gl);
  box(0.02, 0.005, 0.16, M(null, 0xa8a8a0), 7.0, TABLEY, z - 0.18, ROOM); }
const PLATE = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.02, 12), M(null, 0xf0eee4)); PLATE.position.set(7.6, TABLEY, -14.15); ROOM.add(PLATE);
const GLASS = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.11, 8), new THREE.MeshLambertMaterial({ color: 0xc8e0e0, transparent: true, opacity: 0.55 })); GLASS.position.set(7.5, TABLEY + 0.055, -14.4); ROOM.add(GLASS);
const CARD = new THREE.Group(); CARD.position.set(7.48, TABLEY + 0.04, -14.15); CARD.rotation.y = -Math.PI / 2; ROOM.add(CARD);
{ const a = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), new THREE.MeshLambertMaterial({ map: nameT, side: THREE.DoubleSide })); a.rotation.x = -0.35; CARD.add(a); }
// Kerze (ruhiges Licht, nur die Flamme bewegt sich)
const CAND = new THREE.Group(); CAND.position.set(7.3, TABLEY, -14.15); ROOM.add(CAND);
{ const c = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), M(null, 0xf0e8d0)); c.position.y = 0.1; CAND.add(c);
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.02, 10), M(null, 0x8a7a50)); CAND.add(h); }
const FLAME = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.07, 6), BASIC(0xffe08a, { fog: false })); FLAME.position.y = 0.24; CAND.add(FLAME);
const FGLOW = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffb860, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); FGLOW.scale.set(0.35, 0.35, 1); FGLOW.position.y = 0.24; CAND.add(FGLOW);
const CANDL = new THREE.PointLight(0xffb060, 4.5, 10, 1.3); CANDL.position.set(7.3, 1.3, -14.15); scene.add(CANDL);
const WGLOW = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffa850, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); WGLOW.scale.set(2.6, 2.0, 1); WGLOW.position.set(3.85, 1.45, -14); UND.add(WGLOW);

// ================= OBEN: der See bei Nacht =================
const SURF = new THREE.Group(); SURF.position.set(300, 0, 0); scene.add(SURF);
const WATG = new THREE.PlaneGeometry(160, 160, 48, 48);
const WAT = new THREE.Mesh(WATG, new THREE.MeshPhongMaterial({ color: 0x0c1620, specular: 0x6a7a90, shininess: 40, flatShading: true, map: RW(TX.water, 20) })); WAT.rotation.x = -Math.PI / 2; SURF.add(WAT);
function waves() { const p = WATG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * 0.5 + TT * 0.9) * 0.06 + Math.cos(y * 0.4 - TT * 0.7) * 0.06); } p.needsUpdate = true; WATG.computeVertexNormals(); }
{ const skyT = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#02040a'); gr.addColorStop(0.55, '#0e1828'); gr.addColorStop(1, '#0a1018'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  skyT.magFilter = skyT.minFilter = THREE.LinearFilter; skyT.wrapS = skyT.wrapT = THREE.ClampToEdgeWrapping;
  SURF.add(new THREE.Mesh(new THREE.SphereGeometry(150, 20, 12), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sp = []; for (let i = 0; i < 600; i++) { const a = rnd() * 6.28, e = 0.15 + rnd() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 140, Math.sin(e) * 140, Math.sin(a) * Math.cos(e) * 140); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); SURF.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d4e8, size: 1.5, sizeAttenuation: false, fog: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(5, 20), BASIC(0xeef0f4, { fog: false })); moon.position.set(-50, 45, -100); moon.lookAt(0, 0, 0); SURF.add(moon);
  const mg = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x8aa0c0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); mg.scale.set(30, 30, 1); mg.position.copy(moon.position); SURF.add(mg);
  // Ufer, Hügel, Wald
  const hills = []; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; hills.push([Math.cos(a) * 90, Math.sin(a) * 90, 14 + rnd() * 18]); }
  scatter(new THREE.ConeGeometry(1, 1, 6), M(null, 0x0c1410), hills, (o, k) => { o.position.set(k[0], k[2] * 0.4 - 2, k[1]); o.scale.set(k[2] * 1.6, k[2], k[2] * 1.6); }, null, SURF);
  const tr = []; for (let i = 0; i < 220; i++) { const a = rnd() * Math.PI * 2, r = 62 + rnd() * 18; tr.push([Math.cos(a) * r, Math.sin(a) * r, 4 + rnd() * 5]); }
  scatter(new THREE.ConeGeometry(1, 1, 6), M(null, 0x101a14), tr, (o, k) => { o.position.set(k[0], k[2] * 0.5, k[1]); o.scale.set(k[2] * 0.3, k[2], k[2] * 0.3); }, null, SURF);
  // Kirchturmspitze ragt aus dem Wasser
  const ch = new THREE.Group(); ch.position.set(18, 0, -34); SURF.add(ch); box(3.2, 3, 3.2, MAT.stone, 0, 0.5, 0, ch); const sp2 = new THREE.Mesh(new THREE.ConeGeometry(2.3, 6, 4), MAT.roof); sp2.rotation.y = Math.PI / 4; sp2.position.y = 5; ch.add(sp2);
  for (const sx of [-1, 1]) box(0.6, 1.6, 0.1, MAT.dark, sx * 0.9, 0.8, 1.62, ch); box(0.08, 1.2, 0.08, M(null, 0x6a6a60), 0, 8.4, 0, ch); box(0.6, 0.08, 0.08, M(null, 0x6a6a60), 0, 8.6, 0, ch); }
// Boot
const BOAT = new THREE.Group(); SURF.add(BOAT);
{ const hm = M(RW(TX.plank, 1, 3), 0xa09078); const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 4.2, 10, 1, true, Math.PI / 2, Math.PI), M(RW(TX.plank, 2, 3), 0x9a8a70, { side: THREE.DoubleSide }));
  hull.rotation.x = Math.PI / 2; hull.rotation.y = 0; hull.scale.set(1, 1, 0.55); hull.position.y = 0.25; hull.rotation.z = Math.PI; BOAT.add(hull);
  for (const sz of [-2.1, 2.1]) { const cap = new THREE.Mesh(new THREE.CircleGeometry(0.85, 10, 0, Math.PI), hm); cap.scale.y = 0.55; cap.rotation.z = Math.PI; cap.position.set(0, 0.25, sz); cap.rotation.y = sz > 0 ? 0 : Math.PI; BOAT.add(cap); }
  for (const z of [-1.0, 0.6]) box(1.6, 0.06, 0.3, hm, 0, 0.12, z, BOAT); box(0.1, 0.1, 4.2, hm, -0.82, 0.26, 0, BOAT); box(0.1, 0.1, 4.2, hm, 0.82, 0.26, 0, BOAT);
  const mot = box(0.3, 0.5, 0.3, M(null, 0x2a2a2a), 0, 0.4, 2.3, BOAT);
  box(0.25, 0.4, 0.6, M(null, 0x8a8a8a), 0.5, 0.0, -1.6, BOAT); // Tauchflasche
  const lan = new THREE.Group(); lan.position.set(-0.5, 0.18, -1.0); BOAT.add(lan); box(0.14, 0.22, 0.14, M(null, 0x2a2a20), 0, 0.11, 0, lan); box(0.1, 0.14, 0.1, BASIC(0xffd890), 0, 0.12, 0, lan);
  const lg = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffb860, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false })); lg.scale.set(0.6, 0.6, 1); lg.position.y = 0.12; lan.add(lg); }
const LANL = new THREE.PointLight(0xffc070, 3, 9, 1.3); LANL.position.set(300 - 0.5, 0.6, -1.0); scene.add(LANL);

// ================= Figuren =================
const DIVE = 0x14181d;
function diver(o = {}) { const p = person({ face: o.face, top: DIVE, pants: DIVE, skinHex: 0xe2bca2, hairHex: 0x14181d, shoe: DIVE, hoodUp: true });
  const mask = new THREE.Group(); mask.position.set(0, 0.02, 0.105); p.head.add(mask); p.mask = mask;
  box(0.2, 0.09, 0.03, M(null, 0x1a1a1a), 0, 0, 0, mask); p.maskGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.068), new THREE.MeshLambertMaterial({ color: o.dark ? 0x020304 : 0x6a8a9a, transparent: !o.dark, opacity: o.dark ? 1 : 0.35 }));
  p.maskGlass.position.z = 0.017; mask.add(p.maskGlass); const reg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.06, 7), M(null, 0x2a2a2a)); reg.rotation.x = Math.PI / 2; reg.position.set(0, -0.08, 0.12); p.head.add(reg); p.reg = reg;
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.62, 10), M(null, 0xc8b040)); tank.position.set(0, 0.25, -0.2); p.hips.add(tank);
  for (const L of [p.LL, p.RL]) { const fin = box(0.14, 0.015, 0.42, M(null, 0x1a2a3a), 0, -0.49, 0.2, L.sh); }
  const lamp = new THREE.Group(); lamp.position.set(0.0, 0.085, 0.09); p.head.add(lamp); box(0.05, 0.04, 0.05, M(null, 0x2a2a2a), 0, 0, 0, lamp);
  const sl = new THREE.SpotLight(0xe8f4ff, 0, 30, 0.38, 0.55, 1.0); sl.position.set(0, 0, 0.03); lamp.add(sl); const tg = new THREE.Object3D(); tg.position.set(0, -0.3, 5); lamp.add(tg); sl.target = tg;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xd8ecff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); glow.scale.set(0.12, 0.12, 1); glow.position.z = 0.03; lamp.add(glow);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 1.0, 5, 10, 1, true), new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0, 2.6); lamp.add(beam);
  p.lamp = { sl, glow, beam, set(on, close = false) { sl.intensity = on * 45; glow.material.opacity = on * (close ? 0.15 : 0.4); beam.material.opacity = close ? 0 : on * 0.07; } }; return p; }
const beamTex = ctex(8, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(220,240,255,0)'); gr.addColorStop(0.8, 'rgba(220,240,255,0.3)'); gr.addColorStop(1, 'rgba(220,240,255,0.8)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); });
beamTex.magFilter = beamTex.minFilter = THREE.LinearFilter;
const SF = { calm: faceTex({ skin: '#e2bca2', hair: '#3a2418', female: true }), fear: faceTex({ skin: '#e2bca2', hair: '#3a2418', female: true, fear: 0.8 }) };
const sara = diver({ face: SF.calm });
const fake = diver({ face: SF.calm, dark: true });           // der Taucher, der neben dem Boot winkt
const tom = person({ face: faceTex({ skin: '#d8a888', hair: '#4a3020' }), top: 0x3a4630, pants: 0x2a2e3a, skinHex: 0xd8a888, hairHex: 0x4a3020, cap: 0x2a2a2a });
// Die Sechs am Tisch + das Dorf: graue Haut, weiße Augen
function whiteEyes(t) { const g = t.userData.g; for (const sx of [-1, 1]) { g.fillStyle = '#dfe6e0'; g.beginPath(); g.ellipse(64 + sx * 19, 70, 8, 5.5, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(120,140,130,0.5)'; g.beginPath(); g.arc(64 + sx * 19, 70, 2.2, 0, 7); g.fill(); } t.needsUpdate = true; return t; }
const DCOL = [[0x2a2a30, 0x2a2a2a, '#3a3430', false], [0x5a3a3a, 0x3a3030, '#8a8a84', true], [0x3a4a5a, 0x2a2e3a, '#2a2420', true], [0x4a4434, 0x2a2a24, '#5a5a54', false], [0x3a3a3a, 0x24242a, '#bcbcb4', true], [0x5a4a3a, 0x3a3226, '#3a2a1a', false]];
const DROWNED = DCOL.map(([top, pants, hair, fem]) => { const o = { skin: '#8e978e', hair, female: fem }; const calm = whiteEyes(faceTex(o)), smile = whiteEyes(faceTex({ ...o, smile: 0.75, creepy: true }));
  const p = person({ face: calm, top, pants, skinHex: 0x8e978e, hairHex: parseInt(hair.slice(1), 16), shoe: 0x1a1a1a, bun: fem, longHair: false }); p.F = { calm, smile }; return p; });
const VILLAGE = [...Array(12)].map((_, i) => { const c = DCOL[i % 6]; const o = { skin: '#8a938a', hair: c[2], female: c[3] }; const f = whiteEyes(faceTex({ ...o, smile: 0.6, creepy: true }));
  return person({ face: f, top: c[0], pants: c[1], skinHex: 0x8a938a, hairHex: parseInt(c[2].slice(1), 16), shoe: 0x1a1a1a, bun: c[3] }); });
const VPOS = VILLAGE.map((_, i) => [3.1 - (i % 4) * 0.85 - (i >> 2) * 0.35, -15.6 + (i % 4) * 0.95 + (i >> 2) * 0.4 + ((i >> 2) % 2) * 0.3, (i >> 2)]);
box(0.05, 0.14, 0.04, M(null, 0x1a1a1a), 0, -0.34, 0.03, tom.R.el);
const ALLP = [sara, fake, tom, ...DROWNED, ...VILLAGE]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ---------- Teilchen und Luftblasen ----------
const SNOW_N = 600; const snowG = new THREE.BufferGeometry(); const snowP = new Float32Array(SNOW_N * 3); snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3));
const SNOW = new THREE.Points(snowG, new THREE.PointsMaterial({ color: 0xb8d8d0, size: 2, sizeAttenuation: false, transparent: true, opacity: 0.5 })); SNOW.frustumCulled = false; scene.add(SNOW);
const SEEDS = [...Array(SNOW_N)].map(() => [rnd(), rnd(), rnd(), rnd()]);
function snow(c) { const R = 6; const wr = (v, o) => ((v - o) % (2 * R) + 2 * R) % (2 * R) - R + o;
  for (let i = 0; i < SNOW_N; i++) { const s = SEEDS[i]; snowP[i * 3] = wr(s[0] * 2 * R + Math.sin(TT * 0.3 + s[3] * 6) * 0.2, c.x); snowP[i * 3 + 1] = wr(s[1] * 2 * R - TT * 0.05, c.y); snowP[i * 3 + 2] = wr(s[2] * 2 * R + TT * 0.04, c.z); }
  snowG.attributes.position.needsUpdate = true; }
const BUB = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial({ color: 0xd8f4ff, transparent: true, opacity: 0.55 }), 40); BUB.frustumCulled = false; scene.add(BUB);
const _m = new THREE.Matrix4();
function bubbles(p) { if (!p) { BUB.count = 0; return; } const m = W2(p.reg, 0, 0, 0.04); let k = 0;
  for (let i = 0; i < 40; i++) { const ph = (TT * 0.55 + i * 0.137) % 1; if ((Math.floor(TT * 0.55 + i * 0.137) + i) % 3 === 0) continue; const s = 0.008 + (i % 5) * 0.004;
    _m.makeScale(s, s, s).setPosition(m.x + Math.sin(i * 7.1 + ph * 6) * 0.08 * ph * 3, m.y + ph * 2.4, m.z + Math.cos(i * 3.3 + ph * 5) * 0.08 * ph * 3); BUB.setMatrixAt(k++, _m); }
  BUB.count = k; BUB.instanceMatrix.needsUpdate = true; }

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x3a6a70, 0x0a0a08, 0.35); scene.add(hemi);
const sunL = new THREE.DirectionalLight(0x6a9aa0, 0.35); sunL.position.set(10, 40, 10); scene.add(sunL);
const moonL = new THREE.DirectionalLight(0x9aaad0, 0); moonL.position.set(250, 45, -100); moonL.target.position.set(300, 0, 0); scene.add(moonL, moonL.target);
const fill = new THREE.PointLight(0xd0e0e0, 0, 5, 1.3); scene.add(fill);
let FILL = 0.35, ENV = 'under';
function look(p, t, fov = 50, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 4 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } if (SNOW.visible) snow(p); }
function env(o) { ENV = o; const up = o === 'surf', room = o === 'room';
  SURF.visible = up; LANL.intensity = up ? 3 : 0; moonL.intensity = up ? 2.6 : 0; UND.visible = !up; SNOW.visible = !up; sunL.intensity = up ? 0 : room ? 0.2 : 0.8;
  hemi.intensity = up ? 1.1 : room ? 0.3 : 1.4; hemi.color.setHex(up ? 0x6a7aa0 : 0x3a6a70); CANDL.intensity = up ? 0 : 4.5;
  const fc = up ? 0x0a1220 : room ? 0x071a1c : 0x0c2628; scene.fog.color.setHex(fc); scene.background.setHex(fc); scene.fog.density = up ? 0.012 : room ? 0.07 : 0.042; if (up) waves(); }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.6, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
function pose(p, x, y, z, ry = 0) { resetP(p); p.root.position.set(x, y, z); p.root.rotation.set(0, ry, 0); p.root.visible = true; return p; }
// Schwimmen: Körper waagerecht in Blickrichtung
function swim(p, x, y, z, ry, tilt = 1.35) { pose(p, x, y, z, ry); p.root.rotation.x = tilt; p.head.rotation.x = -tilt * 0.75; const s = Math.sin(TT * 3.2) * 0.28;
  p.LL.th.rotation.x = s; p.RL.th.rotation.x = -s; p.LL.sh.rotation.x = 0.25 + Math.max(0, s) * 0.6; p.RL.sh.rotation.x = 0.25 + Math.max(0, -s) * 0.6; p.L.sh.rotation.x = 0.1; p.R.sh.rotation.x = 0.1; p.L.sh.rotation.z = -0.15; p.R.sh.rotation.z = 0.15; return p; }
function hover(p, x, y, z, ry) { pose(p, x, y + Math.sin(TT * 0.8) * 0.03, z, ry); p.root.rotation.x = 0.25; const s = Math.sin(TT * 2) * 0.12; p.LL.th.rotation.x = s; p.RL.th.rotation.x = -s; p.LL.sh.rotation.x = 0.3; p.RL.sh.rotation.x = 0.3;
  p.L.sh.rotation.x = -0.4; p.R.sh.rotation.x = -0.4; p.L.sh.rotation.z = -0.5; p.R.sh.rotation.z = 0.5; p.L.el.rotation.x = -0.5; p.R.el.rotation.x = -0.5; return p; }
function seated() { DROWNED.forEach((p, i) => { pose(p, 6.45, 0.05, SEATZ[i], Math.PI / 2); sitPose(p); p.hips.position.y = 0.52; p.L.sh.rotation.x = -0.9; p.R.sh.rotation.x = -0.9; p.L.el.rotation.x = -0.6; p.R.el.rotation.x = -0.6;
    p.head.rotation.x = 0.15; p.faceMat.map = p.F.calm; }); }
// Köpfe drehen sich zum Fenster (Sara)
function heads(k, smile) { const tgt = V(4.6, 1.3, -14.0); DROWNED.forEach((p, i) => { if (p.stand) return; const h = headW(p); const want = Math.atan2(tgt.x - h.x, tgt.z - h.z); let d = want - Math.PI / 2; d = Math.atan2(Math.sin(d), Math.cos(d));
    const kk = ease((k - i * 0.06) / 0.7); p.head.rotation.y = d * kk; p.head.rotation.x = 0.15 * (1 - kk); p.faceMat.map = smile && kk > 0.95 ? p.F.smile : p.F.calm; }); }
function village(on) { VILLAGE.forEach((p, i) => { if (!on) { p.root.visible = false; return; } const [x, z, row] = VPOS[i]; pose(p, x, 0, z, Math.PI / 2 + (z + 14) * -0.12); p.head.rotation.x = -0.05; p.root.position.y = Math.sin(TT * 0.6 + i) * 0.02; }); }
function reset(o = 'under') { env(o); for (const p of ALLP) p.root.visible = false; for (const p of DROWNED) p.stand = false; sara.lamp.set(0); fake.lamp.set(0); sara.faceMat.map = SF.calm; sara.mask.rotation.x = 0; sara.mask.position.set(0, 0.02, 0.105); FILL = 0.35;
  FREE.position.x = 8.15; bubbles(null); }
window.HUDDRAW = null;

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Köpfe gedreht, weiße Augen, Lächeln
    reset('room'); seated(); heads(1, true); FILL = 0.5; const p = DROWNED[3]; const h = headW(p); const k = ease(u / (D + 0.4)); look(V(lerp(5.2, 5.4, k), 1.35, -13.6), h.clone().add(V(0, -0.05, 0)), 40);
  },
  see_nacht(u, D) {         // der Stausee, die Kirchturmspitze
    reset('surf'); pose(tom, 300, 0.2, 0, Math.PI * 0.8); const k = ease(u / (D + 1)); look(V(300 + 6 + k * 0.8, 1.2, -14), V(318, 4.5, -34), 46);
  },
  dorf_unten(u, D) {        // seit sechzig Jahren: das Dorf unten
    reset(); const k = ease(u / (D + 1)); look(V(lerp(1.5, 1.0, k), lerp(7.5, 7.0, k), 16), V(0, 1.5, -10), 52);
  },
  sara_boot(u, D) {         // Sara war die Erste, die nachts hinuntertauchte
    reset('surf'); pose(sara, 300.3, 0.17, -0.4, -Math.PI / 2); sara.mask.rotation.x = -1.2; sara.mask.position.set(0, 0.1, 0.07); sara.L.sh.rotation.x = -2.6; sara.L.el.rotation.x = -1.2;
    pose(tom, 299.7, 0.17, 0.6, Math.PI * 0.7); FILL = 0.45; faceCam(sara, 1.0, 0.35, 0.05, 40);
  },
  kirche(u, D) {            // das Dorf wurde geflutet
    reset(); const k = ease(u / (D + 1)); look(V(-1.5, 2.0, lerp(-30, -31.5, k)), V(0, 9, -46), 52);
  },
  haus_leer(u, D) {         // alle Bewohner waren weggezogen
    reset(); const k = ease(u / (D + 1)); look(V(lerp(2.2, 1.8, k), 1.6, -1.5), V(-7, 1.4, -4), 50);
  },
  tom_boot(u, D) {          // so stand es in der Chronik
    reset('surf'); pose(tom, 300, 0.17, 0.2, Math.PI * 0.75); tom.head.rotation.x = 0.35; tom.R.sh.rotation.x = -1.2; tom.R.el.rotation.x = -1.0; FILL = 0.4; const k = ease(u / (D + 1)); look(V(300 + lerp(2.6, 2.3, k), 1.5, 2.4), V(300, 1.0, 0), 46);
  },
  abtauchen(u, D) {         // zwanzig Meter tief
    reset(); const y = lerp(8.5, 5.5, ease(u / (D + 0.5))); pose(sara, 0.4, y, 8, Math.PI); sara.root.rotation.x = -0.5; sara.head.rotation.x = 0.5; sara.lamp.set(1); bubbles(sara);
    look(V(1.0, y - 1.6, 6.6), V(0.4, y, 8), 56);
  },
  daecher(u, D) {           // ihre Lampe fand Dächer
    reset(); const z = lerp(6, 3, u / D); swim(sara, 0.2, 5.6, z, Math.PI, 1.45); sara.head.rotation.x = -0.6; sara.head.rotation.y = -0.5; sara.lamp.set(1); bubbles(sara);
    look(V(0.9, 6.4, z + 2.6), V(-5, 3.5, z - 6), 54);
  },
  kirche_lampe(u, D) {      // eine Kirche
    reset(); swim(sara, 0.3, 4.5, -26, Math.PI, 1.45); sara.head.rotation.x = -0.3; sara.lamp.set(1); bubbles(sara); const k = ease(u / (D + 1)); look(V(1.8, 4.2, lerp(-22.5, -23.2, k)), V(0, 8, -46), 52);
  },
  brunnen(u, D) {           // einen Brunnen
    reset(); swim(sara, -1.4, 2.6, -6.4, Math.PI * 1.1, 1.45); sara.head.rotation.x = -0.1; sara.lamp.set(1); bubbles(sara); const k = ease(u / (D + 1)); look(V(0.6, 1.9, lerp(-5.6, -6.0, k)), V(-2.1, 0.6, -8.5), 50);
  },
  sara_strasse(u, D) {      // alles war noch da
    reset(); const z = lerp(0, -4, u / (D + 1)); swim(sara, 0, 2.4, z, Math.PI, 1.4); sara.lamp.set(1); bubbles(sara); look(V(0.4, 3.4, z + 3.4), V(0, 1.6, z - 6), 54);
  },
  tom_funk(u, D) {          // „Sara? Alles okay da unten?“
    reset('surf'); pose(tom, 300, 0.17, 0.2, Math.PI * 0.6); tom.R.sh.rotation.x = -2.4; tom.R.el.rotation.x = -1.6; tom.head.rotation.x = 0.25; FILL = 0.45; faceCam(tom, 0.95, 0.4, 0.05, 40);
  },
  sara_maske(u, D) {        // dann sah sie es
    reset(); hover(sara, 0.5, 1.6, -8, Math.PI - 0.5); sara.head.rotation.y = -0.3; sara.lamp.set(1, true); FILL = 0.6; const h = headW(sara); const k = ease(u / (D + 1)); look(h.clone().add(V(-0.15, 0.06, lerp(-1.25, -1.1, k))), h, 40);
  },
  licht_haus(u, D) {        // in einem der Häuser brannte Licht
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-1.5, -1.2, k), 2.2, lerp(-6.5, -7.3, k)), V(4, 1.5, -14), 48);
  },
  licht_nah(u, D) {         // unter Wasser
    reset(); const k = ease(u / (D + 1)); look(V(lerp(0.6, 1.4, k), 1.6, lerp(-12.2, -12.6, k)), V(4, 1.45, -14), lerp(46, 40, k));
  },
  vor_haus(u, D) {          // bevor du mit Sara in dieses Haus gehst
    reset(); hover(sara, 2.4, 1.0, -13.4, Math.PI / 2 + 0.2); sara.lamp.set(1); bubbles(sara); const k = ease(u / (D + 1)); look(V(lerp(-0.6, -0.2, k), 1.9, lerp(-11.2, -11.6, k)), V(3.6, 1.5, -14), 48);
  },
  fenster_glow(u, D) {      // folg Mystery Lost
    reset(); hover(sara, 2.9, 1.0, -13.7, Math.PI / 2); sara.lamp.set(1); bubbles(sara); const k = ease(u / (D + 1)); look(V(lerp(1.0, 1.7, k), 1.75, lerp(-15.6, -15.3, k)), V(4, 1.45, -14), 44);
  },
  sara_hand(u, D) {         // denn was dort drin wartet …
    reset(); hover(sara, 3.3, 0.95, -14.0, Math.PI / 2); sara.R.sh.rotation.x = -1.6; sara.R.el.rotation.x = -0.2; sara.R.sh.rotation.z = 0.1; sara.lamp.set(1); bubbles(sara); FILL = 0.5;
    const k = ease(u / (D + 1)); look(V(lerp(1.9, 2.1, k), 1.7, lerp(-12.2, -12.4, k)), V(3.7, 1.35, -13.9), 48);
  },
  durchs_fenster(u, D) {    // sie schwamm durch das Fenster
    reset('room'); seated(); const x = lerp(3.2, 4.7, ease(u / (D + 0.3))); swim(sara, x, 1.15, -14.05, Math.PI / 2, 1.35); sara.lamp.set(0.6); bubbles(sara); look(V(2.2, 1.75, -13.2), V(5.5, 1.1, -14.2), 54);
  },
  tisch(u, D) {             // ein Tisch war gedeckt
    reset('room'); seated(); DROWNED.forEach(p => p.root.visible = false); const k = ease(u / (D + 1)); look(V(lerp(5.6, 5.9, k), 1.6, -12.1), V(7.3, 0.8, -14.6), 50);
  },
  teller(u, D) {            // Teller. Gläser.
    reset('room'); FILL = 0.4; const k = ease(u / (D + 1)); look(V(6.6 + k * 0.1, 1.15, lerp(-12.3, -12.7, k)), V(7.05, 0.83, -13.6), 42);
  },
  kerze(u, D) {             // eine Kerze, die unter Wasser brannte
    reset('room'); FILL = 0.2; FLAME.rotation.z = Math.sin(TT * 2.3) * 0.12; const c = V(7.3, TABLEY + 0.2, -14.15); const k = ease(u / (D + 1)); look(c.clone().add(V(-0.55 + k * 0.1, 0.08, 0.35)), c, 40);
  },
  sechs(u, D) {             // am Tisch saßen sechs Menschen
    reset('room'); seated(); hover(sara, 4.8, 0.85, -14.05, Math.PI / 2); sara.lamp.set(0.6); bubbles(sara); const k = ease(u / (D + 1)); look(V(lerp(4.9, 5.2, k), 1.75, -14.7), V(7.4, 0.9, -14.0), 54);
  },
  ruecken(u, D) {           // mit dem Rücken zu ihr
    reset('room'); seated(); const k = ease(u / (D + 1)); look(V(lerp(5.2, 5.45, k), 1.2, -13.3), V(6.45, 1.25, -14.4), 46);
  },
  sara_starr(u, D) {        // ganz still
    reset('room'); seated(); hover(sara, 4.8, 0.85, -14.05, Math.PI / 2); sara.head.rotation.x = 0.1; sara.faceMat.map = SF.fear; sara.lamp.set(0.6, true); FILL = 0.55; const h = headW(sara); const k = ease(u / (D + 1)); look(h.clone().add(V(lerp(1.2, 1.05, k), 0.05, 0.4)), h, 40);
  },
  tom_blick(u, D) {         // „Warum winkst du mir?“
    reset('surf'); pose(tom, 300, 0.17, 0.2, -Math.PI / 2 - 0.3); tom.head.rotation.y = 0.2; FILL = 0.45; faceCam(tom, 0.95, 0.35, 0.05, 40);
  },
  winker(u, D) {            // „Du bist doch direkt hier neben dem Boot.“
    reset('surf'); pose(tom, 300, 0.17, 0.2, -Math.PI / 2 - 0.3); pose(fake, 296.2, -0.95, -0.9, Math.PI / 2 - 0.25); fake.L.sh.rotation.x = -2.9; fake.L.sh.rotation.z = -0.3 + Math.sin(TT * 4) * 0.35; fake.L.el.rotation.x = -0.3;
    const k = ease(u / (D + 1)); look(V(300.4, 1.75, lerp(0.9, 0.7, k)), V(296.2, 0.15, -0.9), 42);
  },
  sara_unten(u, D) {        // aber Sara war nicht oben
    reset('room'); seated(); hover(sara, 4.8, 0.85, -14.05, Math.PI / 2); sara.faceMat.map = SF.fear; sara.lamp.set(0.6, true); FILL = 0.5; const h = headW(sara); const k = ease(u / (D + 1)); look(h.clone().add(V(lerp(1.3, 1.5, k), 0.25, -0.6)), h, 44);
  },
  tiefe(u, D) {             // sie war zwanzig Meter tief
    reset(); const k = ease(u / (D + 1)); look(V(5 - k * 0.3, lerp(9, 11, k), -7), V(6, 0, -14), 56);
  },
  winker_nah(u, D) {        // wer winkte Tom da zu?
    reset('surf'); pose(fake, 296.2, -0.95, -0.9, Math.PI / 2 - 0.25); fake.L.sh.rotation.x = -2.9; fake.L.sh.rotation.z = -0.3 + Math.sin(TT * 4) * 0.35; fake.L.el.rotation.x = -0.3; FILL = 0.35;
    const k = ease(u / (D + 1)); faceCam(fake, lerp(1.3, 0.95, k), 0.2, 0.08, 40);
  },
  stuhl(u, D) {             // ein Stuhl war frei
    reset('room'); seated(); const k = ease(u / (D + 1)); look(V(lerp(5.5, 5.7, k), 1.9, -12.3), V(8.15, 0.6, -14.15), 48);
  },
  teller_leer(u, D) {       // davor ein Teller
    reset('room'); seated(); FILL = 0.4; const k = ease(u / (D + 1)); look(V(7.0, 1.25, lerp(-13.4, -13.6, k)), V(7.62, TABLEY, -14.15), 42);
  },
  schild(u, D) {            // und ein Namensschild
    reset('room'); seated(); FILL = 0.5; const c = W2(CARD, 0, 0, 0); const k = ease(u / (D + 1)); look(c.clone().add(V(-0.75 + k * 0.15, 0.3, 0.25)), c, 40);
  },
  schild_nah(u, D) {        // darauf stand: Sara
    reset('room'); seated(); FILL = 0.25; const c = W2(CARD, 0, 0, 0); const k = ease(u / (D + 0.5)); look(c.clone().add(V(-0.14, 0.2, lerp(0.45, 0.36, k))), c, 36);
  },
  koepfe(u, D) {            // die sechs drehten langsam die Köpfe
    reset('room'); seated(); heads((TT - mark('turn')) / 3.0, false); FILL = 0.35; look(V(4.75, 1.5, -14.0), V(6.6, 1.15, -14.15), 58);
  },
  grau(u, D) {              // ihre Gesichter waren grau
    reset('room'); seated(); heads(1, false); FILL = 0.55; const h = headW(DROWNED[2]); const k = ease(u / (D + 1)); look(V(lerp(5.2, 5.35, k), h.y + 0.02, h.z + 0.25), h, 40);
  },
  augen(u, D) {             // ihre Augen weiß
    reset('room'); seated(); heads(1, false); FILL = 0.6; const h = headW(DROWNED[4]); const k = ease(u / (D + 1)); look(V(h.x - lerp(0.85, 0.72, k), h.y + 0.02, h.z + 0.08), h.clone().add(V(0, 0.01, 0)), 36);
  },
  laecheln(u, D) {          // und sie lächelten
    reset('room'); seated(); heads(1, true); FILL = 0.5; const k = ease(u / (D + 1)); look(V(lerp(4.6, 4.9, k), 1.45, -14.0), V(6.5, 1.3, -14.15), 50);
  },
  steht(u, D) {             // „Setz dich. Wir haben so lange gewartet.“
    reset('room'); seated(); heads(1, true); const w = DROWNED[2]; w.stand = true; const r = ease((TT - mark('steht')) / 1.6); resetP(w); w.root.position.set(6.45 - r * 0.25, 0.05, SEATZ[2]); w.root.rotation.y = Math.PI / 2 + r * Math.PI * 0.7;
    if (r < 1) { sitPose(w); w.hips.position.y = lerp(0.52, 0.92, r); w.LL.th.rotation.x = -1.5 * (1 - r); w.RL.th.rotation.x = -1.5 * (1 - r); w.LL.sh.rotation.x = 1.45 * (1 - r); w.RL.sh.rotation.x = 1.45 * (1 - r); }
    w.faceMat.map = w.F.smile; w.R.sh.rotation.x = -1.3 * r; w.R.sh.rotation.z = 0.6 * r;
    const cr = ease((TT - mark('stuhl')) / 1.2); FREE.position.x = 8.15 + cr * 0.4;
    look(V(5.2, 1.6, -12.5), V(6.6, 1.35, -14.5), 54);
  },
  fliehen(u, D) {           // Sara wollte zum Fenster
    reset('room'); seated(); heads(1, true); const x = lerp(4.8, 4.35, ease(u / (D + 0.3))); swim(sara, x, 1.15, -14.05, -Math.PI / 2, 1.3); sara.lamp.set(1); bubbles(sara); FILL = 0.4;
    look(V(6.3, 1.6, -13.4), V(4.0, 1.4, -14.0), 50);
  },
  dorf_schaut(u, D) {       // stand das ganze Dorf
    reset(); village(true); const k = ease(u / (D + 1)); look(V(lerp(4.7, 4.85, k), 1.5, -14.0), V(1.0, 1.2, -14.0), 56);
  },
  gesichter(u, D) {         // und sah zu ihr herein
    reset(); village(true); FILL = 0.45; const h = headW(VILLAGE[1]); const k = ease(u / (D + 1)); look(V(h.x + lerp(0.8, 0.62, k), h.y, h.z + 0.05), h, 40);
  },
  tom_zieht(u, D) {         // „Da bist du ja. Komm, ich zieh dich ins Boot.“
    reset('surf'); pose(tom, 299.45, 0.17, 0.0, -Math.PI / 2); tom.chest.rotation.x = 0.7; tom.R.sh.rotation.x = -1.4; tom.L.sh.rotation.x = -1.4; tom.head.rotation.x = 0.3; sitPose(tom); tom.hips.position.y = 0.55;
    const r = ease((TT - mark('zieh')) / 2.2); pose(fake, 298.6, lerp(-1.0, -0.6, r), 0.0, Math.PI / 2); fake.R.sh.rotation.x = -2.6; fake.L.sh.rotation.x = -2.6; FILL = 0.4;
    look(V(301.4, 1.3, 2.2), V(298.9, 0.3, 0), 48);
  },
  ende(u, D) {              // wer sitzt jetzt unten am Tisch?
    reset('room'); seated(); DROWNED.forEach(p => { p.faceMat.map = p.F.smile; }); pose(sara, 8.15, 0.05, -14.15, -Math.PI / 2); sitPose(sara); sara.hips.position.y = 0.52; sara.head.rotation.x = 0.35; sara.L.sh.rotation.x = -0.8; sara.R.sh.rotation.x = -0.8;
    sara.lamp.set(0); FREE.position.x = 8.15; const k = ease(u / (D + 2)); look(V(lerp(4.6, 4.9, k), 1.9, lerp(-13.3, -13.5, k)), V(7.6, 0.9, -14.15), 56);
  },
};

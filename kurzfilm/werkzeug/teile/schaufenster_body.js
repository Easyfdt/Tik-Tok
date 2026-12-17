// ================= Das Schaufenster: nächtliche Stadtstraße, altes Kaufhaus =================
scene.fog = new THREE.FogExp2(0x0a0e18, 0.03); scene.background = new THREE.Color(0x0a0e18);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;
const glow = (c, s, op, parent, fog = true) => { const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog })); g.scale.set(s, s, 1); parent.add(g); return g; };
const textT = (w, h, draw) => { const t = ctex(w, h, draw); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

// ---------- Texturen ----------
const TX = {
  stone: ptex(32, 32, (x, y) => { const j = (y % 8 === 0) || ((x + ((y >> 3) % 2) * 8) % 16 === 0); const v = j ? 70 : 128 + n() * 18 - (y > 26 ? 18 : 0); return [v * 0.92, v * 0.88, v * 0.8]; }),
  plaster: ptex(32, 32, (x, y) => { const v = 120 + n() * 16 - (y > 27 ? 22 : 0); return [v * 0.9, v * 0.86, v * 0.8]; }),
  curb: ptex(32, 8, (x, y) => { const v = (x % 16 === 0 ? 70 : 140) + n() * 16; return [v, v, v * 0.96]; }),
  board: ptex(16, 64, (x, y) => { const v = (x % 8 === 0 ? 38 : 78) + n() * 12; return [v * 0.8, v * 0.66, v * 0.5]; }),
  velvet: ptex(32, 32, (x, y) => { const v = 60 + Math.sin(x * 0.8) * 14 + n() * 8; return [v * 0.8, v * 0.34, v * 0.36]; }),
};
const MAT = { stone: M(RW(TX.stone, 6, 3)), dark: M(null, 0x0a0b0e), metal: M(null, 0x2a2c30), board: M(RW(TX.board, 3, 1)) };
const ROAD = new THREE.MeshPhongMaterial({ map: RW(T.asphalt, 12, 3), color: 0x8a8a90, specular: 0x5a5a60, shininess: 30, flatShading: true });

// ================= Straße =================
const CITY = new THREE.Group(); scene.add(CITY);
{ const r = new THREE.Mesh(new THREE.PlaneGeometry(200, 10), ROAD); r.rotation.x = -Math.PI / 2; r.position.set(0, 0, 9); CITY.add(r);
  for (const z of [2, 16]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(200, 4), M(RW(T.pave, 100, 2), 0x9a9690)); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.12, z); CITY.add(s);
    const c = box(200, 0.12, 0.2, M(RW(TX.curb, 60, 1)), 0, 0.06, z === 2 ? 4.0 : 14.0, CITY); }
  for (let x = -96; x < 100; x += 6) box(2.6, 0.01, 0.14, M(null, 0xb8b4a0), x, 0.005, 9, CITY);
  for (const x of [-9, 13, 31]) { const mh = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.02, 10), MAT.metal); mh.position.set(x, 0.01, 7.5); CITY.add(mh); }
  // Poller, Mülleimer, Bank, Zeitung
  for (const x of [-11, -9.5, 7.5, 12.5, 14]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.8, 6), MAT.metal); b.position.set(x, 0.52, 3.7); CITY.add(b); }
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.75, 8), M(null, 0x2a3a2e)); bin.position.set(-4.6, 0.5, 3.5); CITY.add(bin);
  const bench = new THREE.Group(); bench.position.set(-9.5, 0.12, 0.8); CITY.add(bench); box(1.8, 0.06, 0.45, M(RW(TX.board, 3, 1)), 0, 0.45, 0, bench); box(1.8, 0.4, 0.06, M(RW(TX.board, 3, 1)), 0, 0.75, -0.22, bench);
  for (const sx of [-0.8, 0.8]) box(0.06, 0.45, 0.45, MAT.metal, sx, 0.22, 0, bench);
  const paper = box(0.35, 0.01, 0.28, M(null, 0xb8b4a8), 2.6, 0.13, 2.9, CITY); paper.rotation.y = 0.5;
  const leaves = []; for (let i = 0; i < 90; i++) leaves.push([(rnd() - 0.5) * 60, 0.5 + rnd() * 3.4, rnd() * 6]);
  scatter(new THREE.PlaneGeometry(0.12, 0.08), M(null, 0x5a4a30, { side: THREE.DoubleSide }), leaves, (o, k) => { o.position.set(k[0], 0.125, k[1]); o.rotation.set(-Math.PI / 2, 0, k[2]); }, [0x5a4a30, 0x6a5a38, 0x4a3a28], CITY); }

// ---------- Laternen ----------
const LAMPS = [];
function laterne(x, z, side, light) { const g = new THREE.Group(); g.position.set(x, 0.12, z); CITY.add(g); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 4.8, 6), MAT.metal); pole.position.y = 2.4; g.add(pole);
  box(0.06, 0.06, 1.1, MAT.metal, 0, 4.75, side * 0.5, g); box(0.4, 0.12, 0.25, MAT.metal, 0, 4.7, side * 1.0, g); box(0.3, 0.03, 0.18, BASIC(0xffd8a0), 0, 4.63, side * 1.0, g);
  const gl = glow(0xffb060, 1.6, 0.55, g); gl.position.set(0, 4.55, side * 1.0);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(3.2, 16), new THREE.MeshBasicMaterial({ map: softT, color: 0x6a4a28, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.02, side * 1.6); g.add(pool);
  if (light) { const L = new THREE.PointLight(0xffb870, 28, 20, 1.4); L.position.set(x, 4.4, z + side * 1.0); scene.add(L); LAMPS.push(L); } }
laterne(-8, 3.6, 1, true); laterne(10, 3.6, 1, true); laterne(1, 14.4, -1, true); laterne(-26, 3.6, 1, false); laterne(28, 3.6, 1, false); laterne(-17, 14.4, -1, false); laterne(19, 14.4, -1, false); laterne(-44, 3.6, 1, false); laterne(37, 14.4, -1, false);

// ================= Häuser und Läden =================
const SHOPWIN = [];      // Schaufenster der anderen Läden: Rückwand leuchtet am Ende, Puppe im Mantel
const facades = ['#7a6e62', '#6a7068', '#82786a', '#5e646a', '#7a6a5e', '#6e665e'];
function building(x, w, h, side, k) { const g = new THREE.Group(); g.position.set(x, 0.12, side > 0 ? 0 : 18); g.rotation.y = side > 0 ? 0 : Math.PI; CITY.add(g);
  const ft = facadeTex(facades[k % facades.length]); box(w, h - 3.4, 6, M(RW(ft, w / 4, (h - 3.4) / 4)), 0, 3.4 + (h - 3.4) / 2, -3, g);
  box(w, 0.25, 0.3, M(null, 0x4a4440), 0, 3.4, 0.1, g);
  // Erdgeschoss mit Schaufenster (Wand mit Loch) und Nische
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, 3.4); s.lineTo(-w / 2, 3.4); s.lineTo(-w / 2, 0);
  const hole = new THREE.Path(); hole.moveTo(-2.2, 0.5); hole.lineTo(1.6, 0.5); hole.lineTo(1.6, 2.8); hole.lineTo(-2.2, 2.8); hole.lineTo(-2.2, 0.5); s.holes.push(hole);
  const sg = new THREE.ShapeGeometry(s); const uv = sg.attributes.uv, pos = sg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 4, pos.getY(i) / 4);
  const fm = new THREE.Mesh(sg, M(RW(TX.plaster, 1, 1), 0xb0a898, { side: THREE.DoubleSide })); g.add(fm);
  box(3.8, 0.5, 0.9, M(null, 0x2a2420), -0.3, 0.25, -0.45, g); box(0.1, 2.3, 0.9, MAT.dark, -2.25, 1.65, -0.45, g); box(0.1, 2.3, 0.9, MAT.dark, 1.65, 1.65, -0.45, g); box(3.9, 0.1, 0.9, MAT.dark, -0.3, 2.85, -0.45, g);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.4), new THREE.MeshBasicMaterial({ color: 0x080808 })); back.position.set(-0.3, 1.7, -0.88); g.add(back);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), new THREE.MeshBasicMaterial({ map: softT, color: 0x8a7a5a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); pool.rotation.x = -Math.PI / 2; pool.position.set(-0.3, 0.015, 1.0); g.add(pool);
  box(1.0, 2.4, 0.1, M(null, 0x1a1814), 2.6, 1.2, -0.04, g); for (const [y] of [[0.5], [2.85]]) box(3.9, 0.08, 0.08, MAT.metal, -0.3, y, 0.02, g);
  const sign = textT(256, 48, (c) => { c.fillStyle = '#1a1816'; c.fillRect(0, 0, 256, 48); c.fillStyle = ['#a89870', '#8a9aa0', '#a08a80'][k % 3]; c.font = '600 28px Corm, Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(['Schneiderei Brandt', 'Mode Keller', 'Hüte & Mäntel', 'Herrenausstatter', 'Textil Vogt', 'Moden Engel', 'Bekleidung Roth'][k % 7], 128, 26); });
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.6), new THREE.MeshLambertMaterial({ map: sign })); sm.position.set(-0.3, 3.05, 0.03); g.add(sm);
  const L = new THREE.Vector3(-0.3, 0.52, -0.5); SHOPWIN.push({ g, back, L, pool }); }
[[-19, 10, 13], [-29, 10, 11], [-39, 10, 14], [19, 10, 12], [29, 10, 15], [39, 10, 11]].forEach(([x, w, h], k) => building(x, w, h, 1, k));
[[-30, 10, 12], [-20, 10, 14], [-10, 10, 11], [0, 10, 13], [10, 10, 12], [20, 10, 14], [30, 10, 11], [40, 10, 13], [-40, 10, 12]].forEach(([x, w, h], k) => building(x, w, h, -1, k + 3));
// Silhouetten weit hinten
scatter(new THREE.BoxGeometry(1, 1, 1), M(null, 0x0e1218), [...Array(14)].map((_, i) => [i < 7 ? -60 - i * 9 : 60 + (i - 7) * 9, 14 + rnd() * 14]), (o, k) => { o.position.set(k[0], k[1] / 2, 9 + (rnd() - 0.5) * 30); o.scale.set(8, k[1], 8); }, null, CITY);

// ================= Das Kaufhaus (x -12…12, Front bei z = 0) =================
const STORE = new THREE.Group(); STORE.position.y = 0.12; CITY.add(STORE);
{ box(24, 9, 6, M(RW(TX.stone, 6, 3), 0xb8b0a0), 0, 3.6 + 4.5, -3, STORE);
  for (let i = 0; i < 6; i++) for (let r = 0; r < 2; r++) { const wx = -10 + i * 4, wy = 5.6 + r * 3.2; box(1.8, 2.2, 0.1, MAT.dark, wx, wy, 0.02, STORE); box(2.1, 0.14, 0.2, M(null, 0x8a8070), wx, wy - 1.15, 0.06, STORE);
    if ((i + r) % 3 === 1) box(1.5, 1.9, 0.05, MAT.board, wx, wy, 0.08, STORE); }
  box(24.4, 0.35, 0.5, M(null, 0x6a6258), 0, 3.6, 0.15, STORE); box(24.6, 0.5, 0.6, M(null, 0x5a544c), 0, 12.85, 0.1, STORE);
  // Schriftzug mit fehlenden Buchstaben
  const st = textT(512, 64, (c) => { c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, 512, 64); c.font = '600 50px Corm, Georgia, serif'; c.textBaseline = 'middle'; const s = 'KAUFHAUS LINDNER'; let x = 22;
    for (let i = 0; i < s.length; i++) { const ch = s[i]; c.fillStyle = (i === 3 || i === 11) ? 'rgba(90,80,60,0.35)' : '#b8a878'; c.fillText(ch, x, 34); x += c.measureText(ch).width + 4; } });
  const sm = new THREE.Mesh(new THREE.PlaneGeometry(12, 1.5), new THREE.MeshLambertMaterial({ map: st, transparent: true })); sm.position.set(0, 4.4, 0.1); STORE.add(sm);
  // Erdgeschoss: Fenster (x -3…3, y 0.45…3.0) und Tür (x 4.2…5.8)
  const s = new THREE.Shape(); s.moveTo(-12, 0); s.lineTo(12, 0); s.lineTo(12, 3.6); s.lineTo(-12, 3.6); s.lineTo(-12, 0);
  for (const [a, b, c2, d] of [[-3, 0.45, 3, 3.0], [4.2, 0, 5.8, 2.6]]) { const p = new THREE.Path(); p.moveTo(a, b); p.lineTo(c2, b); p.lineTo(c2, d); p.lineTo(a, d); p.lineTo(a, b); s.holes.push(p); }
  const sg = new THREE.ShapeGeometry(s); const uv = sg.attributes.uv, pos = sg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 2.4, pos.getY(i) / 2.4);
  STORE.add(new THREE.Mesh(sg, M(RW(TX.stone, 1, 1), 0xa8a090, { side: THREE.DoubleSide })));
  // vernagelte Fläche rechts, Rahmen
  box(4.6, 2.6, 0.08, MAT.board, 9.2, 1.5, 0.06, STORE); box(4.6, 2.6, 0.08, MAT.board, -8.2, 1.5, 0.06, STORE);
  for (const [w, h, x, y] of [[6.3, 0.14, 0, 0.45], [6.3, 0.14, 0, 3.0], [0.14, 2.7, -3.05, 1.72], [0.14, 2.7, 3.05, 1.72], [0.1, 2.5, 0, 1.72]]) box(w, h, 0.16, M(null, 0x3a3228), x, y, 0.04, STORE);
  for (const [w, h, x, y] of [[1.8, 0.12, 5, 2.62], [0.12, 2.6, 4.15, 1.3], [0.12, 2.6, 5.85, 1.3]]) box(w, h, 0.16, M(null, 0x3a3228), x, y, 0.04, STORE);
  // Schaufenster-Nische
  box(6, 0.45, 2.6, M(null, 0x3a3634), 0, 0.225, -1.3, STORE);
  const vel = M(RW(TX.velvet, 4, 1), 0xffffff, { side: THREE.DoubleSide }); plane(6, 2.6, vel, 0, 1.72, -2.6, 0, STORE); plane(2.6, 2.6, vel, -3, 1.72, -1.3, Math.PI / 2, STORE); plane(2.6, 2.6, vel, 3, 1.72, -1.3, -Math.PI / 2, STORE);
  box(6, 0.05, 2.6, M(null, 0x1a1816), 0, 3.0, -1.3, STORE); }
// Glasscheibe mit Staub
const dustT = ctex(128, 64, (g) => { g.clearRect(0, 0, 128, 64); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(200,200,190,${n() * 0.06})`; g.fillRect(n() * 128, 40 + n() * 24, 3, 2); }
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(210,210,200,0.10)'; g.lineWidth = 3; g.beginPath(); g.moveTo(n() * 128, n() * 64); g.lineTo(n() * 128, n() * 64); g.stroke(); } });
dustT.magFilter = dustT.minFilter = THREE.LinearFilter;
const GLASS = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.55), new THREE.MeshPhongMaterial({ color: 0x8090a0, map: dustT, specular: 0x9aa4b8, shininess: 80, transparent: true, opacity: 0.22, depthWrite: false })); GLASS.position.set(0, 1.72, 0.0); STORE.add(GLASS);
// Tür (Angel bei x 4.2), Schild GESCHLOSSEN
const DOOR = new THREE.Group(); DOOR.position.set(4.2, 0, 0.0); STORE.add(DOOR);
{ box(0.08, 2.6, 0.06, M(null, 0x2a2218), 0.04, 1.3, 0, DOOR); box(0.08, 2.6, 0.06, M(null, 0x2a2218), 1.56, 1.3, 0, DOOR); box(1.6, 0.1, 0.06, M(null, 0x2a2218), 0.8, 2.55, 0, DOOR); box(1.6, 0.3, 0.06, M(null, 0x2a2218), 0.8, 0.15, 0, DOOR);
  const dg = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 2.15), new THREE.MeshPhongMaterial({ color: 0x405060, map: dustT, specular: 0x9aa4b8, shininess: 80, transparent: true, opacity: 0.5, depthWrite: false })); dg.position.set(0.8, 1.38, 0); DOOR.add(dg);
  const zt = textT(128, 64, (c) => { c.fillStyle = '#d8d0b8'; c.fillRect(0, 0, 128, 64); c.fillStyle = '#7a1a14'; c.font = '700 20px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('GESCHLOSSEN', 64, 38); c.strokeStyle = '#6a604a'; c.strokeRect(3, 3, 122, 58); });
  const z = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshLambertMaterial({ map: zt })); z.position.set(0.8, 1.55, 0.04); z.rotation.z = 0.05; DOOR.add(z); box(0.05, 0.04, 0.12, MAT.metal, 1.45, 1.1, 0.06, DOOR); }

// ---------- Innen (hinter der Tür, x 3.2…12, z 0…-22) ----------
const INSIDE = new THREE.Group(); INSIDE.position.y = 0.12; CITY.add(INSIDE);
const PANEL = new THREE.MeshBasicMaterial({ color: 0x15171a });
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(9, 22), M(RW(T.tile, 5, 12), 0xc8c4b8)); fl.rotation.x = -Math.PI / 2; fl.position.set(7.6, 0.01, -11); INSIDE.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(9, 22), M(RW(T.ceil, 5, 12))); ce.rotation.x = Math.PI / 2; ce.position.set(7.6, 3.4, -11); INSIDE.add(ce);
  const wm = M(RW(T.kwall, 6, 1), 0xd8d0c0, { side: THREE.DoubleSide }); plane(22, 3.4, wm, 3.2, 1.7, -11, Math.PI / 2, INSIDE); plane(22, 3.4, wm, 12, 1.7, -11, -Math.PI / 2, INSIDE); plane(9, 3.4, wm, 7.6, 1.7, -22, 0, INSIDE);
  for (let z = -2; z > -21; z -= 3) for (const x of [5, 9.5]) box(0.5, 0.05, 1.6, PANEL, x, 3.37, z, INSIDE);
  // Kleiderständer mit hängender Kleidung, Theke
  for (let z = -4; z > -20; z -= 4) for (const x of [7.2, 10.2]) { const r = new THREE.Group(); r.position.set(x, 0, z); INSIDE.add(r); box(0.04, 1.5, 0.04, MAT.metal, 0, 0.75, -0.8, r); box(0.04, 1.5, 0.04, MAT.metal, 0, 0.75, 0.8, r); box(0.03, 0.03, 1.7, MAT.metal, 0, 1.5, 0, r);
    for (let k = 0; k < 7; k++) box(0.42, 0.8, 0.06, M(clothT, [0x5a4a40, 0x3a4458, 0x6a6a66, 0x4a3a3a][(k + z) & 3]), 0, 1.06, -0.7 + k * 0.23, r); }
  box(0.8, 1.0, 3.0, M(RW(TX.board, 1, 2), 0x9a8a70), 11.2, 0.5, -15, INSIDE); }
const INL = [-6, -15].map(z => { const L = new THREE.PointLight(0xe0ecff, 0, 16, 1.2); L.position.set(6.5, 3.0, z); scene.add(L); return L; });
// Licht aus der Tür auf den Gehweg
const DOORGLOW = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.6), new THREE.MeshBasicMaterial({ map: softT, color: 0xa0b4c8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); DOORGLOW.rotation.x = -Math.PI / 2; DOORGLOW.position.set(5.0, 0.13, 1.1); CITY.add(DOORGLOW);
const DARKIN = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.7), new THREE.MeshBasicMaterial({ color: 0x030304 })); DARKIN.position.set(5.0, 1.42, -0.5); CITY.add(DARKIN);
const DISP = new THREE.PointLight(0xc8d4ff, 3.5, 6, 1.3); DISP.position.set(0, 2.85, -0.7); scene.add(DISP);

// ================= Figuren =================
const SKIN_P = '#e2d6c6';
function wrinkles(t, o = {}) { const g = t.userData.g; g.lineCap = 'round';
  g.strokeStyle = 'rgba(70,40,30,0.32)'; g.lineWidth = 1.4; for (const y of [42, 48, 54]) { g.beginPath(); g.moveTo(40, y); g.quadraticCurveTo(64, y - 3, 88, y); g.stroke(); }
  for (const sx of [-1, 1]) { const cx = 64 + sx * 33; for (const d of [-4, 0, 4]) { g.beginPath(); g.moveTo(cx, 70 + d); g.lineTo(cx + sx * 7, 68 + d * 1.6); g.stroke(); }
    g.beginPath(); g.moveTo(64 + sx * 19 - 7, 78); g.quadraticCurveTo(64 + sx * 19, 82, 64 + sx * 19 + 7, 78); g.stroke();
    g.beginPath(); g.moveTo(64 + sx * 9, 92); g.quadraticCurveTo(64 + sx * 19, 104, 64 + sx * 16, 118); g.stroke(); }
  // Narbe über dem linken Auge (vom Betrachter rechts)
  g.strokeStyle = 'rgba(200,140,130,0.95)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(80, 50); g.lineTo(85, 64); g.stroke();
  g.strokeStyle = 'rgba(150,90,80,0.7)'; g.lineWidth = 1; for (const k of [0.25, 0.5, 0.75]) { const x = 80 + 5 * k, y = 50 + 14 * k; g.beginPath(); g.moveTo(x - 3, y + 1); g.lineTo(x + 3, y - 1); g.stroke(); }
  if (o.plastic) { const gr = g.createLinearGradient(30, 30, 90, 140); gr.addColorStop(0, 'rgba(255,255,255,0.12)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,0.06)'); g.fillStyle = gr; g.fillRect(0, 0, FW, FH); }
  t.needsUpdate = true; return t; }
const WF = { calm: wrinkles(faceTex({ skin: '#d6ae96', hair: '#a8a8a2' })), fear: wrinkles(faceTex({ skin: '#d6ae96', hair: '#a8a8a2', fear: 0.85 })) };
const PF = { walter: wrinkles(faceTex({ skin: SKIN_P, hair: '#a8a8a2' }), { plastic: true }), smile: wrinkles(faceTex({ skin: SKIN_P, hair: '#a8a8a2', smile: 1.35 }), { plastic: true }) };
// Schaufensterpuppen-Gesichter: gemalt, glatt
function mqFace(o = {}) { return ctex(FW, FH, (g) => { g.fillStyle = SKIN_P; g.fillRect(0, 0, FW, FH); const gr = g.createRadialGradient(56, 80, 14, 64, 90, 80); gr.addColorStop(0, 'rgba(255,255,255,0.22)'); gr.addColorStop(1, 'rgba(60,40,30,0.32)'); g.fillStyle = gr; g.fillRect(0, 0, FW, FH);
  if (o.hair) { g.fillStyle = o.hair; g.beginPath(); g.moveTo(0, 0); g.lineTo(FW, 0); g.lineTo(FW, 44); for (let x = FW; x >= 0; x -= 8) g.lineTo(x, 32 + Math.abs(x - 64) * 0.15); g.fill(); }
  if (o.blank) return;
  g.strokeStyle = 'rgba(70,50,40,0.75)'; g.lineWidth = 2; g.lineCap = 'round';
  for (const sx of [-1, 1]) { const cx = 64 + sx * 19; g.beginPath(); g.moveTo(cx - 8, 60); g.quadraticCurveTo(cx, 55, cx + 8, 60); g.stroke();
    g.fillStyle = '#efe8dc'; g.beginPath(); g.ellipse(cx, 71, 7, 3.5, 0, 0, 7); g.fill(); g.fillStyle = o.eye || '#4a5a6a'; g.beginPath(); g.arc(cx, 71, 2.6, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,30,25,0.9)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(cx, 71, 7, 3.5, 0, Math.PI, Math.PI * 2); g.stroke(); }
  g.fillStyle = 'rgba(120,80,70,0.25)'; g.fillRect(63, 80, 3, 12);
  g.fillStyle = o.lips || '#b07a74'; g.beginPath(); g.moveTo(55, 112); g.quadraticCurveTo(64, 108, 73, 112); g.quadraticCurveTo(64, 117, 55, 112); g.fill();
  if (o.cheek) { g.fillStyle = 'rgba(200,100,100,0.16)'; g.beginPath(); g.arc(42, 94, 8, 0, 7); g.arc(86, 94, 8, 0, 7); g.fill(); } }); }
function coat(p, col, len = 0.55) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.27, len, 8, 1, true), M(clothT, col, { side: THREE.DoubleSide })); c.scale.z = 0.72; c.position.y = -len / 2 + 0.06; p.hips.add(c);
  const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.1, 8, 1, true), M(clothT, col, { side: THREE.DoubleSide })); col2.position.y = 0.56; col2.scale.z = 0.8; p.hips.add(col2);
  for (const y of [0.42, 0.3, 0.18, 0.06]) box(0.025, 0.025, 0.02, M(null, 0x1a1a1a), 0.02, y, 0.135, p.hips); return c; }
const COAT = 0x6c6c68;
const walter = person({ face: WF.calm, top: COAT, pants: 0x26262a, skinHex: 0xd6ae96, hairHex: 0xa8a8a2, shoe: 0x1a1410 }); coat(walter, COAT);
const mqSkin = 0xe2d6c6;
const QW = person({ face: mqFace({ lips: '#a04a4a', cheek: true, eye: '#3a4a3a' }), top: 0x6a2026, pants: 0x6a2026, skinHex: mqSkin, hairHex: 0x4a2a1a, shoe: 0x2a1a1a, longHair: true }); coat(QW, 0x6a2026, 0.62);
const QM = person({ face: mqFace({ hair: '#2a2420' }), top: 0x2a2e3a, pants: 0x2a2e3a, skinHex: mqSkin, hairHex: 0x2a2420, shoe: 0x1a1a1a });
const QG = person({ face: mqFace({ lips: '#c08080', cheek: true, eye: '#4a6a8a' }), top: 0xc8a030, pants: 0x3a4a6a, skinHex: mqSkin, hairHex: 0xc8a060, shoe: 0x6a2a2a, longHair: true }); coat(QG, 0xc8a030, 0.4); QG.root.scale.setScalar(0.62);
const PF_BLANK = mqFace({ blank: true });
const QC = person({ face: PF_BLANK, top: COAT, pants: 0x26262a, skinHex: mqSkin, hairHex: 0xa8a8a2, shoe: 0x1a1410 }); coat(QC, COAT);
const QS = [QW, QM, QG, QC];
const ENDQ = SHOPWIN.map(() => { const p = person({ face: PF.smile, top: COAT, pants: 0x26262a, skinHex: mqSkin, hairHex: 0xa8a8a2, shoe: 0x1a1410 }); coat(p, COAT); return p; });
const ALLP = [walter, ...QS, ...ENDQ]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x5a6a90, 0x14100c, 0.55); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x8a9ac8, 0.5); moonL.position.set(-30, 40, 40); scene.add(moonL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 5, 1.3); scene.add(fill);
let FILL = 0.35;
function look(p, t, fov = 50, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 4 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.6, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
function pose(p, x, y, z, ry = 0) { resetP(p); p.root.position.set(x, y, z); p.root.rotation.set(0, ry, 0); p.root.visible = true; return p; }
// Zustand des Kaufhauses
function store(o = {}) { const on = !!o.light; INL.forEach(L => L.intensity = on ? 14 : 0); PANEL.color.setHex(on ? 0xf4f8ff : 0x15171a); DOORGLOW.material.opacity = on ? 0.5 : 0; INSIDE.visible = on; DARKIN.visible = !on;
  DISP.intensity = o.disp ?? (on ? 6 : 3.5); DISP.color.setHex(on ? 0xe8eeff : 0xc8d4ff); DOOR.rotation.y = o.open ? 1.35 : 0; }
function endWindows(on) { SHOPWIN.forEach((w, i) => { w.back.material.color.setHex(on ? [0xd8c49a, 0xc8d0d4, 0xd0b890][i % 3] : 0x080808); w.pool.material.opacity = on ? 0.6 : 0; const p = ENDQ[i]; if (!on) { p.root.visible = false; return; }
  const L = W2(w.g, w.L.x, w.L.y, w.L.z); const front = w.g.rotation.y === 0 ? 0 : Math.PI; pose(p, L.x, L.y, L.z, front); p.L.sh.rotation.z = -0.12; p.R.sh.rotation.z = 0.12; p.head.rotation.x = 0.05; }); }
// Puppen im Fenster: stage 0 = drei weit hinten … 4 = ganz an der Scheibe
const STZ = [-1.9, -1.9, -1.35, -0.85, -0.4];
function puppen(stage, face4 = 'blank', o = {}) { const z = STZ[stage]; const y = 0.57;
  pose(QW, -1.45, y, z, 0); pose(QM, -0.5, y, z, 0); pose(QG, 0.42, y, z, 0); QG.root.scale.setScalar(0.62);
  QW.R.sh.rotation.z = 0.48; QW.L.sh.rotation.z = -0.08; QM.L.sh.rotation.z = -0.48; QM.R.sh.rotation.z = 0.72; QG.L.sh.rotation.z = -0.62; QG.R.sh.rotation.z = 0.1;
  QW.head.rotation.y = -0.08; QM.head.rotation.y = 0.05; QG.head.rotation.x = -0.12;
  if (stage >= 1) { pose(QC, 1.4, y, z + 0.1, -0.06); QC.L.sh.rotation.z = -0.08; QC.R.sh.rotation.z = 0.08; QC.faceMat.map = face4 === 'smile' ? PF.smile : face4 === 'walter' ? PF.walter : PF_BLANK; } else QC.root.visible = false;
  if (o.girlGone) QG.root.visible = false;
  if (o.lookAt) for (const p of QS) { if (!p.root.visible) continue; const h = headW(p); p.head.rotation.y = clamp(Math.atan2(o.lookAt.x - h.x, o.lookAt.z - h.z), -1.25, 1.25); } }
function gehen(x, z = 1.8, ry = -Math.PI / 2, sp = 4.2) { pose(walter, x, 0.12, z, ry); walkPose(walter, TT * sp, 0.3); walter.chest.rotation.x = 0.12; walter.head.rotation.x = -0.08; walter.root.position.y = 0.12 + (walter.hips.position.y - 0.92); walter.hips.position.y = 0.92; }
function steht(x, z, ry) { pose(walter, x, 0.12, z, ry); walter.chest.rotation.x = 0.1; walter.L.sh.rotation.z = -0.1; walter.R.sh.rotation.z = 0.1; }
function reset() { scene.fog.density = 0.03; for (const p of ALLP) p.root.visible = false; walter.faceMat.map = WF.calm; store({}); endWindows(false); FILL = 0.35; }
window.HUDDRAW = null;
const Q4 = () => headW(QC);

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Walters Gesicht auf der Puppe, viel zu breites Lächeln
    reset(); puppen(4, 'smile'); store({ disp: 6 }); FILL = 0.55; const h = Q4(); const k = ease(u / (D + 0.4)); look(h.clone().add(V(0.05, 0.02, lerp(1.25, 1.0, k))), h.clone().add(V(0, -0.02, 0)), 26);
  },
  strasse_weit(u, D) {      // Walter war vierundsiebzig
    reset(); puppen(0); gehen(lerp(13, 11.6, u / D)); const k = ease(u / (D + 1)); look(V(lerp(-13, -12, k), 3.0, 10.5), V(4, 2.2, 0), 50);
  },
  walter_geht(u, D) {       // jede Nacht derselbe Weg
    reset(); puppen(0); const x = 10.4 - u * 0.95; gehen(x); FILL = 0.45; look(V(x - 2.4, 1.45, 4.6), V(x - 0.3, 1.35, 1.8), 42);
  },
  kaufhaus(u, D) {          // vorbei am alten Kaufhaus
    reset(); puppen(0); const k = ease(u / (D + 1)); look(V(-1.5, 1.3, 10), V(0, lerp(4.0, 5.8, k), 0), 54);
  },
  fenster_dunkel(u, D) {    // seit Jahren geschlossen
    reset(); puppen(0); const k = ease(u / (D + 1)); look(V(lerp(8.2, 7.8, k), 1.6, 4.0), V(5.0, 1.45, 0), 40);
  },
  drei_puppen(u, D) {       // drei Puppen
    reset(); puppen(0); const k = ease(u / (D + 1)); look(V(-0.4, 1.55, lerp(4.8, 4.3, k)), V(-0.55, 1.3, -1.9), 46);
  },
  frau(u, D) {              // eine Frau
    reset(); puppen(0); FILL = 0.5; const h = headW(QW); const k = ease(u / (D + 1)); look(h.clone().add(V(0.35, 0.02, lerp(2.6, 2.4, k))), h.clone().add(V(0, -0.03, 0)), 16);
  },
  mann(u, D) {              // ein Mann
    reset(); puppen(0); FILL = 0.5; const h = headW(QM); const k = ease(u / (D + 1)); look(h.clone().add(V(-0.3, 0.02, lerp(2.6, 2.4, k))), h.clone().add(V(0, -0.03, 0)), 16);
  },
  maedchen(u, D) {          // ein kleines Mädchen
    reset(); puppen(0); FILL = 0.5; const h = headW(QG); const k = ease(u / (D + 1)); look(h.clone().add(V(0.15, 0.25, lerp(2.5, 2.3, k))), h.clone().add(V(0, -0.02, 0)), 18);
  },
  haende(u, D) {            // sie hielten sich an den Händen
    reset(); puppen(0); FILL = 0.6; const a = W2(QW.R.hand, 0, 0, 0), b = W2(QM.L.hand, 0, 0, 0); const c = a.clone().lerp(b, 0.5); const k = ease(u / (D + 1)); look(c.clone().add(V(lerp(-0.2, 0.1, k), 0.25, 2.2)), c, 20);
  },
  familie(u, D) {           // wie eine Familie
    reset(); puppen(0); const k = ease(u / (D + 1)); look(V(lerp(-0.6, -0.3, k), 1.3, 3.2), V(-0.4, 1.25, -1.9), 46);
  },
  walter_abend(u, D) {      // am nächsten Abend
    reset(); puppen(1); const x = 8.6 - u * 0.95; gehen(x); FILL = 0.45; look(V(x - 3.2, 0.95, 2.6), V(x, 1.4, 1.8), 46);
  },
  vier_puppen(u, D) {       // waren es vier Puppen
    reset(); puppen(1); const k = ease(u / (D + 1)); look(V(lerp(0.3, 0.0, k), 1.55, lerp(5.3, 4.9, k)), V(-0.05, 1.3, -1.9), 50);
  },
  mantel(u, D) {            // die neue trug einen grauen Mantel
    reset(); puppen(1); FILL = 0.55; const k = ease(u / (D + 1)); look(V(1.75, lerp(1.0, 1.25, k), 1.5), V(1.4, lerp(1.0, 1.4, k), -1.8), 30);
  },
  walter_mantel(u, D) {     // genau wie Walter
    reset(); puppen(1); steht(1.1, 1.45, Math.PI); walter.head.rotation.x = 0.1; FILL = 0.45; const k = ease(u / (D + 1)); look(V(lerp(2.5, 2.3, k), 1.6, 3.7), V(1.0, 1.2, 0.3), 44);
  },
  walter_fragt(u, D) {      // „Wer stellt euch da jede Nacht hin?“
    reset(); puppen(1); steht(1.1, 1.45, Math.PI); walter.head.rotation.x = -0.05; FILL = 0.55; faceCam(walter, 0.85, -0.35, 0.03, 38);
  },
  naeher1(u, D) {           // jede Nacht ein Stück näher
    reset(); puppen(2); look(V(0.2, 1.45, 4.6), V(0.1, 1.25, -1), 44);
  },
  naeher2(u, D) {
    reset(); puppen(3); look(V(0.2, 1.45, 3.4), V(0.1, 1.25, -0.6), 44);
  },
  nachschauen(u, D) {       // und jede Nacht schauten sie ihm nach
    reset(); const x = -3.2 - u * 0.95; gehen(x); puppen(3, 'blank', { lookAt: V(x, 1.5, 1.8) }); const k = ease(u / (D + 1)); look(V(lerp(1.9, 1.7, k), 2.3, -2.4), V(-4.2, 0.9, 2.2), 54);
  },
  cta_fenster(u, D) {       // bevor du erfährst, wer da im Schaufenster steht
    reset(); puppen(1); const x = 4.4 - u * 0.95; gehen(x); const k = ease(u / (D + 1)); look(V(lerp(-3.6, -3.2, k), 1.7, 7.0), V(x * 0.7, 1.3, 0.9), 48);
  },
  puppen_glas(u, D) {       // folg Mystery Lost
    reset(); puppen(1); store({ disp: 1.6 }); FILL = 0.15; const k = ease(u / (D + 1)); look(V(lerp(0.6, 0.3, k), 1.3, lerp(2.6, 2.3, k)), V(0.2, 1.4, -1.9), 40);
  },
  walter_nacht(u, D) {      // denn Walter hat es in dieser Nacht herausgefunden
    reset(); puppen(1); const x = 11.5 - u * 0.95; gehen(x); FILL = 0.5; look(V(x - 3.4, 0.75, 2.3), V(x, 1.5, 1.8), 44);
  },
  siebte(u, D) {            // in der siebten Nacht blieb er stehen
    reset(); puppen(4, 'walter'); const r = ease(u / 2.2); const x = lerp(2.8, 1.4, ease(Math.min(1, u / 1.6))); if (u < 1.6) gehen(x); else steht(1.4, 1.8, -Math.PI / 2); walter.root.rotation.y = lerp(-Math.PI / 2, -Math.PI * 0.95, ease((u - 1.4) / 1.2));
    look(V(-2.6, 1.4, 4.6), V(1.4, 1.3, 1.0), 44);
  },
  vierte(u, D) {            // die vierte Puppe hatte ein Gesicht
    reset(); puppen(4, 'walter'); FILL = 0.45; const h = Q4(); const k = ease(u / (D + 0.5)); look(V(lerp(1.9, 1.6, k), lerp(1.4, 1.5, k), lerp(3.2, 2.0, k)), h.clone().add(V(0, lerp(-0.25, -0.02, k), 0)), lerp(34, 26, k));
  },
  sein_gesicht(u, D) {      // sein Gesicht
    reset(); puppen(4, 'walter'); FILL = 0.55; const h = Q4(); const k = ease(u / (D + 1)); look(h.clone().add(V(0.02, 0.02, lerp(1.2, 1.05, k))), h.clone().add(V(0, -0.02, 0)), 22);
  },
  faltig(u, D) {            // faltig. müde.
    reset(); puppen(4, 'walter'); FILL = 0.6; const h = Q4(); const k = ease(u / (D + 1)); look(h.clone().add(V(0, 0.04, lerp(1.75, 1.6, k))), h.clone().add(V(0, 0.03, 0)), 13);
  },
  narbe(u, D) {             // mit der kleinen Narbe über dem Auge
    reset(); puppen(4, 'walter'); FILL = 0.6; const h = Q4(); const e = h.clone().add(V(-0.022, 0.05, 0.09)); const k = ease(u / (D + 1)); look(e.clone().add(V(-0.08, 0.03, lerp(1.6, 1.5, k))), e, 9);
  },
  laecheln(u, D) {          // nur das Lächeln war falsch
    reset(); puppen(4, 'smile'); FILL = 0.55; const h = Q4(); const k = ease(u / (D + 1)); look(h.clone().add(V(-0.04, 0.0, lerp(1.0, 0.85, k))), h.clone().add(V(0, -0.03, 0)), 22);
  },
  mund(u, D) {              // viel zu breit
    reset(); puppen(4, 'smile'); FILL = 0.6; const h = Q4(); const m = h.clone().add(V(0, -0.075, 0.09)); const k = ease(u / (D + 1)); look(m.clone().add(V(0.02, 0.0, lerp(1.6, 1.45, k))), m, 11);
  },
  licht_an(u, D) {          // dann ging im Kaufhaus das Licht an
    reset(); const on = TT >= mark('licht'); puppen(4, 'smile'); store({ light: on }); steht(1.4, 1.9, Math.PI); look(V(2.6, 1.8, 8.6), V(2.4, 1.8, 0), 48);
  },
  tuer_offen(u, D) {        // die Tür stand offen
    reset(); puppen(4, 'smile'); store({ light: true, open: true }); const k = ease(u / (D + 1)); look(V(lerp(7.6, 7.2, k), 1.5, 3.6), V(5.0, 1.3, -1.5), 44);
  },
  drinnen(u, D) {           // und von drinnen rief eine Kinderstimme
    reset(); puppen(4, 'smile', { girlGone: true }); store({ light: true, open: true }); const k = ease(u / (D + 1)); look(V(5.0, 1.6, lerp(4.6, 3.6, k)), V(5.0, 1.3, -10), 40);
  },
  maedchen_drinnen(u, D) {  // „Opa? Kommst du endlich nach Hause?“
    reset(); puppen(4, 'smile', { girlGone: true }); store({ light: true, open: true }); pose(QG, 5.1, 0.12, -11, 0); QG.root.scale.setScalar(0.62); QG.R.sh.rotation.x = -1.1; QG.R.sh.rotation.z = 0.15; QG.L.sh.rotation.z = -0.1; QG.head.rotation.x = -0.1;
    FILL = 0; const k = ease(u / (D + 1)); look(V(5.0, 1.2, lerp(2.4, 1.6, k)), V(5.1, 0.75, -11), 20);
  },
  walter_nah(u, D) {        // Walter hatte keine Enkelin
    reset(); puppen(4, 'smile', { girlGone: true }); store({ light: true, open: true }); steht(3.6, 1.6, Math.PI * 0.85); walter.faceMat.map = WF.fear; FILL = 0.6; faceCam(walter, 0.8, 0.25, 0.02, 36);
  },
  walter_allein(u, D) {     // er hatte nie Kinder gehabt
    reset(); puppen(4, 'smile', { girlGone: true }); store({ light: true, open: true }); steht(3.6, 1.6, Math.PI * 0.85); const k = ease(u / (D + 1)); look(V(lerp(-5, -4.4, k), lerp(5.6, 5.2, k), 10), V(2.8, 1.0, 0.8), 46);
  },
  umdrehen(u, D) {          // als er sich umdrehte, war die Straße leer
    reset(); puppen(4, 'smile', { girlGone: true }); store({ light: true, open: true }); const r = ease((TT - mark('turn')) / 1.6); steht(3.6, 1.6, lerp(Math.PI * 0.95, 0.15, r)); walter.faceMat.map = WF.fear; FILL = 0.5;
    look(V(4.3, 1.65, 4.4), V(3.6, 1.55, 1.6), 40);
  },
  strasse_leer(u, D) {      // kein Auto. kein Mensch.
    reset(); store({ light: true, open: true }); const k = ease(u / (D + 1)); look(V(-2, 1.6, lerp(9.2, 9.0, k)), V(-40, 1.6, 9 + k * 0.5), 46);
  },
  schaufenster_reihe(u, D) { // nur Schaufenster
    reset(); store({ light: true, open: true }); endWindows(true); const k = ease(u / (D + 1)); scene.fog.density = 0.018; look(V(lerp(-6, -7, k), 1.8, 10), V(-24, 1.4, 18.8), 50);
  },
  puppe_mantel(u, D) {      // in jedem stand eine Puppe
    reset(); store({ light: true, open: true }); endWindows(true); FILL = 0.5; const p = ENDQ[9]; const h = headW(p); const k = ease(u / (D + 1)); look(V(h.x + 0.4, 1.55, lerp(14.4, 15.0, k)), h.clone().add(V(0, -0.25, 0)), 30);
  },
  alle_mantel(u, D) {       // und alle trugen seinen Mantel
    reset(); store({ light: true, open: true }); endWindows(true); puppen(4, 'smile', { girlGone: true }); steht(3.6, 1.6, 0.1); walter.faceMat.map = WF.fear; const k = ease(u / (D + 1)); scene.fog.density = 0.016; look(V(lerp(-7, -9, k), 4.5, 15.5), V(-30, 0.8, 0), 55);
  },
  ende(u, D) {              // reingehen oder weglaufen?
    reset(); store({ light: true, open: true }); endWindows(true); puppen(4, 'smile', { girlGone: true }); steht(4.6, 1.4, 0.3); walter.faceMat.map = WF.fear; const k = ease(u / (D + 2)); look(V(lerp(-9, -8, k), lerp(6, 7, k), 14), V(4, 1.2, 0.5), 50);
  },
};

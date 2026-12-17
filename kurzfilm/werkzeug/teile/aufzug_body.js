// ================= Das falsche Stockwerk: Altbau, Lastenaufzug, Raum auf −4 =================
scene.fog = new THREE.FogExp2(0x07060a, 0.06); scene.background = new THREE.Color(0x050407);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  metal: ptex(32, 32, (x, y) => { const seam = x % 16 === 0 || y % 32 === 0; const rivet = (x % 16 === 3 || x % 16 === 13) && y % 8 === 4; const v = seam ? 70 : rivet ? 160 : 112 + n() * 14 - (y > 26 ? 12 : 0); return [v * 0.86, v * 0.9, v * 0.88]; }),
  plate: ptex(32, 32, (x, y) => { const d = ((x + y * 2) % 8 < 2) || ((x * 2 - y + 64) % 8 < 2) ? 20 : 0; const v = 90 + n() * 12 + d; return [v, v, v * 1.02]; }),
  brick: ptex(32, 32, (x, y) => { const row = y >> 2; const j = y % 4 === 0 || (x + (row % 2) * 4) % 8 === 0; const v = j ? 40 : 82 + n() * 22; return [v * 1.0, v * 0.62, v * 0.5]; }),
  stone: ptex(32, 32, (x, y) => { const row = y >> 3; const j = (y % 8 === 0) || ((x + (row % 2) * 7 + (row * 3) % 5) % 14 === 0); const v = j ? 38 : 92 + n() * 24; return [v * 0.9, v * 0.86, v * 0.8]; }),
  cloth: ptex(16, 16, () => { const v = 220 + n() * 20; return [v, v * 0.98, v * 0.92]; }),
  stair: ptex(32, 32, (x, y) => { const v = 120 + n() * 16 - (y % 16 < 2 ? 40 : 0); return [v * 0.8, v * 0.62, v * 0.46]; }),
};
const STONE = (a, b) => M(RW(TX.stone, a, b), 0xb0a898);

// ================= Kabine (fest), Schacht bewegt sich =================
const CAB = new THREE.Group(); scene.add(CAB);
{ const mm = M(RW(TX.metal, 2, 2), 0xa8aca8);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), M(RW(TX.plate, 3, 3), 0xb0b0b0)); fl.rotation.x = -Math.PI / 2; CAB.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), M(null, 0x6a6a68)); ce.rotation.x = Math.PI / 2; ce.position.y = 2.2; CAB.add(ce);
  plane(1.4, 2.2, mm, -0.6, 1.1, 0, Math.PI / 2, CAB); plane(1.4, 2.2, mm, 0.6, 1.1, 0, -Math.PI / 2, CAB); plane(1.2, 2.2, mm, 0, 1.1, -0.7, 0, CAB);
  box(1.2, 0.06, 0.04, M(null, 0x5a5a58), 0, 1.0, -0.68, CAB); box(0.04, 0.06, 1.3, M(null, 0x5a5a58), -0.58, 1.0, 0, CAB);
  // Vorderseite: Rahmen über dem Gitter
  box(1.2, 0.2, 0.06, mm, 0, 2.1, 0.7, CAB); box(0.08, 2.2, 0.06, mm, -0.58, 1.1, 0.7, CAB); box(0.08, 2.2, 0.06, mm, 0.58, 1.1, 0.7, CAB); }
// Glühbirne in Drahtkorb
const BULB = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), BASIC(0xffe0a0)); BULB.position.set(0, 2.1, 0); CAB.add(BULB);
for (let i = 0; i < 4; i++) { const w = box(0.006, 0.1, 0.006, M(null, 0x2a2a2a), Math.cos(i * 1.57) * 0.06, 2.1, Math.sin(i * 1.57) * 0.06, CAB); }
// Scherengitter
const GATE = new THREE.Group(); GATE.position.set(-0.55, 0, 0.66); CAB.add(GATE);
{ const gm = M(null, 0x6a6a64); for (let i = 0; i <= 10; i++) box(0.015, 2.0, 0.015, gm, i * 0.11, 1.02, 0, GATE);
  for (let i = 0; i < 10; i++) for (let k = 0; k < 6; k++) { const b = box(0.01, 0.42, 0.01, gm, i * 0.11 + 0.055, 0.2 + k * 0.33, 0.01, GATE); b.rotation.z = (k % 2 ? 1 : -1) * 0.25; }
  box(1.12, 0.03, 0.03, gm, 0.55, 0.03, 0, GATE); box(1.12, 0.03, 0.03, gm, 0.55, 2.02, 0, GATE); }
function gate(open) { GATE.scale.x = lerp(1, 0.1, open); }
// Tastenfeld
function panelTex(lit) { return ctex(48, 128, (g) => { g.fillStyle = '#3a3a36'; g.fillRect(0, 0, 48, 128); g.strokeStyle = '#1a1a18'; g.strokeRect(2, 2, 44, 124);
  const keys = ['4', '3', '2', '1', '0', '◀▶', '!']; keys.forEach((k, i) => { const y = 12 + i * 16; const on = lit === k; g.fillStyle = on ? '#ffd27a' : '#b8b4a8'; g.beginPath(); g.arc(24, y + 3, 6, 0, 7); g.fill();
    g.fillStyle = on ? '#4a2a00' : '#1a1a18'; g.font = 'bold 7px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k, 24, y + 3.5); });
  g.fillStyle = '#8a8478'; g.font = '6px sans-serif'; g.textAlign = 'center'; g.fillText('FLOHR 1961', 24, 122); }); }
const PANELS = { none: panelTex(''), two: panelTex('2'), close: panelTex('◀▶') };
const PANEL = plane(0.12, 0.32, M(PANELS.none, 0xffffff), 0.585, 1.25, 0.45, -Math.PI / 2, CAB);
// Stockwerksanzeige über dem Gitter (innen)
const IC = document.createElement('canvas'); IC.width = 48; IC.height = 24; const ig = IC.getContext('2d'); const ITEX = new THREE.CanvasTexture(IC); ITEX.magFilter = THREE.NearestFilter; ITEX.colorSpace = THREE.SRGBColorSpace;
const IND = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.1), new THREE.MeshBasicMaterial({ map: ITEX })); IND.position.set(0, 2.05, 0.66); IND.rotation.y = Math.PI; CAB.add(IND);
let FLOORTXT = '';
function drawInd(txt) { if (txt === FLOORTXT) return; FLOORTXT = txt; ig.fillStyle = '#120404'; ig.fillRect(0, 0, 48, 24); ig.fillStyle = '#ff3a2a'; ig.font = 'bold 18px "DejaVu Sans Mono", monospace'; ig.textAlign = 'center'; ig.textBaseline = 'middle'; ig.fillText(txt, 24, 13); ITEX.needsUpdate = true; }
const INDL = new THREE.PointLight(0xff3020, 0.25, 1.4, 1.6); INDL.position.set(0, 1.95, 0.5); scene.add(INDL);
// Schacht um die Kabine (bewegte Ziegeltextur = Fahrt)
const SHM = RW(TX.brick, 2, 30); const SHAFT = new THREE.Group(); scene.add(SHAFT);
{ const sm = M(SHM, 0x8a6a5a); for (const [x, z, ry, w] of [[0, 1.0, Math.PI, 1.9], [-0.95, 0, Math.PI / 2, 2.0], [0.95, 0, -Math.PI / 2, 2.0], [0, -1.0, 0, 1.9]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 40), sm); p.position.set(x, 0, z); p.rotation.y = ry; SHAFT.add(p); }
  for (const x of [-0.15, 0, 0.15]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 18, 5), M(null, 0x2a2a28)); c.position.set(x, 11.3, 0); SHAFT.add(c); }
  box(0.3, 0.12, 0.3, M(null, 0x3a3a38), 0, 2.32, 0, SHAFT);
  // Kabinendach
  box(1.24, 0.04, 1.44, M(RW(TX.metal, 1, 1), 0x6a6a68), 0, 2.24, 0, SHAFT); }
let SPEED = 0;
// ================= Raum auf −4 =================
const ROOMG = new THREE.Group(); scene.add(ROOMG);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 11), STONE(3, 8)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 6.2); ROOMG.add(fl);
  const vg = new THREE.CylinderGeometry(2.0, 2.0, 11, 14, 1, true, -Math.PI / 2, Math.PI); const v = new THREE.Mesh(vg, M(RW(TX.stone, 6, 6), 0x9a9080, { side: THREE.BackSide })); v.rotation.z = Math.PI / 2; v.rotation.y = Math.PI / 2; v.position.set(0, 2.2, 6.2); v.rotation.order = 'YZX'; ROOMG.add(v);
  plane(4, 2.2, STONE(3, 2), -2.0, 1.1, 6.2, Math.PI / 2, ROOMG).scale.x = 2.75; plane(4, 2.2, STONE(3, 2), 2.0, 1.1, 6.2, -Math.PI / 2, ROOMG).scale.x = 2.75;
  plane(4, 4.2, STONE(3, 3), 0, 2.1, 11.6, Math.PI, ROOMG);
  // Stirnwand um die Aufzugsöffnung
  box(1.4, 4.2, 0.3, STONE(1, 3), -1.3, 2.1, 0.85, ROOMG); box(1.4, 4.2, 0.3, STONE(1, 3), 1.3, 2.1, 0.85, ROOMG); box(1.2, 2.0, 0.3, STONE(1, 1), 0, 3.2, 0.85, ROOMG); }
// Tisch
const TAB = new THREE.Group(); ROOMG.add(TAB);
{ const wd = M(T.wood, 0x6a4a3a); box(0.95, 0.05, 6.4, wd, 0, 0.75, 6.3, TAB); const cl = box(1.05, 0.02, 6.5, M(RW(TX.cloth, 2, 8), 0xffffff), 0, 0.785, 6.3, TAB);
  for (const z of [3.3, 9.3]) for (const x of [-0.4, 0.4]) box(0.06, 0.75, 0.06, wd, x, 0.375, z, TAB);
  for (const x of [-0.53, 0.53]) box(0.01, 0.25, 6.5, M(RW(TX.cloth, 1, 8), 0xf0ece0), x, 0.67, 6.3, TAB); }
const chair = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; ROOMG.add(g); const wd = M(T.wood, 0x5a3a2a);
  box(0.44, 0.05, 0.42, wd, 0, 0.46, 0, g); box(0.44, 0.62, 0.05, wd, 0, 0.8, -0.2, g); for (const [a, b] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) box(0.04, 0.46, 0.04, wd, a, 0.23, b, g); return g; };
const NCH = chair(0, 2.7, 0); // Noras Platz (Stirnseite, Blick zum Tisch)
for (const z of [4.4, 5.6, 6.8, 8.0]) { chair(-0.8, z, Math.PI / 2); chair(0.8, z, -Math.PI / 2); }
const FCH = chair(0, 9.9, Math.PI); // Stuhl am anderen Ende
// Gedeck
const SET = new THREE.Group(); SET.position.set(0, 0.795, 3.35); ROOMG.add(SET);
{ const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.02, 14), M(null, 0xf4f0e8)); SET.add(pl);
  box(0.02, 0.005, 0.2, M(null, 0xc0c0c8), -0.2, 0, 0, SET); box(0.02, 0.005, 0.2, M(null, 0xc0c0c8), 0.2, 0, 0, SET);
  const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.12, 8), new THREE.MeshPhongMaterial({ color: 0xa0b0c0, transparent: true, opacity: 0.45, shininess: 80 })); gl.position.set(0.18, 0.06, 0.16); SET.add(gl); }
const CARDT = ctex(64, 32, (g) => { g.fillStyle = '#ece4d0'; g.fillRect(0, 0, 64, 32); g.strokeStyle = '#b8a888'; g.strokeRect(1, 1, 62, 30); g.fillStyle = '#141018'; g.font = 'italic bold 15px "DejaVu Serif", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Nora', 32, 15);
  g.fillStyle = 'rgba(20,16,24,0.55)'; g.fillRect(36, 20, 2, 5); g.beginPath(); g.arc(37, 26, 1.6, 0, 7); g.fill(); });
const CARD = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.055), new THREE.MeshPhongMaterial({ map: CARDT, shininess: 60, specular: 0x404050 })); CARD.rotation.order = 'YXZ'; CARD.rotation.set(-Math.PI / 2 + 0.25, Math.PI, 0); CARD.position.set(0, 0.03, 0.01); SET.add(CARD);
// Kerzen (ruhige Flammen)
const FLAMES = [];
const candle = (x, y, z, parent = ROOMG, h = 0.18) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, h, 6), M(null, 0xeee4cc)); c.position.set(x, y + h / 2, z); parent.add(c);
  const f = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.045, 5), BASIC(0xffd070)); f.position.set(x, y + h + 0.025, z); parent.add(f);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffa040, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(0.22, 0.22, 1); s.position.copy(f.position); parent.add(s); FLAMES.push(f); };
for (const z of [4.6, 6.3, 8.0]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.25, 6), M(null, 0x8a7a4a)); b.position.set(0, 0.92, z); ROOMG.add(b); for (const dx of [-0.08, 0, 0.08]) candle(dx, 1.04, z); }
for (const z of [2.5, 5.0, 7.5, 10.0]) for (const x of [-1.9, 1.9]) { box(0.08, 0.04, 0.12, M(null, 0x3a3020), x * 0.98, 1.6, z, ROOMG); candle(x * 0.97, 1.62, z, ROOMG, 0.14); }
const CL = []; for (const z of [3.2, 6.3, 9.2]) { const l = new THREE.PointLight(0xffa050, 1.3, 6, 1.4); l.position.set(0, 1.4, z); scene.add(l); CL.push(l); }

// ================= Treppenhaus (bei x = 30) =================
const STAIR = new THREE.Group(); STAIR.position.set(30, 0, 0); scene.add(STAIR);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), M(RW(T.tile, 0.6, 0.6), 0x9a8a7a)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 2); STAIR.add(fl);
  const wm = M(RW(T.kwall, 1, 1), 0xb8b0a0); plane(6, 3.2, wm, 0, 1.6, -0.75, 0, STAIR); plane(6, 3.2, wm, -3, 1.6, 2, Math.PI / 2, STAIR).scale.x = 1; plane(6, 3.2, wm, 3, 1.6, 2, -Math.PI / 2, STAIR);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), M(null, 0x8a8478)); ce.rotation.x = Math.PI / 2; ce.position.set(0, 3.2, 2); STAIR.add(ce);
  // Aufzugstür außen: Gitter + Rahmen + Anzeige
  box(1.4, 0.12, 0.1, M(null, 0x3a3a36), 0, 2.26, -0.7, STAIR); box(0.1, 2.3, 0.1, M(null, 0x3a3a36), -0.7, 1.15, -0.7, STAIR); box(0.1, 2.3, 0.1, M(null, 0x3a3a36), 0.7, 1.15, -0.7, STAIR);
  plane(1.3, 2.2, BASIC(0x060606), 0, 1.1, -0.74, 0, STAIR);
  const gm = M(null, 0x5a5a54); for (let i = 0; i <= 11; i++) box(0.015, 2.1, 0.015, gm, -0.6 + i * 0.11, 1.08, -0.66, STAIR);
  for (let i = 0; i < 11; i++) for (let k = 0; k < 6; k++) { const b = box(0.01, 0.42, 0.01, gm, -0.55 + i * 0.11, 0.2 + k * 0.33, -0.65, STAIR); b.rotation.z = (k % 2 ? 1 : -1) * 0.25; }
  const sign = ctex(32, 16, (g) => { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, 32, 16); g.fillStyle = '#1a1a1a'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1. OG', 16, 9); });
  plane(0.3, 0.15, M(sign, 0xffffff), 0, 2.5, -0.73, 0, STAIR);
  // Treppe nach oben
  for (let i = 0; i < 9; i++) box(1.2, 0.18, 0.3, M(RW(TX.stair, 1, 0.3), 0xc8b8a0), 2.2, 0.09 + i * 0.18, 4.6 - i * 0.3, STAIR).scale.y = 1 + i * 0.0;
  for (let i = 0; i < 9; i++) box(1.2, 0.18 * (i + 1), 0.3, M(RW(TX.stair, 1, 0.3), 0xa89880), 2.2, 0.09 * (i + 1), 4.6 - i * 0.3, STAIR);
  box(0.05, 0.05, 3, M(null, 0x3a2a1e), 1.6, 1.4, 3.4, STAIR).rotation.x = 0.53;
  // Briefkästen, Lampe, Fußmatte
  for (let i = 0; i < 6; i++) box(0.28, 0.2, 0.08, M(null, [0x8a3a2a, 0x2a4a6a, 0x5a5a5a][i % 3]), -2.2 + (i % 3) * 0.3, 1.3 + Math.floor(i / 3) * 0.22, -0.7, STAIR);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), BASIC(0xfff0c8)); lamp.position.set(0, 3.1, 1.5); STAIR.add(lamp);
  box(0.8, 0.01, 0.5, M(null, 0x5a3a2a), 0, 0.005, 0.2, STAIR); }
const stairL = new THREE.PointLight(0xffe0b0, 1.4, 7, 1.4); stairL.position.set(30, 2.9, 1.5); scene.add(stairL);
// ================= Hausfassade (bei x = 70) =================
const OUT = new THREE.Group(); OUT.position.set(70, 0, 0); scene.add(OUT);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), M(RW(T.asphalt, 8, 6), 0x6a6a70)); g.rotation.x = -Math.PI / 2; g.position.z = 10; OUT.add(g);
  const sw = new THREE.Mesh(new THREE.PlaneGeometry(60, 3), M(RW(T.pave, 12, 1), 0x9a9894)); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.01, 1.5); OUT.add(sw);
  const ft = facadeTex('#8a7a66'); const fm = M(RW(ft, 3, 4), 0xc8b8a0); box(12, 16, 0.6, fm, 0, 8, -0.3, OUT);
  for (const x of [-12.5, 12.5]) box(12.5, 14 + (x > 0 ? 2 : -1), 0.6, M(RW(facadeTex('#6a7078'), 3, 4), 0xa8b0b8), x, 7, -0.6, OUT);
  box(1.6, 2.6, 0.2, M(null, 0x3a2a1e), 0, 1.3, 0.05, OUT); box(2.0, 0.3, 0.4, M(null, 0x9a8a78), 0, 2.75, 0.1, OUT); box(12, 0.3, 0.7, M(null, 0x9a8a78), 0, 3.4, -0.2, OUT);
  // Laterne
  box(0.1, 4.5, 0.1, M(null, 0x2a2a2a), 3.5, 2.25, 3.0, OUT); const lb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), BASIC(0xffc070)); lb.position.set(3.5, 4.5, 3.0); OUT.add(lb); }
const streetL = new THREE.PointLight(0xffb060, 2.0, 14, 1.3); streetL.position.set(73.5, 4.3, 3.0); scene.add(streetL);
const moonO = new THREE.DirectionalLight(0x6a80b0, 0.5); moonO.position.set(60, 20, 30); moonO.target.position.set(70, 0, 0); scene.add(moonO, moonO.target);

// ================= Figuren =================
const NF = { calm: faceTex({ skin: '#e4bc9c', hair: '#8a6a3a', female: true }), worry: faceTex({ skin: '#e4bc9c', hair: '#8a6a3a', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e4bc9c', hair: '#8a6a3a', female: true, fear: 0.9 }) };
const nora = person({ face: NF.calm, top: 0x9a7a2a, pants: 0x2a2a34, skinHex: 0xe4bc9c, hairHex: 0x8a6a3a, shoe: 0x2a1a12, bun: true });
nora.root.rotation.order = 'YXZ';
const PHONE = new THREE.Group(); scene.add(PHONE); box(0.07, 0.14, 0.008, M(null, 0x18181c), 0, 0, 0, PHONE); const pled = new THREE.Mesh(new THREE.CircleGeometry(0.008, 6), BASIC(0xffffff)); pled.position.set(0.02, 0.05, -0.006); pled.rotation.y = Math.PI; PHONE.add(pled);
const TORCH = new THREE.SpotLight(0xf0f4ff, 0, 8, 0.55, 0.5, 1.3); scene.add(TORCH, TORCH.target);

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x5a6080, 0x1a1410, 0.5); scene.add(hemi);
const cabL = new THREE.PointLight(0xffd8a0, 1.6, 4, 1.4); cabL.position.set(0, 1.95, 0); scene.add(cabL);
const shaftL = new THREE.PointLight(0xa0a8c0, 0, 9, 1.2); shaftL.position.set(0.3, 3.2, -0.3); scene.add(shaftL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.3;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.18); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ---------- Zustand je nach Zeit ----------
function floorAt(t) { if (t < mark('f0')) return '1'; if (t < mark('fm1')) return '0'; if (t < mark('fm2')) return '-1'; if (t < mark('fm3')) return '-2'; if (t < mark('fm4')) return '-3'; if (t < mark('fm5')) return '-4'; return '-5'; }
function moving(t) { return (t > mark('los') && t < mark('stop')) || t > mark('zu') + 1.2; }
let SHOFF = 0;
function state(t) {
  // Schacht-Offset: integriert über die Fahrt (gleichmäßig, ohne Ruck)
  const v = (a, b) => clamp((t - a) / 1.0, 0, 1) * (1 - clamp((t - b + 1.0) / 1.0, 0, 1));
  const lightOn = t < mark('aus');
  cabL.intensity = lightOn ? 1.6 : 0; BULB.material.color.setHex(lightOn ? 0xffe0a0 : 0x2a2418);
  drawInd(floorAt(t)); INDL.intensity = 0.3;
  const atCellar = t > mark('tuer') - 0.05;
  ROOMG.visible = atCellar && t < mark('weg'); for (const l of CL) l.intensity = ROOMG.visible ? 1.3 : 0;
  SHAFT.children.forEach((c, i) => { if (i === 0) c.visible = !(atCellar && t < mark('weg')); });
  const d1 = Math.max(0, Math.min(t, mark('stop')) - mark('los')), d2 = Math.max(0, t - mark('zu') - 1.2);
  SHM.offset.y = (d1 + d2) * 0.35;
  gate(t < mark('tuer') ? 0 : t < mark('zu') ? ease((t - mark('tuer')) / 1.6) : 1 - ease((t - mark('zu')) / 1.4));
  PANEL.material.map = t > mark('knopf2') - 0.1 && t < mark('stop') ? PANELS.two : (t > mark('zu') - 0.25 && t < mark('weg')) ? PANELS.close : PANELS.none;
  FCH.position.z = 9.9 + 0.45 * ease((t - mark('stuhl')) / 3.0);
}
function reset() { shaftL.intensity = 0; nora.root.visible = false; PHONE.visible = false; TORCH.intensity = 0; FILL = 0.3; nora.faceMat.map = NF.calm; hemi.intensity = 0.5; state(TT); }
function noraAt(x, z, ry, face = NF.calm) { resetP(nora); nora.root.visible = true; nora.root.position.set(x, 0, z); nora.root.rotation.set(0, ry, 0); nora.faceMat.map = face; return nora; }
function torch(dir) { // Handylampe, rechte Hand vorgestreckt
  nora.R.sh.rotation.x = -1.2; nora.R.el.rotation.x = -0.3; nora.root.updateMatrixWorld(true); const p = W2(nora.R.hand, 0, -0.06, 0.03); PHONE.visible = true; PHONE.position.copy(p); PHONE.lookAt(p.clone().add(dir)); PHONE.rotateY(Math.PI);
  TORCH.intensity = 6; TORCH.position.copy(p); TORCH.target.position.copy(p.clone().addScaledVector(dir, 3)); }
const fwd = ry => V(Math.sin(ry), 0, Math.cos(ry));
const NC = V(0, 0, -0.15); // Nora in der Kabine, Blick zum Gitter (+z)

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Gitter offen, gedeckter Tisch, Nora von hinten
    reset(); ROOMG.visible = true; for (const l of CL) l.intensity = 1.3; SHAFT.children[0].visible = false; gate(1); noraAt(0, 0.35, 0, NF.fear); const k = ease(u / (D + 0.4));
    look(V(0.25, 1.75, lerp(-0.55, -0.4, k)), V(0, 1.1, 5), 44);
  },
  haus_aussen(u, D) {       // Nora wohnte erst seit einer Woche im neuen Haus
    reset(); const k = ease(u / (D + 1)); look(V(70 + lerp(4.5, 3.8, k), 1.6, 12), V(70, lerp(6, 7, k), 0), 50);
  },
  treppenhaus(u, D) {       // ein alter Bau, mit einem Lastenaufzug
    reset(); noraAt(30.3, 1.4, Math.PI, NF.calm); const k = ease(u / (D + 1)); look(V(30 + lerp(1.4, 1.1, k), 1.65, 3.6), V(30, 1.3, -0.6), 46);
  },
  knoepfe(u, D) {           // und ohne Knopf für den Keller
    reset(); const k = ease(u / (D + 1)); look(V(0.25, 1.3, lerp(0.7, 0.62, k)), V(0.585, 1.22, 0.45), 30);
  },
  schacht(u, D) {           // trotzdem hörte sie ihn jede Nacht
    reset(); shaftL.intensity = 2.2; SHM.offset.y = TT * 0.35; const k = ease(u / (D + 1)); hemi.intensity = 1.3; look(V(0.55, 3.0, -0.6), V(0, lerp(5, 6.5, k), 0.25), 56);
  },
  schacht_tief(u, D) {      // tiefer als das Erdgeschoss
    reset(); shaftL.intensity = 2.2; shaftL.position.set(0.3, 4.5, 0.3); SHM.offset.y = TT * 0.35; look(V(0.4, 5.5, 0.45), V(0, 0, 0), 50); shaftL.position.set(0.3, 3.2, -0.3);
  },
  kabine_nora(u, D) {       // in dieser Nacht stand sie selbst darin
    reset(); noraAt(NC.x, NC.z, 0, NF.calm); const k = ease(u / (D + 1)); look(V(0.5, 2.0, lerp(0.58, 0.52, k)), V(-0.1, 1.2, -0.35), 74);
  },
  knopf_zwei(u, D) {        // sie hatte nur einen Knopf gedrückt
    reset(); noraAt(-0.05, 0.25, Math.PI / 2, NF.calm); const r = ease(u / 0.8); nora.R.sh.rotation.x = -1.2 * r; nora.R.sh.rotation.z = 0.2; const k = ease(u / (D + 1)); look(V(-0.45, 1.65, lerp(-0.45, -0.5, k)), V(0.5, 1.25, 0.4), 46);
  },
  nora_nervoes(u, D) {      // „Komm schon. Zwei.“
    reset(); noraAt(NC.x, NC.z, 0, NF.worry); nora.head.rotation.x = -0.3; faceCam(nora, 0.6, 0.35, -0.05, 56, 0.0);
  },
  anzeige(u, D) {           // die Anzeige sprang auf null
    reset(); noraAt(NC.x, NC.z, 0, NF.worry); const k = ease(u / (D + 1)); look(V(0.1, 1.55, lerp(-0.1, 0.05, k)), V(0, 2.05, 0.66), 30);
  },
  anzeige0(u, D) { SHOT.anzeige(u, D); },
  licht_aus(u, D) {         // das Licht ging aus
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0.2, -0.1, 1).normalize()); FILL = 0.05; faceCam(nora, 0.6, -0.3, 0.0, 56, -0.03);
  },
  seile(u, D) {             // nur noch das Summen der Seile
    reset(); shaftL.intensity = 2.2; hemi.intensity = 1.3; look(V(0.5, 2.6, -0.65), V(0, 6, 0.1), 60);
  },
  cta_tuer(u, D) {          // bevor sich diese Tür öffnet
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0, -0.1, 1).normalize()); FILL = 0.08; const k = ease(u / (D + 1)); look(V(-0.4, 1.75, lerp(-0.6, -0.5, k)), V(0.05, 1.1, 1.0), 50);
  },
  kabine_oben(u, D) {       // folg Mystery Lost
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0, -0.1, 1).normalize()); FILL = 0.1; look(V(0.45, 2.15, -0.55), V(-0.1, 0.4, 0.3), 58);
  },
  tisch_teaser(u, D) {      // was dort unten wartet, hat schon gedeckt
    reset(); ROOMG.visible = true; for (const l of CL) l.intensity = 1.3; SHAFT.children[0].visible = false; const k = ease(u / (D + 1)); look(V(lerp(0.6, 0.4, k), 1.15, lerp(2.4, 2.8, k)), V(0, 0.82, 3.4), 36);
  },
  anzeige2(u, D) {          // minus zwei. minus drei.
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0, 0.3, 1).normalize()); look(V(-0.1, 1.6, 0.05), V(0, 2.05, 0.66), 32);
  },
  nora_denkt(u, D) {        // Nora dachte an den Mietvertrag
    reset(); noraAt(NC.x, NC.z, 0, NF.worry); torch(V(0.1, -0.2, 1).normalize()); FILL = 0.06; faceCam(nora, lerp(0.62, 0.55, ease(u / (D + 1))), 0.25, 0.0, 56, -0.03);
  },
  haus_aussen2(u, D) {      // das Haus hatte gar keinen Keller
    reset(); const k = ease(u / (D + 1)); look(V(70 + lerp(-2.5, -2.0, k), 0.5, 5.5), V(70, 0.8, 0), 52);
  },
  anzeige3(u, D) {          // minus vier
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0, 0.3, 1).normalize()); const k = ease(u / (D + 1)); look(V(0, 1.75, lerp(0.15, 0.3, k)), V(0, 2.05, 0.66), 26);
  },
  nora_halt(u, D) {         // der Aufzug hielt
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0, -0.1, 1).normalize()); FILL = 0.08; faceCam(nora, 0.6, -0.2, 0.0, 56, -0.05);
  },
  tuer_auf(u, D) {          // und die Tür ging auf
    reset(); noraAt(NC.x, NC.z, 0, NF.fear); torch(V(0, -0.1, 1).normalize()); const k = ease(u / (D + 1)); look(V(0.3, 1.75, lerp(-0.62, -0.55, k)), V(0, 1.2, 4), 46);
  },
  raum_weit(u, D) {         // ein langer Raum. Kerzen.
    reset(); noraAt(0, 0.4, 0, NF.fear); const k = ease(u / (D + 1)); look(V(lerp(1.4, 1.2, k), 2.3, lerp(9.8, 9.2, k)), V(0, 0.9, 2.2), 52);
  },
  tisch(u, D) {             // ein Tisch, gedeckt für eine einzige Person
    reset(); noraAt(0, 0.4, 0, NF.fear); const k = ease(u / (D + 1)); look(V(lerp(-1.1, -0.9, k), 1.5, lerp(2.0, 2.2, k)), V(0.1, 0.8, 4.6), 46);
  },
  teller(u, D) {            // auf dem Teller lag ein Kärtchen
    reset(); const k = ease(u / (D + 1)); look(V(0.25, lerp(1.35, 1.2, k), lerp(2.85, 2.95, k)), V(0, 0.8, 3.36), 34);
  },
  karte(u, D) {             // darauf stand ihr Name
    reset(); const k = ease(u / (D + 1)); look(V(0.02, lerp(1.05, 1.0, k), lerp(3.15, 3.18, k)), V(0, 0.82, 3.37), 24);
  },
  tinte(u, D) {             // die Tinte war noch feucht
    reset(); const k = ease(u / (D + 1)); look(V(0.05, 1.0, lerp(3.12, 3.16, k)), V(0.0, 0.81, 3.37), 22);
  },
  nora_ruft(u, D) {         // „Hallo? Wer hat das hier hingestellt?“
    reset(); noraAt(0, 1.4, 0, NF.fear); hemi.intensity = 0.45; faceCam(nora, 1.05, 0.25, 0.02, 40, -0.05);
  },
  raum_leer(u, D) {         // niemand antwortete
    reset(); noraAt(0, 1.4, 0, NF.fear); const k = ease(u / (D + 1)); look(V(0.2, 1.65, lerp(0.95, 1.05, k)), V(0, 1.0, 10), 34);
  },
  stuhl(u, D) {             // am anderen Ende rückte ein Stuhl
    reset(); const k = ease(u / (D + 1)); look(V(0.45, 1.55, lerp(7.3, 7.6, k)), V(0, 0.75, 10.1), 36);
  },
  nora_stuhl(u, D) {        // als würde jemand für sie Platz machen
    reset(); noraAt(0, 1.4, 0, NF.fear); nora.chest.rotation.x = -0.05; faceCam(nora, lerp(1.0, 0.8, ease(u / (D + 1))), -0.15, 0.02, 38, -0.04);
  },
  zurueck(u, D) {           // Nora wich zurück in den Aufzug
    reset(); const r = ease(u / (D * 0.9)); noraAt(0, lerp(1.4, 0.0, r), 0, NF.fear); walkPose(nora, -TT * 4, 0.3 * (1 - r)); const k = ease(u / (D + 1)); look(V(lerp(0.7, 0.6, k), 1.6, 3.3), V(0, 1.15, 0.4), 44);
  },
  knopf_schliessen(u, D) {  // hinter ihr drückte jemand den Knopf
    reset(); noraAt(0, 0.1, 0, NF.fear); const k = ease(u / (D + 1)); look(V(0.25, 1.35, lerp(0.15, 0.1, k)), V(0.585, 1.22, 0.45), 30);
  },
  kabine_allein(u, D) {     // doch sie war allein in der Kabine
    reset(); noraAt(0, 0.1, 0, NF.fear); nora.head.rotation.y = lerp(0, 0.7, ease(u / 2)); hemi.intensity = 0.4; const k = ease(u / (D + 1)); look(V(0.3, 1.7, lerp(2.6, 2.3, k)), V(0, 1.2, 0), 40);
  },
  ende(u, D) {              // aussteigen oder drinbleiben?
    reset(); noraAt(0, 0.0, 0, NF.fear); torch(V(0, -0.1, 1).normalize()); FILL = 0.08; const k = ease(u / (D + 2)); look(V(-0.4, 1.8, lerp(-0.6, -0.5, k)), V(0.05, 1.6, 0.7), 50);
  },
};
window.HUDDRAW = () => {};

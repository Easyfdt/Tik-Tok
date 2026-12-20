// ================= Wilde Jagd: Odenwald, Waldstraße, Geisterheer =================
const FOGN = new THREE.Color(0x0c1218), FOGF = new THREE.Color(0x2a1e12);
scene.fog = new THREE.FogExp2(0x0c1218, 0.012); scene.background = new THREE.Color(0x070a0e);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  road: ptex(16, 32, (x, y) => { const v = 34 + n() * 12 + ((x === 8 && y % 16 < 8) ? 90 : 0); return [v, v, v * 1.05]; }),
  ground: ptex(32, 32, (x, y) => { const v = 26 + n() * 18; return [v * 0.8, v * 0.75, v * 0.55]; }),
  needle: ptex(16, 16, (x, y) => { const v = 30 + n() * 22; return [v * 0.45, v * 0.7, v * 0.5]; }),
  bark: ptex(8, 16, (x, y) => { const v = 40 + n() * 20; return [v * 0.8, v * 0.6, v * 0.45]; }),
  stone: ptex(32, 32, (x, y) => { const c = (y % 6 === 0 || (x + (Math.floor(y / 6) % 2) * 4) % 8 === 0) ? -22 : 0; const v = 74 + n() * 22 + c; return [v * 0.85, v * 0.84, v * 0.8]; }),
  wood: ptex(16, 16, (x, y) => { const v = 60 + n() * 22 - (x % 4 === 0 ? 20 : 0); return [v * 0.85, v * 0.6, v * 0.4]; }),
  paper: ctex(128, 96, (g) => { g.fillStyle = '#d8c8a0'; g.fillRect(0, 0, 128, 96); g.fillStyle = '#3a2a1a'; g.fillRect(30, 8, 68, 4);
    for (let y = 20; y < 92; y += 6) { let x = 8; while (x < 118) { const w = 4 + Math.floor(rnd() * 12); g.fillRect(x, y, Math.min(w, 120 - x), 1.5); x += w + 3; } } }),
};
const CZ0 = 8; // Geschwindigkeit
const CZ = t => Math.max(0, (mark('aus') - t) * CZ0); // Auto fährt nach -z, hält bei z = 0
const BZ = CZ(mark('barn')) - 15; // Scheune neben der Straße
// Boden, Straße
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 1400), M(RW(TX.ground, 90, 140), 0x8a8a7a)); g.rotation.x = -Math.PI / 2; g.position.z = 300; scene.add(g);
  const r = new THREE.Mesh(new THREE.PlaneGeometry(6, 1400), M(RW(TX.road, 1, 140), 0x9a9aa0)); r.rotation.x = -Math.PI / 2; r.position.set(0, 0.02, 300); scene.add(r); }
// Wald (Instanzen)
{ const cones = [], trunks = []; const add = (x, z, s) => { cones.push([x, z, s]); };
  for (let z = -220; z < 760; z += 3.2) for (const side of [-1, 1]) for (let r = 0; r < 4; r++) { const x = side * (5.5 + r * 4 + rnd() * 3); if (Math.abs(z - BZ) < 9 && side < 0 && r < 3) continue; add(x, z + rnd() * 2.5, 0.8 + rnd() * 0.6); }
  for (let i = 0; i < 900; i++) { const x = (rnd() < 0.5 ? -1 : 1) * (20 + rnd() * 120); add(x, -220 + rnd() * 980, 0.9 + rnd() * 0.8); }
  const cg = new THREE.ConeGeometry(1.6, 7, 6), tg = new THREE.CylinderGeometry(0.18, 0.22, 2.2, 5);
  const CI = new THREE.InstancedMesh(cg, M(RW(TX.needle, 2, 3), 0x7a9a7a), cones.length), TI = new THREE.InstancedMesh(tg, M(TX.bark, 0x8a7a6a), cones.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  cones.forEach(([x, z, s], i) => { m.compose(V(x, 1.1 * s + 3.5 * s, z), q, V(s, s, s)); CI.setMatrixAt(i, m); m.compose(V(x, 1.1 * s, z), q, V(s, s, s)); TI.setMatrixAt(i, m); });
  scene.add(CI); scene.add(TI); }
// Zwei Hügel mit Ruinen (Schnellerts und Rodenstein)
const HZ = BZ - 95;
const RUINS = [V(-42, 0, HZ), V(46, 0, HZ - 30)];
{ const SM = M(RW(TX.stone, 2, 2), 0xb0aaa0);
  RUINS.forEach((p, k) => { const h = new THREE.Mesh(new THREE.ConeGeometry(34, 42, 7), M(RW(TX.needle, 8, 8), 0x5a7058)); h.position.set(p.x, 21 - 2, p.z); scene.add(h);
    const top = 38; p.y = top;
    box(9, 7, 1.2, SM, p.x, top + 3.5, p.z - 4, scene); box(1.2, 5 + k * 2, 8, SM, p.x - 4.5, top + 2.5 + k, p.z, scene); box(4, 11, 4, SM, p.x + 3, top + 5.5, p.z + 2, scene);
    box(2.5, 3, 1.2, SM, p.x + 1, top + 1.5, p.z + 4, scene); box(1.4, 1.6, 0.2, BASIC(0x050607), p.x + 3, top + 7, p.z + 4.05, scene); }); }
// Scheune mit offenen Toren (verstecktes Detail)
const BARN = new THREE.Group(); BARN.position.set(-8.5, 0, BZ); scene.add(BARN);
{ const wm = M(RW(TX.wood, 3, 2), 0xa08868), dark = BASIC(0x030304);
  box(7, 4, 0.25, wm, 0, 2, -4, BARN); box(7, 4, 0.25, wm, 0, 2, 4, BARN);
  for (const sx of [-1, 1]) { box(0.25, 4, 2.6, wm, sx * 3.5, 2, -2.7, BARN); box(0.25, 4, 2.6, wm, sx * 3.5, 2, 2.7, BARN); box(0.25, 1.2, 2.8, wm, sx * 3.5, 3.4, 0, BARN);
    // Torflügel weit offen
    const g1 = box(0.12, 2.8, 1.4, wm, sx * 3.5 + sx * 0.7, 1.4, -1.4 - 0.7, BARN); g1.rotation.y = Math.PI / 2; g1.position.set(sx * 3.5 + sx * 0.72, 1.4, -1.4);
    const g2 = box(0.12, 2.8, 1.4, wm, 0, 1.4, 0, BARN); g2.rotation.y = Math.PI / 2; g2.position.set(sx * 3.5 + sx * 0.72, 1.4, 1.4); }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.6, 4), M(RW(TX.wood, 4, 2), 0x6a5040)); roof.rotation.y = Math.PI / 4; roof.scale.set(0.95, 1, 1.25); roof.position.y = 5.3; BARN.add(roof);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(7, 8), dark); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.04; BARN.add(fl);
  box(0.3, 0.3, 0.3, BASIC(0xffc070), 3.75, 3.6, 2.2, BARN); }
const BARNL = new THREE.PointLight(0xffb060, 3.0, 12, 1.3); BARNL.position.set(-4.2, 3.4, BZ + 2.2); scene.add(BARNL);

// ================= Auto =================
const CAR = new THREE.Group(); scene.add(CAR);
const CP = (x, y, z) => W2(CAR, x, y, z);
{ const body = M(null, 0x5a6a7a), dark = M(null, 0x14161a);
  box(1.8, 0.6, 4.0, body, 0, 0.55, 0, CAR); box(1.76, 0.12, 1.2, body, 0, 0.9, -1.4, CAR); box(1.76, 0.12, 0.8, body, 0, 0.9, 1.6, CAR);
  box(1.62, 0.08, 1.9, body, 0, 1.6, 0.25, CAR);
  for (const [x, z] of [[-0.78, -0.72], [0.78, -0.72], [-0.78, 1.18], [0.78, 1.18]]) box(0.08, 0.7, 0.08, body, x, 1.25, z, CAR);
  box(0.06, 0.45, 1.3, body, 0.88, 1.12, 0.25, CAR);
  for (const [x, z] of [[-0.85, -1.3], [0.85, -1.3], [-0.85, 1.3], [0.85, 1.3]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 8), dark); w.rotation.z = Math.PI / 2; w.position.set(x, 0.32, z); CAR.add(w); }
  box(1.7, 0.22, 0.4, dark, 0, 0.98, -0.92, CAR); // Armaturenbrett
  box(0.5, 0.55, 0.6, dark, -0.4, 0.55, 0.45, CAR); box(0.5, 0.7, 0.12, dark, -0.4, 1.0, 0.75, CAR); box(0.5, 0.55, 0.6, dark, 0.4, 0.55, 0.45, CAR); box(0.5, 0.7, 0.12, dark, 0.4, 1.0, 0.75, CAR); }
const WHL = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 4, 10), M(null, 0x111111)); WHL.position.set(-0.4, 1.05, -0.62); WHL.rotation.x = -0.45; CAR.add(WHL);
const RADC = document.createElement('canvas'); RADC.width = 64; RADC.height = 24; const RADT = new THREE.CanvasTexture(RADC); RADT.magFilter = THREE.NearestFilter;
const RAD = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.08), new THREE.MeshBasicMaterial({ map: RADT })); RAD.position.set(0.05, 1.05, -0.71); RAD.rotation.x = -0.3; CAR.add(RAD);
function radio(t) { const g = RADC.getContext('2d'); const on = t < mark('aus'); g.fillStyle = on ? '#06200c' : '#020302'; g.fillRect(0, 0, 64, 24);
  if (on) { g.fillStyle = '#4aff8a'; g.font = 'bold 14px monospace'; g.fillText('FM 87.6', 3, 17); } RADT.needsUpdate = true; }
const HEADM = BASIC(0xfff4d0); const HL = [-0.6, 0.6].map(x => box(0.36, 0.14, 0.05, HEADM, x, 0.66, -2.01, CAR));
const TAILM = BASIC(0xb01810); [-0.65, 0.65].forEach(x => box(0.3, 0.12, 0.05, TAILM, x, 0.7, 2.01, CAR));
const SPOT = new THREE.SpotLight(0xfff0d0, 4, 45, 0.45, 0.5, 1.2); SPOT.position.set(0, 0.8, -2.1); CAR.add(SPOT); SPOT.target.position.set(0, 0, -20); CAR.add(SPOT.target);
const DASHL = new THREE.PointLight(0x7affb0, 0.5, 2.2, 1.5); DASHL.position.set(-0.2, 1.25, -0.6); CAR.add(DASHL);
const DOOR = new THREE.Group(); DOOR.position.set(-0.9, 0, -0.7); CAR.add(DOOR);
box(0.07, 0.55, 1.35, M(null, 0x5a6a7a), 0, 0.55, 0.68, DOOR); box(0.04, 0.05, 1.3, M(null, 0x5a6a7a), 0, 1.25, 0.68, DOOR);

// ================= Geister =================
const GH = (op, c = 0x9aa8c0, e = 0x1a2230) => new THREE.MeshLambertMaterial({ color: c, emissive: e, transparent: true, opacity: op, depthWrite: false, flatShading: true });
function horse(mat, saddle) {
  const g = new THREE.Group(); scene.add(g); box(0.7, 0.75, 1.9, mat, 0, 1.4, 0, g);
  const nk = box(0.35, 0.95, 0.4, mat, 0, 1.95, 0.95, g); nk.rotation.x = 0.55; const hd = box(0.3, 0.32, 0.7, mat, 0, 2.3, 1.35, g); hd.rotation.x = 0.35;
  const tl = box(0.15, 0.8, 0.15, mat, 0, 1.2, -1.05, g); tl.rotation.x = -0.3;
  const legs = [[-0.24, 0.75], [0.24, 0.75], [-0.24, -0.75], [0.24, -0.75]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 1.1, z); g.add(p); box(0.16, 1.1, 0.18, mat, 0, -0.55, 0, p); return p; });
  if (saddle) { box(0.76, 0.12, 0.7, saddle, 0, 1.83, -0.05, g); box(0.05, 0.6, 0.05, saddle, 0.4, 1.5, 0, g); box(0.05, 0.6, 0.05, saddle, -0.4, 1.5, 0, g); }
  return { g, legs, hd };
}
function rider(op, leader = false) {
  const mat = leader ? GH(0.88, 0x8c9096, 0x14181e) : GH(op); const hmat = leader ? GH(0.8, 0x4a4c52, 0x0a0c10) : GH(op * 1.1, 0x7a88a0);
  const h = horse(hmat); const r = new THREE.Group(); r.position.set(0, 1.85, -0.1); h.g.add(r);
  box(0.5, 0.75, 0.32, mat, 0, 0.45, 0, r); for (const sx of [-1, 1]) { const lg = box(0.16, 0.7, 0.18, mat, sx * 0.42, -0.05, 0.12, r); lg.rotation.x = -0.4; }
  const head = new THREE.Group(); head.position.set(0, 1.02, 0); r.add(head);
  box(0.3, 0.34, 0.32, mat, 0, 0, 0, head); box(0.34, 0.08, 0.36, mat, 0, 0.16, 0, head); box(0.22, 0.03, 0.02, BASIC(0x020203, { transparent: true, opacity: leader ? 1 : op }), 0, 0.03, 0.165, head);
  const arms = [-1, 1].map(sx => { const a = new THREE.Group(); a.position.set(sx * 0.32, 0.75, 0); r.add(a); box(0.13, 0.6, 0.14, mat, 0, -0.28, 0, a); a.rotation.x = -0.5; return a; });
  const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.1), GH(op * 0.8, 0x3a4458, 0x0a0e18)); cape.material.side = THREE.DoubleSide; cape.position.set(0, 0.3, -0.2); cape.rotation.x = 0.25; r.add(cape);
  let drum = null; return { ...h, r, head, arms, drum };
}
function gallop(h, t, sp) { h.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 9 * sp + i * 1.6) * 0.5 * sp; }); }
const LEAD = rider(0.9, true);
const ARMY = []; for (let i = 0; i < 64; i++) ARMY.push(rider(0.32 + rnd() * 0.22));
const DRUM = [0, 1].map(i => { const a = ARMY[i]; const d = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.35, 8), GH(0.6, 0xa09070, 0x201810)); d.rotation.x = Math.PI / 2; d.rotation.z = 0; d.position.set(0, 0.4, 0.45); d.rotation.set(0.6, 0, 0); a.r.add(d); return d; });
const ARMPOS = ARMY.map((a, i) => i < 2 ? V(i ? 2.2 : -2.2, 0, -12) : i < 30 ? V((i % 3 - 1) * 2.4 + (rnd() - 0.5), 0, -14 - Math.floor(i / 3) * 4.2) : V((rnd() < 0.5 ? -1 : 1) * (6 + rnd() * 14), 0, -12 - rnd() * 70));
const EMPTY = horse(GH(0.6, 0x9aa8c0), M(null, 0x5a3a22, { transparent: true, opacity: 0.85 }));

// ================= Menschen =================
const EF = { calm: faceTex({ skin: '#c89a78', hair: '#24160e', female: true, lid: 0.2 }), worry: faceTex({ skin: '#c89a78', hair: '#24160e', female: true, fear: 0.45 }), fear: faceTex({ skin: '#c89a78', hair: '#24160e', female: true, fear: 0.95 }), stare: faceTex({ skin: '#c89a78', hair: '#24160e', female: true, lid: 0.0, fear: 0.25 }) };
const elif = person({ face: EF.calm, top: 0x4a8a9a, pants: 0x4a8a9a, skinHex: 0xc89a78, hairHex: 0x24160e, shoe: 0xe0e0e0, longHair: true, bun: true });
const oldman = person({ face: faceTex({ skin: '#d0a888', hair: '#5a4a3a', fear: 0.6 }), top: 0x5a4a38, pants: 0x3a3028, skinHex: 0xd0a888, hairHex: 0x5a4a3a, shoe: 0x2a1e14 });
const ALLP = [elif, oldman]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// Rückblende: Dorf (weit weg)
const VX = 400;
{ const wall = M(RW(TX.stone, 1, 1), 0xd8d0c0), roofm = M(RW(TX.wood, 2, 2), 0x6a3a2a);
  for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, z = Math.floor(i / 2) * 9 - 18; box(6, 5, 7, wall, VX + side * 7, 2.5, z); const r = new THREE.Mesh(new THREE.ConeGeometry(5.4, 3.4, 4), roofm); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 1.2); r.position.set(VX + side * 7, 6.7, z); scene.add(r);
    plane(0.8, 1, BASIC(i % 3 ? 0xffb050 : 0x0a0a0a), VX + side * 3.98, 2.6, z, side > 0 ? -Math.PI / 2 : Math.PI / 2); }
  const t = box(1.6, 0.08, 1.0, M(RW(TX.wood, 1, 1), 0xffffff), VX + 40, 0.8, 0); box(1.4, 0.8, 0.8, M(null, 0x3a2a1a), VX + 40, 0.4, 0);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.32), M(TX.paper, 0xffffff)); p.rotation.x = -Math.PI / 2; p.rotation.z = 0.15; p.position.set(VX + 40, 0.85, 0); scene.add(p);
  box(0.06, 0.2, 0.06, M(null, 0xe8e0c8), VX + 40.5, 0.94, -0.3); box(0.025, 0.04, 0.025, BASIC(0xffc060), VX + 40.5, 1.06, -0.3); }
const CANDLE = new THREE.PointLight(0xffa850, 0, 4, 1.4); CANDLE.position.set(VX + 40.5, 1.2, -0.3); scene.add(CANDLE);

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a80a0, 0x1a1e24, 1.15); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xb0c0e0, 1.2); moonL.position.set(-60, 80, -40); scene.add(moonL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#03050a'); gr.addColorStop(1, '#1a2430'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(10, 20), BASIC(0xe8e8dc, { fog: false })); moon.position.set(-200, 230, -380); moon.lookAt(0, 0, 0); scene.add(moon); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
function carAt(t) { CAR.position.set(1.5, 0, CZ(t)); radio(t); const on = t < mark('licht'); SPOT.intensity = on ? 4 : 0; HEADM.color.setHex(on ? 0xfff4d0 : 0x2a2a28); TAILM.color.setHex(t < mark('aus') ? 0xb01810 : 0x2a0806); DASHL.intensity = t < mark('aus') ? 0.5 : 0.08;
  DOOR.rotation.y = -1.15 * ease(clamp((t - mark('tuer')) / 1.6, 0, 1));
  const p = elif; resetP(p); p.root.visible = true; sitPose(p); p.root.position.copy(CP(-0.4, 0.1, 0.3)); p.root.rotation.set(0, Math.PI, 0);
  p.R.sh.rotation.x = p.L.sh.rotation.x = -1.0; p.R.el.rotation.x = p.L.el.rotation.x = -0.5; p.R.sh.rotation.z = -0.25; p.L.sh.rotation.z = 0.25; p.faceMat.map = t < mark('hufe') ? EF.calm : EF.worry; }
// Heer am Boden: kommt durch den Nebel, hält an
const LZ = t => -6 - Math.max(0, (mark('halt') - t)) * 7;
function armyAt(t) { const on = t > mark('reiter') - 1.5; const moving = t < mark('halt');
  LEAD.g.visible = on; LEAD.g.position.set(1.5, 0, LZ(t)); LEAD.g.rotation.set(0, 0, 0); gallop(LEAD, t, moving ? 1 : 0);
  const dk = clamp((t - mark('dreht')) / 0.9, 0, 1); LEAD.head.rotation.y = lerp(0.9, -0.05, ease(dk)); LEAD.head.rotation.x = 0.05;
  const hk = clamp((t - mark('hand')) / 0.8, 0, 1); LEAD.arms[1].rotation.x = lerp(-0.5, -2.7, ease(hk)) * (t < mark('drums') + 0.5 ? 1 : lerp(1, 0.2, clamp((t - mark('drums') - 0.5) / 1, 0, 1)));
  const off = LZ(t) + 6;
  ARMY.forEach((a, i) => { const p = ARMPOS[i]; a.g.visible = on; a.g.position.set(p.x + 1.5, 0, p.z + off - 6); a.g.rotation.set(0, 0, 0); gallop(a, t + i, moving ? 1 : 0.0); a.head.rotation.y = 0; a.arms[0].rotation.x = a.arms[1].rotation.x = -0.5; });
  const dr = t > mark('drums'); [0, 1].forEach(i => { ARMY[i].arms[0].rotation.x = ARMY[i].arms[1].rotation.x = dr ? -1.0 + Math.max(0, Math.sin(t * 7.5 + i * 3.14)) * -0.6 : -0.5; });
  EMPTY.g.visible = t > mark('pferd'); EMPTY.g.position.copy(CP(-3.2, 0, 0.2)); EMPTY.g.position.y = 0; EMPTY.g.rotation.set(0, Math.PI / 2 + 0.25, 0); gallop(EMPTY, t, 0); }
// Heer am Himmel (Sage)
function skyArmy(base, t, sp = 1, dir = V(-1, 0, 0)) { LEAD.g.visible = false; EMPTY.g.visible = false;
  ARMY.forEach((a, i) => { const vis = i < 26; a.g.visible = vis; if (!vis) return; const row = Math.floor(i / 5), col = i % 5;
    const p = base.clone().addScaledVector(dir, row * 4 - t * 9 * sp).add(V(0, col * 1.6 - row * 0.6 + Math.sin(i) * 0.8, (col - 2) * 3.2));
    a.g.position.copy(p); a.g.rotation.set(0, Math.atan2(dir.x, dir.z), 0); gallop(a, t + i, 1); a.head.rotation.y = 0; }); }
function tint(fb) { FLASHB = fb; scene.fog.color.copy(fb ? FOGF : FOGN); hemi.color.setHex(fb ? 0xb08a60 : 0x6a80a0); }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); FILL = 0.25; CANDLE.intensity = 0; CAR.visible = true; carAt(TT); armyAt(TT);
  const fk = clamp((TT - mark('nebel')) / 3, 0, 1); scene.fog.density = lerp(0.012, 0.045, fk); scene.fog.color.setHex(fk > 0 ? 0x2a323c : 0x0c1218); if (fk > 0) scene.fog.color.lerpColors(FOGN, new THREE.Color(0x3a4450), fk); }
const reset = resetAll;
const ELH = () => headW(elif);

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Vorblende: Tür offen, Pferd wartet
    reset(); const tt = mark('tuer') + 3 + u; carAt(tt); armyAt(tt); scene.fog.density = 0.045; scene.fog.color.set(0x3a4450); elif.faceMat.map = EF.fear; elif.head.rotation.y = 0.75; FILL = 0.35; look(CP(-1.35, 1.3, -0.75), ELH().add(V(0, -0.05, 0)), 44);
  },
  wald_weit(u, D) {         // Im Odenwald erzählt man sich …
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-6, 4, k), 44, HZ + 120), V(0, 30, HZ - 10), 52);
  },
  schnellerts(u, D) {       // Wenn ein Krieg kommt … Burg Schnellerts
    reset(); const r = RUINS[0]; const k = ease(u / (D + 1)); look(V(r.x + 22, r.y + 4, r.z + lerp(26, 22, k)), V(r.x, r.y + 4, r.z), 46);
  },
  heer_luft(u, D) {         // Durch die Luft.
    reset(); CAR.visible = false; const r = RUINS[0]; skyArmy(V(r.x + 32, r.y + 14, r.z), u, 1); look(V(r.x + 18, r.y + 2, r.z + 34), V(r.x + 22, r.y + 14, r.z), 50);
  },
  trommel(u, D) {           // Mit Pferden, Wagen und Trommeln.
    reset(); CAR.visible = false; const r = RUINS[0]; skyArmy(V(r.x + 40, r.y + 14, r.z), u + 6, 1); ARMY[0].arms[0].rotation.x = ARMY[0].arms[1].rotation.x = -1.0 + Math.max(0, Math.sin(u * 7.5)) * -0.6;
    const p = ARMY[0].g.position; look(p.clone().add(V(-2.5, 2.6, 3.5)), p.clone().add(V(0, 2.2, 0)), 46);
  },
  dorf_alt(u, D) {          // Die Leute haben es gehört. Hufe über den Dächern.
    reset(); tint(true); CAR.visible = false; skyArmy(V(VX + 22, 11, 0), u, 1.2); look(V(VX + 1, 1.7, 14), V(VX, 9, -6), 54);
  },
  akten(u, D) {             // Man schrieb es sogar in Akten.
    reset(); tint(true); CAR.visible = false; LEAD.g.visible = false; ARMY.forEach(a => a.g.visible = false); CANDLE.intensity = 1.8; FILL = 0.2; look(V(VX + 40.1, 1.55, 0.35), V(VX + 40, 0.85, 0), 46);
  },
  weg_steht(u, D) {         // Und wer dem Heer im Weg stand …
    reset(); tint(true); CAR.visible = false; skyArmy(V(VX, 3, -30 + u * 2), u, 1, V(0, 0, 1)); const m = oldman; resetP(m); m.root.position.set(VX, 0, 6); m.root.rotation.set(0, Math.PI, 0); m.head.rotation.x = -0.15;
    ARMY.forEach((a, i) => { if (a.g.visible) a.g.position.z = -40 + u * 9 + Math.floor(i / 5) * -4; });
    look(V(VX + 0.8, 1.5, 10), V(VX - 0.2, 2.4, -6), 50);
  },
  elif_fahrt(u, D) {        // „Komm schon. Nur noch zehn Minuten …“
    reset(); elif.faceMat.map = EF.calm; faceCam(elif, 0.75, 0.25, 0.02, 44);
  },
  auto_wald(u, D) {         // Elif fuhr nach der Nachtschicht durch den Wald.
    reset(); const c = CAR.position; look(V(4, 1.4, c.z - 30 - u * 3), V(1.5, 0.9, c.z), 48);
  },
  ruinen_strasse(u, D) {    // Zwischen den beiden Ruinen. (Detail: Scheune mit offenen Toren)
    reset(); look(V(2.6, 2.0, BZ + 28), V(-4.5, 3.2, BZ - 12), 56);
  },
  radio(u, D) {             // Das Radio rauschte.
    reset(); FILL = 0.25; look(CP(0.2, 1.3, -0.35), CP(0.05, 1.03, -0.72), 42);
  },
  elif_hoch(u, D) {         // Dann hörte sie etwas über dem Auto.
    reset(); elif.faceMat.map = EF.worry; elif.head.rotation.x = -lerp(0, 0.45, ease(u / (D * 0.5))); faceCam(elif, 0.7, 0.35, 0.0, 44);
  },
  dach(u, D) {              // Wie Hufe. Viele Hufe.
    reset(); const c = CAR.position; skyArmy(V(c.x, 4.2, c.z + 30), u, 1.6, V(0, 0, -1)); look(CP(3.6, 6.5, 7), CP(0, 1.2, -2), 52);
  },
  elif_blick(u, D) {        // Bevor Elif anhält:
    reset(); elif.faceMat.map = EF.worry; elif.head.rotation.x = -0.3; elif.head.rotation.y = -0.45; FILL = 0.3; look(CP(0.45, 1.3, -0.1), ELH(), 44);
  },
  elif_cta(u, D) {          // Folg Mystery Lost.
    reset(); elif.faceMat.map = EF.worry; faceCam(elif, lerp(0.8, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  heer_himmel(u, D) {       // Denn dieses Heer reitet nur los, wenn etwas Schlimmes kommt.
    reset(); const c = CAR.position; skyArmy(V(c.x + 28, 15, c.z - 30), u, 1); look(V(c.x - 3, 1.2, c.z - 6 - u * 2), V(c.x + 8, 14, c.z - 30), 52);
  },
  motor(u, D) {             // Der Motor ging aus. Die Scheinwerfer auch.
    reset(); FILL = 0.15; look(CP(0.45, 1.45, 0.95), CP(-0.15, 1.0, -6), 54);
  },
  wald_still(u, D) {        // Im Wald wurde es still.
    reset(); const c = CAR.position; look(V(c.x + 2.5, 1.7, c.z + 10 - u * 0.4), V(c.x, 0.9, c.z), 48);
  },
  nebel_strasse(u, D) {     // Dann kam Nebel über die Straße.
    reset(); FILL = 0.15; look(CP(0.45, 1.45, 0.95), CP(-0.4, 1.2, -30), 56);
  },
  reiter_nebel(u, D) {      // Und im Nebel bewegten sich Reiter.
    reset(); look(CP(-0.6, 1.8, 7), CP(0, 1.8, -30), 50);
  },
  reiter_nah(u, D) {        // Ohne Gesichter. Ohne Geräusch.
    reset(); const p = ARMY[4].g.position; look(p.clone().add(V(-1.8, 3.2, 3.2)), p.clone().add(V(0, 2.9, 0.1)), 42);
  },
  anfuehrer(u, D) {         // Vorne ritt ein Mann in einer alten Rüstung.
    reset(); const p = LEAD.g.position; look(V(2.8, 0.7, -2.6), p.clone().add(V(0, 2.4, 0)), 48);
  },
  vor_auto(u, D) {          // Er hielt an. Direkt vor Elifs Auto.
    reset(); FILL = 0.15; look(CP(0.45, 1.45, 0.95), LEAD.g.position.clone().add(V(0, 2.4, 0)), 50);
  },
  kopf_dreht(u, D) {        // Er drehte den Kopf.
    reset(); const h = W2(LEAD.head, 0, 0, 0); look(h.clone().add(V(0.25, -0.15, 2.0)), h.clone().add(V(0, -0.05, 0)), 40);
  },
  elif_starr(u, D) {        // Und sah sie an.
    reset(); elif.faceMat.map = EF.stare; faceCam(elif, lerp(0.75, 0.55, ease(u / (D + 1))), 0.1, 0.02, 40);
  },
  elif_fragt(u, D) {        // „Was wollt ihr von mir?“
    reset(); elif.faceMat.map = EF.fear; faceCam(elif, 0.7, -0.25, 0.02, 42);
  },
  hand(u, D) {              // Der Reiter hob die Hand.
    reset(); const p = LEAD.g.position; look(p.clone().add(V(-2.6, 1.6, 4.2)), p.clone().add(V(0, 3.0, 0)), 50);
  },
  heer_halt(u, D) {         // Hinter ihm hielt das ganze Heer an. Hunderte.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(9, 7, k), lerp(8, 10, k), 7), V(0, 1.5, -34), 54);
  },
  pferd_leer(u, D) {        // Ein Pferd stand ohne Reiter da. Gesattelt.
    reset(); const p = EMPTY.g.position; look(p.clone().add(V(-3.2, 2.0, -3.0)), p.clone().add(V(0, 1.6, 0)), 48);
  },
  pferd_wartet(u, D) {      // Es wartete.
    reset(); elif.faceMat.map = EF.fear; elif.head.rotation.y = 0.9; FILL = 0.2; look(CP(0.5, 1.35, -0.1), CP(-2.6, 1.5, 0.3), 48);
  },
  stimme(u, D) {            // Eine Stimme sagte leise: …
    reset(); const h = W2(LEAD.head, 0, 0, 0); look(h.clone().add(V(-0.6, -0.5, 1.6)), h.clone(), 44);
  },
  trommeln(u, D) {          // Die Trommeln begannen zu schlagen.
    reset(); const p = ARMY[0].g.position; look(p.clone().add(V(2.4, 2.4, 3.2)), p.clone().add(V(0, 2.2, 0.2)), 46);
  },
  tuer(u, D) {              // Und Elifs Autotür ging von allein auf.
    reset(); FILL = 0.2; look(CP(-3.0, 1.5, -2.6), CP(-0.7, 1.0, 0.1), 50);
  },
  ende(u, D) {              // Aussteigen? Oder Gas geben?
    reset(); const k = ease(u / (D + 2)); look(V(lerp(-9, -11, k), lerp(5, 8, k), lerp(9, 12, k)), V(0, 1, -6), 52);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

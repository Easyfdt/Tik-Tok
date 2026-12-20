// ================= Loreley: Rhein, Felsen, Frachtschiff, Brücke =================
const FOGN = new THREE.Color(0x0a1018), FOGF = new THREE.Color(0x2a1e12);
scene.fog = new THREE.FogExp2(0x0a1018, 0.012); scene.background = new THREE.Color(0x05080c);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  water: ptex(32, 32, (x, y) => { const v = 22 + n() * 14 + (Math.sin(x * 0.8 + y * 0.3) > 0.85 ? 30 : 0); return [v * 0.55, v * 0.8, v * 1.1]; }),
  rock: ptex(32, 32, (x, y) => { const c = (y + ((x * 3) % 7)) % 9 === 0 ? -25 : 0; const v = 80 + n() * 26 + c; return [v * 0.8, v * 0.72, v * 0.66]; }),
  vine: ptex(16, 16, (x, y) => { const v = y % 4 < 2 ? 50 + n() * 20 : 30 + n() * 10; return [v * 0.6, v * 0.85, v * 0.45]; }),
  hull: ptex(16, 16, (x, y) => { const v = 40 + n() * 14 + (y % 8 === 0 ? -15 : 0); return [v, v * 0.95, v * 1.05]; }),
  wood: ptex(16, 16, (x, y) => { const v = 90 + n() * 30 - (y % 4 === 0 ? 25 : 0); return [v * 0.9, v * 0.62, v * 0.38]; }),
};
// Wasser
const WT = RW(TX.water, 80, 80); const WATER = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ map: WT, color: 0x6a8aa8, emissive: 0x04080c }));
WATER.rotation.x = -Math.PI / 2; scene.add(WATER);
// Ufer rechts (+x) mit Loreley-Felsen, links Weinberge
const ROCK = M(RW(TX.rock, 4, 6), 0x9a8a7a);
{ for (let i = 0; i < 10; i++) { const b = box(34 - i * 1.6, 7.2, 46 - i * 2.2, ROCK, 44 - i * 1.3 + (i % 2) * 0.6, 3.6 + i * 7, -70 + (i % 3) * 0.8); b.rotation.y = (i % 2 ? 0.05 : -0.04); }
  for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(2 + rnd() * 5, 0), ROCK); d.position.set(27 + rnd() * 10, rnd() * 64, -94 + rnd() * 48); d.rotation.set(rnd() * 3, rnd() * 3, 0); scene.add(d); }
  const top = new THREE.Mesh(new THREE.DodecahedronGeometry(9, 0), ROCK); top.scale.set(1.0, 0.3, 1.2); top.position.set(36, 70, -70); scene.add(top);
  // Riff im Wasser vor dem Felsen
  for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + rnd() * 2.2, 0), ROCK); d.position.set(15 + rnd() * 9, -0.6 + rnd() * 0.8, -52 - rnd() * 34); scene.add(d); }
  // Ufer und Hänge
  const bank = box(80, 3, 400, M(RW(TX.rock, 8, 40), 0x6a6458), 68, 1.2, 0); const lb = box(80, 3, 400, M(RW(TX.vine, 8, 40), 0x7a8a6a), -64, 1.2, 0);
  for (let z = -200; z < 200; z += 40) { const h = new THREE.Mesh(new THREE.ConeGeometry(40, 50 + rnd() * 20, 6), M(RW(TX.vine, 6, 6), 0x6a7a5a)); h.position.set(-70, 22, z + rnd() * 10); scene.add(h); }
  for (let z = -40; z < 160; z += 45) { if (z > -110 && z < -30) continue; const h = new THREE.Mesh(new THREE.ConeGeometry(36, 55, 6), M(RW(TX.rock, 4, 4), 0x5a6050)); h.position.set(66, 24, z); scene.add(h); }
  // St. Goarshausen am Fuß: Häuser mit Lichtern
  for (let i = 0; i < 12; i++) { const z = -10 - i * 3.2; box(2.6, 3 + rnd() * 2, 3, M(null, 0xb0a898), 29.5 + rnd() * 2, 3, z); const lit = rnd() < 0.5; plane(0.5, 0.6, BASIC(lit ? 0xffb860 : 0x0c1016), 28.1, 3.4, z, -Math.PI / 2); } }

// ================= Frachtschiff =================
const SHIP = new THREE.Group(); scene.add(SHIP);
const HULLM = M(RW(TX.hull, 6, 1), 0x6a3a34);
box(5.6, 2.4, 36, HULLM, 0, 0.6, 0, SHIP); box(5.7, 0.25, 36.1, M(null, 0x1a1a1e), 0, 1.85, 0, SHIP);
{ const bow = new THREE.Mesh(new THREE.ConeGeometry(2.8, 4, 4), HULLM); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.set(1, 1, 0.6); bow.position.set(0, 0.8, -20); SHIP.add(bow);
  for (let i = 0; i < 5; i++) box(4.8, 0.5, 4.6, M(null, 0x2a3a30), 0, 2.15, -14 + i * 5, SHIP); }
// Steuerhaus (Brücke) am Heck, Front zeigt nach -z
const WH = new THREE.Group(); WH.position.set(0, 1.95, 13.5); SHIP.add(WH);
const WALL = M(null, 0xc8c8c0), DARKG = BASIC(0x0a0e14);
box(4.2, 0.12, 3.4, M(null, 0x3a3a3a), 0, 0.06, 0, WH); box(4.4, 0.15, 3.6, WALL, 0, 2.5, 0, WH);
box(4.2, 1.0, 0.1, WALL, 0, 0.5, -1.7, WH); for (const x of [-2.05, -0.7, 0.7, 2.05]) box(0.1, 1.5, 0.1, WALL, x, 1.75, -1.7, WH);
box(0.1, 2.5, 3.4, WALL, -2.1, 1.25, 0, WH); box(0.1, 1.0, 3.4, WALL, 2.1, 0.5, 0, WH); box(0.1, 0.5, 3.4, WALL, 2.1, 2.25, 0, WH); box(4.2, 2.5, 0.1, WALL, 0, 1.25, 1.7, WH);
box(3.6, 0.95, 0.55, M(null, 0x2a2e34), 0, 0.5, -1.35, WH);
const WHEEL = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 4, 10), M(null, 0x1a1a1a)); WHEEL.position.set(0, 1.12, -1.05); WHEEL.rotation.x = -0.5; WH.add(WHEEL);
const SONC = document.createElement('canvas'); SONC.width = 64; SONC.height = 48; const SONT = new THREE.CanvasTexture(SONC); SONT.magFilter = THREE.NearestFilter;
const SON = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.38), new THREE.MeshBasicMaterial({ map: SONT })); SON.position.set(-0.8, 1.2, -1.2); SON.rotation.x = -0.35; WH.add(SON);
function sonar(t) { const g = SONC.getContext('2d'); const k = clamp((t - mark('echo')) / 9, 0, 1); g.fillStyle = '#021208'; g.fillRect(0, 0, 64, 48); g.fillStyle = '#2aff6a'; for (let x = 0; x < 64; x++) { const d = 40 - k * 26 * (x / 64) - Math.sin(x * 0.5) * 1.5; g.fillRect(x, d, 1, 48 - d); }
  g.fillStyle = '#9affb0'; g.font = 'bold 12px monospace'; g.fillText((4.8 - k * 3.9).toFixed(1) + 'm', 2, 12); SONT.needsUpdate = true; }
const RADIO = box(0.5, 0.2, 0.3, M(null, 0x1a1a1a), 0.9, 1.1, -1.35, WH); box(0.06, 0.04, 0.02, BASIC(0xff3a20), 0.75, 1.12, -1.2, WH);
// Goldener Kamm (verstecktes Detail) auf der Konsole
const COMB = new THREE.Group(); COMB.position.set(0.55, 0.99, -1.25); COMB.rotation.y = 0.4; WH.add(COMB);
{ const gm = new THREE.MeshLambertMaterial({ color: 0xffd040, emissive: 0x5a3a00 }); box(0.2, 0.025, 0.03, gm, 0, 0, -0.03, COMB); for (let i = 0; i < 9; i++) box(0.008, 0.01, 0.06, gm, -0.09 + i * 0.0225, 0, 0.015, COMB); }
const WHL = new THREE.PointLight(0x6affa0, 0.6, 4, 1.5); WHL.position.set(0, 1.4, -0.8); WH.add(WHL);
const PUD = new THREE.Mesh(new THREE.CircleGeometry(0.5, 12), new THREE.MeshLambertMaterial({ color: 0x0a1a24, emissive: 0x0a1a24 })); PUD.rotation.x = -Math.PI / 2; PUD.position.set(0, 0.13, 0.7); WH.add(PUD);
const DROPS = []; for (let i = 0; i < 10; i++) { const d = box(0.02, 0.05, 0.02, BASIC(0x9ab8d0), 0, 0, 0, WH); DROPS.push(d); }
// Bank mit schlafendem Kapitän
box(0.7, 0.4, 1.6, M(null, 0x4a3a2a), 1.6, 0.25, 0.6, WH);
// Mastlicht
box(0.1, 2.5, 0.1, M(null, 0x2a2a2a), 0, 3.7, 0.5, WH); box(0.15, 0.15, 0.15, BASIC(0xffffff), 0, 5.0, 0.5, WH);
// Rückblende: Holzkahn
const BOAT = new THREE.Group(); scene.add(BOAT);
{ const wm = M(RW(TX.wood, 3, 1), 0xffffff); box(1.9, 0.6, 6, wm, 0, 0.3, 0, BOAT); const b = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.6, 4), wm); b.rotation.set(-Math.PI / 2, Math.PI / 4, 0); b.scale.set(1, 1, 0.6); b.position.set(0, 0.35, -3.6); BOAT.add(b); }

// ================= Figuren =================
const LF = { calm: faceTex({ skin: '#dcb498', hair: '#5a3a22', lid: 0.15 }), worry: faceTex({ skin: '#dcb498', hair: '#5a3a22', fear: 0.45 }), fear: faceTex({ skin: '#dcb498', hair: '#5a3a22', fear: 0.95 }), stare: faceTex({ skin: '#dcb498', hair: '#5a3a22', lid: 0.0, fear: 0.2 }) };
const lukas = person({ face: LF.calm, top: 0xd06a20, pants: 0x2a3040, skinHex: 0xdcb498, hairHex: 0x5a3a22, shoe: 0x1a1a1a, cap: 0x2a3a5a });
const capt = person({ face: faceTex({ skin: '#d0a888', hair: '#8a8a8a', lid: 1 }), top: 0x2a3a5a, pants: 0x2a2a2a, skinHex: 0xd0a888, hairHex: 0x8a8a8a, shoe: 0x1a1a1a });
const HAIRM = 0xe0b040;
const lore = person({ face: faceTex({ skin: '#ecd8c8', hair: '#e0b040', female: true, lid: 0.25 }), top: 0xe8e4dc, pants: 0xe8e4dc, skinHex: 0xecd8c8, hairHex: HAIRM, shoe: 0xecd8c8, longHair: true });
{ const sk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.5, 1.0, 8, 1, true), M(null, 0xe8e4dc, { side: THREE.DoubleSide })); sk.position.y = -0.42; lore.hips.add(sk);
  lore.root.traverse(o => { if (o.material && o.material.color && o.material.color.getHex() === HAIRM) { o.material = o.material.clone(); o.material.emissive = new THREE.Color(0x4a3200); } });
  const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.75, 8, 1, true, 1.0, 2 * Math.PI - 2.0), new THREE.MeshLambertMaterial({ color: HAIRM, emissive: 0x4a3200, side: THREE.DoubleSide })); lh.position.set(0, -0.32, -0.01); lore.head.add(lh); }
const LCOMB = box(0.14, 0.03, 0.025, new THREE.MeshLambertMaterial({ color: 0xffd040, emissive: 0x5a3a00 }), 0, -0.36, 0.03, lore.R.el);
const wet = person({ face: faceTex({ skin: '#a8b0b0', hair: '#6a5a30', female: true, lid: 0.0 }), top: 0x9a9a94, pants: 0x9a9a94, skinHex: 0xa8b0b0, hairHex: 0x6a5a30, shoe: 0xa8b0b0, longHair: true });
{ const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.8, 8, 1, true, 1.0, 2 * Math.PI - 2.0), M(null, 0x5a4a28, { side: THREE.DoubleSide })); lh.position.set(0, -0.34, 0); wet.head.add(lh);
  const lf = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.45), M(null, 0x5a4a28, { side: THREE.DoubleSide })); lf.position.set(0, -0.12, 0.125); wet.head.add(lf); }
const men = [0, 1].map(i => person({ face: faceTex({ skin: '#d0a888', hair: '#4a3a2a', lid: 0.1, fear: 0.3 }), top: [0x5a4a3a, 0x4a5040][i], pants: 0x3a3028, skinHex: 0xd0a888, hairHex: 0x4a3a2a, shoe: 0x2a1e14, cap: 0x3a2a1a }));
const ALLP = [lukas, capt, lore, wet, ...men]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a80a8, 0x202630, 1.25); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xb0c0e0, 1.5); moonL.position.set(-60, 80, 20); scene.add(moonL);
const torch = new THREE.PointLight(0xff9040, 0, 14, 1.4); scene.add(torch);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const LOREL = new THREE.PointLight(0xffe0a0, 3.5, 22, 1.2); LOREL.position.set(26, 73, -63); scene.add(LOREL);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#02040a'); gr.addColorStop(1, '#162232'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(500, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(9, 20), BASIC(0xeeeee4, { fog: false })); moon.position.set(-150, 190, -330); moon.lookAt(0, 0, 0); scene.add(moon); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
const SHZ = t => 62 - t * 0.95; // Schiff fährt nach -z auf den Felsen zu
const WP = (x, y, z) => W2(WH, x, y, z); // Punkt im Steuerhaus
const LP = V(26.5, 71.2, -64.5); // Sitzplatz der Loreley
function loreAt(t, show = true) { const p = lore; resetP(p); p.root.visible = show && t < mark('weg'); p.root.position.copy(LP); p.root.rotation.set(0, -Math.PI / 2 - 0.35, 0);
  const st = clamp((t - mark('stand')) / 1.2, 0, 1);
  if (st <= 0) { p.LL.th.rotation.x = p.RL.th.rotation.x = -1.5; p.LL.sh.rotation.x = p.RL.sh.rotation.x = 1.4; p.hips.position.y = 0.42; }
  const c = Math.sin(t * 1.3); p.R.sh.rotation.x = -2.5 + c * 0.25; p.R.sh.rotation.z = 0.5; p.R.el.rotation.x = -1.0; p.head.rotation.z = 0.12; p.L.sh.rotation.x = -0.3; LCOMB.visible = true; }
function shipAt(t) { SHIP.position.set(8, 0, SHZ(t)); WT.offset.y = t * 0.05; sonar(t);
  const p = lukas; resetP(p); p.root.visible = true; p.root.position.copy(WP(0, 0.06, -0.45)); p.root.rotation.set(0, Math.PI, 0); p.R.sh.rotation.x = p.L.sh.rotation.x = -0.75; p.R.el.rotation.x = p.L.el.rotation.x = -0.4; p.R.sh.rotation.z = -0.2; p.L.sh.rotation.z = 0.2;
  const c = capt; resetP(c); c.root.visible = true; c.root.rotation.set(-Math.PI / 2, Math.PI / 2, 0); c.root.position.copy(WP(1.6, 0.5, 1.35)); 
  const w = wet; w.root.visible = t > mark('drip'); resetP(w); w.root.visible = t > mark('drip'); w.root.position.copy(WP(0.15, 0.06, 0.55)); w.root.rotation.set(0, Math.PI + 0.1, 0); w.head.rotation.x = 0.25; w.L.sh.rotation.x = w.R.sh.rotation.x = 0.05;
  const pk = clamp((t - mark('drip')) / 14, 0, 1); PUD.visible = t > mark('drip'); PUD.scale.setScalar(0.4 + pk * 2.2);
  DROPS.forEach((d, i) => { d.visible = t > mark('drip'); const ph = (t * 1.3 + i * 0.37) % 1; d.position.set(0.15 + Math.sin(i * 2.1) * 0.18, 1.5 - ph * 1.4, 0.55 + Math.cos(i * 1.7) * 0.12); }); }
function tint(fb) { FLASHB = fb; scene.fog.color.copy(fb ? FOGF : FOGN); hemi.color.setHex(fb ? 0xb08a60 : 0x6a80a8); }
function resetAll() { for (const p of ALLP) p.root.visible = false; BOAT.visible = false; SHIP.visible = true; tint(false); FILL = 0.25; torch.intensity = 0; shipAt(TT); loreAt(TT); scene.fog.density = 0.007; }
const reset = resetAll;
function boatAt(t, sink = 0) { SHIP.visible = false; BOAT.visible = true; BOAT.position.set(13 - t * 0.2, -sink * 1.4, -45 - t * 0.9); BOAT.rotation.set(0, 0.15, sink * 0.5);
  men.forEach((m, i) => { resetP(m); m.root.visible = true; m.root.position.copy(W2(BOAT, 0, 0.15, -1 + i * 2.2)); m.root.rotation.set(0, Math.PI / 2 + 0.3, sink * 0.5); m.LL.th.rotation.x = m.RL.th.rotation.x = -1.5; m.LL.sh.rotation.x = m.RL.sh.rotation.x = 1.4; m.hips.position.y = 0.5; m.head.rotation.x = -0.7; m.chest.rotation.x = -0.2; }); }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Vorblende: nasse Gestalt hinter Lukas
    reset(); SHIP.visible = true; const tt = mark('drip') + 6 + u; shipAt(tt); loreAt(tt, false); lukas.faceMat.map = LF.fear; FILL = 0.3; const h = headW(lukas); look(h.clone().add(V(0.35, 0.02, -0.9)), h.clone().add(V(-0.05, 0.05, 0)), 46);
  },
  rhein_weit(u, D) {        // Am Rhein, bei Sankt Goarshausen …
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-10, -6, k), 9, 30), V(22, 30, -70), 52);
  },
  fels_unten(u, D) {        // Die Loreley.
    reset(); const k = ease(u / (D + 1)); look(V(10, 1.5, -40), V(28, lerp(40, 60, k), -66), 56);
  },
  frau_oben(u, D) {         // dass dort oben eine Frau saß
    reset(); scene.fog.density = 0.002; look(V(8, 80, -42), V(26.5, 71.8, -64.5), lerp(20, 15, ease(u / (D + 1))));
  },
  kamm(u, D) {              // Sie kämmte ihr goldenes Haar
    reset(); FILL = 0.3; const h = headW(lore); look(h.clone().add(V(-0.9, 0.05, 0.6)), h.clone().add(V(0, -0.1, 0)), 40);
  },
  singt(u, D) {             // Und sie sang
    reset(); FILL = 0.3; const h = headW(lore); look(h.clone().add(V(-1.2, -0.1, -0.3)), h.clone().add(V(0, -0.05, 0)), 38);
  },
  schiffer(u, D) {          // Die Schiffer, die sie hörten …
    reset(); tint(true); boatAt(u); FILL = 0.3; const b = BOAT.position; look(V(b.x - 3, 1.6, b.z + 3), V(b.x, 1.2, b.z), 46);
  },
  boot_fels(u, D) {         // Nicht mehr auf das Wasser …
    reset(); tint(true); boatAt(u + 4); const b = BOAT.position; look(V(b.x - 8, 2.5, b.z + 10), V(b.x + 4, 1, b.z - 8), 48);
  },
  boot_sinkt(u, D) {        // Und der Rhein nahm sie
    reset(); tint(true); boatAt(9, ease(u / D)); const b = BOAT.position; look(V(b.x - 6, 2.0, b.z + 6), V(b.x, 0.2, b.z), 46);
  },
  rhein_heute(u, D) {       // An keiner Stelle sind so viele Schiffe gesunken
    reset(); const k = ease(u / (D + 1)); look(V(16, 0.6, -45), V(lerp(10, 18, k), 0.5, -80), 50);
  },
  lukas_funk(u, D) {        // „Kapitän? Hören Sie das auch?“
    reset(); lukas.faceMat.map = LF.worry; lukas.head.rotation.y = 0.6; faceCam(lukas, 0.9, 0.3, 0.03, 42);
  },
  schiff_nacht(u, D) {      // Lukas war neunzehn … Frachtschiff
    reset(); const s = SHIP.position; look(V(s.x - 14, 6, s.z - 30), V(s.x, 2, s.z), 46);
  },
  kapitaen(u, D) {          // Der Kapitän schlief
    reset(); FILL = 0.3; const c = headW(capt); look(c.clone().add(V(-0.8, 0.5, -0.3)), c.clone().add(V(0, -0.2, 0.3)), 44);
  },
  steuer(u, D) {            // Lukas stand allein am Steuer (Detail: goldener Kamm auf der Konsole)
    reset(); FILL = 0.3; look(WP(-1.3, 1.75, 0.6), WP(0.2, 0.95, -1.25), 46);
  },
  fels_kommt(u, D) {        // Und von oben, vom Felsen, kam ein Lied
    reset(); look(WP(0.6, 1.7, -0.2), V(26, 50, -66), 50);
  },
  lukas_blick(u, D) {       // Bevor Lukas nach oben sieht:
    reset(); lukas.faceMat.map = LF.worry; FILL = 0.3; look(WP(1.4, 1.6, -0.9), WP(-0.1, 1.5, -0.45), 44);
  },
  lukas_cta(u, D) {         // Folg Mystery Lost.
    reset(); lukas.faceMat.map = LF.worry; faceCam(lukas, lerp(0.95, 0.75, ease(u / (D + 1))), 0.15, 0.03, 40);
  },
  fels_nacht(u, D) {        // wer dieses Lied einmal hört …
    reset(); const s = SHIP.position; look(V(s.x + 4, 3, s.z + 26), V(24, 40, -68), 50);
  },
  fenster(u, D) {           // Das Lied hatte keine Worte
    reset(); FILL = 0.2; look(WP(0.3, 1.5, 0.6), WP(0.2, 1.6, -3), 52);
  },
  lukas_hebt(u, D) {        // Lukas hob den Kopf
    reset(); lukas.faceMat.map = LF.stare; lukas.head.rotation.x = -lerp(0, 0.5, ease(u / (D * 0.6))); lukas.head.rotation.y = -0.4; faceCam(lukas, 0.9, -0.4, -0.05, 42);
  },
  frau_fels(u, D) {         // Oben auf dem Felsen saß eine Frau
    reset(); scene.fog.density = 0.002; look(V(10, 79, -44), LP.clone().add(V(0, 1.0, 0)), lerp(18, 12, ease(u / (D + 1))));
  },
  haar_gold(u, D) {         // Ihr Haar leuchtete im Mondlicht wie Gold
    reset(); FILL = 0.3; const h = headW(lore); look(h.clone().add(V(-0.5, 0.25, -1.0)), h.clone().add(V(0, -0.2, 0)), 40);
  },
  kaemmt(u, D) {            // Und sie kämmte es. Langsam.
    reset(); FILL = 0.3; const h = headW(lore); look(h.clone().add(V(-1.6, -0.3, 0.6)), h.clone().add(V(0, -0.3, 0)), 42);
  },
  lukas_starr(u, D) {       // Lukas wollte wegsehen. Aber er konnte nicht.
    reset(); lukas.faceMat.map = LF.stare; lukas.head.rotation.x = -0.5; lukas.head.rotation.y = -0.4; faceCam(lukas, lerp(0.9, 0.65, ease(u / (D + 1))), -0.3, -0.05, 40);
  },
  funk(u, D) {              // Das Funkgerät rauschte
    reset(); FILL = 0.35; look(WP(0.6, 1.4, -0.75), WP(0.9, 1.1, -1.35), 40);
  },
  echolot(u, D) {           // Das Echolot piepte immer schneller
    reset(); FILL = 0.3; look(WP(-0.75, 1.5, -0.7), WP(-0.8, 1.2, -1.2), 40);
  },
  unterwasser(u, D) {       // Unter dem Schiff wurde das Wasser flach
    reset(); scene.fog.density = 0.06; scene.fog.color.setHex(0x061a1c); const s = SHIP.position; look(V(s.x + 5, -1.6, s.z - 12), V(s.x, 0, s.z - 20), 56);
  },
  lukas_schreit(u, D) {     // „Hör auf! Bitte hör auf zu singen!“
    reset(); lukas.faceMat.map = LF.fear; lukas.head.rotation.x = -0.4; lukas.head.rotation.y = -0.4; faceCam(lukas, 0.85, -0.25, -0.03, 42);
  },
  frau_steht(u, D) {        // Da hörte das Lied auf. Die Frau stand auf.
    reset(); scene.fog.density = 0.002; look(V(10, 79, -44), LP.clone().add(V(0, 1.2, 0)), 16);
  },
  fels_leer(u, D) {         // Und dann war sie nicht mehr oben.
    reset(); scene.fog.density = 0.002; look(V(10, 79, -44), LP.clone().add(V(0, 1.2, 0)), 16);
  },
  deck_tropf(u, D) {        // Auf dem Deck, direkt hinter Lukas, tropfte Wasser.
    reset(); FILL = 0.3; look(WP(-0.9, 0.5, 1.0), WP(0.15, 0.2, 0.55), 46);
  },
  hinter_lukas(u, D) {      // Du hast mich gehört. Jetzt schau mich an.
    reset(); lukas.faceMat.map = LF.fear; FILL = 0.25; const h = headW(lukas); look(h.clone().add(V(0.3, 0.0, -lerp(1.1, 0.85, ease(u / (D + 1))))), h.clone().add(V(0, 0.08, 0.3)), 44);
  },
  pfuetze(u, D) {           // die Pfütze wurde größer
    reset(); FILL = 0.35; look(WP(-0.3, 1.3, -0.3), WP(0.1, 0.1, 0.8), 50);
  },
  bug_fels(u, D) {          // Und das Schiff fuhr weiter auf den Felsen zu
    reset(); const s = SHIP.position; look(V(s.x + 1, 4.5, s.z - 17), V(20, 2, s.z - 60), 52);
  },
  ende(u, D) {              // Was glaubst du, wer sie wirklich ist?
    reset(); const s = SHIP.position; const k = ease(u / (D + 2)); look(V(s.x - 12, lerp(8, 10, k), s.z + 18), V(18, 18, -66), 50);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

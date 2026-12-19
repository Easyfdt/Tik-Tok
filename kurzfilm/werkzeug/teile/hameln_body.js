// ================= Hameln: Altstadt, Bungelosenstraße, Wohnung, Stadttor, Koppenberg =================
const FOGN = new THREE.Color(0x0a0e14), FOGF = new THREE.Color(0x2a1e12);
scene.fog = new THREE.FogExp2(0x0a0e14, 0.035); scene.background = new THREE.Color(0x04060a);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const ryTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

const TX = {
  cobble: ptex(32, 32, (x, y) => { const e = (x % 8 === 0) || ((y + (Math.floor(x / 8) % 2) * 4) % 8 === 0); const v = e ? 40 : 92 + n() * 30; return [v * 0.95, v * 0.93, v * 0.9]; }),
  timber: ctex(64, 64, (g) => { g.fillStyle = '#cfc2a4'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.08})`; g.fillRect(n() * 64, n() * 64, 2, 2); }
    g.fillStyle = '#3a281c'; for (const x of [0, 30, 60]) g.fillRect(x, 0, 5, 64); for (const y of [0, 30, 59]) g.fillRect(0, y, 64, 5);
    g.strokeStyle = '#3a281c'; g.lineWidth = 4; g.beginPath(); g.moveTo(5, 30); g.lineTo(30, 5); g.moveTo(35, 5); g.lineTo(60, 30); g.stroke(); }),
  roof: ptex(16, 16, (x, y) => { const v = (y % 4 === 0 ? 30 : 70) + n() * 18; return [v * 1.1, v * 0.55, v * 0.45]; }),
  wall: ptex(16, 16, (x, y) => { const v = 120 + n() * 20 + ((x + y) % 8 === 0 ? 14 : 0); return [v * 0.8, v * 0.74, v * 0.62]; }),
  grass: ptex(16, 16, () => { const v = 40 + n() * 25; return [v * 0.6, v * 0.8, v * 0.5]; }),
  patch: ptex(8, 8, (x, y) => { const k = (Math.floor(x / 2) + Math.floor(y / 2) * 3) % 4; return [[170, 40, 36], [200, 160, 40], [50, 110, 60], [140, 60, 120]][k]; }),
};
const TIM = M(RW(TX.timber, 1, 1), 0xffffff);
const ROOF = M(RW(TX.roof, 3, 3), 0x9a8a80);
const WINDARK = BASIC(0x0c1016), WINLIT = BASIC(0xffb860), DOOR = M(null, 0x2a1a12);

// ================= Straßen =================
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M(RW(TX.cobble, 160, 160), 0x6a6660)); g.rotation.x = -Math.PI / 2; scene.add(g); }
function house(cx, cz, w, d, h, face, lit = 0) { // face: Richtung der Front (+x, -x, +z, -z)
  const tm = M(RW(TX.timber, Math.max(1, Math.round((face === 'x' || face === '-x' ? d : w) / 2)), Math.round(h / 2.2)), 0xffffff);
  box(w, h, d, tm, cx, h / 2, cz);
  const sh = new THREE.Shape(); const gw = face === 'x' || face === '-x' ? d : w; const rh = gw * 0.75;
  sh.moveTo(-gw / 2 - 0.2, 0); sh.lineTo(gw / 2 + 0.2, 0); sh.lineTo(0, rh); sh.lineTo(-gw / 2 - 0.2, 0);
  const depth = face === 'x' || face === '-x' ? w : d; const rg = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); rg.translate(0, 0, -depth / 2);
  const r = new THREE.Mesh(rg, ROOF); r.position.set(cx, h, cz); if (face === 'x' || face === '-x') r.rotation.y = Math.PI / 2; scene.add(r);
  const gab = new THREE.Mesh(new THREE.ShapeGeometry(sh), TIM); gab.position.set(cx, h, cz); scene.add(gab);
  const s = face === 'x' ? 1 : face === '-x' ? -1 : face === 'z' ? 1 : -1;
  if (face === 'x' || face === '-x') { gab.position.x += s * (w / 2 + 0.01); gab.rotation.y = s * Math.PI / 2; } else { gab.position.z += s * (d / 2 + 0.01); if (s < 0) gab.rotation.y = Math.PI; }
  const floors = Math.floor(h / 2.6); const nw = Math.max(1, Math.floor(gw / 1.8));
  for (let f = 1; f <= floors; f++) for (let i = 0; i < nw; i++) { const off = (i - (nw - 1) / 2) * (gw / nw); const y = f * 2.6 - 0.9; if (y > h - 0.6) continue;
    const isLit = lit > 0 && rnd() < lit; const m = isLit ? WINLIT : WINDARK;
    if (face === 'x' || face === '-x') plane(0.7, 1.0, m, cx + s * (w / 2 + 0.02), y, cz + off, s * Math.PI / 2); else plane(0.7, 1.0, m, cx + off, y, cz + s * (d / 2 + 0.02), s < 0 ? Math.PI : 0); }
  return { cx, cz, w, d, h }; }
// Bungelosenstraße (x ∈ [-2.2, 2.2], z von 5 nach -50)
let zz = -1; while (zz > -52) { const l = 4.5 + rnd() * 2.5; house(-5.2, zz - l / 2, 6, l - 0.05, 7 + rnd() * 3, 'x', 0.04); zz -= l; }
zz = -1; while (zz > -52) { const l = 4.5 + rnd() * 2.5; house(5.2, zz - l / 2, 6, l - 0.05, 7 + rnd() * 3, '-x', 0.04); zz -= l; }
box(20, 12, 2, TIM, 0, 6, -54);
// Osterstraße (z ∈ [5, 15]) Südzeile mit Lücke, Nordzeile mit Sabines Haus
for (const sx of [-1, 1]) { let xx = 2.2; while (xx < 40) { const l = 5 + rnd() * 2; house(sx * (xx + l / 2), 2, l - 0.05, 6, 8 + rnd() * 3, 'z', 0.12); xx += l; } }
{ let xx = -40; while (xx < 40) { const l = 5 + rnd() * 2; if (!(xx < 8 && xx + l > 8)) house(xx + l / 2, 18, l - 0.05, 6, 8 + rnd() * 3, '-z', 0.12); else { house(8, 18, 6, 6, 10, '-z', 0); xx = 11 - l; } xx += l; } }
// Sabines Haus: Tür + offenes Fenster (Tims Zimmer) + Licht
box(1.1, 2.1, 0.1, DOOR, 8, 1.05, 15.0);
const SWIN = plane(0.8, 1.1, WINLIT, 9.3, 4.3, 14.97, 0);
const SHUT = box(0.42, 1.1, 0.05, M(null, 0x3a2a1e), 9.3 + 0.62, 4.3, 14.8); SHUT.rotation.y = -1.1;
// Straßenschild
const SIGN = plane(2.4, 0.5, BASIC(0xffffff), -4.0, 3.2, 5.03, 0);
SIGN.material.map = ctex(256, 52, (g) => { g.fillStyle = '#e8e4da'; g.fillRect(0, 0, 256, 52); g.strokeStyle = '#1a1a1a'; g.lineWidth = 4; g.strokeRect(4, 4, 248, 44); g.fillStyle = '#141414'; g.font = 'bold 22px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BUNGELOSENSTRASSE', 128, 27); });
SIGN.material.needsUpdate = true;
// Laternen
const LANT = []; for (const [x, z] of [[-2.1, 4.2], [2.1, -12], [-2.1, -16], [2.1, -30], [12, 14.6], [-10, 14.6], [-24, 5.3]]) { box(0.25, 0.4, 0.25, BASIC(0xffc070), x, 3.3, z); const l = new THREE.PointLight(0xffa850, 2.2, 9, 1.4); l.position.set(x, 3.0, z); scene.add(l); LANT.push(l); }
// Lahmes Kind: Türnische
box(0.08, 2.0, 1.2, BASIC(0x08080a), -2.17, 1.0, -16.6);
// Stadttor + Feld + Koppenberg
{ const tw = M(RW(TX.wall, 3, 4), 0xa89880); box(6, 14, 4, tw, -40, 7, 2); box(6, 14, 4, tw, -40, 7, 18); box(6, 6, 20, tw, -40, 11, 10); const ar = plane(10, 8, BASIC(0x050608), -37, 4, 10, Math.PI / 2); ar.visible = false;
  const tr = new THREE.Mesh(new THREE.ConeGeometry(4.2, 4, 4), ROOF); tr.position.set(-40, 16, 10); tr.rotation.y = Math.PI / 4; scene.add(tr);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(160, 120), M(RW(TX.grass, 40, 30), 0x6a7a5a)); f.rotation.x = -Math.PI / 2; f.position.set(-122, 0.02, 10); scene.add(f);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(80, 2), M(RW(TX.cobble, 20, 1), 0x8a7a60)); p.rotation.x = -Math.PI / 2; p.position.set(-82, 0.03, 10); scene.add(p);
  const hill = new THREE.Mesh(new THREE.ConeGeometry(34, 26, 9), M(RW(TX.grass, 8, 4), 0x3a4a30)); hill.position.set(-140, 8, 10); hill.scale.z = 0.7; scene.add(hill);
  const TP = []; for (let i = 0; i < 70; i++) TP.push([-50 - rnd() * 90, 0, (rnd() < 0.5 ? -1 : 1) * (8 + rnd() * 40) + 10]);
  scatter(new THREE.IcosahedronGeometry(2.4, 0), M(null, 0x1e2a1a), TP.map(([x, y, z]) => [x, 3, z]), (o, p) => { o.position.set(...p); o.scale.set(1, 1.4 + rnd(), 1); }); }

// ================= Wohnung (Innenräume weit weg) =================
const RA = V(200, 0, 0), RB = V(212, 0, 0);
function room(c, wallHex) { const m = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, 4.4), M(RW(TX.wall, 3, 2), wallHex, { side: THREE.BackSide })); m.position.set(c.x, 1.4, c.z); scene.add(m);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), M(RW(TX.wall, 6, 6), 0x6a4a30)); fl.rotation.x = -Math.PI / 2; fl.position.set(c.x, 0.01, c.z); scene.add(fl); }
room(RA, 0x8a9ab0); room(RB, 0xb0a090);
// Tims Zimmer: Bett, Fenster (Wand +x), Vorhang, Tür (Wand -z)
box(0.95, 0.35, 1.9, M(null, 0x5a3a22), RA.x - 1.2, 0.18, RA.z - 0.6); const MATT = box(0.85, 0.12, 1.8, M(null, 0xd8d8e0), RA.x - 1.2, 0.41, RA.z - 0.6);
const BLANK = box(0.9, 0.12, 1.1, M(null, 0x5a7ab0), RA.x - 1.2, 0.5, RA.z - 0.25); const PILL = box(0.6, 0.1, 0.35, M(null, 0xe8e8e8), RA.x - 1.2, 0.52, RA.z - 1.3);
const TWIN = plane(1.1, 1.3, BASIC(0x10182a), RA.x + 2.18, 1.6, RA.z + 0.6, -Math.PI / 2); box(0.06, 1.4, 0.06, M(null, 0xd0d0d0), RA.x + 2.17, 1.6, RA.z + 0.6);
const CURT = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 1.6, 1, 6), M(null, 0xd8d0b8, { side: THREE.DoubleSide })); CURT.position.set(RA.x + 1.95, 1.55, RA.z + 0.2); CURT.rotation.y = -Math.PI / 2; scene.add(CURT);
const CURP = CURT.geometry.attributes.position.array.slice();
function curtain(t, amp) { const p = CURT.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = CURP[i * 3 + 1]; const k = (0.8 - y) / 1.6; p.setZ(i, Math.sin(t * 2.2 + y * 3) * amp * k); } p.needsUpdate = true; }
plane(0.9, 2.0, BASIC(0x6a5034), RA.x + 0.5, 1.0, RA.z - 2.18, 0);
const NL = new THREE.PointLight(0xffb070, 0.6, 4, 1.5); NL.position.set(RA.x - 1.8, 0.5, RA.z + 0.4); scene.add(NL); box(0.12, 0.12, 0.12, BASIC(0xffc080), RA.x - 1.95, 0.45, RA.z + 0.4);
// Sabines Zimmer
box(1.6, 0.35, 2.0, M(null, 0x4a3020), RB.x, 0.18, RB.z - 0.6); box(1.5, 0.12, 1.9, M(null, 0xd8d4cc), RB.x, 0.41, RB.z - 0.6); box(1.55, 0.12, 1.2, M(null, 0x8a6a6a), RB.x, 0.5, RB.z - 0.15); box(1.2, 0.1, 0.35, M(null, 0xe8e8e8), RB.x, 0.52, RB.z - 1.35);
const LL2 = new THREE.PointLight(0xa8b8e0, 1.4, 4, 1.3); scene.add(LL2);
const NL2 = new THREE.PointLight(0x8aa0c8, 0.5, 5, 1.5); NL2.position.set(RB.x + 1.5, 1.6, RB.z + 1); scene.add(NL2);

// ================= Figuren =================
const SF = { calm: faceTex({ skin: '#e0bca0', hair: '#4a3020', female: true, lid: 0.1 }), worry: faceTex({ skin: '#e0bca0', hair: '#4a3020', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e0bca0', hair: '#4a3020', female: true, fear: 0.95 }) };
const sabine = person({ face: SF.calm, top: 0x9a8aa8, pants: 0x4a4a5a, skinHex: 0xe0bca0, hairHex: 0x4a3020, shoe: 0x2a2a2a, longHair: true });
const KC = [0x6a5a40, 0x5a4a3a, 0x7a6a4a, 0x4a4030, 0x8a7a5a, 0x5a5048, 0x6a4a30, 0x7a7060];
const kids = []; for (let i = 0; i < 21; i++) { const k = person({ face: faceTex({ skin: '#d8b8a0', hair: pick(['#3a2a1a', '#6a4a2a', '#8a6a3a', '#2a1e14']), lid: 0.55 }), top: KC[i % 8], pants: KC[(i + 3) % 8], skinHex: 0xd8b8a0, hairHex: pick([0x3a2a1a, 0x6a4a2a, 0x8a6a3a]), shoe: 0x2a1e14, hoodUp: i % 4 === 1 });
  k.root.scale.setScalar(0.56 + rnd() * 0.12); kids.push(k); }
const TF = faceTex({ skin: '#e8c8b0', hair: '#7a5a3a', lid: 0.6 });
const tim = person({ face: TF, top: 0x8aa8c8, pants: 0x8aa8c8, skinHex: 0xe8c8b0, hairHex: 0x7a5a3a, shoe: 0xe0c0a8 }); tim.root.scale.setScalar(0.58);
const lahm = person({ face: faceTex({ skin: '#d0b098', hair: '#5a3a22', lid: 0.2 }), top: 0x5a4a34, pants: 0x4a3a28, skinHex: 0xd0b098, hairHex: 0x5a3a22, shoe: 0x2a1e14 }); lahm.root.scale.setScalar(0.6);
const CRUTCH = new THREE.Group(); { const cm = M(null, 0x6a4a2a); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.25, 5), cm); c.position.y = 0.62; CRUTCH.add(c); box(0.22, 0.05, 0.06, cm, 0, 1.25, 0, CRUTCH); } scene.add(CRUTCH);
const piper = person({ face: faceTex({ skin: '#b8a490', hair: '#2a1e14', lid: 0.45 }), top: 0xffffff, pants: 0xb04030, skinHex: 0xb8a490, hairHex: 0x2a1e14, shoe: 0x2a1a10 });
piper.root.traverse(o => { if (o.material && o.material !== piper.faceMat && o.material.color && o.material.color.getHex() === 0xffffff && o.material.map) o.material = M(RW(TX.patch, 2, 2), 0xffffff); });
{ const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.95, 8, 1, true), M(RW(TX.patch, 3, 2), 0xffffff, { side: THREE.DoubleSide })); coat.position.y = -0.3; piper.hips.add(coat);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 10), M(null, 0x3a2a1a)); brim.position.y = 0.09; piper.head.add(brim);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.3, 8), M(null, 0xa03028)); hat.position.y = 0.24; hat.rotation.x = -0.25; piper.head.add(hat);
  const fe = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.3), M(null, 0xd8c060, { side: THREE.DoubleSide })); fe.position.set(0.1, 0.25, -0.05); fe.rotation.z = -0.5; piper.head.add(fe); }
const FLUTE = box(0.025, 0.025, 0.42, M(null, 0x8a6a3a), 0.04, -0.06, 0.28, piper.head); FLUTE.rotation.y = 0.15;
piper.root.scale.setScalar(1.08);
const burg = [0, 1, 2].map(i => person({ face: faceTex({ skin: '#d8b498', hair: '#4a3a2a', lid: 0.3 }), top: [0x3a2a4a, 0x2a3a2a, 0x4a2a22][i], pants: 0x2a2420, skinHex: 0xd8b498, hairHex: 0x4a3a2a, shoe: 0x1a1410, cap: [0x1a1a1a, 0x3a2a1a, 0x1a1a1a][i] }));
const RATS = new THREE.Group(); scene.add(RATS); for (let i = 0; i < 46; i++) { const r = new THREE.Group(); box(0.24, 0.1, 0.1, M(null, 0x2a2420), 0, 0.06, 0, r); box(0.2, 0.012, 0.012, M(null, 0x4a3a34), -0.2, 0.04, 0, r); r.userData = { a: rnd() * 6, d: rnd() }; RATS.add(r); }
const ALLP = [sabine, tim, lahm, piper, ...kids, ...burg]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a7aa0, 0x201a14, 0.7); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x9aaad0, 0.6); moonL.position.set(-30, 60, 40); scene.add(moonL);
const torch = new THREE.PointLight(0xff9040, 0, 14, 1.4); scene.add(torch);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#020408'); gr.addColorStop(1, '#121a24'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(6, 20), BASIC(0xe8e8e0, { fog: false })); moon.position.set(-60, 170, -260); moon.lookAt(0, 0, 0); scene.add(moon); }
let FILL = 0.25, FLASHB = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Reihe (Gegenwart) =================
const FRONT = -34, SP = 1.2, NK = kids.length;
const TIMZ = FRONT + (NK - 1) * SP + 0.6; // Tim ganz hinten
const SABZ = TIMZ + 7.5;
function lineAt(t) { const go = mark('go'); const w = Math.max(0, t - go); const dz = -w * 0.9;
  const pp = piper; resetP(pp); pp.root.visible = true; pp.root.position.set(0, 0, FRONT - 1.6 + dz);
  const playing = t < mark('stop') - 0.0 || t > mark('go') - 2.5; const stopK = clamp((t - mark('lips')) / 1.0, 0, 1) * (1 - clamp((t - (mark('go') - 2.5)) / 0.8, 0, 1));
  pp.root.rotation.set(0, w > 0.4 ? Math.PI : 0, 0); pp.head.rotation.x = 0.12;
  pp.L.sh.rotation.x = lerp(-1.35, -0.2, stopK); pp.R.sh.rotation.x = lerp(-1.2, -0.3, stopK); pp.L.el.rotation.x = lerp(-1.1, -0.1, stopK); pp.R.el.rotation.x = lerp(-1.0, -0.1, stopK); pp.L.sh.rotation.z = -0.35; pp.R.sh.rotation.z = 0.3;
  FLUTE.visible = stopK < 0.5; if (w > 0) walkPose(pp, w * 5.6, 0.3), pp.L.sh.rotation.x = -1.35, pp.R.sh.rotation.x = -1.2, pp.L.el.rotation.x = -1.1, pp.R.el.rotation.x = -1.0;
  kids.forEach((k, i) => { resetP(k); k.root.visible = true; k.root.position.set(Math.sin(i * 1.7) * 0.12, 0, FRONT + i * SP + dz); k.root.rotation.set(0, Math.PI + Math.sin(i * 2.3) * 0.08, 0); k.head.rotation.x = 0.05;
    if (w > 0) walkPose(k, w * 6 + i * 0.7, 0.32); if (i > 0) { k.L.sh.rotation.x = -0.55; k.L.el.rotation.x = -0.1; } if (i === NK - 1) { k.R.sh.rotation.x = 0.6; } });
  resetP(tim); tim.root.visible = true; tim.root.position.set(0.05, 0, TIMZ + dz); tim.root.rotation.set(0, Math.PI, 0); if (w > 0) walkPose(tim, w * 6 + 2, 0.32); tim.R.sh.rotation.x = -0.85; tim.R.el.rotation.x = -0.1;
  const lp = lahm; resetP(lp); lp.root.visible = true; lp.root.position.set(-1.8, 0, -16.5); lp.root.rotation.set(0, 0.35, 0); lp.RL.th.rotation.x = -0.45; lp.RL.sh.rotation.x = 0.8; lp.hips.rotation.z = 0.06; lp.L.sh.rotation.z = -0.25;
  lp.head.rotation.y = t > mark('walk') ? -0.5 : 0; CRUTCH.visible = true; CRUTCH.position.copy(W2(lp.root, 0.36, 0, 0.05)); CRUTCH.rotation.set(0, 0.35, -0.1); CRUTCH.scale.setScalar(0.62); LL2.position.set(-1.0, 1.6, -15.6);
  return dz; }
function sabAt(t, face = SF.fear) { const p = sabine; resetP(p); p.root.visible = true; p.faceMat.map = face; const w = Math.max(0, t - mark('walk')); p.root.position.set(0.15, 0, SABZ - w * 1.0); p.root.rotation.set(0, Math.PI, 0); if (w > 0) walkPose(p, w * 5.2, 0.28); }
function tint(fb) { FLASHB = fb; scene.fog.color.copy(fb ? FOGF : FOGN); scene.background.copy(fb ? FOGF : new THREE.Color(0x04060a)); hemi.color.setHex(fb ? 0xb08a60 : 0x6a7aa0); hemi.intensity = fb ? 0.9 : 0.7; }
function hideAll() { for (const p of ALLP) p.root.visible = false; CRUTCH.visible = false; RATS.visible = false; FLUTE.visible = true; }
function resetAll() { hideAll(); tint(false); FILL = 0.25; torch.intensity = 0; moonL.intensity = 0.6; scene.fog.density = 0.035; curtain(TT, 0.06); SHUT.rotation.y = -1.1; BLANK.position.set(RA.x - 1.2, 0.5, RA.z - 0.25); BLANK.rotation.y = 0; }
const reset = resetAll;
// Rückblende 1284: Pfeifer zieht die Osterstraße entlang nach -x
function fbPiper(x, z = 10, ry = -Math.PI / 2, play = 1, wph = 0) { const p = piper; resetP(p); p.root.visible = true; p.root.position.set(x, 0, z); p.root.rotation.set(0, ry, 0); if (wph) walkPose(p, wph, 0.3);
  if (play) { p.L.sh.rotation.x = -1.35; p.R.sh.rotation.x = -1.2; p.L.el.rotation.x = -1.1; p.R.el.rotation.x = -1.0; p.L.sh.rotation.z = -0.35; p.R.sh.rotation.z = 0.3; FLUTE.visible = true; } else FLUTE.visible = false; }
function fbKids(x0, z = 10, ph = 0, dir = -1) { kids.forEach((k, i) => { resetP(k); k.root.visible = true; k.root.position.set(x0 - dir * (1.2 + i * 0.95), 0, z + Math.sin(i * 1.9) * 0.6); k.root.rotation.set(0, dir < 0 ? -Math.PI / 2 : Math.PI / 2, 0); walkPose(k, ph * 6 + i * 0.8, 0.34); }); }
function fbRats(x0, z, t) { RATS.visible = true; RATS.children.forEach((r, i) => { const a = i * 0.71; r.position.set(x0 + 0.8 + (i % 9) * 0.35 + Math.sin(t * 9 + a) * 0.08, 0, z + ((i * 7) % 11 - 5) * 0.2); r.rotation.y = Math.PI + Math.sin(t * 6 + a) * 0.3; }); }
function sabRoom(pos, ry, face) { const p = sabine; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.faceMat.map = face; }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Vorblende: die Reihe läuft, Sabine mittendrin
    reset(); const tt = mark('walk') + 4 + u; const dz = lineAt(tt); sabAt(tt); FILL = 0.3; const z = sabine.root.position.z; look(V(1.5, 1.6, z + 2.4), V(0.2, 0.9, z - 8), 46);
  },
  stadt_weit(u, D) {        // In Hameln erzählt man sich …
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-26, -20, k), 15, 11), V(8, 3, 9), 50);
  },
  pfeifer_ratten(u, D) {    // 1284 befreite ein Pfeifer die Stadt von den Ratten
    reset(); tint(true); const x = 14 - u * 1.1; fbPiper(x, 10, -Math.PI / 2, 1, u * 5.6); fbRats(x, 10, u); torch.intensity = 2; torch.position.set(x - 2, 3, 13); look(V(x - 4.5, 0.6, 13.5), V(x + 1.5, 0.8, 10), 48);
  },
  buerger(u, D) {           // Doch die Bürger zahlten ihn nicht
    reset(); tint(true); burg.forEach((b, i) => { resetP(b); b.root.position.set(-1.2 + i * 1.0, 0, 14.0); b.root.rotation.set(0, Math.PI + (i - 1) * 0.15, 0); b.L.sh.rotation.x = b.R.sh.rotation.x = -0.6; b.L.el.rotation.x = b.R.el.rotation.x = -1.2; b.L.sh.rotation.z = 0.5; b.R.sh.rotation.z = -0.5; });
    burg[1].head.rotation.y = 0.6; fbPiper(-0.2, 11.4, 0, 0); piper.R.sh.rotation.x = -1.2; piper.R.el.rotation.x = -0.2; torch.intensity = 2; torch.position.set(-1, 3, 12.5);
    const k = ease(u / (D + 1)); look(V(lerp(2.6, 2.2, k), 1.5, 9.8), V(-0.4, 1.4, 13.8), 46);
  },
  pfeifer_tor(u, D) {       // Am Johannistag kam er zurück
    reset(); tint(true); fbPiper(-36.5, 10, Math.PI / 2, 0, u * 4); torch.intensity = 3; torch.position.set(-39, 4, 10); look(V(-22, 1.2, 10.8), V(-36.5, 1.6, 10), 34);
  },
  floete_nah(u, D) {        // Und spielte wieder
    reset(); tint(true); fbPiper(-30, 10, Math.PI / 2, 1); torch.intensity = 2.5; torch.position.set(-31, 2.5, 12); FILL = 0.12; const h = headW(piper); look(h.clone().add(V(0.7, -0.05, lerp(0.9, 0.7, ease(u / (D + 1))))), h.clone().add(V(0.25, -0.08, 0)), 38);
  },
  kinder_folgen(u, D) { // Diesmal folgten ihm die Kinder
    reset(); tint(true); const x = -16 - u * 1.0; fbPiper(x, 10, -Math.PI / 2, 1, u * 5.6); fbKids(x, 10, u); torch.intensity = 2.2; torch.position.set(x + 4, 3, 13.5); look(V(x + 3, 1.6, 15.5), V(x + 7, 0.8, 10), 52);
  },
  berg(u, D) {              // Hinaus aus der Stadt, zum Berg
    reset(); tint(true); scene.fog.density = 0.012; const x = -70 - u * 1.4; fbPiper(x, 10, -Math.PI / 2, 1, u * 5.6); fbKids(x, 10, u); look(V(-48, 2.2, 12), V(-120, 8, 10), 42);
  },
  berg_leer(u, D) {         // Und keines kam je zurück
    reset(); tint(true); scene.fog.density = 0.012; look(V(-48, 2.2, 12), V(-120, 8, 10), lerp(42, 38, ease(u / (D + 1))));
  },
  gasse_heute(u, D) {       // In einer Gasse darf bis heute keine Musik gespielt werden
    reset(); const k = ease(u / (D + 1)); look(V(0.4, 1.7, lerp(10, 7, k)), V(0, 1.6, -30), 50);
  },
  schild(u, D) {            // Die Bungelosenstraße
    reset(); FILL = 0.3; look(V(-3.4, 2.9, lerp(7.6, 7.0, ease(u / (D + 1)))), V(-4.0, 3.2, 5.03), 40);
  },
  sabine_tuer(u, D) {       // „Tim? Schatz, mach die Musik aus.“
    reset(); sabRoom(V(RA.x + 0.5, 0, RA.z - 1.9), 0, SF.worry); sabine.head.rotation.y = 0.2; FILL = 0.35; faceCam(sabine, 1.0, 0.2, 0.03, 40);
  },
  altstadt_nacht(u, D) {    // Sabine wohnte mit ihrem Sohn in der Altstadt
    reset(); const k = ease(u / (D + 1)); look(V(lerp(3, 4.5, k), 1.6, 8), V(8.8, 4.0, 15), 48);
  },
  tim_schlaf(u, D) {        // Tim war sieben
    reset(); const p = tim; resetP(p); p.root.visible = true; p.root.position.set(RA.x - 1.2, 0.47 + 0.08, RA.z - 1.4); p.root.rotation.set(-Math.PI / 2, 0, 0); p.faceMat.map = faceTex({ skin: '#e8c8b0', hair: '#7a5a3a', lid: 1 }); p.root.rotation.x = Math.PI / 2; p.root.position.set(RA.x - 1.2, 0.56, RA.z - 1.38);
    p.root.rotation.set(-Math.PI / 2, 0, 0); p.root.position.set(RA.x - 1.2, 0.54, RA.z - 0.3); BLANK.position.y = 0.74; FILL = 0.35; look(V(RA.x - 1.0, 1.35, RA.z + 0.1), V(RA.x - 1.2, 0.65, RA.z - 1.2), 42);
  },
  sabine_hoert(u, D) {      // In dieser Nacht hörte sie Musik
    reset(); const p = sabine; resetP(p); p.root.visible = true; p.faceMat.map = SF.worry; p.root.rotation.set(Math.PI / 2, Math.PI, 0); p.root.position.set(RB.x, 0.56, RB.z - 1.42); FILL = 0.3; const h = headW(p); look(h.clone().add(V(0.15, 0.75, 0.25)), h, 44, 0.1);
  },
  fenster_musik(u, D) {     // Eine Flöte. Leise, irgendwo draußen.
    reset(); curtain(TT, 0.16); FILL = 0.2; look(V(RA.x - 0.6, 1.4, RA.z + 1.2), V(RA.x + 2.1, 1.6, RA.z + 0.5), 46);
  },
  bett_leer(u, D) {         // Tims Bett war leer
    reset(); BLANK.position.z = RA.z + 0.2; BLANK.rotation.y = 0.3; FILL = 0.3; look(V(RA.x - 0.4, 1.6, RA.z + 0.6), V(RA.x - 1.2, 0.4, RA.z - 0.8), lerp(46, 40, ease(u / (D + 1))));
  },
  sabine_flur(u, D) {       // Bevor Sabine ihm nachläuft:
    reset(); BLANK.position.z = RA.z + 0.2; BLANK.rotation.y = 0.3; sabRoom(V(RA.x + 0.5, 0, RA.z - 1.9), 0.1, SF.fear); FILL = 0.25; look(V(RA.x - 1.0, 1.3, RA.z + 1.5), V(RA.x + 0.5, 1.3, RA.z - 1.9), 48);
  },
  sabine_cta(u, D) {        // Folg Mystery Lost.
    reset(); sabRoom(V(RA.x + 0.5, 0, RA.z - 1.9), 0.1, SF.fear); FILL = 0.35; faceCam(sabine, lerp(0.95, 0.75, ease(u / (D + 1))), 0.1, 0.03, 40);
  },
  gasse_dunkel(u, D) {      // diese Melodie hat schon einmal eine ganze Stadt leer gemacht
    reset(); scene.fog.density = 0.05; const k = ease(u / (D + 1)); look(V(0, 1.2, lerp(2, -2, k)), V(0, 1.5, -40), 52);
  },
  fenster_offen(u, D) {     // Das Fenster stand offen
    reset(); curtain(TT, 0.22); FILL = 0.2; look(V(RA.x + 0.3, 1.5, RA.z + 0.9), V(RA.x + 2.2, 1.5, RA.z + 0.6), 50);
  },
  sabine_rennt(u, D) {      // Sabine rannte hinaus
    reset(); const p = sabine; resetP(p); p.root.visible = true; p.faceMat.map = SF.fear; const x = 7.6 - u * 2.6; p.root.position.set(x, 0, 12.5); p.root.rotation.set(0, -Math.PI / 2 - 0.25, 0); walkPose(p, u * 9, 0.6); p.chest.rotation.x = 0.15;
    look(V(x - 4.5, 1.3, 9.6), V(x, 1.1, 12.5), 50);
  },
  gassen_still(u, D) {      // Die Gassen waren still
    reset(); const p = sabine; resetP(p); p.root.visible = true; p.faceMat.map = SF.fear; p.root.position.set(1.0, 0, 10.5); p.root.rotation.set(0, -2.6, 0); look(V(-18, 5.5, 9), V(4, 0.6, 10.5), 46);
  },
  sabine_lauscht(u, D) {    // Nur die Flöte. Sie wurde lauter …
    reset(); const p = sabine; resetP(p); p.root.visible = true; p.faceMat.map = SF.worry; p.root.position.set(0.6, 0, 9.5); p.root.rotation.set(0, Math.PI + 0.3, 0); p.head.rotation.y = lerp(-0.6, 0.2, ease(u / (D + 1))); faceCam(sabine, 0.9, -0.35, 0.03, 40);
  },
  gasse_eingang(u, D) {     // Der Gasse, in der niemand spielen darf
    reset(); const p = sabine; resetP(p); p.root.visible = true; p.faceMat.map = SF.fear; const z = lerp(8.5, 7.2, ease(u / (D + 1))); p.root.position.set(0.3, 0, z); p.root.rotation.set(0, Math.PI, 0); walkPose(p, u * 4, 0.15);
    look(V(-1.2, 1.9, z + 3.6), V(-0.8, 1.6, -4), 52);
  },
  kinder_dunkel(u, D) {     // Und dort, im Dunkeln, standen Kinder
    reset(); lineAt(TT); scene.fog.density = 0.045; look(V(0.3, 1.45, lerp(7.0, 5.6, ease(u / (D + 1)))), V(0, 0.9, FRONT), 40);
  },
  reihe_weit(u, D) {        // Viele Kinder. In alten Kleidern.  (Detail: Kind mit Krücke in der Türnische)
    reset(); lineAt(TT); FILL = 0.3; const k = ease(u / (D + 1)); look(V(1.4, lerp(2.3, 2.1, k), lerp(-5, -6.5, k)), V(-1.2, 0.8, -17.5), 46);
  },
  reihe_seite(u, D) {       // in einer langen Reihe. Ganz still.
    reset(); lineAt(TT); FILL = 0.3; const k = ease(u / (D + 1)); look(V(1.9, 0.9, lerp(-11, -13, k)), V(-0.5, 0.7, -21), 52);
  },
  tim_hinten(u, D) {        // Ganz hinten stand Tim
    reset(); lineAt(TT); FILL = 0.35; const h = headW(tim); look(V(1.3, 1.1, TIMZ + 1.6), h.clone().add(V(0, -0.15, 0)), lerp(44, 38, ease(u / (D + 1))));
  },
  tim_fuesse(u, D) {        // Barfuß. Im Schlafanzug.
    reset(); lineAt(TT); FILL = 0.45; look(V(0.9, 0.25, TIMZ + 1.1), V(0.05, 0.1, TIMZ), 44);
  },
  haende(u, D) {            // Er hielt die Hand des Kindes vor ihm
    reset(); lineAt(TT); FILL = 0.45; look(V(1.35, 0.6, TIMZ - 0.35), V(0.1, 0.45, TIMZ - 0.4), 42);
  },
  sabine_ruft(u, D) {       // „Tim! Komm her! Sofort!“
    reset(); lineAt(TT); sabAt(TT); sabine.L.sh.rotation.x = -1.2; faceCam(sabine, 0.85, 0.25, 0.03, 42);
  },
  tim_ruecken(u, D) {       // Tim drehte sich nicht um
    reset(); lineAt(TT); sabAt(TT); look(V(0.7, 1.55, SABZ + 1.3), V(0, 0.7, TIMZ), lerp(38, 30, ease(u / (D + 1))));
  },
  reihe_ruecken(u, D) {     // Keines der Kinder drehte sich um
    reset(); lineAt(TT); FILL = 0.3; look(V(-0.9, 1.2, TIMZ + 1.8), V(0, 0.7, FRONT), 46);
  },
  reihe_vorne(u, D) {       // Doch vorne, am Anfang der Reihe, stand ein Mann …
    reset(); lineAt(TT); FILL = 0.3; const k = ease(u / (D + 1)); const z = lerp(-14, -28, k); look(V(1.5, 1.1, z), V(0, 1.4, FRONT - 1.6), 46);
  },
  pfeifer(u, D) {           // Er nahm die Flöte von den Lippen
    reset(); lineAt(TT); FILL = 0.25; torch.intensity = 1.5; torch.position.set(1.5, 2.5, FRONT); const h = headW(piper); look(h.clone().add(V(0.6, -0.1, 2.0)), h.clone().add(V(0, -0.2, 0)), 40);
  },
  stille(u, D) {            // Und die Musik hörte auf   (Detail wieder sichtbar)
    reset(); lineAt(TT); sabAt(TT); FILL = 0.3; look(V(1.5, 3.6, SABZ + 2.5), V(-0.6, 0.5, -22), 50);
  },
  pfeifer_stimme(u, D) {    // Eine Stimme sagte leise: Hundertdreißig …
    reset(); lineAt(TT); FILL = 0.15; torch.intensity = 1.2; torch.position.set(1.2, 2.2, FRONT + 0.5); const h = headW(piper); look(h.clone().add(V(-0.35, -0.05, lerp(1.1, 0.8, ease(u / (D + 1))))), h.clone().add(V(0, -0.04, 0)), 38);
  },
  sabine_angst(u, D) {      // Mit ihm sind es wieder hundertdreißig.
    reset(); lineAt(TT); sabAt(TT, SF.fear); faceCam(sabine, lerp(0.9, 0.7, ease(u / (D + 1))), -0.2, 0.03, 40);
  },
  floete_wieder(u, D) {     // Dann setzte die Flöte wieder ein
    reset(); lineAt(TT); FILL = 0.2; torch.intensity = 1.5; torch.position.set(1.5, 2.5, FRONT); const h = headW(piper); look(h.clone().add(V(0.9, 0.05, 1.2)), h.clone().add(V(0, -0.1, 0)), 38);
  },
  reihe_laeuft(u, D) {      // Die Reihe begann zu laufen
    reset(); const dz = lineAt(TT); sabAt(TT); FILL = 0.3; const z = sabine.root.position.z; look(V(1.5, 1.6, z + 2.4), V(0.2, 0.9, z - 8), 46);
  },
  fuesse(u, D) {            // Und Sabines Füße liefen mit
    reset(); lineAt(TT); sabAt(TT); FILL = 0.45; const z = sabine.root.position.z; look(V(0.9, 0.3, z + 1.0), V(0.15, 0.15, z - 0.3), 46);
  },
  ende(u, D) {              // Würdest du hinterhergehen?
    reset(); lineAt(TT); sabAt(TT); scene.fog.density = 0.04; FILL = 0.3; const k = ease(u / (D + 2)); look(V(0.8, lerp(2.6, 3.0, k), lerp(2.0, 1.0, k)), V(-0.6, 0.6, -24), 50);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(200,160,110,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

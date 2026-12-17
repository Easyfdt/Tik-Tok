// ================= Die dritte Stimme: Leas Zimmer bei Nacht =================
scene.fog = new THREE.FogExp2(0x07080c, 0.05); scene.background = new THREE.Color(0x05060a);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  floor: ptex(32, 64, (x, y) => { const pl = x % 8 === 0 || (y + (x >> 3) * 23) % 48 === 0; const v = pl ? 70 : 128 + n() * 16 + Math.sin(y * 0.5 + x * 0.2) * 5; return [v * 0.86, v * 0.66, v * 0.46]; }),
  wall: ptex(32, 32, (x, y) => { const d = (x % 8 === 0) ? -6 : 0; const v = 150 + n() * 10 + d; return [v * 0.78, v * 0.82, v * 0.9]; }),
  hall: ptex(32, 32, () => { const v = 120 + n() * 12; return [v * 0.9, v * 0.86, v * 0.78]; }),
  blanket: ptex(32, 32, (x, y) => { const c = ((x >> 3) + (y >> 3)) % 2; const v = 0.85 + n() * 0.15; return c ? [150 * v, 160 * v, 190 * v] : [90 * v, 100 * v, 140 * v]; }),
  wardrobe: ptex(32, 64, (x, y) => { const v = 120 + n() * 14 + Math.sin(y * 0.3 + x * 0.6) * 6 - (x < 2 || x > 29 || y < 2 || y > 61 ? 30 : 0); return [v * 0.9, v * 0.7, v * 0.5]; }),
};
const city = ctex(256, 128, (g) => { g.fillStyle = '#05070c'; g.fillRect(0, 0, 256, 128);
  for (let b = 0; b < 12; b++) { const x = b * 22 + (n() * 6 | 0), h = 50 + n() * 70, w = 18 + n() * 8; g.fillStyle = `rgb(${14 + n() * 10},${16 + n() * 10},${24 + n() * 12})`; g.fillRect(x, 128 - h, w, h);
    for (let yy = 128 - h + 4; yy < 124; yy += 6) for (let xx = x + 2; xx < x + w - 3; xx += 5) if (n() < 0.28) { g.fillStyle = n() < 0.7 ? '#d8b066' : '#a8c0e0'; g.fillRect(xx, yy, 3, 3); } } });
city.magFilter = THREE.NearestFilter;

// ================= Zimmer =================
const ROOM = new THREE.Group(); scene.add(ROOM);
const WALLM = M(RW(TX.wall, 3, 2), 0xb8bcc8);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 5), M(RW(TX.floor, 3, 3), 0xc8b8a0)); fl.rotation.x = -Math.PI / 2; ROOM.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(4, 5), M(null, 0x9a9ca4)); ce.rotation.x = Math.PI / 2; ce.position.y = 2.6; ROOM.add(ce);
  plane(5, 2.6, WALLM, -2, 1.3, 0, Math.PI / 2, ROOM); plane(5, 2.6, WALLM, 2, 1.3, 0, -Math.PI / 2, ROOM);
  // Rückwand mit Fenster (x -0.2…1.0, y 1.0…2.1)
  box(1.8, 2.6, 0.12, WALLM, -1.1, 1.3, -2.56, ROOM); box(1.0, 2.6, 0.12, WALLM, 1.5, 1.3, -2.56, ROOM); box(1.2, 1.0, 0.12, WALLM, 0.4, 0.5, -2.56, ROOM); box(1.2, 0.5, 0.12, WALLM, 0.4, 2.35, -2.56, ROOM);
  const fr = M(null, 0xd8d8d8); box(1.24, 0.05, 0.16, fr, 0.4, 1.0, -2.55, ROOM); box(1.24, 0.05, 0.16, fr, 0.4, 2.1, -2.55, ROOM); box(0.05, 1.14, 0.16, fr, -0.2, 1.55, -2.55, ROOM); box(0.05, 1.14, 0.16, fr, 1.0, 1.55, -2.55, ROOM); box(0.04, 1.1, 0.06, fr, 0.4, 1.55, -2.55, ROOM);
  box(1.4, 0.04, 0.22, fr, 0.4, 0.98, -2.45, ROOM);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.1), new THREE.MeshBasicMaterial({ color: 0x1a2a40, transparent: true, opacity: 0.18 })); glass.position.set(0.4, 1.55, -2.53); ROOM.add(glass);
  // Vorhang links
  const cur = box(0.35, 1.9, 0.05, M(null, 0x3a4a6a), -0.45, 1.6, -2.42, ROOM);
  // Stadt draußen
  const cty = new THREE.Mesh(new THREE.PlaneGeometry(30, 15), new THREE.MeshBasicMaterial({ map: city, fog: false })); cty.position.set(0.4, 1.0, -16); ROOM.add(cty);
  // Vorderwand mit Tür (x -0.9…-0.1, Höhe 2.05)
  box(1.1, 2.6, 0.12, WALLM, -1.45, 1.3, 2.56, ROOM); box(2.1, 2.6, 0.12, WALLM, 0.95, 1.3, 2.56, ROOM); box(0.8, 0.55, 0.12, WALLM, -0.5, 2.325, 2.56, ROOM);
  const df = M(null, 0xe0ddd4); box(0.06, 2.08, 0.16, df, -0.93, 1.04, 2.56, ROOM); box(0.06, 2.08, 0.16, df, -0.07, 1.04, 2.56, ROOM); box(0.92, 0.06, 0.16, df, -0.5, 2.08, 2.56, ROOM);
  // Fußleisten
  for (const [w, x, z, ry] of [[5, -1.98, 0, Math.PI / 2], [5, 1.98, 0, -Math.PI / 2]]) { const b = box(w, 0.08, 0.02, M(null, 0xe0ddd4), x, 0.04, z, ROOM); b.rotation.y = ry; }
}
// Türblatt (angelehnt)
const DOOR = new THREE.Group(); DOOR.position.set(-0.9, 0, 2.5); ROOM.add(DOOR);
{ const d = box(0.8, 2.02, 0.04, M(null, 0xe8e4da), 0.4, 1.01, 0, DOOR); box(0.12, 0.03, 0.05, M(null, 0xa0a0a0), 0.7, 1.0, -0.04, DOOR); }
// Flur
const HALL = new THREE.Group(); scene.add(HALL);
{ const hm = M(RW(TX.hall, 2, 2), 0x9a948a);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 7), M(RW(TX.floor, 2, 4), 0x8a7a68)); fl.rotation.x = -Math.PI / 2; fl.position.set(-0.5, 0.001, 6); HALL.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 7), M(null, 0x6a6a6a)); ce.rotation.x = Math.PI / 2; ce.position.set(-0.5, 2.6, 6); HALL.add(ce);
  plane(7, 2.6, hm, -1.6, 1.3, 6, Math.PI / 2, HALL); plane(7, 2.6, hm, 0.6, 1.3, 6, -Math.PI / 2, HALL); plane(2.2, 2.6, hm, -0.5, 1.3, 9.5, Math.PI, HALL);
  // Wohnungstür am Ende, Lichtspalt darunter
  box(0.9, 2.05, 0.05, M(null, 0x5a4a3a), -0.5, 1.025, 9.46, HALL); box(0.85, 0.02, 0.02, BASIC(0xd8c8a0), -0.5, 0.01, 9.43, HALL);
  // Garderobe, Mantel, Schuhe, Bilder
  box(0.06, 0.06, 0.9, M(null, 0x3a2a1e), 0.56, 1.75, 7.6, HALL); const coat = box(0.1, 0.9, 0.4, M(clothT, 0x3a3a48), 0.52, 1.3, 7.4, HALL);
  box(0.25, 0.1, 0.12, M(null, 0x1a1a1a), 0.4, 0.05, 8.6, HALL); box(0.25, 0.1, 0.12, M(null, 0x6a2a2a), 0.35, 0.05, 8.9, HALL);
  for (const z of [4.2, 5.8]) { box(0.03, 0.5, 0.4, M(null, 0x2a2a2a), -1.58, 1.55, z, HALL); plane(0.34, 0.44, M(null, 0x6a7a8a), -1.56, 1.55, z, Math.PI / 2, HALL); }
  // Seitentür (Mamas Zimmer), zu
  box(0.04, 2.0, 0.8, M(null, 0xd8d4ca), -1.58, 1.0, 6.9, HALL); }
const SIL = person({ face: faceTex({ skin: '#2a2a2e', hair: '#050505', black: true }), top: 0x050506, pants: 0x050506, skinHex: 0x141416, hairHex: 0x050505, shoe: 0x050505 });
SIL.root.position.set(-0.5, 0, 8.9); SIL.root.rotation.y = Math.PI; SIL.root.scale.set(1, 1.08, 1);

// ---------- Möbel ----------
// Bett links
{ const bm = M(T.wood, 0x8a6a4a); box(1.05, 0.3, 2.1, bm, -1.47, 0.15, 0.3, ROOM); box(1.05, 0.7, 0.06, bm, -1.47, 0.35, -0.75, ROOM);
  box(1.0, 0.16, 2.0, M(null, 0xe8e8ec), -1.47, 0.38, 0.3, ROOM);
  const bl = box(1.04, 0.1, 1.3, M(RW(TX.blanket, 2, 2), 0xffffff), -1.47, 0.49, 0.62, ROOM); bl.rotation.z = 0.02;
  box(0.6, 0.12, 0.38, M(null, 0xf0f0f4), -1.55, 0.52, -0.5, ROOM);
  const plush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), M(null, 0x9a7a5a)); plush.position.set(-1.8, 0.62, -0.4); ROOM.add(plush); }
// Lichterkette über dem Bett
const FAIRY = []; for (let i = 0; i < 16; i++) { const z = lerp(-0.8, 1.6, i / 15), y = 1.95 - Math.sin(i / 15 * Math.PI * 2) ** 2 * 0.12; const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 5, 4), BASIC([0xffd890, 0xffb070, 0xfff0c0][i % 3])); b.position.set(-1.96, y, z); ROOM.add(b); FAIRY.push(b);
  const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffc070, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })); gl.scale.set(0.14, 0.14, 1); gl.position.copy(b.position); ROOM.add(gl); }
// Poster
const poster = (draw) => ctex(48, 64, draw);
const P1 = poster((g) => { g.fillStyle = '#1a1030'; g.fillRect(0, 0, 48, 64); g.fillStyle = '#e04a7a'; g.beginPath(); g.arc(24, 26, 14, 0, 7); g.fill(); g.fillStyle = '#f4e0a0'; g.font = 'bold 8px sans-serif'; g.textAlign = 'center'; g.fillText('MOONBOYS', 24, 54); });
const P2 = poster((g) => { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, 48, 64); g.fillStyle = '#2a4a6a'; for (let i = 0; i < 5; i++) g.fillRect(6 + i * 8, 40 - i * 6, 6, 18 + i * 6); g.fillStyle = '#2a2a2a'; g.font = 'bold 7px sans-serif'; g.textAlign = 'center'; g.fillText('TOKYO', 24, 12); });
plane(0.5, 0.66, M(P1, 0xffffff), -1.97, 1.45, -0.2, Math.PI / 2, ROOM); plane(0.42, 0.56, M(P2, 0xffffff), -1.97, 1.5, 0.75, Math.PI / 2, ROOM);
// Schreibtisch unter dem Fenster
{ const dm = M(null, 0xdedad0); box(1.3, 0.04, 0.6, dm, 0.45, 0.75, -2.15, ROOM); for (const x of [-0.17, 1.07]) box(0.04, 0.75, 0.56, dm, x, 0.375, -2.15, ROOM);
  box(0.36, 0.02, 0.25, M(null, 0x2a2a2e), 0.3, 0.78, -2.1, ROOM); // Laptop zu
  box(0.22, 0.06, 0.16, M(null, 0x6a2a2a), 0.8, 0.8, -2.25, ROOM); box(0.2, 0.05, 0.15, M(null, 0x2a4a6a), 0.8, 0.85, -2.24, ROOM);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 8), M(null, 0xe8e0d0)); mug.position.set(0.0, 0.81, -2.0); ROOM.add(mug);
  // Lampe
  const lb = box(0.12, 0.02, 0.12, M(null, 0x2a2a2a), 1.0, 0.78, -2.3, ROOM); const arm = box(0.02, 0.38, 0.02, M(null, 0x2a2a2a), 1.0, 0.97, -2.3, ROOM);
  const sh = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.12, 8, 1, true), M(null, 0x2a2a2a, { side: THREE.DoubleSide })); sh.position.set(0.95, 1.16, -2.24); sh.rotation.x = 0.4; ROOM.add(sh);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), BASIC(0xffe0a0)); bulb.position.set(0.95, 1.12, -2.22); ROOM.add(bulb);
  // Stuhl
  const cm = M(null, 0x3a3a44); box(0.45, 0.05, 0.45, cm, 0.4, 0.46, -1.6, ROOM); box(0.45, 0.5, 0.05, cm, 0.4, 0.75, -1.38, ROOM); for (const [x, z] of [[0.2, -1.8], [0.6, -1.8], [0.2, -1.4], [0.6, -1.4]]) box(0.03, 0.46, 0.03, cm, x, 0.23, z, ROOM); }
// Teppich, Rucksack, Klamotten
{ const r = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), M(RW(T.rug, 1, 1), 0xa0a0c0)); r.rotation.x = -Math.PI / 2; r.position.set(0.1, 0.005, 0.4); ROOM.add(r);
  box(0.3, 0.4, 0.18, M(null, 0x2a5a4a), -0.6, 0.2, -2.2, ROOM); const cl = box(0.5, 0.05, 0.3, M(clothT, 0x8a3a4a), 0.7, 0.03, 1.4, ROOM); cl.rotation.y = 0.5; }
// Regal an der Vorderwand mit Vaters Foto
const vaterF = faceTex({ skin: '#d8b090', hair: '#4a3a2a', smile: 0.3 });
const PHOTO = ctex(64, 80, (g) => { g.fillStyle = '#2a2622'; g.fillRect(0, 0, 64, 80); g.fillStyle = '#c8c0b0'; g.fillRect(5, 5, 54, 70); g.fillStyle = '#6a7a8a'; g.fillRect(8, 8, 48, 64);
  g.drawImage(vaterF.userData.g.canvas, 0, 0, 128, 160, 14, 14, 36, 46); g.fillStyle = '#3a4a5a'; g.fillRect(10, 58, 44, 14);
  g.fillStyle = '#050505'; g.beginPath(); g.moveTo(40, 0); g.lineTo(64, 0); g.lineTo(64, 24); g.lineTo(56, 24); g.lineTo(40, 8); g.fill(); });
{ box(0.9, 0.03, 0.22, M(null, 0xdedad0), 1.05, 1.35, 2.4, ROOM);
  const fr = plane(0.2, 0.25, M(PHOTO, 0xffffff), 0.85, 1.49, 2.36, Math.PI, ROOM); fr.rotation.x = -0.08;
  for (let i = 0; i < 6; i++) box(0.04, 0.2 + (i % 3) * 0.03, 0.15, M(null, [0x6a2a2a, 0x2a4a6a, 0x4a6a3a, 0xc8b070][i % 4]), 1.15 + i * 0.05, 1.47, 2.4, ROOM);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.08, 8), M(null, 0xb06a4a)); pot.position.set(1.42, 1.41, 2.4); ROOM.add(pot); const pl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), M(null, 0x3a6a3a)); pl.position.set(1.42, 1.5, 2.4); ROOM.add(pl); }
// Kleiderschrank rechts (Front bei x = 1.40, offen nach -x)
const WARD = new THREE.Group(); WARD.position.set(1.72, 0, -0.2); ROOM.add(WARD);
const WDOOR = [];
{ const wm = M(RW(TX.wardrobe, 1, 1), 0xc8a888); box(0.52, 2.1, 1.3, wm, 0, 1.05, 0, WARD); box(0.58, 0.06, 1.36, wm, -0.02, 2.13, 0, WARD);
  const dark = plane(1.26, 2.02, BASIC(0x020203), -0.262, 1.06, 0, -Math.PI / 2, WARD);
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(-0.3, 0, s * 0.645); WARD.add(piv); const d = box(0.03, 2.0, 0.63, wm, 0, 1.06, -s * 0.318, piv);
    box(0.03, 0.12, 0.02, M(null, 0x8a8a8a), -0.03, 1.1, -s * 0.58, piv); WDOOR.push(piv); }
  // Augen im Spalt (nur ganz am Ende sichtbar)
}
const EYES = new THREE.Group(); EYES.position.set(1.43, 1.62, -0.2); ROOM.add(EYES); EYES.visible = false;
for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.009, 6), BASIC(0xb8b4a8)); e.position.set(0, 0, s * 0.028); e.rotation.y = -Math.PI / 2; EYES.add(e); }

// ================= Figuren =================
const LF = { calm: faceTex({ skin: '#ecc8b0', hair: '#3a2418', female: true }), smile: faceTex({ skin: '#ecc8b0', hair: '#3a2418', female: true, smile: 0.18 }),
  worry: faceTex({ skin: '#ecc8b0', hair: '#3a2418', female: true, fear: 0.45 }), fear: faceTex({ skin: '#ecc8b0', hair: '#3a2418', female: true, fear: 0.9 }) };
const lea = person({ face: LF.calm, top: 0x4a7a7a, pants: 0x6a6a8a, skinHex: 0xecc8b0, hairHex: 0x3a2418, shoe: 0xd8d8d8, longHair: true });
lea.root.rotation.order = 'YXZ';
// Handy
const PC = document.createElement('canvas'); PC.width = 240; PC.height = 450; const pg = PC.getContext('2d');
const PTEX = new THREE.CanvasTexture(PC); PTEX.magFilter = THREE.NearestFilter; PTEX.minFilter = THREE.LinearFilter; PTEX.colorSpace = THREE.SRGBColorSpace;
const PHONE = new THREE.Group(); scene.add(PHONE);
{ box(0.072, 0.15, 0.008, M(null, 0x18181c), 0, 0, 0, PHONE); const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.135), new THREE.MeshBasicMaterial({ map: PTEX })); scr.position.z = 0.0045; PHONE.add(scr); }
const PHL = new THREE.PointLight(0xb8d0ff, 0, 1.3, 1.6); scene.add(PHL);

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x5a6a90, 0x1a1410, 0.7); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x8aa0d0, 0.55); moonL.position.set(0.6, 3, -8); moonL.target.position.set(0, 0, 0.5); scene.add(moonL, moonL.target);
const lampL = new THREE.PointLight(0xffc880, 1.4, 4.5, 1.5); lampL.position.set(0.95, 1.05, -2.1); scene.add(lampL);
const fairyL = new THREE.PointLight(0xffb870, 0.9, 3.5, 1.5); fairyL.position.set(-1.75, 1.85, 0.4); scene.add(fairyL);
const hallL = new THREE.PointLight(0x7080a0, 0.9, 7, 1.4); hallL.position.set(-0.5, 2.2, 6.5); scene.add(hallL);
const wardL = new THREE.PointLight(0x8090c0, 0.7, 3.5, 1.5); wardL.position.set(0.2, 2.1, 0.2); scene.add(wardL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.3;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function phoneCam(side = 1, back = 0.1, fov = 34) { const h = headW(lea); const ry = lea.root.rotation.y; const f = V(Math.sin(ry), 0, Math.cos(ry)); const r = V(f.z, 0, -f.x);
  look(h.clone().addScaledVector(r, 0.2 * side).addScaledVector(f, -back).add(V(0, 0.1, 0)), PHONE.position.clone(), fov); }
function faceCam(p, d = 0.6, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { d *= 1.55; FILL = Math.min(FILL, 0.14); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ---------- Handy-Oberfläche ----------
let UI = { mode: 'off', prog: 0, sec: 0 };
const BARS = [...Array(30)].map((_, i) => 0.25 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 0.75);
function drawUI(t) { const g = pg, w = 240, h = 450; g.fillStyle = '#0e1116'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#c8ccd4'; g.font = 'bold 11px "DejaVu Sans", sans-serif'; g.textBaseline = 'top'; g.textAlign = 'left'; g.fillText('23:58', 10, 6); g.textAlign = 'right'; g.fillText('▮▮▮▯  5G', w - 10, 6);
  g.fillStyle = '#1a1f28'; g.fillRect(0, 22, w, 44); g.fillStyle = '#4a7a6a'; g.beginPath(); g.arc(30, 44, 14, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 14px "DejaVu Sans", sans-serif'; g.fillText('M', 30, 37);
  g.textAlign = 'left'; g.font = 'bold 14px "DejaVu Sans", sans-serif'; g.fillText('Mama', 52, 30); g.font = '10px "DejaVu Sans", sans-serif'; g.fillStyle = '#8a929e'; g.fillText(UI.mode === 'live' ? 'nimmt auf …' : 'zuletzt online 23:41', 52, 48);
  const bub = (x, y, bw, bh, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, bw, bh, 9); g.fill(); };
  g.font = '11px "DejaVu Sans", sans-serif'; bub(10, 84, 170, 40, '#232a34'); g.fillStyle = '#dfe3ea'; g.fillText('Bin bis 6 auf Arbeit. Essen', 18, 90); g.fillText('steht im Kühlschrank ♥', 18, 105);
  bub(150, 134, 80, 26, '#2a5a4a'); g.fillStyle = '#e8f0ea'; g.fillText('okii gute N8', 158, 141);
  // Sprachnachricht
  const y0 = 176; bub(10, y0, 200, 52, '#232a34');
  const live = UI.mode === 'live', over = UI.mode === 'over';
  g.fillStyle = live ? '#e03a3a' : '#7ad0a8'; g.beginPath(); g.arc(34, y0 + 26, 13, 0, 7); g.fill(); g.fillStyle = '#0e1116';
  if (UI.mode === 'play' || over) { g.fillRect(29, y0 + 19, 4, 14); g.fillRect(36, y0 + 19, 4, 14); } else if (live) { g.beginPath(); g.arc(34, y0 + 26, 5, 0, 7); g.fill(); } else { g.beginPath(); g.moveTo(30, y0 + 18); g.lineTo(42, y0 + 26); g.lineTo(30, y0 + 34); g.fill(); }
  const pr = live ? 1 : over ? 1 : UI.prog;
  BARS.forEach((b, i) => { const x = 54 + i * 4.8; const hh = (live ? (0.3 + 0.7 * Math.abs(Math.sin(t * 6 + i * 0.9) * Math.sin(t * 2.3 + i * 0.4))) : b) * 22; g.fillStyle = i / BARS.length < pr ? (live ? '#e85a5a' : '#7ad0a8') : '#4a525e'; g.fillRect(x, y0 + 26 - hh / 2, 3, hh); });
  g.font = '10px "DejaVu Sans Mono", monospace'; g.textAlign = 'left'; const s = Math.floor(UI.sec);
  g.fillStyle = over || live ? '#ff6a6a' : '#8a929e'; g.fillText(`0:${String(s).padStart(2, '0')}` + (over ? ' / 0:14' : ''), 54, y0 + 40);
  if (live) { g.fillStyle = 'rgba(120,10,14,0.92)'; g.fillRect(0, 250, w, 92); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 13px "DejaVu Sans", sans-serif';
    g.fillText('● LIVE', w / 2, 260); g.font = 'bold 12px "DejaVu Sans", sans-serif'; g.fillText('Nachricht wird gerade', w / 2, 282); g.fillText('aufgenommen', w / 2, 297); g.fillStyle = '#ffd0d0'; g.font = 'bold 11px "DejaVu Sans", sans-serif'; g.fillText('Standort: deine Wohnung', w / 2, 320); }
  g.fillStyle = '#1a1f28'; g.fillRect(0, h - 40, w, 40); g.fillStyle = '#2a313c'; g.beginPath(); g.roundRect(10, h - 32, 180, 24, 12); g.fill(); g.fillStyle = '#6a727e'; g.textAlign = 'left'; g.font = '11px "DejaVu Sans", sans-serif'; g.fillText('Nachricht', 22, h - 26);
  g.fillStyle = '#7ad0a8'; g.beginPath(); g.arc(214, h - 20, 12, 0, 7); g.fill();
  PTEX.needsUpdate = true; }
let PHUD = false, PZ = 1, PCY = 0.5;
window.HUDDRAW = (t) => {
  if (!PHUD) return;
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, W, H);
  const pw = 720 * PZ, ph = 1350 * PZ, x0 = W / 2 - pw / 2, y0 = H * PCY - ph / 2;
  ctx.fillStyle = '#111216'; ctx.beginPath(); ctx.roundRect(x0 - 26, y0 - 60, pw + 52, ph + 120, 70); ctx.fill(); ctx.strokeStyle = '#2e3036'; ctx.lineWidth = 6; ctx.stroke();
  ctx.imageSmoothingEnabled = false; ctx.drawImage(PC, x0, y0, pw, ph); ctx.restore(); };

// ---------- Stellungen ----------
function reset() { lea.root.visible = false; SIL.root.visible = false; PHUD = false; PZ = 1; PCY = 0.5; FILL = 0.3; lea.faceMat.map = LF.calm; PHONE.visible = false; PHL.intensity = 0; EYES.visible = false; hallL.intensity = 1.3;
  DOOR.rotation.y = 0.42; for (const d of WDOOR) d.rotation.y = 0; hemi.intensity = 0.7; UI.mode = 'off'; }
function holdPhone(p, scr = true) { for (const [a, s] of [[p.L, 1], [p.R, -1]]) { a.sh.rotation.x = -0.75; a.sh.rotation.z = s * 0.28; a.el.rotation.x = -1.15; }
  p.head.rotation.x = 0.32; p.root.updateMatrixWorld(true); const h = headW(p); const ry = p.root.rotation.y; const f = V(Math.sin(ry), 0, Math.cos(ry));
  PHONE.visible = true; PHONE.position.copy(h).addScaledVector(f, 0.3).add(V(0, -0.3, 0)); PHONE.lookAt(h); PHONE.rotateX(-0.1);
  if (scr) { PHL.intensity = 0.28; PHL.position.copy(PHONE.position).addScaledVector(f, -0.08).add(V(0, 0.05, 0)); } }
function sitLea(face = LF.calm) { resetP(lea); lea.root.visible = true; lea.root.position.set(-1.0, 0, 0.3); lea.root.rotation.set(0, Math.PI / 2, 0); sitPose(lea); lea.faceMat.map = face; holdPhone(lea); }
function standLea(x, z, ry, face = LF.fear) { resetP(lea); lea.root.visible = true; lea.root.position.set(x, 0, z); lea.root.rotation.set(0, ry, 0); lea.faceMat.map = face; holdPhone(lea); }
const LS = V(0.55, 0, 0.35), LRY = -Math.PI / 2; // stehend, Rücken zum Schrank
function uiAt(t, mode, prog = 0, sec = 0) { UI.mode = mode; UI.prog = prog; UI.sec = sec; drawUI(t); }
// Fortschritt der Sprachnachricht über die Telefon-Clips
function msgProg(t) { const a = TL.marks.msg0, b = TL.marks.msg1; const p = clamp((t - a) / (b - a), 0, 1); return [p, p * 14]; }

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Lea, das Handy, hinter ihr der offene Schrank
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); for (const d of WDOOR) d.rotation.y = 0; WDOOR[1].rotation.y = 0.35; EYES.visible = true; uiAt(TT, 'live', 1, 31); FILL = 0.35;
    const h = headW(lea); const k = ease(u / (D + 0.4)); look(h.clone().add(V(lerp(-0.95, -0.8, k), 0.02, 0.18)), V(1.4, 1.5, -0.15).lerp(h, 0.45), 40);
  },
  zimmer_weit(u, D) {       // Lea war allein zu Hause
    reset(); sitLea(LF.calm); uiAt(TT, 'off'); const k = ease(u / (D + 1)); look(V(lerp(0.9, 0.7, k), 1.75, lerp(2.2, 2.0, k)), V(-0.9, 0.9, -0.2), 50);
  },
  flur_leer(u, D) {         // Mama hatte Nachtschicht
    reset(); DOOR.rotation.y = 1.45; const k = ease(u / (D + 1)); look(V(-0.5, 1.5, lerp(1.6, 2.0, k)), V(-0.5, 1.2, 9.4), 46);
  },
  handy_bett(u, D) {        // kurz vor Mitternacht kam eine Sprachnachricht
    reset(); sitLea(LF.calm); uiAt(TT, 'new'); FILL = 0.25; phoneCam(1, lerp(0.05, 0.0, ease(u / (D + 1))), 34);
  },
  handy_ui(u, D) {          // Mama spricht
    reset(); sitLea(LF.calm); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); PHUD = true; PZ = lerp(1, 1.04, ease(u / (D + 1))); look(V(-0.3, 1.2, 0.3), V(-1.3, 0.9, 0.3), 50);
  },
  lea_hoert(u, D) {         // Lea hört zu
    reset(); sitLea(LF.calm); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); FILL = 0.3; faceCam(lea, lerp(0.75, 0.68, ease(u / (D + 1))), 0.35, 0.0, 40, -0.04);
  },
  lea_laechelt(u, D) {      // ganz normal
    reset(); sitLea(LF.smile); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); FILL = 0.3; faceCam(lea, 0.72, -0.3, 0.0, 40, -0.04);
  },
  handy_wave(u, D) {        // im Hintergrund sprach noch jemand
    reset(); sitLea(LF.calm); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); PHUD = true; PZ = lerp(1.25, 1.45, ease(u / (D + 1))); PCY = 0.62; look(V(-0.3, 1.2, 0.3), V(-1.3, 0.9, 0.3), 50);
  },
  lea_stirn(u, D) {         // immer wieder ihren Namen
    reset(); sitLea(LF.worry); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); FILL = 0.25; faceCam(lea, lerp(0.62, 0.52, ease(u / (D + 1))), 0.1, 0.0, 38, -0.04);
  },
  flur_dunkel(u, D) {       // „Lea. Lea. Lea.“
    reset(); DOOR.rotation.y = 1.45; SIL.root.visible = true; resetP(SIL); SIL.root.position.set(-0.5, 0, 8.9); SIL.root.rotation.y = Math.PI; SIL.root.scale.set(1, 1.08, 1); hallL.intensity = 0.6;
    const k = ease(u / (D + 0.5)); look(V(-0.35, 1.45, lerp(1.0, 1.5, k)), V(-0.55, 1.35, 9), lerp(40, 30, k));
  },
  lea_angst(u, D) {         // Lea kannte diese Stimme
    reset(); sitLea(LF.worry); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); FILL = 0.25; faceCam(lea, 0.6, 0.45, 0.02, 38, -0.04);
  },
  foto_vater(u, D) {        // es war ihr Vater
    reset(); const k = ease(u / (D + 1)); look(V(lerp(0.4, 0.5, k), 1.5, lerp(0.9, 1.2, k)), V(1.0, 1.45, 2.4), 42);
  },
  foto_nah(u, D) {          // seit drei Jahren tot
    reset(); const k = ease(u / (D + 1)); look(V(0.86, 1.5, lerp(1.75, 1.95, k)), V(0.85, 1.49, 2.36), 32);
  },
  cta_lea(u, D) {           // bevor du hörst, was er wollte
    reset(); sitLea(LF.worry); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); FILL = 0.2; const k = ease(u / (D + 1)); look(V(lerp(1.5, 1.3, k), 2.3, lerp(-1.9, -1.6, k)), V(-1.0, 0.8, 0.6), 50);
  },
  tuer_spalt(u, D) {        // folg Mystery Lost
    reset(); DOOR.rotation.y = 0.32; const k = ease(u / (D + 1)); look(V(lerp(0.7, 0.6, k), 1.4, lerp(-0.5, -0.3, k)), V(-0.6, 1.1, 2.5), 34);
  },
  handy_ui2(u, D) {         // die Nachricht war noch nicht zu Ende
    reset(); sitLea(LF.worry); const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); PHUD = true; PZ = lerp(1.02, 1.08, ease(u / (D + 1))); look(V(-0.3, 1.2, 0.3), V(-1.3, 0.9, 0.3), 50);
  },
  handy_ui2a(u, D) { SHOT.handy_ui2(u, D); },
  lea_blick_tuer(u, D) {    // egal, was du hörst
    reset(); sitLea(LF.fear); lea.head.rotation.y = 0.75; lea.head.rotation.x = 0.05; const [p, s] = msgProg(TT); uiAt(TT, 'play', p, s); FILL = 0.25; const h = headW(lea);
    look(h.clone().add(V(-0.55, 0.12, -0.75)), h.clone().lerp(V(-0.5, 1.1, 2.5), 0.55), 46);
  },
  handy_over(u, D) {        // dann brach das Rauschen ab
    reset(); sitLea(LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); PHUD = true; PZ = 1.04; look(V(-0.3, 1.2, 0.3), V(-1.3, 0.9, 0.3), 50);
  },
  lea_handy(u, D) {         // eine ruhige Stimme begann zu zählen
    reset(); sitLea(LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); FILL = 0.2; faceCam(lea, lerp(0.7, 0.6, ease(u / (D + 1))), -0.4, 0.0, 38, -0.05);
  },
  zimmer_dunkel(u, D) {     // rückwärts. von zehn.
    reset(); sitLea(LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); hemi.intensity = 0.55; const k = ease(u / (D + 1)); look(V(1.7, 2.45, lerp(2.2, 2.0, k)), V(-0.8, 0.8, 0.0), 54);
  },
  lea_nah(u, D) {           // zehn. neun. acht.
    reset(); sitLea(LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); FILL = 0.2; faceCam(lea, lerp(0.75, 0.48, ease(u / D)), 0.05, 0.0, 36, -0.04);
  },
  lea_steht(u, D) {         // bei sieben merkte Lea etwas
    reset(); const r = ease(u / 1.6); standLea(lerp(-0.85, 0.1, r * 0.35), lerp(0.3, 0.35, r), Math.PI / 2, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); walkPose(lea, TT * 3.5, 0.2 * r);
    const k = ease(u / (D + 1)); look(V(lerp(1.1, 0.9, k), 1.5, 2.1), V(-0.4, 1.0, 0.2), 48);
  },
  fuesse(u, D) {            // die Stimme zählte nicht einfach
    reset(); standLea(lerp(-0.3, 0.1, u / D), 0.35, Math.PI / 2, LF.fear); uiAt(TT, 'over', 1, 14); walkPose(lea, TT * 3.2, 0.3); const p = lea.root.position;
    look(V(p.x + 0.3, 0.35, p.z + 0.85), V(p.x, 0.12, p.z), 44);
  },
  lea_dreht(u, D) {         // sie zählte ihre Schritte
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); lea.head.rotation.y = lerp(0, -0.5, ease(u / (D * 0.7))); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); FILL = 0.25; faceCam(lea, 0.72, 0.2, 0.02, 40, -0.04);
  },
  fuesse_stop(u, D) {       // sechs. Lea blieb stehen.
    reset(); standLea(LS.x - 0.1, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14); const p = lea.root.position; look(V(p.x - 0.75, 0.3, p.z + 0.45), V(p.x, 0.15, p.z), 44);
  },
  lea_front(u, D) {         // die Stimme auch
    reset(); standLea(LS.x - 0.1, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); FILL = 0.25; const k = ease(u / (D + 1)); faceCam(lea, lerp(1.1, 0.95, k), 0.0, 0.02, 40, -0.15);
  },
  schritt_zurueck(u, D) {   // sie ging einen Schritt zurück. fünf.
    reset(); const r = ease(u / 1.4); standLea(LS.x - 0.1 + 0.25 * r, LS.z, LRY, LF.fear); walkPose(lea, -TT * 3, 0.18 * (1 - r)); uiAt(TT, 'over', 1, 14 + (TT - mark('over')));
    const k = ease(u / (D + 1)); look(V(-1.2, 1.55, lerp(1.6, 1.4, k)), V(0.9, 1.1, -0.1), 46);
  },
  lea_nah2(u, D) {          // vier. drei.
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); FILL = 0.2; faceCam(lea, lerp(0.85, 0.6, ease(u / D)), 0.15, 0.03, 38, -0.04);
  },
  zimmer_still(u, D) {      // etwas raschelte im Zimmer
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14); hemi.intensity = 0.55; const k = ease(u / (D + 1)); look(V(-1.6, 2.2, lerp(2.0, 1.8, k)), V(0.9, 0.9, -0.3), 52);
  },
  handy_nah(u, D) {         // nicht im Handy
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); phoneCam(-1, 0.08, 34);
  },
  lea_schrank(u, D) {       // hinter ihr
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); FILL = 0.25; const h = headW(lea); const k = ease(u / (D + 1));
    look(h.clone().add(V(lerp(-1.4, -1.2, k), -0.05, 0.1)), h.clone().lerp(V(1.4, 1.3, -0.2), 0.5), 40);
  },
  schrank_nah(u, D) {       // bei zwei klopfte es. dreimal. von innen.
    reset(); const k = ease(u / (D + 1)); look(V(lerp(0.35, 0.55, k), 1.35, -0.1), V(1.4, 1.25, -0.25), 44);
  },
  lea_augen(u, D) {         // an ihrem Kleiderschrank
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14); FILL = 0.2; faceCam(lea, lerp(0.42, 0.36, ease(u / (D + 1))), 0.0, 0.01, 34, 0.0);
  },
  lea_fragt(u, D) {         // „Papa? Bist du das?“
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); lea.head.rotation.y = lerp(-0.6, -1.0, ease(u / D)); uiAt(TT, 'over', 1, 14); FILL = 0.25; const h = headW(lea);
    look(h.clone().add(V(-0.45, 0.02, 0.62)), h.clone().add(V(0.05, -0.03, 0)), 38);
  },
  daumen(u, D) {            // Lea wollte die Nachricht stoppen
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); phoneCam(1, lerp(0.06, 0.0, ease(u / (D + 1))), 30);
  },
  handy_over2(u, D) {       // doch sie lief nicht mehr ab
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'over', 1, 14 + (TT - mark('over'))); PHUD = true; PZ = lerp(1.0, 1.06, ease(u / (D + 1))); look(V(-0.6, 1.3, 0.4), V(1.2, 1.0, 0.3), 50);
  },
  handy_live(u, D) {        // Nachricht wird gerade aufgenommen. Live.
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); uiAt(TT, 'live', 1, 14 + (TT - mark('over'))); PHUD = true; PZ = lerp(1.04, 1.16, ease(u / (D + 1))); PCY = lerp(0.5, 0.47, ease(u / (D + 1))); look(V(-0.6, 1.3, 0.4), V(1.2, 1.0, 0.3), 50);
  },
  schrank_spalt(u, D) {     // aus deiner Wohnung
    reset(); WDOOR[1].rotation.y = lerp(0, 0.3, ease(u / (D * 0.8))); EYES.visible = u > D * 0.6; const k = ease(u / (D + 1)); look(V(lerp(-0.6, -0.3, k), 1.6, lerp(0.9, 0.7, k)), V(1.4, 1.45, -0.1), lerp(36, 28, k));
  },
  ende(u, D) {              // wer zählt da?
    reset(); standLea(LS.x, LS.z, LRY, LF.fear); WDOOR[1].rotation.y = 0.3; EYES.visible = true; uiAt(TT, 'live', 1, 40); FILL = 0.2; const k = ease(u / (D + 2));
    look(V(lerp(-1.3, -1.6, k), lerp(1.7, 1.9, k), lerp(1.9, 2.1, k)), V(0.9, 1.25, -0.1), 46);
  },
};

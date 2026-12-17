// ================= Der Nachbar: vierter Stock, das Fenster gegenüber =================
scene.fog = new THREE.FogExp2(0x070910, 0.018); scene.background = new THREE.Color(0x05070d);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;
const GY = -12; // Straßenniveau

// ---------- Texturen ----------
const TX = {
  floor: ptex(32, 64, (x, y) => { const pl = x % 8 === 0 || (y + (x >> 3) * 23) % 48 === 0; const v = pl ? 60 : 110 + n() * 14; return [v * 0.8, v * 0.7, v * 0.6]; }),
  wall: ptex(32, 32, () => { const v = 140 + n() * 10; return [v * 0.86, v * 0.86, v * 0.84]; }),
  plaster: ptex(64, 64, (x, y) => { const v = 120 + n() * 18 - (y % 32 === 0 ? 20 : 0); return [v * 0.86, v * 0.82, v * 0.76]; }),
};
const facW = (base) => ctex(128, 128, (g) => { g.fillStyle = base; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.08})`; g.fillRect(n() * 128, n() * 128, 3, 3); }
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const x = 18 + c * 64, y = 14 + r * 64; g.fillStyle = '#b8b0a0'; g.fillRect(x - 3, y - 3, 34, 42); const lit = n() < 0.22; g.fillStyle = lit ? '#c89a50' : '#121620'; g.fillRect(x, y, 28, 36); g.fillStyle = '#b8b0a0'; g.fillRect(x + 13, y, 2, 36); } });
const FA = facW('#6a6460'), FB = facW('#5a5e66');
FA.magFilter = FB.magFilter = THREE.NearestFilter;

// ================= Straße =================
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), M(RW(T.asphalt, 12, 6), 0x5a5a60)); g.rotation.x = -Math.PI / 2; g.position.set(0, GY, 8); scene.add(g);
  for (const z of [2.2, 14.0]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(80, 2.6), M(RW(T.pave, 20, 1), 0x8a8884)); sw.rotation.x = -Math.PI / 2; sw.position.set(0, GY + 0.02, z); scene.add(sw); }
  for (let i = 0; i < 10; i++) box(1.2, 0.01, 0.15, BASIC(0x8a8a80), -18 + i * 4, GY + 0.02, 8, scene);
  // geparkte Autos
  for (const [x, c] of [[-6, 0x3a2a2a], [3, 0x2a3a4a], [9, 0x4a4a4a]]) { const car = new THREE.Group(); car.position.set(x, GY, 4.2); scene.add(car); box(3.8, 0.7, 1.7, M(null, c), 0, 0.55, 0, car); box(2.2, 0.55, 1.5, M(null, c), -0.2, 1.15, 0, car); box(2.1, 0.4, 1.52, M(null, 0x0a0c10), -0.2, 1.15, 0, car); } }
const LAMPS = []; for (const x of [-8, 6]) { box(0.14, 5, 0.14, M(null, 0x2a2a2a), x, GY + 2.5, 12.6, scene); const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 5), BASIC(0xffb060)); b.position.set(x, GY + 5, 12.4); scene.add(b);
  const l = new THREE.PointLight(0xffa050, 3.0, 16, 1.2); l.position.set(x, GY + 4.7, 12); scene.add(l); LAMPS.push(l); }
// Himmel, Mond, Sterne
{ const sky = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#010208'); gr.addColorStop(0.7, '#0a1222'); gr.addColorStop(1, '#141a28'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  sky.magFilter = sky.minFilter = THREE.LinearFilter; scene.add(new THREE.Mesh(new THREE.SphereGeometry(150, 20, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(3, 20), BASIC(0xf0f0e8, { fog: false })); moon.position.set(18, 80, 55); moon.lookAt(0, 0, 0); scene.add(moon);
  const mg = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x8aa0c0, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); mg.scale.set(22, 22, 1); mg.position.copy(moon.position); scene.add(mg);
  const sp = []; for (let i = 0; i < 260; i++) { const a = rnd() * Math.PI * 2, e = 0.15 + rnd() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 140, Math.sin(e) * 140, Math.sin(a) * Math.cos(e) * 140); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d0e0, size: 1.2, sizeAttenuation: false, fog: false }))); }

// ================= Bens Haus (Fensterwand bei z = 1.0) =================
const WIN = { x0: -1.0, x1: 1.0, y0: 0.85, y1: 2.25 };
function facadeWithHole(z, dz, mat, x0, x1, y0, y1, left = -12, right = 12, bot = GY, top = 14, parent = scene) {
  box(x0 - left, top - bot, dz, mat, (left + x0) / 2, (top + bot) / 2, z, parent); box(right - x1, top - bot, dz, mat, (x1 + right) / 2, (top + bot) / 2, z, parent);
  box(x1 - x0, y0 - bot, dz, mat, (x0 + x1) / 2, (y0 + bot) / 2, z, parent); box(x1 - x0, top - y1, dz, mat, (x0 + x1) / 2, (top + y1) / 2, z, parent); }
facadeWithHole(1.12, 0.24, M(RW(FA, 6, 7), 0xb0a8a0), WIN.x0, WIN.x1, WIN.y0, WIN.y1);
box(24, 0.3, 0.5, M(null, 0x8a8478), 0, -0.1, 1.3); box(24, 0.3, 0.5, M(null, 0x8a8478), 0, 2.95, 1.3);
{ const fr = M(null, 0xd8d8d0); box(2.04, 0.05, 0.1, fr, 0, WIN.y0, 1.02); box(2.04, 0.05, 0.1, fr, 0, WIN.y1, 1.02); box(0.05, 1.4, 0.1, fr, WIN.x0, 1.55, 1.02); box(0.05, 1.4, 0.1, fr, WIN.x1, 1.55, 1.02); box(0.05, 1.4, 0.08, fr, 0, 1.55, 1.02); }
// Zimmer
const ROOM = new THREE.Group(); scene.add(ROOM);
{ const wm = M(RW(TX.wall, 3, 2), 0x9aa0a8);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4), M(RW(TX.floor, 3, 3), 0xa89880)); fl.rotation.x = -Math.PI / 2; fl.position.z = -1.0; ROOM.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4), M(null, 0x7a7c80)); ce.rotation.x = Math.PI / 2; ce.position.set(0, 2.7, -1.0); ROOM.add(ce);
  plane(4, 2.7, wm, -2.2, 1.35, -1, Math.PI / 2, ROOM); plane(4, 2.7, wm, 2.2, 1.35, -1, -Math.PI / 2, ROOM); plane(4.4, 2.7, wm, 0, 1.35, -3.0, 0, ROOM);
  // Innenseite der Fensterwand
  const iw = M(RW(TX.wall, 1, 1), 0x9aa0a8); box(1.2, 2.7, 0.02, iw, -1.6, 1.35, 0.99, ROOM); box(1.2, 2.7, 0.02, iw, 1.6, 1.35, 0.99, ROOM); box(2.0, 0.85, 0.02, iw, 0, 0.425, 0.99, ROOM); box(2.0, 0.45, 0.02, iw, 0, 2.475, 0.99, ROOM);
  // Schreibtisch am Fenster, Monitor, Tastatur, Becher, Pflanze
  const dm = M(null, 0x3a3634); box(1.8, 0.04, 0.6, dm, 0, 0.74, 0.62, ROOM); for (const x of [-0.85, 0.85]) box(0.04, 0.74, 0.56, dm, x, 0.37, 0.62, ROOM);
  box(0.5, 0.32, 0.03, M(null, 0x111114), -0.45, 1.0, 0.78, ROOM); box(0.06, 0.12, 0.06, M(null, 0x111114), -0.45, 0.82, 0.8, ROOM);
  const scr = plane(0.46, 0.28, BASIC(0x4a6a9a), -0.45, 1.0, 0.763, Math.PI, ROOM);
  box(0.4, 0.02, 0.14, M(null, 0x222226), -0.4, 0.77, 0.45, ROOM);
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 8), M(null, 0x8a2a2a)); mug.position.set(0.35, 0.8, 0.55); ROOM.add(mug);
  // Stuhl (Ben sitzt mit dem Rücken zum Zimmer)
  const cm = M(null, 0x1e1e22); box(0.48, 0.07, 0.46, cm, 0, 0.47, 0, ROOM); box(0.48, 0.62, 0.06, cm, 0, 0.84, -0.25, ROOM); box(0.06, 0.4, 0.06, cm, 0, 0.25, 0, ROOM); box(0.5, 0.03, 0.5, cm, 0, 0.04, 0, ROOM);
  // Bett, Schrank, Tür, Uhr, Bilder
  box(1.0, 0.4, 2.0, M(null, 0x3a3e4a), -1.65, 0.2, -1.9, ROOM); box(0.9, 0.12, 0.4, M(null, 0xc8c8cc), -1.65, 0.46, -2.6, ROOM);
  box(0.6, 2.1, 1.2, M(T.wood, 0x6a5a4a), 1.88, 1.05, -2.0, ROOM);
  box(0.9, 2.05, 0.04, M(null, 0x8a847a), 0.6, 1.025, -2.98, ROOM);
  const clk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 14), M(null, 0xe8e4d8)); clk.rotation.x = Math.PI / 2; clk.position.set(-0.8, 2.0, -2.97); ROOM.add(clk);
  box(0.01, 0.11, 0.01, M(null, 0x111111), -0.8, 2.04, -2.95, ROOM); const mh = box(0.01, 0.08, 0.01, M(null, 0x111111), -0.78, 1.98, -2.95, ROOM); mh.rotation.z = 2.2;
  plane(0.5, 0.35, M(null, 0x3a4a5a), -2.18, 1.6, -0.8, Math.PI / 2, ROOM); }
{ const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), new THREE.MeshBasicMaterial({ color: 0x3a4a60, transparent: true, opacity: 0.1, depthWrite: false })); gl.position.set(0, 1.55, 1.0); gl.rotation.y = Math.PI; scene.add(gl); }
const MONL = new THREE.PointLight(0x8aa8e0, 0.9, 2.6, 1.5); MONL.position.set(-0.35, 1.05, 0.5); scene.add(MONL);
const roomL = new THREE.PointLight(0x9aa0c0, 0.35, 6, 1.4); roomL.position.set(0.5, 2.4, -1.2); scene.add(roomL);

// ================= Haus gegenüber (Fassade bei z = 15.7) =================
const OPP = new THREE.Group(); scene.add(OPP);
const NW = { x0: -0.8, x1: 0.8, y0: 0.8, y1: 2.3 };
facadeWithHole(15.7, 0.3, M(RW(FB, 6, 7), 0xa0a4ac), NW.x0, NW.x1, NW.y0, NW.y1, -12, 12, GY, 15, OPP);
for (const y of [GY + 3.5, -5.5, -2.5, 3.2, 6.0, 9.0]) box(24, 0.25, 0.5, M(null, 0x7a7c80), 0, y, 15.45, OPP);
{ const fr = M(null, 0xc8c4b8); box(1.64, 0.05, 0.08, fr, 0, NW.y0, 15.55); box(1.64, 0.05, 0.08, fr, 0, NW.y1, 15.55); box(0.05, 1.5, 0.08, fr, NW.x0, 1.55, 15.55); box(0.05, 1.5, 0.08, fr, NW.x1, 1.55, 15.55);
  // Zimmer dahinter
  const wm = M(RW(T.wallpaper, 1, 1), 0xb8a888); plane(2.4, 2.6, wm, 0, 1.3, 18.0, Math.PI, OPP); plane(2.4, 2.6, wm, -1.2, 1.3, 16.85, Math.PI / 2, OPP); plane(2.4, 2.6, wm, 1.2, 1.3, 16.85, -Math.PI / 2, OPP);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), M(null, 0x5a4a3a)); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, 16.85); OPP.add(fl);
  const ce = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), M(null, 0x8a8070)); ce.rotation.x = Math.PI / 2; ce.position.set(0, 2.6, 16.85); OPP.add(ce);
  const lampS = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.25, 8, 1, true), M(null, 0xd8b070, { side: THREE.DoubleSide })); lampS.position.set(0.7, 1.55, 17.6); OPP.add(lampS); box(0.03, 1.4, 0.03, M(null, 0x2a2a2a), 0.7, 0.7, 17.6, OPP);
  // Gardine halb offen
  box(0.4, 1.45, 0.02, M(null, 0xd8d0b8), -0.6, 1.55, 15.78, OPP); }
const oppL = new THREE.PointLight(0xffc070, 1.6, 4, 1.4); oppL.position.set(0.6, 1.9, 17.2); scene.add(oppL);

// ================= Figuren =================
const BF = { calm: faceTex({ skin: '#dcb498', hair: '#1e1a16' }), worry: faceTex({ skin: '#dcb498', hair: '#1e1a16', fear: 0.45 }), fear: faceTex({ skin: '#dcb498', hair: '#1e1a16', fear: 0.9 }) };
const ben = person({ face: BF.calm, top: 0x4a4e56, pants: 0x2a2c34, skinHex: 0xdcb498, hairHex: 0x1e1a16, shoe: 0x1a1a1a, hood: true });
const MF = { wave: faceTex({ skin: '#d8c4b0', hair: '#c8c8c4', smile: 0.22, lid: 0.15 }), stare: faceTex({ skin: '#d8c4b0', hair: '#c8c8c4', lid: 0.05 }) };
const mann = person({ face: MF.wave, top: 0x5a4a3a, pants: 0x3a3a3e, skinHex: 0xd8c4b0, hairHex: 0xc8c8c4, shoe: 0x1a1a1a });
const DING = person({ face: faceTex({ skin: '#1a1a1e', hair: '#050505', black: true }), top: 0x050506, pants: 0x050506, skinHex: 0x101012, hairHex: 0x050505, shoe: 0x050505, longHair: true });
// Spiegelung in der Scheibe (an z = 1.0 gespiegelt, halbtransparent)
const RB = person({ face: BF.fear, top: 0x4a4e56, pants: 0x2a2c34, skinHex: 0xdcb498, hairHex: 0x1e1a16, shoe: 0x1a1a1a, hood: true });
const RD = person({ face: faceTex({ skin: '#1a1a1e', hair: '#050505', black: true }), top: 0x050506, pants: 0x050506, skinHex: 0x101012, hairHex: 0x050505, shoe: 0x050505, longHair: true });
for (const p of [RB, RD]) p.root.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = p === RB ? 0.55 : 0.85; o.material.depthWrite = false; } });
const ALLP = [ben, mann, DING, RB, RD]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
const fingers = (hand, m) => { for (let i = 0; i < 4; i++) { const f = box(0.011, 0.19, 0.011, m, -0.022 + i * 0.015, -0.13, 0.005, hand); f.rotation.x = 0.15; } };
fingers(DING.R.hand, M(null, 0x101012)); fingers(DING.L.hand, M(null, 0x101012)); fingers(RD.R.hand, RD.R.hand.material); fingers(RD.L.hand, RD.L.hand.material);
// Handy auf dem Tisch
const PHN = new THREE.Group(); PHN.position.set(0.3, 0.765, 0.42); PHN.rotation.set(-Math.PI / 2, 0, 0.2); scene.add(PHN);
box(0.075, 0.15, 0.009, M(null, 0x111114), 0, 0, 0, PHN); const PSCR = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.138), BASIC(0x0a0a0c)); PSCR.position.z = 0.005; PHN.add(PSCR);
const PHL = new THREE.PointLight(0xc8d8ff, 0, 1.2, 1.5); PHL.position.set(0.3, 0.95, 0.42); scene.add(PHL);
// Regen (nur in der Rückblende)
const RAIN = new THREE.Group(); scene.add(RAIN); const RD0 = [];
{ const rm = new THREE.MeshBasicMaterial({ color: 0x8a9ab0, transparent: true, opacity: 0.45 }); for (let i = 0; i < 600; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.45, 0.01), rm); const p = [(rnd() - 0.5) * 16, rnd() * 26 + GY, 1.5 + rnd() * 14]; r.position.set(...p); RAIN.add(r); RD0.push(p); } }
function rain(on) { RAIN.visible = on; if (on) RAIN.children.forEach((r, i) => { const p = RD0[i]; r.position.y = GY + ((p[1] - GY - TT * 9) % 26 + 26) % 26; }); }

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x4a5878, 0x0e0c0a, 0.55); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x8090c0, 0.6); moonL.position.set(18, 80, 55); moonL.target.position.set(0, 0, 8); scene.add(moonL, moonL.target);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.16); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ---------- Stellungen ----------
function resetAll() { REFBG.visible = false; REFL.intensity = 0; REYES.visible = false; for (const p of ALLP) p.root.visible = false; rain(false); FILL = 0.25; PHL.intensity = 0; PSCR.material.color.setHex(0x0a0a0c); hemi.intensity = 0.55; PHUD = 0; }
function benSit(face = BF.calm, p = ben) { resetP(p); p.root.visible = true; p.root.position.set(0, 0, 0.02); p.root.rotation.set(0, 0, 0); sitPose(p); p.faceMat.map = face;
  for (const [a, s] of [[p.L, 1], [p.R, -1]]) { a.sh.rotation.x = -0.9; a.sh.rotation.z = s * 0.12; a.el.rotation.x = -0.7; } p.chest.rotation.x = 0.06; }
// Mann gegenüber: winkt (dreimal), hört auf, hebt den Finger, zeigt
function mannPose(mode, face = MF.wave) { resetP(mann); mann.root.visible = true; mann.root.position.set(0, 0, 16.25); mann.root.rotation.set(0, Math.PI, 0); mann.faceMat.map = face;
  const R = mann.R;
  if (mode === 'wave') { const w = Math.sin(TT * 4.2); R.sh.rotation.x = -2.5; R.sh.rotation.z = 0.25 + w * 0.3; R.el.rotation.x = -0.35 + w * 0.15; }
  else if (mode === 'stand') { R.sh.rotation.x = -0.05; }
  else if (mode === 'finger') { const r = ease((TT - mark('hebt')) / 2.2); R.sh.rotation.x = -2.6 * r; R.el.rotation.x = -0.3 * r; }
  else if (mode === 'point') { const r = ease((TT - mark('zeigt')) / 1.6); R.sh.rotation.x = lerp(-2.6, -1.62, r); R.el.rotation.x = lerp(-0.3, 0, r); }
  mann.head.rotation.x = -0.06; }
function mannAuto() { const t = TT; if (t < mark('stop')) mannPose('wave'); else if (t < mark('hebt')) mannPose('stand', MF.stare); else if (t < mark('zeigt')) mannPose('finger', MF.stare); else mannPose('point', MF.stare); }
const DP = V(0.05, 0, -0.62);
function dingPose(p = DING, z = DP.z) { resetP(p); p.root.visible = true; p.root.position.set(DP.x, 0, z); p.root.rotation.set(0, 0, 0); p.root.scale.set(0.9, 1.32, 0.9); p.head.rotation.x = 0.45; p.chest.rotation.x = 0.18;
  for (const [a, s] of [[p.L, 1], [p.R, -1]]) { a.sh.rotation.x = -0.35; a.sh.rotation.z = s * 0.08; a.el.rotation.x = -0.25; } }
const REFBG = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.7), new THREE.MeshBasicMaterial({ color: 0x2c3444, transparent: true, opacity: 0.5, depthWrite: false })); REFBG.position.set(0, 1.35, 5.0); REFBG.rotation.y = Math.PI; scene.add(REFBG); REFBG.visible = false;
const REFL = new THREE.PointLight(0x8aa8e0, 0, 2.2, 1.4); REFL.position.set(-0.35, 1.1, 1.5); scene.add(REFL);
const REYES = new THREE.Group(); scene.add(REYES); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.012, 5, 4), BASIC(0xc8c4b4)); e.position.x = s * 0.035; REYES.add(e); } REYES.visible = false;
function reflection() { REFBG.visible = true; REFL.intensity = 1.2; REYES.visible = true; benSit(BF.fear, RB); RB.root.position.z = 2.0 - 0.02; RB.root.rotation.y = Math.PI; dingPose(RD, 2.0 - DP.z); RD.root.rotation.y = Math.PI; RD.root.updateMatrixWorld(true); REYES.position.copy(W2(RD.head, 0, 0.02, 0.1)); }
// Handy-Anzeige (HUD)
let PHUD = 0;
window.HUDDRAW = (t) => { if (!PHUD) return; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
  const pw = 700, ph = 1300, x0 = W / 2 - pw / 2, y0 = H / 2 - ph / 2 - 40;
  ctx.fillStyle = '#0c0d10'; ctx.beginPath(); ctx.roundRect(x0 - 24, y0 - 50, pw + 48, ph + 100, 66); ctx.fill(); ctx.strokeStyle = '#2a2c30'; ctx.lineWidth = 6; ctx.stroke();
  const g = ctx; const gr = g.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#141a2a'); gr.addColorStop(1, '#06080e'); g.fillStyle = gr; g.fillRect(x0, y0, pw, ph);
  g.fillStyle = '#d8dce4'; g.textAlign = 'center'; g.font = '300 150px "DejaVu Sans", sans-serif'; g.fillText('3:03', W / 2, y0 + 260); g.font = '36px "DejaVu Sans", sans-serif'; g.fillStyle = '#9aa0ac'; g.fillText('Donnerstag, 17. Dezember', W / 2, y0 + 320);
  const a = Math.min(1, (t - mark('vib')) / 0.3); g.globalAlpha = a; g.fillStyle = 'rgba(40,44,54,0.95)'; g.beginPath(); g.roundRect(x0 + 30, y0 + 420, pw - 60, PHUD === 2 ? 250 : 200, 30); g.fill();
  g.textAlign = 'left'; g.fillStyle = '#9aa0ac'; g.font = 'bold 30px "DejaVu Sans", sans-serif'; g.fillText('NACHRICHTEN  ·  jetzt', x0 + 70, y0 + 475);
  g.fillStyle = '#f0f2f6'; g.font = 'bold 40px "DejaVu Sans", sans-serif'; g.fillText('Unbekannte Nummer', x0 + 70, y0 + 535);
  if (PHUD === 2) { g.fillStyle = '#ffffff'; g.font = 'bold 50px "DejaVu Sans", sans-serif'; g.fillText('Dreh dich nicht um.', x0 + 70, y0 + 615); } else { g.fillStyle = '#c8ccd4'; g.font = '38px "DejaVu Sans", sans-serif'; g.fillText('1 neue Nachricht', x0 + 70, y0 + 595); }
  g.globalAlpha = 1; ctx.restore(); };
function reset() { resetAll(); mannAuto(); }
const BENEYE = () => headW(ben);

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // die Spiegelung: etwas Großes hinter Ben
    reset(); benSit(BF.fear); dingPose(); reflection(); hemi.intensity = 0.4; const k = ease(u / (D + 0.4)); look(V(0.55, 1.45, lerp(0.35, 0.45, k)), V(-0.15, 1.7, 2.2), 44);
  },
  haus_nacht(u, D) {        // Ben wohnte im vierten Stock
    reset(); benSit(BF.calm); const k = ease(u / (D + 1)); look(V(lerp(-6, -5, k), GY + 1.7, 9.5), V(0, 1.3, 1.0), 42);
  },
  fenster_gegenueber(u, D) { // gegenüber lebte ein Mann, der nie das Haus verließ
    reset(); mann.root.visible = false; const k = ease(u / (D + 1)); look(V(0.4, 1.5, lerp(0.4, 0.7, k)), V(0, 1.4, 16), lerp(14, 10, k));
  },
  regen(u, D) {             // nur wenn es regnete, stand er am Fenster
    reset(); mannPose('stand'); rain(true); hemi.intensity = 0.45; const k = ease(u / (D + 1)); look(V(lerp(-0.6, -0.4, k), 1.5, 0.6), V(0, 1.5, 16), 16);
  },
  winken_regen(u, D) {      // und winkte. immer Ben.
    reset(); mannPose('wave'); rain(true); look(V(0.2, 1.55, 0.6), V(0, 1.75, 16.2), lerp(7.5, 6.5, ease(u / (D + 1))));
  },
  ben_schaut(u, D) {        // immer genau dreimal
    reset(); benSit(BF.calm); mannPose('wave'); rain(true); const k = ease(u / (D + 1)); look(V(lerp(0.6, 0.5, k), 1.65, lerp(-1.2, -1.0, k)), V(0, 1.3, 6), 44);
  },
  ben_desk(u, D) {          // Ben hatte sich daran gewöhnt
    reset(); benSit(BF.calm); FILL = 0.2; const k = ease(u / (D + 1)); look(V(lerp(1.25, 1.1, k), 1.35, 0.55), V(0, 1.2, 0.1), 44);
  },
  himmel(u, D) {            // der Himmel war klar
    reset(); const k = ease(u / (D + 1)); look(V(0.3, 1.5, 0.55), V(lerp(4, 6, k), 40, 30), 46);
  },
  nachbar_fenster(u, D) {   // und trotzdem stand der Mann am Fenster
    reset(); const k = ease(u / (D + 1)); look(V(0.25, 1.5, 0.6), V(0, 1.5, 16), lerp(15, 13, k));
  },
  winken_nah(u, D) {        // und winkte
    reset(); look(V(0.25, 1.55, 0.6), V(0, 1.8, 16.2), 6.5);
  },
  ben_nah(u, D) {           // „Was willst du von mir?“
    reset(); benSit(BF.worry); faceCam(ben, lerp(0.95, 0.85, ease(u / (D + 1))), 0.3, 0.02, 40, -0.03);
  },
  ben_beugt(u, D) {         // Ben sah genauer hin
    reset(); benSit(BF.worry); ben.chest.rotation.x = lerp(0.06, 0.25, ease(u / 1.5)); FILL = 0.2; const k = ease(u / (D + 1)); look(V(-0.9, 1.4, lerp(0.5, 0.6, k)), V(0, 1.25, 0.3), 40);
  },
  nachbar_augen(u, D) {     // der Mann schaute ihm nicht in die Augen
    reset(); const h = headW(mann); look(V(0.25, 1.55, 0.6), h, lerp(3.2, 2.6, ease(u / (D + 1))));
  },
  nachbar_blick(u, D) {     // er schaute knapp an ihm vorbei
    reset(); benSit(BF.worry); const k = ease(u / (D + 1)); look(V(0, 1.6, 15.9), V(0, 1.3, lerp(0.8, 0.2, k)), lerp(11, 8, k));
  },
  stuhl_hinten(u, D) {      // auf die Stelle direkt hinter seinem Stuhl
    reset(); benSit(BF.worry); hemi.intensity = 0.4; const k = ease(u / (D + 1)); look(V(-1.3, 1.25, lerp(-2.4, -2.1, k)), V(0.05, 1.2, -0.5), lerp(40, 32, k));
  },
  nacken(u, D) {            // wenn dir gerade kalt im Nacken wird
    reset(); benSit(BF.worry); FILL = 0.2; const h = headW(ben); const k = ease(u / (D + 1)); look(h.clone().add(V(0.12, 0.05, lerp(-0.75, -0.6, k))), h.clone().add(V(0, -0.1, 0)), 38);
  },
  ben_weit(u, D) {          // folg Mystery Lost
    reset(); benSit(BF.worry); hemi.intensity = 0.45; const k = ease(u / (D + 1)); look(V(lerp(1.6, 1.4, k), 2.3, -2.6), V(-0.1, 1.0, 0.6), 50);
  },
  ben_starr(u, D) {         // Ben hat sich nicht umgedreht. Noch nicht.
    reset(); benSit(BF.fear); faceCam(ben, lerp(1.0, 0.8, ease(u / (D + 1))), -0.25, 0.02, 40, -0.03);
  },
  zimmer_still(u, D) {      // das Zimmer war still
    reset(); benSit(BF.fear); hemi.intensity = 0.4; const k = ease(u / (D + 1)); look(V(1.9, 2.4, -2.8), V(lerp(-0.2, 0, k), 1.0, 0.2), 50);
  },
  ben_ohr(u, D) {           // doch Ben hörte etwas
    reset(); benSit(BF.fear); FILL = 0.18; const h = headW(ben); look(h.clone().add(V(-0.95, 0.02, lerp(-0.25, -0.1, ease(u / (D + 1))))), h.clone().add(V(0, -0.02, -0.05)), 38);
  },
  ben_atmet(u, D) {         // im selben Takt wie sein eigenes
    reset(); benSit(BF.fear); ben.chest.rotation.x = 0.06 + Math.sin(TT * 1.6) * 0.02; faceCam(ben, lerp(0.85, 0.7, ease(u / D)), 0.1, 0.0, 38, -0.03);
  },
  handy_tisch(u, D) {       // dann vibrierte sein Handy
    reset(); benSit(BF.fear); const on = TT > mark('vib'); PSCR.material.color.setHex(on ? 0xa8c0f0 : 0x0a0a0c); PHL.intensity = on ? 0.6 : 0; const k = ease(u / (D + 1)); look(V(0.55, lerp(1.25, 1.15, k), 0.15), V(0.3, 0.77, 0.45), 36);
  },
  handy_screen(u, D) {      // eine unbekannte Nummer
    reset(); benSit(BF.fear); PSCR.material.color.setHex(0xa8c0f0); PHUD = 1; look(V(0.4, 1.4, 0.0), V(0.3, 0.77, 0.45), 40);
  },
  handy_text(u, D) {        // „Dreh dich nicht um.“
    reset(); benSit(BF.fear); PSCR.material.color.setHex(0xa8c0f0); PHUD = 2; look(V(0.4, 1.4, 0.0), V(0.3, 0.77, 0.45), 40);
  },
  ben_angst(u, D) {         // „Okay. Okay. Ganz ruhig.“
    reset(); benSit(BF.fear); ben.chest.rotation.x = 0.06 + Math.sin(TT * 2.4) * 0.025; faceCam(ben, lerp(0.9, 0.75, ease(u / (D + 1))), 0.35, 0.02, 38, -0.03);
  },
  nachbar_stop(u, D) {      // gegenüber hörte der Mann auf zu winken
    reset(); look(V(0.25, 1.5, 0.6), V(0, 1.5, 16), 12);
  },
  finger(u, D) {            // ganz langsam hob er den Finger
    reset(); look(V(0.25, 1.55, 0.6), V(0.15, 2.0, 16.2), lerp(7, 5.5, ease(u / (D + 1))));
  },
  zeigt(u, D) {             // und zeigte auf Bens Fenster
    reset(); benSit(BF.fear); const k = ease(u / (D + 1)); look(V(lerp(0.7, 0.6, k), 1.5, lerp(-0.7, -0.5, k)), V(0, 1.5, 16), 18);
  },
  ben_scheibe(u, D) {       // nicht auf Ben. auf die Scheibe.
    reset(); benSit(BF.fear); ben.head.rotation.x = -0.05; faceCam(ben, 0.85, -0.35, 0.02, 40, -0.03);
  },
  spiegel(u, D) {           // und in der Scheibe spiegelte sich etwas
    reset(); benSit(BF.fear); dingPose(); reflection(); hemi.intensity = 0.4; const k = ease(u / (D + 1)); look(V(0.75, 1.4, lerp(-0.2, 0.05, k)), V(-0.1, 1.55, 2.3), 44);
  },
  spiegel_nah(u, D) {       // und es war größer als Ben
    reset(); benSit(BF.fear); dingPose(); reflection(); hemi.intensity = 0.4; const h = headW(RD); const k = ease(u / (D + 1)); look(V(0.45, 1.6, lerp(0.3, 0.45, k)), h.clone().add(V(0, -0.25, 0)), lerp(38, 30, k));
  },
  ende(u, D) {              // würdest du dich umdrehen?
    reset(); benSit(BF.fear); dingPose(); reflection(); hemi.intensity = 0.4; const k = ease(u / (D + 2)); look(V(lerp(0.9, 0.8, k), 1.75, lerp(-0.75, -0.45, k)), V(-0.15, 1.6, 2.6), 46);
  },
};

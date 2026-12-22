// ================= Vineta: Strand von Koserow (Usedom), Seebrücke, Streckelsberg, versunkene Stadt =================
const FOGV = new THREE.Color(0x141c26), FOGU = new THREE.Color(0x0e2a34);
scene.fog = new THREE.FogExp2(0x141c26, 0.009); scene.background = new THREE.Color(0x0a0e16);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  sand: ptex(32, 32, (x, y) => { const v = 120 + n() * 26; return [v * 0.92, v * 0.86, v * 0.7]; }),
  sea: ptex(32, 32, (x, y) => { const v = 30 + n() * 16 + (((x * 3 + y) % 11) === 0 ? 18 : 0); return [v * 0.6, v * 0.76, v * 0.86]; }),
  brick: ptex(32, 32, (x, y) => { const c = (y % 4 === 0 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 0) ? -26 : 0; const v = 88 + n() * 20 + c; return [v * 0.95, v * 0.55, v * 0.46]; }),
  roof: ptex(16, 16, (x, y) => { const v = 50 + n() * 20 + (y % 3 === 0 ? -12 : 0); return [v * 0.55, v * 0.62, v * 0.6]; }),
  wood: ptex(32, 16, (x, y) => { const v = 66 + n() * 18 + (y % 4 === 0 ? -18 : 0); return [v * 0.85, v * 0.7, v * 0.52]; }),
  leaf: ptex(16, 16, (x, y) => { const v = 26 + n() * 20; return [v * 0.5, v * 0.62, v * 0.42]; }),
  clay: ptex(16, 32, (x, y) => { const v = 90 + n() * 22 + (y % 5 === 0 ? -14 : 0); return [v * 0.9, v * 0.82, v * 0.64]; }),
  wick: ptex(16, 16, (x, y) => { const v = 120 + ((x + y) % 4 < 2 ? 20 : -10) + n() * 10; return [v * 0.95, v * 0.85, v * 0.62]; }),
  stripe: ptex(16, 16, (x, y) => { const b = Math.floor(x / 4) % 2; return b ? [200, 205, 210] : [40, 80, 150]; }),
};
// ---------- Strand, Meer, Dünen, Steilküste ----------
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(600, 84), M(RW(TX.sand, 120, 16), 0xb8b0a0)); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.02, 39); scene.add(s);
  const u = new THREE.Mesh(new THREE.PlaneGeometry(600, 200), M(RW(TX.sand, 60, 20), 0x6a6a5a)); u.rotation.x = -Math.PI / 2; u.position.set(0, -1.5, -100); scene.add(u);
  for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(6 + rnd() * 4, 7, 4), M(RW(TX.sand, 2, 2), 0xa8a088)); d.scale.y = 0.4; d.position.set(-120 + i * 10 + rnd() * 4, 0.5, 34 + rnd() * 4); scene.add(d); }
  const gi = []; for (let i = 0; i < 400; i++) gi.push([-130 + rnd() * 260, 32 + rnd() * 6]); const GR = new THREE.InstancedMesh(new THREE.ConeGeometry(0.15, 0.7, 3), M(null, 0x8a8a5a), gi.length); const m = new THREE.Matrix4();
  gi.forEach(([x, z], i) => { m.makeTranslation(x, 2.4 + Math.sin(x) * 0.3, z); GR.setMatrixAt(i, m); }); scene.add(GR);
  // Streckelsberg (Steilküste mit Wald)
  const cl = new THREE.Mesh(new THREE.BoxGeometry(70, 36, 60), M(RW(TX.clay, 8, 4), 0xb09a7a)); cl.position.set(-95, 18, 40); cl.rotation.y = 0.35; scene.add(cl);
  const ti = []; for (let i = 0; i < 160; i++) ti.push([-125 + rnd() * 60, 20 + rnd() * 50]); const TR = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(3, 0), M(RW(TX.leaf, 2, 2), 0x5a6a48), ti.length);
  ti.forEach(([x, z], i) => { m.compose(V(x, 39 + rnd() * 2, z), new THREE.Quaternion(), V(1, 1.4, 1)); TR.setMatrixAt(i, m); }); scene.add(TR); }
const SEA = new THREE.Mesh(new THREE.PlaneGeometry(900, 500, 90, 50), new THREE.MeshLambertMaterial({ map: RW(TX.sea, 80, 40), color: 0x4a6a7a, flatShading: true, side: THREE.DoubleSide })); SEA.rotation.x = -Math.PI / 2; SEA.position.set(0, 0, -253.5); scene.add(SEA);
const SEAP = SEA.geometry.attributes.position; const SEA0 = Float32Array.from(SEAP.array);
function waves(t, amp) { for (let i = 0; i < SEAP.count; i++) { const x = SEA0[i * 3], y = SEA0[i * 3 + 1]; SEAP.array[i * 3 + 2] = (Math.sin(x * 0.2 + t * 0.9) * 0.06 + Math.sin(y * 0.3 - t * 1.1) * 0.05) * amp; } SEAP.needsUpdate = true; }
const MOONP = new THREE.Mesh(new THREE.PlaneGeometry(6, 400), new THREE.MeshBasicMaterial({ color: 0x8aa0b8, transparent: true, opacity: 0.22, depthWrite: false })); MOONP.rotation.x = -Math.PI / 2; MOONP.position.set(-20, 0.05, -200); scene.add(MOONP);
const MOON = new THREE.Mesh(new THREE.CircleGeometry(9, 16), new THREE.MeshBasicMaterial({ color: 0xe8ecf0, fog: false })); MOON.position.set(-60, 70, -420); MOON.lookAt(0, 0, 0); scene.add(MOON);
// ---------- Seebrücke Koserow ----------
{ const WM = M(RW(TX.wood, 1, 40), 0x9a8a72); const PX = 34;
  box(3.2, 0.25, 260, WM, PX, 3.2, -110); for (let z = 15; z > -240; z -= 6) { box(0.3, 4.5, 0.3, M(null, 0x5a4a3a), PX - 1.4, 1.0, z); box(0.3, 4.5, 0.3, M(null, 0x5a4a3a), PX + 1.4, 1.0, z); }
  box(0.08, 1.0, 260, M(null, 0xa0a0a0), PX - 1.55, 3.8, -110); box(0.08, 1.0, 260, M(null, 0xa0a0a0), PX + 1.55, 3.8, -110);
  for (let z = 10; z > -240; z -= 24) { box(0.12, 3, 0.12, M(null, 0x404040), PX + 1.5, 4.8, z); box(0.3, 0.3, 0.3, BASIC(0x7a7060), PX + 1.5, 6.4, z); }
  box(8, 4, 8, M(RW(TX.wood, 2, 1), 0xb0a080), PX, 5.4, -240); }
// ---------- Strandkörbe ----------
for (let i = 0; i < 9; i++) { const g = new THREE.Group(); scene.add(g); g.position.set(-14 + i * 3.4 + (i % 2) * 0.4, 0.02, 13 + (i % 3) * 1.6); g.rotation.y = Math.PI + (rnd() - 0.5) * 0.4;
  box(1.3, 0.9, 0.9, M(RW(TX.wick, 2, 1), 0xd0c090), 0, 0.45, 0, g); const hood = box(1.3, 0.8, 0.9, M(RW(TX.stripe, 1, 1), 0xffffff), 0, 1.3, -0.1, g); hood.rotation.x = 0.15; }
// ---------- Die Stadt Vineta ----------
const CITY = new THREE.Group(); scene.add(CITY); const WINM = [];
{ const BR = M(RW(TX.brick, 2, 2), 0x8a7a70), RO = M(RW(TX.roof, 2, 2), 0x6a7a78), WL = new THREE.MeshBasicMaterial({ color: 0xffc070 });
  const house = (x, z, w, h, d, ry) => { const g = new THREE.Group(); CITY.add(g); g.position.set(x, 0, z); g.rotation.y = ry; box(w, h, d, BR, 0, h / 2, 0, g);
    const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, w * 0.8); sh.lineTo(-w / 2, 0); const r = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }), RO); r.position.set(0, h, -d / 2); g.add(r);
    for (let j = 0; j < 3; j++) if (rnd() < 0.7) { const wn = box(0.5, 0.7, 0.05, WL, -w / 3 + j * w / 3, h * 0.6 + (j % 2) * 0.3, d / 2 + 0.03, g); WINM.push(wn); } return g; };
  for (let i = 0; i < 60; i++) { const x = -45 + (i % 12) * 8 + rnd() * 3, z = -12 - Math.floor(i / 12) * 14 - rnd() * 4; house(x, z, 4 + rnd() * 2, 5 + rnd() * 5, 5, (rnd() - 0.5) * 0.3); }
  const tower = (x, z, h) => { box(4, h, 4, BR, x, h / 2, z, CITY); const sp = new THREE.Mesh(new THREE.ConeGeometry(3.2, 12, 4), RO); sp.position.set(x, h + 6, z); sp.rotation.y = Math.PI / 4; CITY.add(sp);
    box(0.2, 0.2, 2.6, M(TX.wood, 0x5a4a3a), x, h - 1.4, z + 2.4, CITY); const bell = new THREE.Group(); bell.position.set(x, h - 1.5, z + 3.2); CITY.add(bell); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.0, 1.4, 8, 1, true), M(null, 0x8a7a40, { side: THREE.DoubleSide })); b.position.y = -0.9; bell.add(b);
    return bell; };
  var BELLS = [tower(-8, -40, 26), tower(18, -62, 32), tower(-30, -70, 22)];
  box(100, 6, 2, BR, 2, 3, -6, CITY).position.z = -7.5; for (let i = 0; i < 10; i++) box(2, 1.4, 2.2, BR, -45 + i * 10, 6.7, -7.5, CITY); }
// Marktstand am Ufer
const STALL = new THREE.Group(); CITY.add(STALL); STALL.position.set(3, 0, -1.3);
{ const SW = M(TX.wood, 0x6a5a48); box(2.0, 0.08, 0.9, SW, 0, 0.95, 0, STALL); for (const [x, z] of [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]]) box(0.08, 0.95, 0.08, SW, x, 0.47, z, STALL);
  for (const x of [-0.95, 0.95]) box(0.08, 2.2, 0.08, SW, x, 1.1, -0.45, STALL); const cn = box(2.2, 0.05, 1.3, M(null, 0x4a5a5a, { side: THREE.DoubleSide }), 0, 2.15, -0.05, STALL); cn.rotation.x = -0.2;
  for (let i = 0; i < 6; i++) box(0.12, 0.25 + (i % 3) * 0.1, 0.02, M(null, 0x4a5a5a), -1 + i * 0.4, 1.95, 0.6, STALL); }
const CLOTH = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.03, 0.5), new THREE.MeshLambertMaterial({ color: 0xc8d0d8, emissive: 0x6a7480, flatShading: true })); STALL.add(CLOTH); CLOTH.position.set(0, 1.0, 0);
// Die Münze im Sand (verstecktes Detail)
const COIN = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 10), new THREE.MeshBasicMaterial({ color: 0xe0e6ea })); COIN.position.set(3.38, 0.035, 1.98); scene.add(COIN);
const COINL = new THREE.PointLight(0xc8d8ff, 0.6, 0.9, 1.5); COINL.position.set(3.38, 0.15, 1.98); scene.add(COINL);
// Tropfen
const DR = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.06, 0.02), BASIC(0xa0b8c8), 80); DR.frustumCulled = false; scene.add(DR); const _dm = new THREE.Matrix4();

// ================= Figuren =================
const NF = { calm: faceTex({ skin: '#dcb8a0', hair: '#c8a060', lid: 0.1 }), worry: faceTex({ skin: '#dcb8a0', hair: '#c8a060', fear: 0.45 }), fear: faceTex({ skin: '#dcb8a0', hair: '#c8a060', fear: 0.95 }) };
const nils = person({ face: NF.calm, top: 0x2a4a6a, pants: 0x2a2a30, skinHex: 0xdcb8a0, hairHex: 0xc8a060, shoe: 0xd0d0d0 });
const PHL = new THREE.PointLight(0xe8f0ff, 0.9, 7, 1.3); scene.add(PHL); box(0.07, 0.13, 0.015, BASIC(0xe0f0ff), 0, -0.36, 0.04, nils.R.el);
const HF = { calm: faceTex({ skin: '#98a8a8', hair: '#6a7070', lid: 0.45 }), open: faceTex({ skin: '#98a8a8', hair: '#6a7070', lid: 0.0 }) };
const alt = person({ face: HF.calm, top: 0x2a3438, pants: 0x1e2426, skinHex: 0x98a8a8, hairHex: 0x6a7070, shoe: 0x202020, hoodUp: true });
{ const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, 1.0, 8, 1, true), M(null, 0x2a3438, { side: THREE.DoubleSide })); robe.position.y = -0.4; alt.hips.add(robe); box(0.18, 0.12, 0.06, M(null, 0x6a7070), 0, -0.14, 0.09, alt.head); }
const KIDS = [0, 1].map(i => { const k = person({ face: faceTex({ skin: '#e0c0a0', hair: i ? '#8a5a30' : '#d0b070', female: !!i, smile: 0.6 }), top: i ? 0x8a2a3a : 0x2a5a8a, pants: 0x3a3a3a, skinHex: 0xe0c0a0, hairHex: i ? 0x8a5a30 : 0xd0b070, shoe: 0x3a2a1a, longHair: !!i }); k.root.scale.setScalar(0.6);
  box(0.1, 0.1, 0.012, BASIC(0xe0e6ea), 0, -0.36, 0.05, k.R.el); return k; });
const PROUD = person({ face: faceTex({ skin: '#e0c0a0', hair: '#4a3020', lid: 0.35, smile: 0.4 }), top: 0x8a1a1a, pants: 0x2a1a1a, skinHex: 0xe0c0a0, hairHex: 0x4a3020, shoe: 0x2a1a10, cap: 0x2a1010 });
const ALLP = [nils, alt, ...KIDS, PROUD]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x8a9ab8, 0x3a3a34, 2.1); scene.add(hemi);
const landL = new THREE.DirectionalLight(0x9aaac8, 1.1); landL.position.set(30, 40, 80); scene.add(landL);
const moonL = new THREE.DirectionalLight(0xb8c8e0, 1.3); moonL.position.set(-60, 70, -420); scene.add(moonL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const CITYL = new THREE.PointLight(0xffb060, 0, 90, 1.0); CITYL.position.set(3, 6, -14); scene.add(CITYL);
{ const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#04060c'); gr.addColorStop(0.65, '#141c2c'); gr.addColorStop(1, '#2a3444'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(700, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sp = []; for (let i = 0; i < 300; i++) { const a = rnd() * Math.PI * 2, e = 0.15 + rnd() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 650, Math.sin(e) * 650, Math.sin(a) * Math.cos(e) * 650); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xd0d8e8, size: 2, sizeAttenuation: false, fog: false }))); }
let FILL = 0.25, FLASHB = false, UNDER = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ================= Zustand =================
function cityY(t) { const m = TL.marks; if (t < m.rise0) return -40; if (t < m.rise1) return lerp(-16, 0, ease(clamp((t - m.rise0) / (m.rise1 - m.rise0), 0, 1)));
  if (t < m.sink0) return 0; return lerp(0, -30, ease(clamp((t - m.sink0) / 14, 0, 1))); }
function seaY(t) { return t > TL.marks.sink0 ? lerp(0, 0.5, ease(clamp((TT - TL.marks.sink0) / 4, 0, 1))) : 0; }
function bells(t, sp) { BELLS.forEach((b, i) => b.rotation.z = Math.sin(t * sp + i) * 0.35); }
function drips(on, src) { DR.visible = on; if (!on) return; for (let i = 0; i < 80; i++) { const ph = (TT * 0.9 + i * 0.0137 * 7) % 1; const s = src[i % src.length]; _dm.makeTranslation(s.x + Math.sin(i * 7.1) * 0.15, s.y - ph * 1.4, s.z + Math.cos(i * 3.3) * 0.12); DR.setMatrixAt(i, _dm); } DR.instanceMatrix.needsUpdate = true; }
function nilsAt(p, yaw, face, walk = 0) { const o = nils; resetP(o); o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 5, walk ? 0.4 : 0); o.faceMat.map = face || NF.calm;
  o.R.sh.rotation.x = -0.7; o.R.el.rotation.x = -0.6; PHL.position.copy(W2(o.R.el, 0, -0.4, 0.15)); PHL.intensity = 0.9; }
function altAt(t) { const a = alt; resetP(a); const y = cityY(t); a.root.position.set(3, y, -2.05); a.root.rotation.set(0, 0, 0); a.faceMat.map = t > TL.marks.rise1 + 2 ? HF.open : HF.calm;
  if (t > TL.marks.hand && t < TL.marks.grab) { a.R.sh.rotation.x = -1.2; a.R.el.rotation.x = -0.2; }
  if (t > TL.marks.grab) { const k = ease(clamp((t - TL.marks.grab) / 0.6, 0, 1)); a.R.sh.rotation.x = lerp(-1.2, -1.45, k); a.R.el.rotation.x = 0; a.chest.rotation.x = 0.25 * k; a.root.position.z = lerp(-2.05, -1.0, k); a.root.position.y = Math.max(y, -0.1); } }
function tint(fb) { FLASHB = fb; }
function resetAll() { for (const p of ALLP) p.root.visible = false; tint(false); UNDER = false; FILL = 0.25; scene.fog.color.copy(FOGV); scene.fog.density = 0.009; hemi.intensity = 2.1; PHL.intensity = 0; CITYL.intensity = 0;
  const y = cityY(TT); CITY.position.y = y; CITY.visible = y > -39; SEA.position.y = seaY(TT); waves(TT, 1); bells(TT, TT > TL.marks.fast ? 5 : 1.6); CLOTH.material.emissive.setHex(0x6a7480);
  WINM.forEach((w, i) => w.visible = true); COIN.visible = true; COIN.position.set(3.38, 0.05, 1.98); COINL.intensity = 0.6; drips(false, []); if (CITY.visible && y > -12) CITYL.intensity = 2.2;
  nilsAt(V(3, 0.02, 1.25), Math.PI, NF.calm); if (TT > TL.marks.rise0) altAt(TT); }
const reset = resetAll;
function legend(y = 0, sea = 0) { tint(true); CITY.visible = true; CITY.position.y = y; SEA.position.y = sea; nils.root.visible = false; alt.root.visible = false; PHL.intensity = 0; COIN.visible = false; COINL.intensity = 0; CITYL.intensity = 1.2; hemi.intensity = 2.4; }
function under() { UNDER = true; CITY.visible = true; CITY.position.y = -2; SEA.position.y = 30; nils.root.visible = false; alt.root.visible = false; PHL.intensity = 0; scene.fog.color.copy(FOGU); scene.fog.density = 0.03; WINM.forEach(w => w.visible = false); CITYL.intensity = 0; }
const NH = () => headW(nils), AH = () => headW(alt);

// ================= Shots =================
const SHOT = {
  flash(u, D) {               // Vorblende: Händler packt das Handgelenk
    reset(); const tt = TL.marks.grab + 1.5; CITY.position.y = cityY(tt); altAt(tt); SEA.position.y = 0.4; nils.faceMat.map = NF.fear; FILL = 0.35; look(V(4.6, 1.6, 2.0), V(3, 1.25, -0.6), 44);
  },
  vineta_alt(u, D) {          // Vor Usedom liegt eine Stadt auf dem Grund … Vineta.
    reset(); legend(0, 0); const k = ease(u / (D + 1)); look(V(lerp(30, 24, k), 14, 30), V(-2, 8, -40), 50);
  },
  kinder_taler(u, D) {        // Sie war so reich, dass die Kinder mit Silbertalern spielten.
    reset(); legend(0, 0); KIDS.forEach((k, i) => { resetP(k); k.root.position.set(1 + i * 1.2, 0.02, 3); k.root.rotation.set(0, i ? -0.6 : 0.6, 0); k.R.sh.rotation.x = -1.2 - Math.sin(TT * 4 + i) * 0.3; k.R.el.rotation.x = -0.3; k.root.visible = true; });
    look(V(1.6, 1.1, 6.0), V(1.6, 0.6, 3), 46);
  },
  hochmut(u, D) {             // Und so hochmütig, dass sie das Meer nicht mehr fürchtete.
    reset(); legend(0, 0); resetP(PROUD); PROUD.root.position.set(3, 0.02, 2); PROUD.root.rotation.set(0, Math.PI, 0); PROUD.head.rotation.x = -0.15; PROUD.L.sh.rotation.z = -0.5; PROUD.R.sh.rotation.z = 0.5;
    look(V(2.2, 1.0, 4.2), headW(PROUD).add(V(0, -0.1, 0)), 42);
  },
  sturmflut(u, D) {           // In einer Sturmnacht holte es sich die ganze Stadt.
    reset(); legend(0, lerp(1, 14, ease(u / D))); waves(TT * 3, 6); look(V(26, 18, 30), V(-2, 6, -40), 54);
  },
  glocken_grund(u, D) {       // Man erzählt sich, dass an stillen Tagen ihre Glocken unter dem Wasser läuten.
    reset(); under(); bells(TT, 1.2); const k = ease(u / (D + 1)); look(V(lerp(-2, 2, k), 20, -28), V(-8, 22, -40), 50);
  },
  aufstieg_alt(u, D) {        // Und alle hundert Jahre steigt Vineta wieder auf. Für eine Stunde.
    reset(); legend(lerp(-14, 0, ease(clamp(u / (D * 0.8), 0, 1))), 0); drips(true, [V(-8, 26 + CITY.position.y, -38), V(18, 30 + CITY.position.y, -60), V(0, 8 + CITY.position.y, -12)]); look(V(30, 6, 26), V(0, 8, -40), 48);
  },
  muenze_hand(u, D) {         // Wer ihr dann etwas abkauft, mit einer einzigen Münze, erlöst sie.
    reset(); legend(0, 0); COIN.visible = true; COIN.position.set(3, 1.0 + 0.04, -1.0); COIN.rotation.x = 0; FILL = 0.5; look(V(3.4, 1.45, -0.45), V(3, 1.0, -1.1), 40);
  },
  nimmt_mit(u, D) {           // Wer es nicht kann, den nimmt sie mit.
    reset(); legend(lerp(0, -8, ease(u / (D + 1))), 0); look(V(8, 2.2, 8), V(0, 3, -20), 46);
  },
  strand_nacht(u, D) {        // Nils lief nachts am Strand von Koserow entlang.
    reset(); nilsAt(V(lerp(-6, -2, u / D), 0.02, 3.5), Math.PI / 2, NF.calm, u); const k = ease(u / (D + 1)); look(V(lerp(-22, -18, k), 4, 16), V(10, 2, -10), 50);
  },
  meer_spiegel(u, D) {        // Das Meer war spiegelglatt.
    reset(); waves(TT, 0.3); nilsAt(V(-1, 0.02, 3.2), Math.PI * 0.9, NF.calm); look(V(-3, 1.6, 6.5), V(-6, 0.4, -30), 46);
  },
  nils_fuesse(u, D) {         // Kein Wind. (Detail: Münze im Sand neben dem Schuh)
    reset(); nilsAt(V(3, 0.02, 1.6), Math.PI, NF.calm); FILL = 0.3; look(V(3.75, 0.8, 2.9), V(3.3, -0.05, 2.25), 46);
  },
  nils_lauscht(u, D) {        // Und trotzdem läuteten Glocken. Ganz leise.
    reset(); nilsAt(V(3, 0.02, 1.6), Math.PI + 0.3, NF.worry); nils.head.rotation.y = 0.3; faceCam(nils, 0.8, 0.4, 0.02, 42);
  },
  draussen(u, D) {            // Von da draußen, wo nur Wasser war.
    reset(); nilsAt(V(3, 0.02, 1.6), Math.PI, NF.worry); const k = ease(u / (D + 1)); look(V(3.6, 1.7, lerp(4, 3.2, k)), V(2, 1.2, -60), 40);
  },
  meer_glatt(u, D) {          // Bevor Nils ins Wasser geht:
    reset(); nilsAt(V(3, 0.02, 1.25 - Math.min(u, 1.5) * 0.2), Math.PI, NF.worry, Math.min(u, 1.5)); look(V(4, 1.3, 5), V(3, 0.8, -4), 46);
  },
  nils_cta(u, D) {            // Folg Mystery Lost.
    reset(); nils.faceMat.map = NF.worry; faceCam(nils, lerp(0.85, 0.65, ease(u / (D + 1))), 0.15, 0.02, 42);
  },
  glocke_unter(u, D) {        // Denn was dann aus dem Meer steigt …
    reset(); under(); bells(TT, 1.6); const b = W2(BELLS[0], 0, -0.9, 0); look(b.clone().add(V(3, -1, 6)), b, 44);
  },
  nils_ruft(u, D) {           // „Hallo? Hört das noch jemand? Das sind Glocken.“
    reset(); nils.faceMat.map = NF.worry; faceCam(nils, 0.8, -0.35, 0.03, 42);
  },
  daecher(u, D) {             // Zuerst kamen die Dächer.
    reset(); look(V(6, 1.4, 6), V(0, 2, -30), 46);
  },
  tuerme(u, D) {              // Dann die Türme.
    reset(); look(V(3, 1.2, 4), V(10, 14, -60), 44);
  },
  stadt_steigt(u, D) {        // Eine ganze Stadt hob sich aus der Ostsee …
    reset(); drips(true, [V(-8, 26 + CITY.position.y, -38), V(18, 30 + CITY.position.y, -60), V(-30, 22 + CITY.position.y, -70)]); const k = ease(u / (D + 1)); look(V(lerp(16, 12, k), 9, 22), V(0, 8, -40), 52);
  },
  marktstand(u, D) {          // Und am Ufer stand ein Marktstand.
    reset(); FILL = 0.3; look(V(5.4, 1.7, 3.4), V(3, 1.1, -1.3), 42);
  },
  haendler_blick(u, D) {      // Mit einem Mann dahinter, der Nils ansah.
    reset(); FILL = 0.25; const h = AH(); look(V(3.7, 1.55, 0.6), h, lerp(30, 24, ease(u / (D + 1))));
  },
  haendler(u, D) {            // Seine Kleider tropften.
    reset(); drips(true, [W2(alt.L.el, 0, -0.3, 0), W2(alt.R.el, 0, -0.3, 0), W2(alt.hips, 0.2, -0.8, 0.2), W2(alt.hips, -0.2, -0.8, 0.1)]); FILL = 0.35; look(V(4.4, 1.3, -0.4), W2(alt.hips, 0, 0.1, 0), 44);
  },
  tuch(u, D) {                // Auf dem Tisch lag ein Tuch aus Silber.
    reset(); CLOTH.material.emissive.setHex(0x8a94a0); FILL = 0.4; look(V(3.3, 1.65, -0.3), V(3, 1.0, -1.3), 40);
  },
  schiebt(u, D) {             // Er schob es Nils hin.
    reset(); alt.R.sh.rotation.x = -0.9; CLOTH.position.z = lerp(0, 0.3, ease(clamp(u / 1.2, 0, 1))); FILL = 0.35; look(V(1.6, 1.6, 0.4), V(3, 1.0, -1.1), 44);
  },
  hand_auf(u, D) {            // Und hielt die Hand auf.
    reset(); CLOTH.position.z = 0.3; FILL = 0.45; const h = W2(alt.R.el, 0, -0.32, 0); look(h.clone().add(V(0.5, 0.35, 0.7)), h, 40);
  },
  haendler_spricht(u, D) {    // „Einen Pfennig. Nur einen einzigen.“
    reset(); CLOTH.position.z = 0.3; FILL = 0.3; faceCam(alt, 0.75, 0.1, 0.02, 40);
  },
  taschen(u, D) {             // Nils suchte in allen Taschen.
    reset(); CLOTH.position.z = 0.3; const o = nils; o.faceMat.map = NF.fear; o.L.sh.rotation.x = 0.3 + Math.sin(TT * 6) * 0.2; o.L.el.rotation.x = -0.9; look(V(4.8, 1.4, 2.6), V(3, 1.0, 1.1), 44);
  },
  handy(u, D) {               // Handy. Schlüssel. Karte. Keine Münze.
    reset(); CLOTH.position.z = 0.3; FILL = 0.4; const h = W2(nils.R.el, 0, -0.36, 0.04); look(h.clone().add(V(0.25, 0.3, 0.35)), h, 40);
  },
  wartet(u, D) {              // Der Mann wartete.
    reset(); CLOTH.position.z = 0.3; FILL = 0.25; const h = AH(); look(V(4.2, 1.55, 1.7), h, 30);
  },
  glocke_schnell(u, D) {      // Und die Glocken begannen schneller zu läuten.
    reset(); const b = W2(BELLS[1], 0, -0.6, 0); look(b.clone().add(V(-5, -4, 12)), b, 34);
  },
  nils_panik(u, D) {          // „Ich hab nichts! Ich hab doch nichts dabei!“
    reset(); nils.faceMat.map = NF.fear; faceCam(nils, 0.7, 0.3, 0.02, 40);
  },
  wasser_steigt(u, D) {       // Das Wasser stieg.
    reset(); nils.faceMat.map = NF.fear; look(V(4.6, 0.7, 2.6), V(3, 0.5, 1.0), 46);
  },
  stadt_sinkt(u, D) {         // Die Stadt sank zurück.
    reset(); look(V(14, 6, 18), V(0, 6, -40), 50);
  },
  tuerme_sinken(u, D) {       // Erst die Türme, dann die Dächer.
    reset(); look(V(4, 1.6, 3), V(10, 8, -60), 44);
  },
  griff(u, D) {               // Der Mann griff nach Nils' Handgelenk.
    reset(); nils.faceMat.map = NF.fear; FILL = 0.4; const h = W2(nils.R.el, 0, -0.3, 0); look(h.clone().add(V(0.7, 0.3, 0.5)), h, 40);
  },
  hand_kalt(u, D) {           // Seine Hand war kalt wie die Ostsee im Winter.
    reset(); FILL = 0.35; faceCam(alt, 0.65, -0.2, 0.02, 38);
  },
  nicht_los(u, D) {           // Und er ließ nicht mehr los.
    reset(); nils.faceMat.map = NF.fear; faceCam(nils, 0.6, 0.25, 0.02, 38);
  },
  ende(u, D) {                // Was hätte Nils tun sollen?
    reset(); nils.faceMat.map = NF.fear; const k = ease(u / (D + 2)); look(V(lerp(4.4, 5.2, k), lerp(1.6, 2.4, k), lerp(4.6, 6.4, k)), V(3, 0.7, 0.2), 44);
  },
};
window.HUDDRAW = (t) => { if (!FLASHB && !UNDER) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = FLASHB ? 'rgba(200,160,110,1)' : 'rgba(110,170,180,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); };

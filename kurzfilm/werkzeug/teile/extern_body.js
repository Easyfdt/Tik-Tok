// ================= Externsteine: Felstürme, Teich, Felsengrab, Relief, Wackelstein =================
scene.fog = new THREE.FogExp2(0x0c1218, 0.016); scene.background = new THREE.Color(0x05080c);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;
const ryTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

const TX = {
  rock: ptex(32, 32, (x, y) => { const c = (y + ((x * 3) % 7)) % 11 === 0 ? -30 : 0; const v = 112 + n() * 26 + c + Math.sin(y * 0.5) * 8; return [v * 0.92, v * 0.86, v * 0.76]; }),
  ground: ptex(32, 32, () => { const v = 60 + n() * 30; return [v * 0.8, v * 0.66, v * 0.46]; }),
  bark: ptex(16, 32, (x) => { const v = 120 + n() * 25 - (x % 5 === 0 ? 20 : 0); return [v * 0.82, v * 0.82, v * 0.8]; }),
};
const ROCK = M(RW(TX.rock, 2, 6), 0x9a9080);

// ================= Gelände, Teich, Wald =================
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), M(RW(TX.ground, 60, 60), 0x5a5040)); g.rotation.x = -Math.PI / 2; scene.add(g);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(70, 26), new THREE.MeshLambertMaterial({ color: 0x0a1018, emissive: 0x05080c })); w.rotation.x = -Math.PI / 2; w.position.set(0, 0.03, 26); scene.add(w);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(60, 2.2), M(RW(TX.ground, 30, 1), 0x8a7a60)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.02, 11); scene.add(path);
  const TP = []; for (let i = 0; i < 260; i++) { const a = rnd() * Math.PI * 2, r = 30 + rnd() * 70; const x = Math.cos(a) * r, z = Math.sin(a) * r - 10; if (z > 12 && z < 40 && Math.abs(x) < 36) continue; TP.push([x, z]); }
  scatter(new THREE.CylinderGeometry(0.35, 0.5, 14, 6), M(RW(TX.bark, 1, 3), 0x8a8a84), TP.map(([x, z]) => [x, 7, z]), (o, p) => { o.position.set(...p); o.scale.setScalar(0.7 + rnd() * 0.6); });
  scatter(new THREE.IcosahedronGeometry(4, 0), M(null, 0x1e2a1c), TP.map(([x, z]) => [x, 14 + rnd() * 3, z]), (o, p) => { o.position.set(...p); o.scale.set(1 + rnd() * 0.5, 0.7 + rnd() * 0.4, 1 + rnd() * 0.5); o.rotation.y = rnd() * 3; });
  const LV = []; for (let i = 0; i < 500; i++) LV.push([(rnd() - 0.5) * 60, 0.04, (rnd() - 0.5) * 30 - 2]); scatter(new THREE.PlaneGeometry(0.18, 0.12), M(null, 0x7a4a20, { side: THREE.DoubleSide }), LV, (o, p) => { o.position.set(...p); o.rotation.set(-Math.PI / 2, 0, rnd() * 3); }); }
// ================= Felstürme =================
const TOWERS = [[-16, 30, 6.5], [-7, 38, 6], [2, 26, 5], [10, 32, 6], [18, 20, 5]]; // [x, Höhe, Radius]
for (const [x, h, r] of TOWERS) { const g = new THREE.Group(); g.position.set(x, 0, -2); scene.add(g);
  let y = 0; const segs = 5; for (let i = 0; i < segs; i++) { const sh = h / segs; const r0 = r * (1 - i * 0.08), r1 = r * (1 - (i + 1) * 0.08); const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, sh, 7), ROCK); m.position.set((rnd() - 0.5) * 0.8, y + sh / 2, (rnd() - 0.5) * 0.6); m.rotation.y = rnd() * 3; m.scale.z = 0.75; g.add(m); y += sh; }
  const top = new THREE.Mesh(new THREE.DodecahedronGeometry(r * 0.62, 0), ROCK); top.position.y = h; top.scale.set(1, 0.5, 0.8); g.add(top); }
// Treppe in Fels 2 und Brücke zwischen 2 und 3
{ for (let i = 0; i < 18; i++) box(1.4, 0.3, 0.6, ROCK, -9.6 + i * 0.05, 1 + i * 0.6, 2.2 - i * 0.05);
  box(8.6, 0.4, 1.4, M(null, 0x3a3630), -2.5, 24, -2); for (const s of [-0.65, 0.65]) box(8.6, 0.8, 0.06, M(null, 0x2a2622), -2.5, 24.6, -2 + s); }
// Höhenkammer mit Rundfenster oben in Fels 2
const KWIN = new THREE.Mesh(new THREE.CircleGeometry(0.55, 10), BASIC(0x0a0c10)); KWIN.position.set(-6, 32, 2.8); scene.add(KWIN);
// Wackelstein auf Fels 4 (x = 10, h = 32)
const WACK = new THREE.Group(); WACK.position.set(10, 32 + 1.2, -2); scene.add(WACK);
{ const s = new THREE.Mesh(new THREE.DodecahedronGeometry(1.9, 0), ROCK); s.scale.set(1.3, 0.8, 1.0); s.position.y = 1.4; WACK.add(s); }
function wackel(t) { const a = t < mark('lift') ? 0.03 : 0.08; let r = Math.sin(t * 1.4) * a; if (t > mark('tilt')) r += ease((t - mark('tilt')) / 6) * 0.35; WACK.rotation.z = r; }
// ================= Felsengrab (Arkosol + offener Steinsarg) an Fels 1 =================
const GR = V(-12, 0, 5.2); // Sargmitte
{ const blk = box(7, 5.5, 4, ROCK, GR.x, 2.75, GR.z - 2.8);
  const niche = new THREE.Mesh(new THREE.CircleGeometry(2.0, 10, 0, Math.PI), BASIC(0x0c0c0e)); niche.position.set(GR.x, 1.6, GR.z - 0.78); scene.add(niche);
  plane(4.0, 1.6, BASIC(0x0c0c0e), GR.x, 0.8, GR.z - 0.78, 0);
  const sm = M(RW(TX.rock, 1, 1), 0x8a8274); box(2.4, 0.55, 0.12, sm, GR.x, 0.28, GR.z + 0.5); box(2.4, 0.55, 0.12, sm, GR.x, 0.28, GR.z - 0.5); box(0.12, 0.55, 1.0, sm, GR.x - 1.15, 0.28, GR.z); box(0.12, 0.55, 1.0, sm, GR.x + 1.15, 0.28, GR.z);
  box(2.3, 0.08, 0.9, M(null, 0x6a6458), GR.x, 0.06, GR.z);
  const head = box(0.4, 0.12, 0.6, sm, GR.x - 0.95, 0.15, GR.z); }
// Kratzspuren (fünf Rillen) im Sargboden
const RILLEN = new THREE.Group(); scene.add(RILLEN);
for (let i = 0; i < 5; i++) { const r = box(1.3, 0.012, 0.035, BASIC(0x1a1814), GR.x + 0.1, 0.105, GR.z - 0.2 + i * 0.1); r.rotation.y = 0.12; RILLEN.add(r); const d = box(1.2, 0.006, 0.02, BASIC(0xb8b0a0), GR.x + 0.1, 0.112, GR.z - 0.18 + i * 0.1); d.rotation.y = 0.12; RILLEN.add(d); }
// Laub im Sarg (atmet)
const LAUB = new THREE.Group(); LAUB.position.set(GR.x, 0.12, GR.z); scene.add(LAUB);
{ const cols = [0x7a4a1e, 0x9a6a2a, 0x5a3a1a, 0x8a5a24]; for (let i = 0; i < 90; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.13), M(null, cols[i % 4], { side: THREE.DoubleSide })); l.position.set((rnd() - 0.5) * 2.1, rnd() * 0.25, (rnd() - 0.5) * 0.8); l.rotation.set(-Math.PI / 2 + (rnd() - 0.5) * 0.6, 0, rnd() * 3); LAUB.add(l); } }
function laub(t) { const b = clamp((t - mark('atem')) / 1, 0, 1); LAUB.scale.y = 1 + Math.max(0, Math.sin((t - mark('atem')) * 1.6)) * 0.9 * b; const w = clamp((t - mark('wisch')) / 1.2, 0, 1); LAUB.visible = w < 1; LAUB.position.x = GR.x + ease(w) * 1.6; LAUB.position.z = GR.z + ease(w) * 0.8; RILLEN.visible = t > mark('wisch'); }
// ================= Relief (Kreuzabnahme) an Fels 1 =================
function reliefTex(cross) { return ctex(128, 160, (g) => { g.fillStyle = '#7a7266'; g.fillRect(0, 0, 128, 160); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.12})`; g.fillRect(n() * 128, n() * 160, 2, 2); }
  g.fillStyle = 'rgba(30,26,22,0.55)';
  if (cross) { g.fillRect(58, 18, 12, 110); g.fillRect(30, 40, 68, 10); }
  else { g.fillStyle = '#8a8274'; g.fillRect(52, 14, 24, 120); g.fillRect(26, 36, 76, 18); g.strokeStyle = 'rgba(20,18,16,0.7)'; g.lineWidth = 1.5; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(52 + n() * 24, 14 + n() * 30); g.lineTo(52 + n() * 24, 70 + n() * 60); g.stroke(); } }
  g.fillStyle = 'rgba(30,26,22,0.55)'; const fig = (x, y, s) => { g.beginPath(); g.arc(x, y, 5 * s, 0, 7); g.fill(); g.fillRect(x - 6 * s, y + 5 * s, 12 * s, 30 * s); };
  fig(36, 70, 1); fig(92, 66, 1.05); fig(64, 52, 0.9); fig(20, 96, 0.9); fig(108, 96, 0.9); g.fillRect(10, 136, 108, 6); g.beginPath(); g.moveTo(14, 150); g.quadraticCurveTo(30, 128, 46, 150); g.fill(); }); }
const RT1 = reliefTex(true), RT2 = reliefTex(false);
const RELIEF = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.2), new THREE.MeshLambertMaterial({ map: RT1 })); RELIEF.position.set(-16.5, 5.8, 3.0); RELIEF.rotation.y = 0.15; scene.add(RELIEF);
function relief(t) { RELIEF.material.map = t > mark('kreuzweg') ? RT2 : RT1; }

// ================= Figuren =================
const PF = { calm: faceTex({ skin: '#dcb498', hair: '#3a2a1e', lid: 0.15 }), worry: faceTex({ skin: '#dcb498', hair: '#3a2a1e', fear: 0.45 }), fear: faceTex({ skin: '#dcb498', hair: '#3a2a1e', fear: 0.95 }) };
const paul = person({ face: PF.calm, top: 0x4a5236, pants: 0x2a2e36, skinHex: 0xdcb498, hairHex: 0x3a2a1e, shoe: 0x2a2a2a, cap: 0x2a2e2a });
const LAMP = box(0.05, 0.05, 0.2, M(null, 0x1a1a1a), 0, -0.12, 0.06, paul.R.hand);
const BEAM = new THREE.SpotLight(0xfff0d0, 0, 30, 0.3, 0.5, 1.1); scene.add(BEAM, BEAM.target);
const GEST = person({ face: faceTex({ skin: '#0a0a0c', hair: '#050505', black: true }), top: 0x0c0c0e, pants: 0x0c0c0e, skinHex: 0x141416, hairHex: 0x080808, shoe: 0x080808 });
GEST.root.scale.set(1.1, 1.5, 1.1);
for (const a of [GEST.L, GEST.R]) { a.sh.scale.set(0.7, 1.5, 0.7); }
const monks = [0, 1].map(() => { const m = person({ face: faceTex({ skin: '#d8b498', hair: '#5a4a3a', lid: 0.3 }), top: 0x4a3a2a, pants: 0x4a3a2a, skinHex: 0xd8b498, hairHex: 0x5a4a3a, shoe: 0x2a1e14, hoodUp: true });
  const robe = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.95, 8, 1, true), M(null, 0x4a3a2a, { side: THREE.DoubleSide })); robe.position.y = -0.42; m.hips.add(robe); return m; });
const ALLP = [paul, GEST, ...monks]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x7a8aa8, 0x2a2418, 0.95); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xa8b8d8, 0.85); moonL.position.set(-30, 60, 60); scene.add(moonL);
const torch = new THREE.PointLight(0xff9040, 0, 12, 1.4); scene.add(torch);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let MOON; { const sky = ctex(8, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#020408'); gr.addColorStop(1, '#141c26'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); }); sky.magFilter = sky.minFilter = THREE.LinearFilter;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 16, 10), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  MOON = new THREE.Mesh(new THREE.CircleGeometry(7, 20), BASIC(0xe8e8e0, { fog: false })); MOON.position.set(-120, 160, 220); MOON.lookAt(0, 0, 0); scene.add(MOON); }
let FILL = 0.25;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// Gestalt auf Fels 4 neben dem Wackelstein
function gestalt(t, show = true) { const p = GEST; resetP(p); p.root.visible = show; p.root.position.set(7.4, 33.4, -1.4); p.root.rotation.set(0, Math.PI / 2 - 0.5, 0);
  p.LL.th.rotation.x = p.RL.th.rotation.x = -1.6; p.LL.sh.rotation.x = p.RL.sh.rotation.x = 2.2; p.hips.position.y = 0.45; p.chest.rotation.x = 0.4;
  p.R.sh.rotation.x = -1.3 + WACK.rotation.z * 3; p.L.sh.rotation.x = -1.1 + WACK.rotation.z * 3; p.head.rotation.y = t > mark('kreuzweg') - 8 ? -0.9 : 0; }
function moonBehind(sc = 3.2) { const h = GEST.head.getWorldPosition(new THREE.Vector3()); const d = h.clone().sub(cam.position).normalize(); MOON.position.copy(h).addScaledVector(d, 250); MOON.scale.setScalar(sc); MOON.lookAt(cam.position); }
function resetAll() { MOON.position.set(-120, 160, 220); MOON.scale.setScalar(1); MOON.lookAt(0, 0, 0); for (const p of ALLP) p.root.visible = false; FILL = 0.25; BEAM.intensity = 0; torch.intensity = 0; hemi.intensity = 0.95; moonL.intensity = 0.85; wackel(TT); laub(TT); relief(TT); gestalt(TT, TT > 0 && TT < mark('lift') + 100); LAMP.visible = false; }
const reset = resetAll;
function paulPose(pos, ry, face = PF.calm, lamp = 1, aim = null) { const p = paul; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.faceMat.map = face; LAMP.visible = !!lamp;
  if (lamp) { p.R.sh.rotation.x = -0.9 - (lamp === 2 ? 0.9 : 0); p.R.el.rotation.x = -0.3; p.R.hand.updateWorldMatrix(true, false); BEAM.position.copy(W2(p.R.hand, 0, -0.12, 0.15)); BEAM.target.position.copy(aim || W2(p.R.hand, 0, -1.2, 4)); BEAM.intensity = 7; } }
const PG = V(GR.x + 0.4, 0, GR.z + 1.5); // Paul vor dem Grab

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // Gestalt schaukelt den Wackelstein
    reset(); FILL = 0.3; look(V(12.2, 35.2, 7.5), V(8.6, 34.4, -1.8), 44); moonBehind(1.4);
  },
  teich_weit(u, D) {        // Im Teutoburger Wald stehen riesige Felsen
    reset(); const k = ease(u / (D + 1)); look(V(lerp(10, 4, k), 2.5, 46), V(0, 14, -2), 50); moonBehind();
  },
  felsen_weit(u, D) {       // Die Externsteine (Gestalt winzig oben)
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-4, 0, k), 4, 30), V(2, 20, -2), 52); moonBehind();
  },
  moenche(u, D) {           // Mönche schlugen ein Kreuz in den Stein
    reset(); GEST.root.visible = false; RELIEF.material.map = RT1; torch.intensity = 3; torch.position.set(-15.5, 4, 5); hemi.intensity = 0.5;
    monks.forEach((m, i) => { resetP(m); m.root.visible = true; m.root.position.set(-17.5 + i * 1.8, 0, 4.4); m.root.rotation.set(0, Math.PI - 0.15, 0); m.R.sh.rotation.x = -1.6 - Math.max(0, Math.sin(TT * 6 + i * 2)) * 0.3; });
    look(V(-14.2, 2.4, 9.5), V(-16.5, 4, 3), 48);
  },
  teufel_drueckt(u, D) {    // er wollte die Felsen umstoßen
    reset(); hemi.intensity = 0.5; const p = GEST; resetP(p); p.root.visible = true; p.root.position.set(-9.5, 0, 4.0); p.root.rotation.set(0, Math.PI, 0); p.chest.rotation.x = 0.35; p.L.sh.rotation.x = p.R.sh.rotation.x = -1.7; p.LL.th.rotation.x = 0.5; p.RL.th.rotation.x = -0.5;
    look(V(-5.5, 1.6, 10), V(-9, 4, 2), 48);
  },
  kreuz_haelt(u, D) {       // doch das Kreuz hielt sie fest
    reset(); RELIEF.material.map = RT1; torch.intensity = 2; torch.position.set(-15.5, 5, 6); const k = ease(u / (D + 1)); look(V(-15.8, 5.6, lerp(8, 6.5, k)), V(-16.5, 5.9, 3), 44);
  },
  krallen(u, D) {           // seine Krallen rutschten ab
    reset(); hemi.intensity = 0.5; const p = GEST; resetP(p); p.root.visible = true; p.root.position.set(GR.x + 0.3, 0, GR.z + 1.1); p.root.rotation.set(0, Math.PI, 0); p.chest.rotation.x = 0.9; p.R.sh.rotation.x = -1.0 - ease(u / D) * 0.4; p.L.sh.rotation.x = -0.6;
    RILLEN.visible = true; look(V(GR.x + 2.2, 2.6, GR.z + 2.6), V(GR.x, 0.4, GR.z), 46);
  },
  felsengrab(u, D) {        // die Spuren im Felsengrab
    reset(); const k = ease(u / (D + 1)); look(V(GR.x + lerp(4, 3, k), 2.2, GR.z + 5), V(GR.x, 1.0, GR.z - 0.5), 48);
  },
  wackelstein(u, D) {       // oben liegt ein Stein, der wackelt
    reset(); const k = ease(u / (D + 1)); look(V(16, lerp(26, 29, k), 14), V(10, 33, -2), 40);
  },
  wackel_nah(u, D) {        // er werde eines Tages fallen
    reset(); GEST.root.visible = false; look(V(13, 33, 5.5), V(10, 33.6, -2), 44);
  },
  paul_ankunft(u, D) {      // „Nur ein Foto vom Grab …“
    reset(); paulPose(V(2, 0, 11), -Math.PI / 2 - 0.2, PF.calm, 1); faceCam(paul, lerp(0.95, 0.8, ease(u / (D + 1))), 0.35, 0.04, 40, -0.03);
  },
  paul_weg(u, D) {          // Paul kam nach Einbruch der Dunkelheit
    reset(); const x = lerp(2, -4, u / (D + 2)); paulPose(V(x, 0, 11), -Math.PI / 2, PF.calm, 1); walkPose(paul, TT * 4, 0.35); paul.R.sh.rotation.x = -0.9; look(V(x - 5, 1.8, 15), V(x, 1.3, 11), 50);
  },
  teich(u, D) {             // der Teich lag schwarz und still
    reset(); look(V(20, 1.2, 36), V(-4, 6, 0), 52);
  },
  grab_laub(u, D) {         // im Felsengrab lag Laub
    reset(); paulPose(PG, Math.PI, PF.calm, 1, V(GR.x, 0.1, GR.z)); const k = ease(u / (D + 1)); look(V(GR.x + 2.2, 2.4, GR.z + lerp(4, 3.3, k)), V(GR.x, 0.4, GR.z), 48);
  },
  grab_nah(u, D) {          // bevor Paul das Laub wegwischt
    reset(); paulPose(PG, Math.PI, PF.worry, 1, V(GR.x, 0.1, GR.z)); FILL = 0.3; look(V(GR.x + 0.9, 1.3, GR.z + 1.2), V(GR.x, 0.2, GR.z), 46);
  },
  paul_cta(u, D) {          // Folg Mystery Lost
    reset(); paulPose(PG, Math.PI, PF.worry, 1, V(GR.x, 0.1, GR.z)); faceCam(paul, lerp(1.05, 0.9, ease(u / (D + 1))), 0.45, 0.04, 40, -0.03);
  },
  sarg_dunkel(u, D) {       // was in diesem Sarg liegt …
    reset(); paulPose(PG, Math.PI, PF.worry, 1, V(GR.x, 0.1, GR.z)); const k = ease(u / (D + 1)); look(V(GR.x - 1.3, lerp(0.7, 0.5, k), GR.z + 0.2), V(GR.x + 1, 0.3, GR.z), 50);
  },
  laub_atmet(u, D) {        // unter dem Laub bewegte sich etwas
    reset(); paulPose(PG, Math.PI, PF.fear, 1, V(GR.x, 0.1, GR.z)); FILL = 0.3; look(V(GR.x + 1.0, 1.1, GR.z + 1.0), V(GR.x - 0.1, 0.2, GR.z), 44);
  },
  wischt(u, D) {            // Paul wischte es zur Seite
    reset(); paulPose(V(GR.x + 0.2, 0, GR.z + 0.9), Math.PI, PF.fear, 1, V(GR.x, 0.1, GR.z)); paul.chest.rotation.x = 0.7; paul.L.sh.rotation.x = -1.2; paul.L.sh.rotation.z = -0.4 + ease(u / 1.2) * 0.9;
    look(V(GR.x + 2.0, 1.8, GR.z + 2.2), V(GR.x, 0.4, GR.z), 46);
  },
  sarg_leer(u, D) {         // der Sarg war leer
    reset(); paulPose(PG, Math.PI, PF.fear, 1, V(GR.x, 0.1, GR.z)); FILL = 0.35; look(V(GR.x + 0.2, 2.0, GR.z + 0.9), V(GR.x, 0.1, GR.z), 46);
  },
  rillen(u, D) {            // fünf tiefe Rillen. Frisch. Steinstaub.
    reset(); paulPose(PG, Math.PI, PF.fear, 1, V(GR.x, 0.1, GR.z)); FILL = 0.4; const k = ease(u / (D + 1)); look(V(GR.x + 0.7, lerp(0.9, 0.6, k), GR.z + 0.5), V(GR.x + 0.1, 0.1, GR.z), 40);
  },
  paul_wackel(u, D) {       // „Das ist nur der Wackelstein.“
    reset(); paulPose(PG, Math.PI * 0.8, PF.worry, 1); paul.head.rotation.x = -0.5; faceCam(paul, lerp(0.95, 0.8, ease(u / (D + 1))), 0.3, -0.1, 42, 0.02);
  },
  lampe_hoch(u, D) {        // Paul hob die Taschenlampe
    reset(); paulPose(PG, Math.PI * 0.8, PF.fear, 2, V(9, 33, -2)); const k = ease(u / (D + 1)); look(V(GR.x + 3.4, 1.2, GR.z + 4.5), V(GR.x + 2, 3.5, GR.z), 52);
  },
  gestalt(u, D) {           // oben saß eine Gestalt. Zu lang. Zu dünn.
    reset(); paulPose(PG, Math.PI * 0.8, PF.fear, 2, V(9, 33, -2)); const k = ease(u / (D + 1)); look(V(2, 30.5, 11), V(8, lerp(33.8, 34.4, k), -1.6), lerp(36, 28, k)); moonBehind(1.6);
  },
  schaukelt(u, D) {         // sie schaukelte den Stein. Langsam. Geduldig.
    reset(); paulPose(PG, Math.PI * 0.8, PF.fear, 2, V(9, 33, -2)); FILL = 0.3; look(V(12.2, 35.2, 7.5), V(8.6, 34.4, -1.8), 44); moonBehind(1.4);
  },
  blick_kreuz(u, D) {       // sie sah auf das Kreuz im Fels
    reset(); look(V(7.5, 34.5, 4.5), V(-16.5, 6, 3), 40);
  },
  relief(u, D) {            // das Relief war alt und verwittert
    reset(); paulPose(V(-15.2, 0, 8.5), Math.PI, PF.worry, 2, V(-16.5, 5.8, 3)); const k = ease(u / (D + 1)); look(V(-13.5, 2.2, 11), V(-16.5, 5, 3), 46);
  },
  kreuz_weg(u, D) {         // wo das Kreuz gewesen war: glatter Stein
    reset(); paulPose(V(-15.2, 0, 8.5), Math.PI, PF.fear, 2, V(-16.5, 5.8, 3)); FILL = 0.3; const k = ease(u / (D + 1)); look(V(-16.0, 5.6, lerp(7.2, 6.2, k)), V(-16.5, 6.0, 3), 42);
  },
  felsen_frei(u, D) {       // nichts hielt die Felsen mehr fest
    reset(); const k = ease(u / (D + 1)); look(V(-2, 1.0, 18), V(lerp(-4, 4, k), 22, -2), 54);
  },
  stein_neigt(u, D) {       // über ihm knirschte es lauter. Der Stein neigte sich.
    reset(); paulPose(PG, Math.PI * 0.8, PF.fear, 2, V(9, 33, -2)); look(V(GR.x + 1.2, 1.4, GR.z + 2.8), V(9, 33, -2), 50);
  },
  sarg_stimme(u, D) {       // aus dem leeren Sarg: „Leg dich hin.“
    reset(); paulPose(PG, Math.PI * 0.8, PF.fear, 2, V(9, 33, -2)); FILL = 0.1; LAUB.visible = false; look(V(GR.x - 0.3, 0.35, GR.z), V(PG.x, 1.4, PG.z), 52);
  },
  paul_ende(u, D) {         // „Hier unten bist du sicher.“
    reset(); paulPose(PG, 0.3, PF.fear, 0); faceCam(paul, lerp(0.9, 0.72, ease(u / (D + 1))), -0.2, 0.03, 40, -0.03);
  },
  ende(u, D) {              // A oder B?
    reset(); paulPose(PG, 0.3, PF.fear, 1, V(GR.x, 0, GR.z)); const k = ease(u / (D + 2)); look(V(GR.x + lerp(9, 8, k), lerp(5, 6, k), GR.z + 12), V(GR.x + 6, 10, GR.z - 3), 56);
  },
};

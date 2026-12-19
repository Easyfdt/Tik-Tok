// ================= Teufelsmauer bei Weddersleben: Felsgrat, Steinkreis, Rückblende Teufel/Bäuerin =================
scene.fog = new THREE.FogExp2(0x101626, 0.013); scene.background = new THREE.Color(0x070a12);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;
const ryTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);

// ---------- Texturen ----------
const TX = {
  sand: ptex(32, 32, (x, y) => { const band = Math.sin(y * 0.9 + Math.sin(x * 0.3) * 2) * 10; const v = 150 + band + n() * 26; return [v * 1.0, v * 0.86, v * 0.64]; }),
  grass: ptex(32, 32, () => { const v = 70 + n() * 40; return [v * 0.62, v * 0.7, v * 0.5]; }),
  field: ptex(32, 32, (x, y) => { const f = (y % 4 === 0) ? 40 : 70 + n() * 25; return [f * 0.7, f * 0.62, f * 0.45]; }),
  path: ptex(32, 32, () => { const v = 100 + n() * 30; return [v * 0.86, v * 0.76, v * 0.6]; }),
};
const SAND = M(RW(TX.sand, 1, 2), 0xc8b090);

// ================= Landschaft =================
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), M(RW(TX.field, 90, 90), 0x6a6a58)); f.rotation.x = -Math.PI / 2; f.position.y = -7; scene.add(f);
  const sh = new THREE.Shape(); sh.moveTo(-16, -7.2); sh.lineTo(16, -7.2); sh.lineTo(3.2, 0); sh.lineTo(-3.2, 0); sh.closePath();
  const rg = new THREE.ExtrudeGeometry(sh, { depth: 160, bevelEnabled: false }); const ridge = new THREE.Mesh(rg, M(RW(TX.grass, 0.05, 0.05), 0x6a7460)); ridge.rotation.y = Math.PI / 2; ridge.position.set(-80, 0, 0); scene.add(ridge);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(160, 1.4), M(RW(TX.path, 80, 1), 0x9a8a70)); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.02, 1.0); scene.add(path);
  // Wege am Hang, Ginster, Kiefern
  const tg = new THREE.ConeGeometry(0.9, 3.2, 6), tm = M(null, 0x1e3024); const TP = []; for (let i = 0; i < 140; i++) { const x = (rnd() - 0.5) * 150, s = rnd() < 0.5 ? -1 : 1, z = s * (4 + rnd() * 10); const y = -Math.min(7, (Math.abs(z) - 3.2) * 0.56); if (Math.abs(x) < 6 && Math.abs(z) < 6) continue; TP.push([x, y + 1.5, z]); }
  scatter(tg, tm, TP, (o, p) => { o.position.set(...p); o.scale.setScalar(0.7 + rnd() * 0.8); });
  const bg = new THREE.IcosahedronGeometry(0.35, 0), bm = M(null, 0x3a4430); const BP = []; for (let i = 0; i < 260; i++) { const x = (rnd() - 0.5) * 120, z = 1.9 + rnd() * 1.2 * (rnd() < 0.5 ? 1 : -1.6); if (Math.abs(x - 0.4) < 7) continue; BP.push([x, 0.15, z]); }
  scatter(bg, bm, BP, (o, p) => { o.position.set(...p); o.scale.set(1 + rnd(), 0.6 + rnd() * 0.5, 1 + rnd()); }); }
// Felszacken auf dem Grat (mit Lücken)
const FINS = [];
for (let x = -70; x < 70;) { const w = 2 + rnd() * 4; if (Math.abs(x) > 4 && rnd() > 0.22) FINS.push([x + w / 2, w, 3 + rnd() * 8, 1 + rnd() * 1.4, (rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.15]); x += w + (rnd() < 0.3 ? 2 + rnd() * 3 : 0.2); }
// große Felsen direkt hinter Mila (Gratstück)
FINS.push([-3.4, 3.2, 9.5, 2.0, -0.1, 0.05], [3.6, 3.6, 8, 1.8, 0.12, -0.05]);
scatter(new THREE.BoxGeometry(1, 1, 1), SAND, FINS, (o, p) => { o.position.set(p[0], p[2] / 2 - 0.4, -1.8 + p[4] * 2); o.scale.set(p[1], p[2], p[3]); o.rotation.set(p[5], p[4], p[4] * 0.6); });
{ const cg = new THREE.DodecahedronGeometry(1, 0); const CP = []; for (const f of FINS) if (rnd() < 0.8) CP.push([f[0] + (rnd() - 0.5) * f[1], f[2] - 0.6, -1.8]); scatter(cg, SAND, CP, (o, p) => { o.position.set(...p); o.scale.set(0.8 + rnd(), 0.6 + rnd() * 0.6, 0.7 + rnd() * 0.5); o.rotation.set(rnd() * 3, rnd() * 3, 0); }); }
// verstreute Brocken (vom Teufel zertreten)
{ const g = new THREE.DodecahedronGeometry(0.6, 0); const P = []; for (let i = 0; i < 70; i++) P.push([(rnd() - 0.5) * 120, 0.2, -3 - rnd() * 8]); scatter(g, SAND, P, (o, p) => { o.position.set(p[0], -Math.max(0, (-p[2] - 3.2) * 0.56) + 0.3, p[2]); o.scale.setScalar(0.6 + rnd() * 1.4); o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); }); }
// Dorf (Weddersleben) im Tal
const VIL = V(10, -7, 70);
{ const P = []; for (let i = 0; i < 70; i++) P.push([VIL.x + (rnd() - 0.5) * 90, -5.5, VIL.z + rnd() * 70]); scatter(new THREE.BoxGeometry(5, 3, 6), M(null, 0x3a3634), P, (o, p) => { o.position.set(...p); o.rotation.y = rnd() * 3; });
  const R = []; for (const p of P) R.push([p[0], -3.2, p[2]]); scatter(new THREE.ConeGeometry(3.8, 2.4, 4), M(null, 0x4a2a24), R, (o, p) => { o.position.set(...p); o.rotation.y = Math.PI / 4; });
  const ch = box(2.2, 12, 2.2, M(null, 0x4a4640), VIL.x - 6, -1, VIL.z + 30); const sp = new THREE.Mesh(new THREE.ConeGeometry(1.8, 6, 4), M(null, 0x2a2a2c)); sp.position.set(VIL.x - 6, 8, VIL.z + 30); scene.add(sp);
  const LP = []; for (const p of P) if (rnd() < 0.45) LP.push(p[0] + (rnd() - 0.5) * 3, -5, p[2] - 3.2);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(LP, 3)); scene.add(new THREE.Points(lg, new THREE.PointsMaterial({ color: 0xffc070, size: 4, sizeAttenuation: false, fog: false }))); }
// Himmel mit erster Dämmerung im Osten (+x)
{ const sky = ctex(256, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#03050c'); gr.addColorStop(0.75, '#0e1628'); gr.addColorStop(1, '#1a2034'); g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
    const r = g.createRadialGradient(64, 128, 0, 64, 128, 70); r.addColorStop(0, 'rgba(160,90,60,0.55)'); r.addColorStop(1, 'rgba(160,90,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 128); });
  sky.magFilter = sky.minFilter = THREE.LinearFilter; const sm = new THREE.Mesh(new THREE.SphereGeometry(400, 24, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })); scene.add(sm);
  const sp = []; for (let i = 0; i < 400; i++) { const a = rnd() * Math.PI * 2, e = 0.15 + rnd() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 380, Math.sin(e) * 380, Math.sin(a) * Math.cos(e) * 380); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d0e0, size: 1.3, sizeAttenuation: false, fog: false }))); }

// ================= Steinkreis um Mila =================
const MP = V(0.4, 0, 1.0);   // Milas Platz auf dem Grat
const RING = []; const NR = 15, RR = 3.1;
for (let i = 0; i < NR; i++) { const a = i / NR * Math.PI * 2; if (i === 0) continue; // i = 0: Lücke Richtung +z
  const h = 2.6 + rnd() * 1.6; const m = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1, 1.0), SAND); m.position.set(MP.x + Math.sin(a) * RR, 0, MP.z + Math.cos(a) * RR); m.rotation.set((rnd() - 0.5) * 0.12, a, (rnd() - 0.5) * 0.12); scene.add(m);
  // Reihenfolge: zuerst vorn (a = π, Richtung -z… hier: der Weg nach -x), dann im Kreis
  const ord = i === Math.round(NR / 4) * 3 ? 0 : 1 + ((i * 7) % NR) / NR;
  RING.push({ m, h, ord }); }
const GAPA = 0, GAPP = V(MP.x + Math.sin(GAPA) * RR, 0, MP.z + Math.cos(GAPA) * RR);
const LAST = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.0, 1.0), SAND); scene.add(LAST);
// umgekippter Weidenkorb mit Feder in der Lücke (verstecktes Detail)
const KORB = new THREE.Group(); KORB.position.copy(GAPP).add(V(0.35, 0.22, 0.35)); KORB.rotation.set(0, 0.6, Math.PI / 2 - 0.2); scene.add(KORB);
{ const kt = ptex(16, 16, (x, y) => { const v = ((x + y) % 4 < 2 ? 120 : 80) + n() * 20; return [v, v * 0.78, v * 0.5]; });
  const k = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.38, 8, 1, true), M(RW(kt, 3, 1), 0xc8a070, { side: THREE.DoubleSide })); KORB.add(k);
  const hd = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 4, 10, Math.PI), M(null, 0x8a6a40)); hd.position.y = 0.19; KORB.add(hd);
  const fe = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.3), M(null, 0x8a3a1a, { side: THREE.DoubleSide })); fe.position.set(0.05, -0.3, 0.42); fe.rotation.set(0.3, 0.5, 1.2); KORB.add(fe);
  const fe2 = fe.clone(); fe2.material = M(null, 0x1a2a20, { side: THREE.DoubleSide }); fe2.position.set(-0.25, -0.33, 0.3); fe2.rotation.set(-0.2, 1.2, 0.4); KORB.add(fe2); }
function ring(t) { const g0 = mark('grow'); const close = mark('close');
  for (const r of RING) { let k; if (r.ord === 0) k = ease((t - close) / 1.6); else k = ease((t - g0 - r.ord * 5.5) / 1.8); k = Math.max(0.001, k); r.m.scale.y = r.h * k; r.m.position.y = r.h * k / 2 - 0.05; r.m.visible = k > 0.01; }
  const p = ease((t - mark('push')) / 5.0); LAST.visible = t > mark('push') - 0.5; LAST.position.set(GAPP.x, 1.45, GAPP.z + lerp(1.8, 0, p)); }
// Krallenhand am letzten Stein
const CLAW = new THREE.Group(); scene.add(CLAW);
{ const cm = M(null, 0x8a847a); const palm = box(0.34, 0.1, 0.3, cm, 0, 0, 0, CLAW); for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.12 + i * 0.08, 0, -0.14); CLAW.add(f);
    const s1 = box(0.045, 0.045, 0.2, cm, 0, 0, -0.1, f); const c = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.16, 4), M(null, 0x1a1816)); c.rotation.x = -Math.PI / 2 - 0.6; c.position.set(0, -0.04, -0.24); f.add(c); f.rotation.x = 0.5; }
  const arm = box(0.16, 0.14, 0.9, cm, 0, 0, 0.55, CLAW); }
function claw(t) { CLAW.visible = true; CLAW.position.set(GAPP.x + 0.2, 2.75, LAST.position.z - 0.62); CLAW.rotation.set(1.0, 0, 0); CLAW.scale.setScalar(1.5); }
const GAPL = new THREE.PointLight(0x9ab0e0, 0, 6, 1.4); GAPL.position.copy(GAPP).add(V(0, 1.6, -0.8)); scene.add(GAPL);

// ================= Figuren =================
const MF = { calm: faceTex({ skin: '#ecc8ac', hair: '#5a3a22', female: true, lid: 0.15 }), worry: faceTex({ skin: '#ecc8ac', hair: '#5a3a22', female: true, fear: 0.45 }), fear: faceTex({ skin: '#ecc8ac', hair: '#5a3a22', female: true, fear: 0.95 }) };
const mila = person({ face: MF.calm, top: 0x2a6a70, pants: 0x22262e, skinHex: 0xecc8ac, hairHex: 0x5a3a22, shoe: 0x3a2a20, longHair: true, hood: true });
mila.root.scale.setScalar(0.94);
const PHONE = box(0.07, 0.13, 0.012, M(null, 0x111111), 0, -0.12, 0.05, mila.R.hand);
const SCR = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.115), new THREE.MeshBasicMaterial({ color: 0xbfd8ff })); SCR.position.set(0, -0.12, 0.057); mila.R.hand.add(SCR);
const PL = new THREE.PointLight(0xb8d0ff, 0, 3, 1.6); scene.add(PL);
const devil = person({ face: faceTex({ skin: '#0a0a0c', hair: '#050505', black: true }), top: 0x0c0c0e, pants: 0x0c0c0e, skinHex: 0x141416, hairHex: 0x080808, shoe: 0x080808 });
devil.root.scale.set(1.9, 2.1, 1.9);
for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.16, 5), M(null, 0x1a1a1a)); h.position.set(s * 0.06, 0.13, 0.0); h.rotation.z = -s * 0.35; devil.head.add(h); }
const DEYE = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.012, 5, 4), BASIC(0xff6a20, { fog: false })); e.position.set(s * 0.035, 0.01, 0.11); devil.head.add(e); return e; });
const DBLOCK = box(1.4, 0.9, 0.8, SAND, 0, 0, 0);
const bauer = person({ face: faceTex({ skin: '#dcb498', hair: '#6a5a4a', female: true, fear: 0.6 }), top: 0x5a3a2a, pants: 0x3a2a22, skinHex: 0xdcb498, hairHex: 0x6a5a4a, shoe: 0x2a1a14 });
{ const sk = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.95, 10, 1, true), M(null, 0x4a3a30, { side: THREE.DoubleSide })); sk.position.y = -0.42; bauer.hips.add(sk);
  const sc = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), M(null, 0x8a7a5a)); sc.scale.set(1, 1.1, 1.1); bauer.head.add(sc); }
const BKORB = KORB.clone(); scene.add(BKORB);
// Hahn
const HAHN = new THREE.Group(); scene.add(HAHN);
{ const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), M(null, 0x8a3a1a)); body.scale.set(0.9, 0.9, 1.3); HAHN.add(body);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.3, 5), M(null, 0x1a2a20)); tail.position.set(0, 0.14, -0.2); tail.rotation.x = -0.7; HAHN.add(tail);
  const neck = new THREE.Group(); neck.position.set(0, 0.1, 0.16); HAHN.add(neck); HAHN.userData.neck = neck;
  const hd = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), M(null, 0xa04a1a)); hd.position.set(0, 0.12, 0.03); neck.add(hd);
  const comb = box(0.02, 0.06, 0.08, M(null, 0xc01a14), 0, 0.2, 0.03, neck); const beak = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.06, 4), M(null, 0xd0a030)); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.12, 0.11); neck.add(beak);
  for (const s of [-1, 1]) box(0.015, 0.18, 0.015, M(null, 0xd0a030), s * 0.05, -0.2, 0, HAHN); }
const ALLP = [mila, devil, bauer]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x7a8cb0, 0x2a2620, 1.0); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0xa8b8e0, 0.8); moonL.position.set(-40, 50, 40); scene.add(moonL);
const dawnL = new THREE.DirectionalLight(0xd08a60, 0.25); dawnL.position.set(80, 8, 10); scene.add(dawnL);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
const fireL = new THREE.PointLight(0xff7a30, 0, 14, 1.4); scene.add(fireL); // Rückblende: Glut beim Teufel
let FILL = 0.25;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

let PHUD = 0;
function resetAll() { for (const p of ALLP) p.root.visible = false; FILL = 0.25; HAHN.visible = false; BKORB.visible = false; DBLOCK.visible = false; CLAW.visible = false; PL.intensity = 0; fireL.intensity = 0; GAPL.intensity = 0; PHUD = 0; ring(TT); hemi.intensity = 1.0; moonL.intensity = 0.8; }
const reset = resetAll;
function milaPose(pos, ry, face = MF.calm, phone = 0) { const p = mila; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.faceMat.map = face; PHONE.visible = SCR.visible = phone > 0;
  if (phone) { p.R.sh.rotation.x = phone > 1 ? -1.25 : -0.7; p.R.el.rotation.x = phone > 1 ? -0.9 : -0.6; p.R.hand.updateWorldMatrix(true, false); PL.position.copy(W2(p.R.hand, 0, -0.1, 0.25)); PL.intensity = 0.8; } }
// Rückblende: gleiche Landschaft, aber ohne Steinkreis, mit Glut
function past() { for (const r of RING) r.m.visible = false; LAST.visible = false; KORB.visible = false; hemi.intensity = 0.7; fireL.intensity = 2.2; }
function devilPose(pos, ry, carry = 0) { const p = devil; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.chest.rotation.x = 0.15;
  if (carry) { p.L.sh.rotation.x = p.R.sh.rotation.x = -1.3; p.L.el.rotation.x = p.R.el.rotation.x = -0.5; DBLOCK.visible = true; DBLOCK.position.copy(W2(p.chest, 0, 0.55, 0.45)); DBLOCK.rotation.y = ry; }
  fireL.position.copy(pos).add(V(0, 1, 2)); }
function hahnPose(pos, ry, crow = 0) { HAHN.visible = true; HAHN.position.copy(pos); HAHN.rotation.set(0, ry, 0); HAHN.userData.neck.rotation.x = -0.9 * crow; }
const DP = V(-14, 0, -1.2); // Teufel baut hier
window.HUDDRAW = (t) => { if (!PHUD) return; ctx.save(); const pw = W * 0.62, ph = H * 0.6, x0 = (W - pw) / 2, y0 = H * 0.2;
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#0c0d10'; ctx.beginPath(); ctx.roundRect(x0 - 16, y0 - 16, pw + 32, ph + 32, 60); ctx.fill();
  if (PHUD === 4) { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, 46); ctx.fill(); ctx.restore(); return; }
  const gr = ctx.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#1a2440'); gr.addColorStop(1, '#0a0e1a'); ctx.fillStyle = gr; ctx.beginPath(); ctx.roundRect(x0, y0, pw, ph, 46); ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = '#e8ecf4'; ctx.font = '700 40px "DejaVu Sans", sans-serif';
  // Akku oben rechts
  ctx.strokeStyle = '#e05040'; ctx.lineWidth = 4; ctx.strokeRect(x0 + pw - 150, y0 + 40, 80, 36); ctx.fillStyle = '#e05040'; ctx.fillRect(x0 + pw - 146, y0 + 44, 5, 28); ctx.fillRect(x0 + pw - 68, y0 + 50, 6, 16);
  ctx.font = '700 34px "DejaVu Sans", sans-serif'; ctx.fillText('2 %', x0 + pw - 210, y0 + 70);
  if (PHUD === 1) { ctx.fillStyle = '#e05040'; ctx.font = '800 150px "DejaVu Sans", sans-serif'; ctx.fillText('2 %', W / 2, y0 + ph * 0.5); ctx.fillStyle = '#c8ccd4'; ctx.font = '600 40px "DejaVu Sans", sans-serif'; ctx.fillText('Akku fast leer', W / 2, y0 + ph * 0.62); }
  else { ctx.fillStyle = '#c8ccd4'; ctx.font = '600 44px "DejaVu Sans", sans-serif'; ctx.fillText('Wecker', W / 2, y0 + 190);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.roundRect(x0 + 50, y0 + 260, pw - 100, 200, 30); ctx.fill();
    ctx.fillStyle = '#ffd84a'; ctx.font = '700 58px "DejaVu Sans", sans-serif'; ctx.fillText('🐓 Hahnenschrei', W / 2, y0 + 345); ctx.fillStyle = '#9aa0ac'; ctx.font = '500 34px "DejaVu Sans", sans-serif'; ctx.fillText('Weckton', W / 2, y0 + 410);
    const pr = PHUD === 3; ctx.fillStyle = pr ? '#ffffff' : '#2a6a70'; ctx.beginPath(); ctx.arc(W / 2, y0 + ph - 230, 90, 0, 7); ctx.fill(); ctx.fillStyle = pr ? '#2a6a70' : '#ffffff';
    ctx.beginPath(); ctx.moveTo(W / 2 - 28, y0 + ph - 275); ctx.lineTo(W / 2 - 28, y0 + ph - 185); ctx.lineTo(W / 2 + 45, y0 + ph - 230); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c8ccd4'; ctx.font = '600 38px "DejaVu Sans", sans-serif'; ctx.fillText('Abspielen', W / 2, y0 + ph - 100); }
  ctx.restore(); };

// ================= Shots =================
const SHOT = {
  flash(u, D) {
    reset(); TT = mark('push') + 3.5; ring(TT); claw(TT); GAPL.intensity = 1.4; FILL = 0.35; look(V(GAPP.x - 0.9, 2.1, GAPP.z - 2.2), CLAW.position.clone().add(V(0, -0.2, 0)), 46);
  },
  land_weit(u, D) {         // Nordrand des Harzes, Felsmauer
    reset(); const k = ease(u / (D + 1)); look(V(lerp(-30, -22, k), 7, 34), V(0, 2, -2), 50);
  },
  streit(u, D) {            // Gott und der Teufel stritten um das Land
    reset(); past(); devilPose(V(-6, 0, 0.8), Math.PI / 2 + 0.3); const k = ease(u / (D + 1)); look(V(-12, lerp(1.2, 1.8, k), 6), V(-4, 3.5, 0.5), 46);
  },
  teufel_baut(u, D) {       // alles, was er in einer Nacht ummauern konnte
    reset(); past(); const x = DP.x + ease(u / (D + 1)) * 1.5; devilPose(V(x, 0, 0.6), -Math.PI / 2, 1); walkPose(devil, TT * 3, 0.25); devil.L.sh.rotation.x = devil.R.sh.rotation.x = -1.3; DBLOCK.position.copy(W2(devil.chest, 0, 0.55, 0.45));
    look(V(x + 6, 2.2, 6), V(x, 3, 0), 48);
  },
  hahn_nah(u, D) {          // bis zum ersten Hahnenschrei
    reset(); past(); fireL.intensity = 0; hemi.intensity = 0.6; const hp = V(-30, 0.35, 3.2); BKORB.visible = true; BKORB.position.copy(hp).add(V(0, -0.15, 0)); BKORB.rotation.set(0, 0, 0); hahnPose(hp.clone().add(V(0, 0.1, 0)), 0.4);
    FILL = 0.4; look(hp.clone().add(V(0.6, 0.25, 0.9)), hp.clone().add(V(0, 0.1, 0)), 42);
  },
  teufel_baut2(u, D) {      // er baute die ganze Nacht
    reset(); past(); devilPose(V(DP.x - 3, 0, 0.6), -Math.PI / 2 + 0.4, 1); const k = ease(u / (D + 1)); look(V(DP.x - lerp(14, 11, k), 4, 12), V(DP.x - 3, 3, 0), 50);
  },
  hahn_kraeht(u, D) {       // doch kurz vor dem Ende krähte ein Hahn
    reset(); past(); fireL.intensity = 0; const hp = V(-30, 0.35, 3.2); BKORB.visible = true; BKORB.position.copy(hp).add(V(0, -0.15, 0)); BKORB.rotation.set(0, 0, 0); hahnPose(hp.clone().add(V(0, 0.1, 0)), 0.4, ease(u / 0.6));
    FILL = 0.4; look(hp.clone().add(V(-0.5, 0.2, 0.9)), hp.clone().add(V(0, 0.2, 0)), 40);
  },
  korb_faellt(u, D) {       // der Korb einer Bäuerin war umgefallen
    reset(); past(); fireL.intensity = 0; const bp = V(-30.6, 0, 3.6); resetP(bauer); bauer.root.visible = true; bauer.root.position.copy(bp); bauer.root.rotation.set(0, 2.4, 0); bauer.chest.rotation.x = 0.4; bauer.L.sh.rotation.x = -1.1; bauer.R.sh.rotation.x = -0.8;
    const k = ease(u / 0.8); BKORB.visible = true; BKORB.position.set(-30 + k * 0.3, 0.3 - k * 0.1, 3.0); BKORB.rotation.set(0, 0.6, k * (Math.PI / 2 - 0.2)); hahnPose(V(-29.5 + k * 0.6, 0.3, 2.6), 1.2, 0.6);
    look(V(-27.6, 1.4, 5.8), V(-30, 0.7, 3), 46);
  },
  teufel_wut(u, D) {        // vor Wut zertrat der Teufel seine eigene Mauer
    reset(); past(); fireL.intensity = 3.2; devilPose(V(DP.x, 0, 0.6), Math.PI / 2 - 0.3); devil.RL.th.rotation.x = -1.0 * ease(u / 0.7); devil.RL.sh.rotation.x = 0.4; devil.L.sh.rotation.z = -0.6; devil.R.sh.rotation.z = 0.6;
    look(V(DP.x + 3.5, 1.2, 6.5), V(DP.x, 3.6, 0.3), 50);
  },
  luecken_heute(u, D) {     // die Lücken sieht man bis heute
    reset(); for (const r of RING) r.m.visible = false; LAST.visible = false; const k = ease(u / (D + 1)); look(V(lerp(12, 4, k), 2.2, 3.6), V(lerp(-10, -18, k), 2.5, -1.8), 46);
  },
  mila_selfie(u, D) {       // „Okay. Sonnenaufgang auf der Teufelsmauer. Für Oma.“
    reset(); milaPose(V(-6, 0, 1.0), Math.PI / 2, MF.calm, 2); mila.head.rotation.y = -0.1; faceCam(mila, lerp(0.9, 0.78, ease(u / (D + 1))), 0.05, 0.02, 42, -0.02);
  },
  mila_weg(u, D) {          // Mila war sechzehn
    reset(); const x = lerp(-9, -6.5, u / (D + 1)); milaPose(V(x, 0, 1.0), Math.PI / 2, MF.calm, 1); walkPose(mila, TT * 4, 0.35); mila.R.sh.rotation.x = -0.7; look(V(x + 3.2, 1.6, 3.2), V(x, 1.1, 1), 50);
  },
  mila_klettert(u, D) {     // sie stieg im Dunkeln hinauf
    reset(); const x = lerp(-4.5, -2.0, u / (D + 1)); milaPose(V(x, 0, 1.0), Math.PI / 2, MF.calm, 1); walkPose(mila, TT * 4, 0.35); mila.R.sh.rotation.x = -0.7; look(V(x - 3.0, 2.6, 2.6), V(x + 1, 1.0, 1), 52);
  },
  grat_horcht(u, D) {       // oben auf dem Grat hörte sie etwas
    reset(); milaPose(MP, Math.PI / 2, MF.worry, 1); mila.head.rotation.y = 0.5 * ease(u / 1.5); faceCam(mila, lerp(1.1, 0.9, ease(u / (D + 1))), 0.6, 0.03, 42, -0.03);
  },
  grat_dunkel(u, D) {       // bevor Mila sich umdreht
    reset(); milaPose(MP, Math.PI / 2, MF.worry, 1); const k = ease(u / (D + 1)); look(V(MP.x + 2.4, 1.6, MP.z + 2.2), V(MP.x - 6, lerp(1.2, 1.6, k), MP.z - 0.5), 46);
  },
  mila_cta(u, D) {          // Folg Mystery Lost
    reset(); milaPose(MP, Math.PI / 2, MF.worry, 1); faceCam(mila, lerp(1.05, 0.9, ease(u / (D + 1))), 0.4, 0.04, 40, -0.03);
  },
  steine_dunkel(u, D) {     // wer da im Dunkeln baut …
    reset(); milaPose(MP, Math.PI / 2, MF.worry, 1); const k = ease(u / (D + 1)); look(V(MP.x - 1.2, 1.0, MP.z + 1.4), V(MP.x - 4.5, lerp(0.6, 1.4, k), MP.z - 1.2), 50);
  },
  stein_auf_stein(u, D) {
    reset(); const r = RING[3]; const p = r.m.position; FILL = 0.3; const k = ease(u / (D + 0.5)); r.m.visible = true; r.m.scale.y = lerp(0.6, 1.6, k); r.m.position.y = r.m.scale.y / 2; look(V(p.x + 3.2, 1.4, p.z + 2.8), V(p.x, 0.9, p.z), 50);
  },
  luecke_zu(u, D) {
    reset(); milaPose(MP, -Math.PI / 2, MF.fear, 1); const r = RING.find(q => q.ord === 0).m; look(V(MP.x + 2.2, 1.7, MP.z + 0.6), r.position.clone().add(V(0, 0.9, 0)), 58);
  },
  mauer_waechst(u, D) {     // hinter ihr wuchs die Mauer. Fels um Fels.
    reset(); milaPose(MP, -Math.PI / 2, MF.fear, 1); const k = ease(u / (D + 1)); look(V(MP.x + lerp(5.5, 5, k), 2.4, MP.z + 4.5), V(MP.x, 1.0, MP.z), 50);
  },
  eingemauert(u, D) {       // Mila war eingemauert. Ein Kreis aus Stein.
    reset(); milaPose(MP, 0.2, MF.fear, 1); mila.head.rotation.x = -0.6; const k = ease(u / (D + 1)); look(V(MP.x + 0.3, lerp(9, 7.5, k), MP.z + 2.6), MP.clone().add(V(0, 0.5, 0)), 50);
  },
  letzte_luecke(u, D) {
    reset(); milaPose(MP, 0, MF.fear, 1); GAPL.intensity = 1.3; const k = ease(u / (D + 1)); look(V(MP.x + 1.3, 1.25, MP.z + 0.2 + k * 0.1), GAPP.clone().add(V(0.2, 0.45, 0.2)), 52);
  },
  mila_ruft(u, D) {         // „Hallo? Ist da jemand?“
    reset(); milaPose(MP, 0, MF.fear, 1); faceCam(mila, lerp(1.0, 0.85, ease(u / (D + 1))), 0.35, 0.03, 40, -0.03);
  },
  luecke_stimme(u, D) {
    reset(); milaPose(MP, 0, MF.fear, 1); GAPL.intensity = 0.8; FILL = 0.12; const k = ease(u / (D + 1)); look(V(MP.x + 0.6, 1.4, MP.z - lerp(1.6, 1.0, k)), GAPP.clone().add(V(0, 1.0, 2)), 54);
  },
  stimme(u, D) {
    reset(); FILL = 0.08; GAPL.intensity = 0.4; const k = ease(u / (D + 1)); resetP(devil); devil.root.visible = true; devil.root.position.copy(GAPP).add(V(0, 0, 8)); devil.root.rotation.set(0, Math.PI, 0); look(GAPP.clone().add(V(0.1, 1.5, -lerp(1.2, 0.6, k))), GAPP.clone().add(V(0, 2.8, 8)), lerp(40, 30, k));
  },
  mila_denkt(u, D) {        // Mila dachte an die Sage. An den Hahn.
    reset(); milaPose(MP, 0.3, MF.worry, 0); faceCam(mila, lerp(0.9, 0.75, ease(u / (D + 1))), -0.3, 0.03, 40, -0.03);
  },
  handy_raus(u, D) {        // sie riss ihr Handy heraus
    reset(); milaPose(MP, 0.3, MF.fear, 2); const h = W2(mila.R.hand, 0, -0.1, 0); look(h.clone().add(V(0.5, 0.25, 0.55)), h, 44);
  },
  akku(u, D) {              // Akku zwei Prozent
    reset(); milaPose(MP, 0.3, MF.fear, 2); PHUD = 1; faceCam(mila, 0.9, 0, 0, 44, -0.05);
  },
  wecker(u, D) {            // Ihr Wecker. Hahnenschrei als Ton.
    reset(); milaPose(MP, 0.3, MF.fear, 2); PHUD = 2; faceCam(mila, 0.9, 0, 0, 44, -0.05);
  },
  druecken(u, D) {          // sie drückte auf Abspielen. Nichts.
    reset(); milaPose(MP, 0.3, MF.fear, 2); PHUD = u > 0.5 ? 3 : 2; faceCam(mila, 0.9, 0, 0, 44, -0.05);
  },
  schwarz(u, D) {           // der Bildschirm wurde schwarz
    reset(); milaPose(MP, 0.3, MF.fear, 2); PHUD = 4; SCR.visible = false; PL.intensity = 0; faceCam(mila, 0.9, 0, 0, 44, -0.05);
  },
  stein_schiebt(u, D) {
    reset(); milaPose(MP, 0, MF.fear, 0); SCR.visible = false; PL.intensity = 0; GAPL.intensity = 1.2; FILL = 0.3; const k = ease(u / (D + 1)); look(V(MP.x + 0.4, 1.6, MP.z - lerp(1.8, 1.4, k)), GAPP.clone().add(V(0, 1.0, 0.5)), 60);
  },
  kralle(u, D) {
    reset(); claw(TT); GAPL.intensity = 1.4; FILL = 0.35; const k = ease(u / (D + 1)); look(V(GAPP.x - lerp(1.0, 0.6, k), 2.1, GAPP.z - 2.2), CLAW.position.clone().add(V(0, -0.2, 0)), lerp(50, 40, k));
  },
  ende(u, D) {              // Wie würdest du den Hahn ersetzen?
    reset(); claw(TT); milaPose(MP, 0, MF.fear, 0); SCR.visible = false; const k = ease(u / (D + 2)); look(V(MP.x - 1.8, lerp(7.2, 7.8, k), MP.z + 4.6), MP.clone().add(V(0, 0.3, 0.5)), 52);
  },
};

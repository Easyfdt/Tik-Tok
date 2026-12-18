// ================= Der Brocken: Gipfel im Nebel, das Brockengespenst =================
const FOGC = 0x5c626c;
scene.fog = new THREE.FogExp2(FOGC, 0.045); scene.background = new THREE.Color(FOGC);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;

// ---------- Texturen ----------
const TX = {
  heath: ptex(32, 32, () => { const v = 50 + n() * 28; const r = n(); return r < 0.15 ? [v * 1.1, v * 0.7, v * 0.8] : [v * 0.8, v * 0.75, v * 0.5]; }),
  granite: ptex(32, 32, () => { const v = 105 + n() * 40; return [v * 0.9, v * 0.88, v * 0.84]; }),
  gravel: ptex(32, 32, () => { const v = 90 + n() * 40; return [v, v * 0.96, v * 0.9]; }),
  wall: ptex(32, 32, (x, y) => { const j = y % 8 === 0 || (x + (y >> 3) * 7) % 16 === 0; const v = j ? 70 : 120 + n() * 20; return [v * 0.9, v * 0.88, v * 0.86]; }),
};
const stoneT = ctex(128, 64, (g) => { g.fillStyle = '#7a7670'; g.fillRect(0, 0, 128, 64); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.15})`; g.fillRect(n() * 128, n() * 64, 2, 2); }
  g.fillStyle = '#26241f'; g.textAlign = 'center'; g.font = 'bold 22px serif'; g.fillText('BROCKEN', 64, 28); g.font = 'bold 16px serif'; g.fillText('1141 m', 64, 50); });

// ================= Gipfel =================
{ const g = new THREE.Mesh(new THREE.CircleGeometry(120, 30), M(RW(TX.heath, 50, 50), 0x8a8670)); g.rotation.x = -Math.PI / 2; scene.add(g);
  // Weg (Schotter) von hinten (-z) nach vorne
  const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 60), M(RW(TX.gravel, 2, 30), 0x9a968c)); w.rotation.x = -Math.PI / 2; w.position.set(-1.6, 0.01, -18); scene.add(w); }
// Gleise der Brockenbahn
{ const rm = M(null, 0x4a4440); for (const x of [-7.4, -6.4]) box(0.08, 0.1, 80, rm, x, 0.05, -10); for (let z = -50; z < 30; z += 0.8) box(1.6, 0.06, 0.22, M(null, 0x3a2e24), -6.9, 0.03, z); }
// Granitblöcke
function boulder(x, z, s, parent = scene) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), M(RW(TX.granite, 2, 2), 0xa09a90)); b.position.set(x, s * 0.45, z); b.scale.set(s * (0.9 + rnd() * 0.5), s * (0.5 + rnd() * 0.3), s * (0.8 + rnd() * 0.4)); b.rotation.set(rnd(), rnd(), rnd()); parent.add(b); return b; }
for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = 6 + rnd() * 45; boulder(Math.sin(a) * r, Math.cos(a) * r, 0.4 + rnd() * 1.4); }
// Hexenaltar (gestapelte Granitblöcke) bei ALT
const ALT = V(4, 0, 9);
{ const b1 = boulder(ALT.x, ALT.z, 2.2); b1.scale.set(2.4, 1.3, 1.9); b1.position.y = 1.0; const b2 = boulder(ALT.x + 0.3, ALT.z - 0.2, 1.4); b2.scale.set(1.5, 0.8, 1.3); b2.position.y = 2.6; const b3 = boulder(ALT.x - 0.4, ALT.z + 0.2, 0.9); b3.scale.set(0.9, 0.55, 0.8); b3.position.y = 3.6; }
// plattgetretener Kreis im Gras um den Altar
const RINGG = new THREE.Mesh(new THREE.RingGeometry(3.0, 4.6, 28), new THREE.MeshLambertMaterial({ color: 0x5a5440, transparent: true, opacity: 0.85, depthWrite: false })); RINGG.rotation.x = -Math.PI / 2; RINGG.position.set(ALT.x, 0.03, ALT.z); scene.add(RINGG);
// Fußspuren (barfuß) im Kreis
scatter(new THREE.PlaneGeometry(0.12, 0.26), new THREE.MeshBasicMaterial({ color: 0x2e2a20, transparent: true, opacity: 0.75, depthWrite: false }), Array.from({ length: 70 }, (_, i) => { const a = i / 70 * Math.PI * 6 + rnd() * 0.3, r = 3.3 + rnd() * 1.1; return [ALT.x + Math.sin(a) * r, 0.04, ALT.z + Math.cos(a) * r, a]; }),
  (o, p) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(-Math.PI / 2, 0, p[3] + Math.PI / 2); });
// Gipfelstein
{ const s = box(1.3, 0.9, 0.5, M(stoneT, 0xffffff), -3.5, 0.45, 3.5); s.rotation.y = 0.4; }
// Brockenhaus mit Kuppel und Sendeturm (hinten im Nebel, -z)
{ const bh = new THREE.Group(); bh.position.set(14, 0, -22); scene.add(bh); box(16, 7, 10, M(RW(TX.wall, 6, 3), 0xa8a49c), 0, 3.5, 0, bh); box(16.4, 0.6, 10.4, M(null, 0x5a4a40), 0, 7.2, 0, bh);
  for (let i = 0; i < 6; i++) plane(1.2, 1.6, BASIC(0x2a2c30), -6.5 + i * 2.6, 4, 5.02, 0, bh);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 6, 14), M(RW(TX.wall, 4, 2), 0xa8a49c)); t.position.set(-4, 10, 0); bh.add(t);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(3.3, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(null, 0x8a8c90)); dm.position.set(-4, 13, 0); bh.add(dm);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.6, 46, 12), M(null, 0x9a9894)); st.position.set(-24, 23, -16); scene.add(st);
  const st2 = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 18, 8), M(null, 0xb8443a)); st2.position.set(-24, 55, -16); scene.add(st2); }
// niedrige, verkrüppelte Fichten am Rand
scatter(new THREE.ConeGeometry(0.9, 3.2, 6), M(null, 0x24301e), Array.from({ length: 60 }, () => { const a = rnd() * Math.PI * 2, r = 24 + rnd() * 50; return [Math.sin(a) * r, 1.4, Math.cos(a) * r]; }), (o, p) => { o.position.set(...p); o.scale.setScalar(0.6 + rnd() * 0.8); });
// Himmel: Abendrot im Westen (-z)
{ const sky = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#20242e'); gr.addColorStop(0.6, '#4a4c56'); gr.addColorStop(0.85, '#8a6a5a'); gr.addColorStop(1, '#c08a5a'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  sky.magFilter = sky.minFilter = THREE.LinearFilter; scene.add(new THREE.Mesh(new THREE.SphereGeometry(170, 20, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffa060, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); sun.scale.set(70, 40, 1); sun.position.set(10, 8, -160); scene.add(sun); }
// Nebelschwaden
const MIST = []; for (let i = 0; i < 40; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0x8a909a, transparent: true, opacity: 0.22, depthWrite: false })); const p = [(rnd() - 0.5) * 50, 0.5 + rnd() * 4, (rnd() - 0.5) * 50]; s.position.set(...p); s.scale.set(8 + rnd() * 8, 3 + rnd() * 2, 1); scene.add(s); MIST.push([s, p, rnd() * 6]); }
function mist() { for (const [s, p, ph] of MIST) { s.position.x = p[0] + Math.sin(TT * 0.08 + ph) * 3; s.position.z = p[2] + TT * 0.15 % 50; } }

// ================= Das Brockengespenst (Schatten auf der Nebelwand) =================
const GC = document.createElement('canvas'); GC.width = 256; GC.height = 384; const GG = GC.getContext('2d');
const GT = new THREE.CanvasTexture(GC); GT.magFilter = GT.minFilter = THREE.LinearFilter; GT.colorSpace = THREE.SRGBColorSpace;
const GHOST = new THREE.Mesh(new THREE.PlaneGeometry(24, 36), new THREE.MeshBasicMaterial({ map: GT, transparent: true, depthWrite: false, fog: false })); GHOST.position.set(0, 13, 26); GHOST.rotation.y = Math.PI; scene.add(GHOST);
function silhouette(cx, arm, wave, headTurn, alpha) { if (alpha <= 0.01) return; const g = GG; g.save(); g.globalAlpha = alpha; g.translate(cx, 0); g.filter = 'blur(3px)';
  // Glorie (Regenbogenring um den Kopf)
  const hx = 0, hy = 104; const cols = ['rgba(255,80,80,0.0)', 'rgba(255,120,80,0.55)', 'rgba(255,230,120,0.6)', 'rgba(120,230,140,0.55)', 'rgba(110,150,255,0.55)', 'rgba(170,110,255,0.4)', 'rgba(170,110,255,0)'];
  const gr = g.createRadialGradient(hx, hy, 22, hx, hy, 54); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); g.fillStyle = gr; g.beginPath(); g.arc(hx, hy, 54, 0, 7); g.fill();
  g.fillStyle = 'rgba(14,16,20,0.92)';
  g.beginPath(); g.ellipse(hx + headTurn * 4, hy, 12 - Math.abs(headTurn) * 2, 14, 0, 0, 7); g.fill(); // Kopf
  if (Math.abs(headTurn) > 0.3) { g.beginPath(); g.moveTo(hx + headTurn * 12, hy - 2); g.lineTo(hx + headTurn * 18, hy + 3); g.lineTo(hx + headTurn * 11, hy + 6); g.fill(); }
  g.fillRect(-4, 116, 8, 8); // Hals
  g.beginPath(); g.moveTo(-26, 126); g.lineTo(26, 126); g.lineTo(20, 220); g.lineTo(-20, 220); g.closePath(); g.fill(); // Rumpf
  g.fillRect(-19, 218, 15, 120); g.fillRect(4, 218, 15, 120); // Beine
  // linker Arm hängt
  g.save(); g.translate(-24, 130); g.rotate(0.12); g.fillRect(-6, 0, 11, 84); g.restore();
  // rechter Arm (hebt sich, winkt)
  g.save(); g.translate(24, 130); g.rotate(-arm * 2.7 + wave * 0.35); g.fillRect(-5, 0, 11, 84); g.restore();
  g.restore(); }
// Zustände über die Zeit
const ramp = (t, t0, d) => ease((t - t0) / d);
function hannaArm(t) { return ramp(t, mark('hebt'), 0.7) * (1 - ramp(t, mark('sinkt'), 0.9)); }
function ghostState(t) { let arm = ramp(t, mark('hebt') + 1.0, 0.7); let wave = t > mark('winkt') ? Math.sin((t - mark('winkt')) * 5) * ramp(t, mark('winkt'), 0.4) : 0; return { arm, wave }; }
function drawGhost(t, showA = 1) { const g = GG; g.clearRect(0, 0, 256, 384);
  const s = ghostState(t); silhouette(128, s.arm, s.wave, 0, 0.85 * showA);
  // zweiter Schatten: schwach schon ab der ersten Erscheinung (verstecktes Detail), deutlich ab „zwei Schatten“
  let bA = 0; if (t >= mark('erst') && t < mark('cta')) bA = 0.2; if (t >= mark('zwei')) bA = 0.8 * ramp(t, mark('zwei'), 1.2);
  const turn = t > mark('dreht') ? ramp(t, mark('dreht'), 2.4) : 0; silhouette(198, 0, 0, -turn, bA);
  GT.needsUpdate = true; }

// ================= Hexentanz (Sage, Rückblende) =================
const HEX = []; const DANCE = new THREE.Group(); scene.add(DANCE);
const FIRE = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xff7a30, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })); FIRE.scale.set(1.6, 2.6, 1); FIRE.position.set(ALT.x, 1.1, ALT.z + 3.0); scene.add(FIRE);
const FIREL = new THREE.PointLight(0xff8a40, 0, 14, 1.3); FIREL.position.set(ALT.x, 1.5, ALT.z + 3.0); scene.add(FIREL);

// ================= Figuren =================
const HF = { calm: faceTex({ skin: '#e8c0a4', hair: '#6a4a2a', female: true }), smile: faceTex({ skin: '#e8c0a4', hair: '#6a4a2a', female: true, smile: 0.25 }), worry: faceTex({ skin: '#e8c0a4', hair: '#6a4a2a', female: true, fear: 0.45 }), fear: faceTex({ skin: '#e8c0a4', hair: '#6a4a2a', female: true, fear: 0.9 }) };
const hanna = person({ face: HF.calm, top: 0xb8442a, pants: 0x2a2e36, skinHex: 0xe8c0a4, hairHex: 0x6a4a2a, shoe: 0x3a2a1e, bun: true, hood: true });
const PACK = box(0.3, 0.42, 0.16, M(null, 0x2a3a4a), 0, 0.32, -0.17, hanna.hips);
const STICK = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.25, 5), M(null, 0x8a8a90)); STICK.position.set(0, -0.45, 0.02); hanna.L.hand.add(STICK);
const STICK2 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.25, 5), M(null, 0xb8b8c0)); STICK2.position.set(ALT.x - 0.6, 2.05, ALT.z - 0.9); STICK2.rotation.set(0.1, 0.4, 1.45); scene.add(STICK2);
const CAMR = box(0.12, 0.08, 0.06, M(null, 0x111114), 0, -0.1, 0.06, hanna.R.hand);
for (let i = 0; i < 7; i++) { const w = person({ face: faceTex({ skin: '#1a1a1e', hair: '#050505', black: true }), top: 0x0c0c0e, pants: 0x0c0c0e, skinHex: 0x121214, hairHex: 0x050505, shoe: 0x050505, longHair: true });
  const sk = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 8, 1, true), M(null, 0x0c0c0e, { side: THREE.DoubleSide })); sk.position.y = -0.3; w.hips.add(sk); HEX.push(w); }
const ALLP = [hanna, ...HEX]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
function dance(k = 1) { FIREL.intensity = 2.2 * k; FIRE.visible = k > 0; if (k <= 0) return; HEX.forEach((w, i) => { resetP(w); w.root.visible = true; const a = i / HEX.length * Math.PI * 2 + TT * 0.5; const c = V(ALT.x, 0, ALT.z + 3.0);
  w.root.position.set(c.x + Math.sin(a) * 2.6, Math.abs(Math.sin(TT * 3 + i)) * 0.12, c.z + Math.cos(a) * 2.6); w.root.rotation.set(0, a + Math.PI / 2, 0); walkPose(w, TT * 5 + i, 0.4);
  w.L.sh.rotation.x = -2.6; w.R.sh.rotation.x = -2.6; w.L.sh.rotation.z = -0.3 - Math.sin(TT * 3 + i) * 0.2; w.R.sh.rotation.z = 0.3 + Math.sin(TT * 3 + i) * 0.2; w.head.rotation.x = -0.3; }); }

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x9aa0b0, 0x2a2620, 1.1); scene.add(hemi);
const sunL = new THREE.DirectionalLight(0xffa070, 0.7); sunL.position.set(10, 12, -100); sunL.target.position.set(0, 0, 0); scene.add(sunL, sunL.target);
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.2); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ---------- Stellungen ----------
const HP = V(0, 0, 0);
function hannaPose(face = HF.calm, pos = HP, ry = 0) { const p = hanna; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.faceMat.map = face;
  const a = hannaArm(TT); p.R.sh.rotation.x = -2.7 * a - 0.1 * (1 - a); p.R.sh.rotation.z = 0.15 * a; p.L.sh.rotation.x = -0.35; p.L.el.rotation.x = -0.5; STICK.visible = TT < mark('leer'); CAMR.visible = false; }
function resetAll() { for (const p of ALLP) p.root.visible = false; FILL = 0.25; dance(0); FIRE.visible = false; mist(); drawGhost(TT); GHOST.visible = true; STICK2.visible = TT >= mark('stock') - 3;
  scene.fog.density = 0.045; hemi.intensity = 1.1; sunL.intensity = 0.7; }
function reset() { resetAll(); }
window.HUDDRAW = null;

// ================= Shots =================
const SHOT = {
  flash(u, D) {             // zwei Schatten, der zweite dreht den Kopf
    reset(); const g = GG; g.clearRect(0, 0, 256, 384); silhouette(128, 0, 0, 0, 0.85); silhouette(206, 0, 0, -ease(u / D), 0.85); GT.needsUpdate = true; hannaPose(HF.fear); look(V(0.8, 1.4, -3.5), V(2, 9, 26), 50);
  },
  brocken_weit(u, D) {      // Auf dem Brocken im Harz
    reset(); scene.fog.density = 0.02; GHOST.visible = false; const k = ease(u / (D + 1)); look(V(lerp(18, 14, k), 4, lerp(22, 20, k)), V(4, 6, -18), 50);
  },
  hexentanz(u, D) {         // tanzen in der Walpurgisnacht die Hexen
    reset(); dance(1); GHOST.visible = false; hemi.intensity = 0.5; sunL.intensity = 0.1; scene.fog.density = 0.05; const k = ease(u / (D + 1)); look(V(ALT.x + lerp(-7, -6, k), 2.2, ALT.z + 8), V(ALT.x, 1.5, ALT.z + 2.5), 46);
  },
  gespenst0(u, D) {         // riesig, mit einem Ring aus Licht
    reset(); const g = GG; g.clearRect(0, 0, 256, 384); silhouette(128, 0, 0, 0, 0.85); GT.needsUpdate = true; hannaPose(HF.calm); const k = ease(u / (D + 1)); look(V(lerp(-1.5, -1, k), 1.6, -4), V(0, lerp(8, 12, k), 26), 50);
  },
  gespenst_name(u, D) {     // die Leute nennen ihn das Brockengespenst
    reset(); const g = GG; g.clearRect(0, 0, 256, 384); silhouette(128, 0, 0, 0, 0.85); GT.needsUpdate = true; const k = ease(u / (D + 1)); look(V(0, 3, lerp(2, 6, k)), V(0, 16.5, 26), 34);
  },
  hanna_aufstieg(u, D) {    // Hanna hielt das für Märchen
    reset(); GHOST.visible = false; scene.fog.density = 0.025; const z = lerp(-14, -11, u / D); hannaPose(HF.calm, V(-1.6, 0, z), 0); walkPose(hanna, TT * 4.5, 0.4); hanna.L.sh.rotation.x = -0.6;
    look(V(-0.2, 1.4, z + 4.2), V(-1.6, 1.2, z), 46);
  },
  hanna_foto(u, D) {        // sie wollte den Sonnenuntergang fotografieren
    reset(); GHOST.visible = false; scene.fog.density = 0.02; hannaPose(HF.smile, V(-1.4, 0, -8), Math.PI); hanna.R.sh.rotation.x = -1.6; hanna.R.el.rotation.x = -0.6; CAMR.visible = true;
    const k = ease(u / (D + 1)); look(V(lerp(0.6, 0.3, k), 1.7, -5.8), V(-1.6, 1.6, -14), 48);
  },
  nebel_kommt(u, D) {       // dann kam der Nebel
    reset(); GHOST.visible = false; scene.fog.density = lerp(0.02, 0.07, ease(u / D)); hannaPose(HF.worry, V(-1.4, 0, -8), Math.PI); look(V(3.5, 2.4, -3), V(-1.4, 1.2, -8), 50);
  },
  hanna_nebel(u, D) {       // „Super. Man sieht keine zwei Meter.“
    reset(); GHOST.visible = false; scene.fog.density = 0.07; hannaPose(HF.worry); faceCam(hanna, lerp(1.0, 0.85, ease(u / (D + 1))), 0.4, 0.03, 40, -0.03);
  },
  schatten_erscheint(u, D) { // vor ihr im Nebel erschien ein Schatten
    reset(); hannaPose(HF.worry); const k = ease(u / (D + 1)); look(V(lerp(-0.4, 0.4, k), 1.7, -4.5), V(1.5, 11, 26), 52);
  },
  ring_nah(u, D) {          // mit einem leuchtenden Ring um den Kopf
    reset(); hannaPose(HF.worry); const k = ease(u / (D + 1)); look(V(0, 2, -1), V(0, 17.0, 26), lerp(30, 24, k));
  },
  hanna_lacht(u, D) {       // Hanna lachte erleichtert. Das war sie selbst.
    reset(); hannaPose(HF.smile); faceCam(hanna, 0.9, -0.3, 0.03, 40, -0.03);
  },
  hand_hoch(u, D) {         // sie hob die Hand
    reset(); hannaPose(HF.smile); look(V(-0.6, 1.5, -3.2), V(0.5, 9, 26), 54);
  },
  schatten_spaet(u, D) {    // der Schatten auch. Eine Sekunde zu spät.
    reset(); hannaPose(HF.worry); look(V(0.3, 1.8, -1.5), V(0.8, 12, 26), 44);
  },
  cta_weit(u, D) {          // bevor Hanna herausfindet, wessen Schatten das ist
    reset(); hannaPose(HF.worry); const k = ease(u / (D + 1)); look(V(lerp(-6, -5, k), 6, lerp(-9, -8, k)), V(0, 6, 18), 52);
  },
  cta_nah(u, D) {           // Folg Mystery Lost
    reset(); hannaPose(HF.worry); faceCam(hanna, lerp(1.1, 0.9, ease(u / (D + 1))), 0.45, 0.04, 40, -0.03);
  },
  nebel_figuren(u, D) {     // auf dem Brocken ist man nie allein
    reset(); scene.fog.density = 0.06; GHOST.visible = false; HEX.slice(0, 4).forEach((w, i) => { resetP(w); w.root.visible = true; w.root.position.set(-6 + i * 4, 0, 12 + (i % 2) * 3); w.root.rotation.set(0, Math.PI, 0); });
    const k = ease(u / (D + 1)); look(V(0, 1.6, lerp(-1, 0, k)), V(0, 1.4, 14), 50);
  },
  hand_sinkt(u, D) {        // Hanna ließ die Hand sinken. Der Schatten nicht.
    reset(); hannaPose(HF.worry); look(V(-0.6, 1.5, -3.2), V(0.5, 9, 26), 54);
  },
  schatten_winkt(u, D) {    // und dann winkte er
    reset(); hannaPose(HF.fear); const k = ease(u / (D + 1)); look(V(0.4, 1.6, lerp(-2, -1, k)), V(0.6, 12, 26), 46);
  },
  nebel_gesang(u, D) {      // irgendwo im Nebel begann ein Gesang
    reset(); scene.fog.density = 0.06; GHOST.visible = false; HEX.slice(0, 5).forEach((w, i) => { resetP(w); w.root.visible = true; const z = lerp(16, 12, ease(u / (D + 1))); w.root.position.set(-8 + i * 4, 0, z + (i % 2) * 2); w.root.rotation.set(0, Math.PI, 0); walkPose(w, TT * 3 + i, 0.25); });
    const k = ease(u / (D + 1)); look(V(lerp(3, 2, k), 1.5, 0), V(-1, 1.5, 14), 48);
  },
  hanna_horcht(u, D) {      // und sie kamen näher
    reset(); hannaPose(HF.fear); hanna.head.rotation.y = 0.4; faceCam(hanna, lerp(0.95, 0.8, ease(u / (D + 1))), 0.6, 0.03, 40, -0.03);
  },
  hanna_ruft(u, D) {        // „Hallo? Ist da jemand?“
    reset(); scene.fog.density = 0.06; hannaPose(HF.fear, V(0.5, 0, 2.5), 0.2); faceCam(hanna, lerp(1.0, 0.85, ease(u / (D + 1))), -0.3, 0.03, 40, -0.03);
  },
  altar(u, D) {             // der Gesang verstummte. Hanna stand vor einem Felsen.
    reset(); GHOST.visible = false; scene.fog.density = 0.05; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 6), 0.15); const k = ease(u / (D + 1)); look(V(ALT.x - lerp(3, 2.6, k), 1.6, ALT.z - 9.5), V(ALT.x, 2.2, ALT.z), 48);
  },
  hanna_altar(u, D) {       // dem Hexenaltar
    reset(); GHOST.visible = false; scene.fog.density = 0.05; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 6), 0.15); const k = ease(u / (D + 1)); look(V(ALT.x + 1.5, 3.2, ALT.z + lerp(3.6, 3.0, k)), V(ALT.x - 0.8, 1.2, ALT.z - 5), 44);
  },
  kreis(u, D) {             // rundherum war das Gras im Kreis plattgetreten
    reset(); GHOST.visible = false; scene.fog.density = 0.04; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 6), 0.15); const k = ease(u / (D + 1)); look(V(ALT.x - 0.5, lerp(12, 13, k), ALT.z - 4), V(ALT.x, 0, ALT.z), 50);
  },
  kreis_tief(u, D) {        // als hätte hier eben jemand getanzt. Viele. Barfuß.
    reset(); GHOST.visible = false; scene.fog.density = 0.05; const k = ease(u / (D + 1)); const a = lerp(-0.6, 0.2, k); look(V(ALT.x + Math.sin(a) * 5.6, 1.6, ALT.z + Math.cos(a) * 5.6), V(ALT.x + Math.sin(a + 0.25) * 3.7, 0, ALT.z + Math.cos(a + 0.25) * 3.7), 44);
  },
  stock_fels(u, D) {        // auf dem Felsen lag ein Wanderstock
    reset(); GHOST.visible = false; scene.fog.density = 0.05; FILL = 0.3; const k = ease(u / (D + 1)); look(V(ALT.x - lerp(2.4, 2.0, k), 2.6, ALT.z - 2.6), V(ALT.x - 0.6, 2.0, ALT.z - 0.9), 42);
  },
  hanna_stock(u, D) {       // den sie doch in der Hand hielt
    reset(); GHOST.visible = false; scene.fog.density = 0.05; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 5.2), 0.15); const hp0 = W2(hanna.L.hand, 0, -0.2, 0); look(hp0.clone().add(V(-0.9, 0.25, 0.7)), hp0, 46);
  },
  blick_runter(u, D) {      // Hanna sah nach unten
    reset(); GHOST.visible = false; scene.fog.density = 0.05; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 5.2), 0.15); hanna.head.rotation.x = 0.5; faceCam(hanna, 0.85, 0.3, -0.12, 40, -0.05);
  },
  hand_leer(u, D) {         // ihre Hand war leer
    reset(); GHOST.visible = false; scene.fog.density = 0.05; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 5.2), 0.15); hanna.L.sh.rotation.x = -0.9; hanna.L.el.rotation.x = -0.8; FILL = 0.3; const hp = W2(hanna.L.hand, 0, -0.04, 0); look(hp.clone().add(V(-0.55, 0.3, 0.45)), hp, 40);
  },
  hanna_schock(u, D) {      // „Nein. Das kann nicht sein.“
    reset(); GHOST.visible = false; scene.fog.density = 0.05; hannaPose(HF.fear, V(ALT.x - 1, 0, ALT.z - 5.2), 0.15); faceCam(hanna, lerp(0.9, 0.72, ease(u / (D + 1))), -0.2, 0.03, 40, -0.03);
  },
  ruf(u, D) {               // hinter ihr rief eine Frauenstimme ihren Namen
    reset(); hannaPose(HF.fear); FILL = 0.18; const h = headW(hanna); look(h.clone().add(V(0.15, 0.06, -0.75)), h.clone().add(V(0, -0.06, 0)), 40);
  },
  zwei_schatten(u, D) {     // im Nebel standen jetzt zwei Schatten
    reset(); hannaPose(HF.fear); const k = ease(u / (D + 1)); look(V(lerp(-1.2, -0.6, k), 1.7, -5), V(3, 11, 26), 54);
  },
  zwei_nah(u, D) {          // einer war Hanna
    reset(); hannaPose(HF.fear); look(V(1, 2.0, -1), V(4, 15, 26), 34);
  },
  kopf_dreht(u, D) {        // der andere drehte langsam den Kopf. Zu ihr.
    reset(); hannaPose(HF.fear); const k = ease(u / (D + 1)); look(V(2, 2.5, lerp(0, 3, k)), V(6.6, 17, 26), lerp(30, 22, k));
  },
  ende(u, D) {              // A: Weglaufen · B: Umdrehen
    reset(); hannaPose(HF.fear); const k = ease(u / (D + 2)); look(V(lerp(-0.5, 0, k), 1.6, lerp(-6, -5, k)), V(2.5, 9, 26), 56);
  },
};

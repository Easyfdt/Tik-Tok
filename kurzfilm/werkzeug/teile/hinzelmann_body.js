// ================= Kobold Hinzelmann: Burg Hudemühlen (Lüneburger Heide), Gutsgelände am Nachmittag, Gewölbekeller, Schulbus =================
scene.fog = new THREE.FogExp2(0xb8c0b0, 0.018); scene.background = new THREE.Color(0xb8c4cc);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const TX = {
  brick: ptex(32, 32, (x, y) => { const off = (Math.floor(y / 4) % 2) * 4; const m = (y % 4 === 0 || (x + off) % 8 === 0); const v = m ? 150 : 110 + n() * 30; return m ? [v, v, v * 0.95] : [v * 1.1, v * 0.55, v * 0.4]; }),
  stone: ptex(32, 32, (x, y) => { const v = 90 + n() * 30 + ((x % 8 === 0 || y % 6 === 0) ? -30 : 0); return [v * 0.9, v * 0.88, v * 0.82]; }),
  heath: ptex(32, 32, () => { const r = n(); const v = 50 + r * 40; return r > 0.85 ? [140, 80, 130] : [v * 0.7, v * 0.85, v * 0.5]; }),
  moss: ptex(16, 16, () => { const v = 60 + n() * 40; return [v * 0.55, v * 0.95, v * 0.4]; }),
  wood: ptex(32, 16, (x, y) => { const v = 80 + n() * 20 + (y % 4 === 0 ? -20 : 0); return [v * 0.85, v * 0.6, v * 0.4]; }),
  paper: ptex(32, 32, (x, y) => { const v = 225 + n() * 20; const line = (y > 8 && y < 24 && (y % 5 === 0) && x > 4 && x < 26 && n() > 0.3); return line ? [40, 40, 60] : [v, v * 0.97, v * 0.9]; }),
  seat: ptex(16, 16, (x, y) => { const v = 50 + n() * 15 + ((x + y) % 4 === 0 ? 25 : 0); return [v * 0.5, v * 0.6, v * 1.2]; }),
  floor: ptex(16, 16, () => { const v = 60 + n() * 15; return [v, v, v]; }),
};
// ---------- Gutsgelände (Hof bei 0) ----------
const GR = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), M(RW(TX.heath, 40, 40), 0xa0a888)); GR.rotation.x = -Math.PI / 2; scene.add(GR);
const brick = M(RW(TX.brick, 6, 2), 0xd0a090);
// alte Mauer (Picknick)
box(10, 1.3, 0.6, brick, 0, 0.65, -2);
for (let i = 0; i < 4; i++) box(0.8, 0.3 + rnd() * 0.3, 0.62, brick, -4 + i * 2.6, 1.4, -2);
// Herrenhaus-Rest / Burgmauer im Hintergrund
{ const hm = M(RW(TX.brick, 10, 5), 0xc89888); box(16, 7, 1, hm, 2, 3.5, -16); box(4, 10, 4, hm, -7, 5, -15);
  box(1.2, 2.4, 0.1, M(null, 0x1a1410), 2, 1.2, -15.45); for (const x of [-2, 6]) for (const y of [2.6, 5.2]) box(1, 1.3, 0.1, M(null, 0x20262c), x, y, -15.45);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 3, 4), M(null, 0x6a3a2a)); roof.position.set(-7, 11.5, -15); roof.rotation.y = Math.PI / 4; scene.add(roof); }
// Bäume
const TREES = [[-12, -8], [12, -6], [-16, 4], [15, 8], [-9, -22], [10, -24], [20, -14], [-20, -14]];
for (const [x, z] of TREES) { box(0.4, 4, 0.4, M(null, 0x4a3a2a), x, 2, z); const c = new THREE.Mesh(new THREE.SphereGeometry(2.2, 7, 5), M(null, 0x3a5a2a)); c.position.set(x, 5, z); scene.add(c); }
// Picknickdecke + Rucksäcke
const DECKE = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), M(ptex(8, 8, (x, y) => ((x + y) % 2) ? [200, 60, 60] : [230, 220, 210]), 0xffffff)); DECKE.rotation.x = -Math.PI / 2; DECKE.position.set(-1.5, 0.01, 1.8); scene.add(DECKE);
for (const [x, z, c] of [[-2.2, 1.3, 0x3a6aaa], [-0.6, 2.4, 0xd0a020], [3.5, 2.5, 0x6a3aaa]]) box(0.35, 0.45, 0.22, M(null, c), x, 0.22, z);
// Teller mit Brot auf der Mauer
const PLATE = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.03, 12), M(null, 0xf0f0f0)); PLATE.position.set(0.6, 1.33, -2); scene.add(PLATE);
const BREAD = box(0.18, 0.06, 0.12, M(null, 0xc89050), 0.6, 1.37, -2);
const NOTE = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14), M(TX.paper, 0xffffff)); NOTE.rotation.x = -Math.PI / 2; NOTE.rotation.z = 0.3; NOTE.position.set(0.88, 1.312, -1.92); scene.add(NOTE);
// Moos mit kleinen Fußabdrücken
const MOSS = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.2), M(RW(TX.moss, 2, 1), 0x90b070)); MOSS.rotation.x = -Math.PI / 2; MOSS.position.set(1.4, 0.006, -1.0); scene.add(MOSS);
const PRINTS = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.13), new THREE.MeshBasicMaterial({ color: 0x2a3a1a, transparent: true, opacity: 0, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.set(1.0 + i * 0.16, 0.01, -0.8 + (i % 2) * 0.1); scene.add(s); PRINTS.push(s); }
// ---------- Gewölbekeller (bei x=200) ----------
const KX = 200;
{ const st = M(RW(TX.stone, 4, 2), 0x9a9088);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 24), M(RW(TX.stone, 4, 12), 0x7a7268)); fl.rotation.x = -Math.PI / 2; fl.position.set(KX, 0, -8); scene.add(fl);
  box(0.4, 2.6, 24, st, KX - 2, 1.3, -8); box(0.4, 2.6, 24, st, KX + 2, 1.3, -8);
  for (let i = 0; i < 8; i++) { const a = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 0.5, 10, 1, true, Math.PI / 2, Math.PI), st); a.material.side = THREE.DoubleSide; a.rotation.x = Math.PI / 2; a.position.set(KX, 2.5, 2 - i * 3); scene.add(a); }
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 24, 10, 1, true, Math.PI / 2, Math.PI), M(RW(TX.stone, 6, 12), 0x8a8078)); vault.material.side = THREE.DoubleSide; vault.rotation.x = Math.PI / 2; vault.position.set(KX, 2.4, -8); scene.add(vault);
  // Treppe
  for (let i = 0; i < 8; i++) box(3.6, 0.2, 0.35, st, KX, 2.4 - i * 0.3, 4.5 - i * 0.35);
  box(3.6, 3, 0.3, st, KX, 4, 6); }
// versteckt: Hinzelmanns Kämmerchen – winziges Bett und Stühlchen in einer Nische
const KAMMER = new THREE.Group(); scene.add(KAMMER); KAMMER.position.set(KX + 1.6, 0, -10.5);
{ const w = M(RW(TX.wood, 1, 1), 0xb07a50); w.emissive = new THREE.Color(0x2a1a10); box(0.22, 0.12, 0.42, w, 0, 0.06, 0, KAMMER); box(0.2, 0.05, 0.38, M(null, 0xe0d8c8), 0, 0.14, 0, KAMMER); box(0.22, 0.22, 0.03, w, 0, 0.11, -0.21, KAMMER);
  box(0.1, 0.02, 0.1, w, -0.05, 0.11, 0.38, KAMMER); for (const [x, z] of [[-0.09, 0.34], [-0.01, 0.34], [-0.09, 0.42], [-0.01, 0.42]]) box(0.012, 0.11, 0.012, w, x, 0.055, z, KAMMER); box(0.1, 0.1, 0.012, w, -0.05, 0.16, 0.335, KAMMER);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.03, 8), M(null, 0xd8d0c0)); bowl.position.set(0.0, 0.015, 0.25); KAMMER.add(bowl); }
const NL = new THREE.PointLight(0xffc080, 0, 4, 1.0); NL.position.set(KX + 1.4, 0.6, -10.2); scene.add(NL);
const KL = new THREE.PointLight(0xffd0a0, 0, 7, 1.4); KL.position.set(KX, 2.2, 3.5); scene.add(KL);
// ---------- Bus (bei x=-200) ----------
const BX = -200;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 12), M(RW(TX.floor, 2, 8), 0x6a6a6a)); fl.rotation.x = -Math.PI / 2; fl.position.set(BX, 0, -4); scene.add(fl);
  const wl = M(null, 0xd0d0c8); box(0.1, 2.2, 12, wl, BX - 1.2, 1.1, -4); box(0.1, 2.2, 12, wl, BX + 1.2, 1.1, -4); box(2.4, 0.1, 12, wl, BX, 2.2, -4);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const z = -0.5 - i * 1.6; const sm = M(RW(TX.seat), 0xffffff); box(0.9, 0.12, 0.5, sm, BX + s * 0.7, 0.5, z); box(0.9, 0.7, 0.12, sm, BX + s * 0.7, 0.9, z + 0.28);
    box(0.06, 0.8, 1.2, BASIC(0xc8d8c0), BX + s * 1.17, 1.4, z); } }
const BUSL = new THREE.PointLight(0xfff0d8, 0, 8, 1.2); BUSL.position.set(BX, 2, -3); scene.add(BUSL);
const BREAD2 = box(0.16, 0.06, 0.11, M(null, 0xc89050), BX - 0.95, 0.6, -2.15); const BITE = box(0.05, 0.065, 0.05, M(null, 0x2a3060), BX - 0.87, 0.6, -2.12);
// ================= Figuren =================
const LF = { calm: faceTex({ skin: '#f0c8a8', hair: '#c8903a', female: true, smile: 0.4 }), worry: faceTex({ skin: '#f0c8a8', hair: '#c8903a', female: true, fear: 0.45 }), fear: faceTex({ skin: '#f0c8a8', hair: '#c8903a', female: true, fear: 1 }), blank: faceTex({ skin: '#e8c4a8', hair: '#c8903a', female: true, creepy: true }) };
const lot = person({ face: LF.calm, top: 0xd04a5a, pants: 0x2a3a6a, skinHex: 0xf0c8a8, hairHex: 0xc8903a, shoe: 0xf0f0f0, longHair: true });
lot.root.scale.setScalar(0.72);
const tea = person({ face: faceTex({ skin: '#e0b898', hair: '#4a3020', female: true }), top: 0x5a6a4a, pants: 0x3a3a40, skinHex: 0xe0b898, hairHex: 0x4a3020, shoe: 0x2a2a2a, bun: true });
const KIDS = [0x3a8a5a, 0xe0a030, 0x4a5ac0].map((c, i) => { const k = person({ face: faceTex({ skin: ['#f0c8a8', '#c89070', '#e8c0a0'][i], hair: ['#2a1a10', '#1a1a1a', '#d0a050'][i], smile: 0.6, female: i === 2 }), top: c, pants: 0x2a2a3a, skinHex: [0xf0c8a8, 0xc89070, 0xe8c0a0][i], hairHex: [0x2a1a10, 0x1a1a1a, 0xd0a050][i], shoe: 0xeeeeee, longHair: i === 2, cap: i === 1 ? 0xc03030 : undefined }); k.root.scale.setScalar(0.7); return k; });
// unsichtbare Hand: nur Abdruck/Druck – eine kleine, blasse, halbdurchsichtige Hand
const HAND = new THREE.Group(); scene.add(HAND); const HANDM = new THREE.MeshBasicMaterial({ color: 0xd8e8f0, transparent: true, opacity: 0.0, depthWrite: false });
{ box(0.07, 0.02, 0.07, HANDM, 0, 0, 0, HAND); for (let i = 0; i < 4; i++) box(0.012, 0.012, 0.045, HANDM, -0.026 + i * 0.017, 0, 0.055, HAND); box(0.012, 0.012, 0.035, HANDM, 0.042, 0, 0.01, HAND).rotation.y = -0.6; }
const ALLP = [lot, tea, ...KIDS]; for (const p of ALLP) p.root.rotation.order = 'YXZ';
// ================= Licht =================
const hemi = new THREE.HemisphereLight(0xf0f0ff, 0x6a6a50, 1.5); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe8c8, 1.2); sun.position.set(20, 25, 15); scene.add(sun);
const fill = new THREE.PointLight(0xfff0e0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.3, SEPIA = false;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }
// ================= Zustand =================
function pAt(o, p, yaw, walk = 0) { resetP(o); o.root.visible = true; o.root.position.copy(p); o.root.rotation.set(0, yaw, 0); walkPose(o, walk * 6, walk ? 0.5 : 0); }
function lotAt(p, yaw, face, walk = 0) { pAt(lot, p, yaw, walk); lot.faceMat.map = face || LF.calm; }
function kids() { const P = [[-2, 1.6, 0.8], [-1.0, 2.3, 2.8], [3.2, 2.0, -2.2]]; KIDS.forEach((k, i) => { pAt(k, V(P[i][0], 0, P[i][1]), P[i][2]); if (i < 2) sitPose(k); }); pAt(tea, V(4.5, 0, 3.2), -2.4); }
function legend() { SEPIA = true; hemi.intensity = 1.2; sun.intensity = 0.6; scene.fog.color.setHex(0x6a5a48); scene.fog.density = 0.05; scene.background.copy(scene.fog.color); }
function cellar() { hemi.intensity = 0.25; sun.intensity = 0; KL.intensity = 1.6; scene.fog.color.setHex(0x0c0c10); scene.fog.density = 0.12; scene.background.copy(scene.fog.color); FILL = 0.35; }
function bus() { hemi.intensity = 1.1; sun.intensity = 0.4; BUSL.intensity = 1.6; scene.fog.color.setHex(0xd0d8e0); scene.fog.density = 0.02; scene.background.copy(scene.fog.color); }
function reset() { for (const p of ALLP) p.root.visible = false; SEPIA = false; FILL = 0.3; hemi.intensity = 1.5; sun.intensity = 1.2; KL.intensity = 0; NL.intensity = 0; BUSL.intensity = 0;
  scene.fog.color.setHex(0xb8c0b0); scene.fog.density = 0.018; scene.background.setHex(0xb8c4cc); BREAD.visible = true; NOTE.visible = false; PRINTS.forEach(p => p.material.opacity = 0); HANDM.opacity = 0; HAND.visible = true; }
const LP = V(0.4, 0, -0.5);   // Lotta an der Mauer
const SHOT = {
  flash(u, D) {               // Vorblende: angebissenes Brot auf dem leeren Bussitz
    reset(); bus(); look(V(BX - 0.6, 1.1, -2.95), V(BX - 0.95, 0.6, -2.15), 42);
  },
  burg_weit(u, D) {           // In der Lüneburger Heide, auf Burg Hudemühlen,
    reset(); const k = ease(u / (D + 1)); look(V(lerp(10, 7, k), 3, 14), V(-1, 4, -15), 52);
  },
  burg_nah(u, D) {            // lebte vor über vierhundert Jahren ein Gast,
    reset(); legend(); look(V(2, 1.7, -8), V(2, 2.4, -15.5), 50);
  },
  gast(u, D) {                // den niemand sehen konnte.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(3.5, 1.5, lerp(-9, -10.5, k)), V(2, 1.3, -15.5), 48);
  },
  name(u, D) {                // Er nannte sich Hinzelmann.
    reset(); legend(); scene.fog.density = 0.02; look(V(-3, 1.2, -9), V(-7, 6, -15), 52);
  },
  legende(u, D) {             // Er redete mit den Leuten,
    reset(); legend(); pAt(tea, V(1.5, 0, -10), Math.PI * 0.6); tea.head.rotation.y = 0.6; look(V(-0.5, 1.6, -7.5), V(1.4, 1.4, -10), 46);
  },
  lieder(u, D) {              // sang Lieder
    reset(); legend(); pAt(tea, V(1.5, 0, -10), Math.PI * 0.6); tea.head.rotation.y = 0.9 * Math.sin(u * 0.8); faceCam(tea, 0.9, 0.3, 0, 42);
  },
  teller_alt(u, D) {          // und bekam jeden Abend einen eigenen Teller mit Milch und Brot.
    reset(); legend(); const k = ease(u / (D + 1)); look(V(0.6 + 0.3 * k, lerp(1.9, 1.7, k), -1.2), V(0.6, 1.33, -2), 44);
  },
  zeigte(u, D) {              // Nur ein einziges Mal zeigte er sich.
    reset(); legend(); look(V(-1, 1.5, -0.5), V(0.6, 1.3, -2), 46);
  },
  kinderhand(u, D) {          // Als kleine Kinderhand. Eiskalt.
    reset(); legend(); HANDM.opacity = 0.7 * clamp(u / 1.2, 0, 1); HAND.position.set(0.3, 1.34, -2); HAND.rotation.set(0, 0.4, 0); look(V(0.3, 1.75, -1.55), V(0.3, 1.33, -2), 40);
  },
  klasse(u, D) {              // Lotta besuchte mit ihrer Schulklasse das alte Gutsgelände.
    reset(); kids(); lotAt(V(-0.5, 0, 0.6), Math.PI * 0.9); const k = ease(u / (D + 1)); look(V(lerp(4, 2.5, k), 2.2, 7), V(-0.5, 0.6, 0), 50);
  },
  picknick(u, D) {            // Beim Picknick stellte sie aus Spaß einen Teller mit Brot auf die alte Mauer.
    reset(); kids(); lotAt(V(0.6, 0, -1.5), Math.PI); lot.R.sh.rotation.x = -1.4 * ease(clamp(u / 1.2, 0, 1)); look(V(1.8, 1.2, 0.4), V(0.6, 1.0, -1.8), 46);
  },
  zurueck(u, D) {             // Und als sie zurückkam,
    reset(); kids(); lotAt(V(0.6, 0, lerp(1.0, -1.0, ease(clamp(u / D, 0, 1)))), Math.PI, LF.calm, u); look(V(1.6, 1.0, 2.6), V(0.6, 0.8, -1.5), 46);
  },
  brot_weg(u, D) {            // war das Brot weg.
    reset(); BREAD.visible = false; look(V(0.6, 1.75, -1.5), V(0.6, 1.33, -2), 40);
  },
  teller_leer(u, D) {         // Bevor Lotta weitersucht:
    reset(); BREAD.visible = false; lotAt(LP, Math.PI, LF.worry); faceCam(lot, 0.65, 0.3, 0, 42);
  },
  lotta_cta(u, D) {           // Folg Mystery Lost.
    reset(); BREAD.visible = false; lotAt(LP, Math.PI, LF.worry); lot.head.rotation.y = 0.4; faceCam(lot, 0.6, 0, 0, 42);
  },
  zettel_liegt(u, D) {        // Denn neben dem leeren Teller lag ein Zettel.
    reset(); BREAD.visible = false; NOTE.visible = true; const k = ease(u / (D + 1)); look(V(0.85, lerp(1.9, 1.65, k), -1.6), V(0.8, 1.32, -1.95), 42);
  },
  zettel(u, D) {              // „Danke für das Brot.“
    reset(); BREAD.visible = false; lotAt(LP, Math.PI, LF.worry); lot.R.sh.rotation.x = -1.2; lot.L.sh.rotation.x = -1.2; NOTE.visible = true; NOTE.position.copy(W2(lot.chest, 0, 0.05, 0.28)); NOTE.rotation.set(-0.6, Math.PI, 0);
    const np = NOTE.position.clone(); look(np.clone().add(V(0.05, 0.3, -0.35)), np, 40);
  },
  zettel2(u, D) {             // „Spielst du mit mir?“
    reset(); BREAD.visible = false; lotAt(LP, Math.PI, LF.worry); lot.R.sh.rotation.x = -1.2; lot.L.sh.rotation.x = -1.2; NOTE.visible = true; NOTE.position.copy(W2(lot.chest, 0, 0.05, 0.28)); NOTE.rotation.set(-0.6, Math.PI, 0);
    faceCam(lot, 0.75, 0.5, 0, 42);
  },
  schrift(u, D) {             // Die Schrift war krakelig, wie von einem Kind.
    reset(); lotAt(LP, Math.PI, LF.worry); lot.R.sh.rotation.x = -1.2; lot.L.sh.rotation.x = -1.2; NOTE.visible = true; NOTE.position.copy(W2(lot.chest, 0, 0.05, 0.28)); NOTE.rotation.set(-0.6, Math.PI, 0);
    const np = NOTE.position.clone(); look(np.clone().add(V(0.02, 0.2, -0.22)), np, 38);
  },
  umdrehen(u, D) {            // Lotta drehte sich um.
    reset(); lotAt(LP, Math.PI + Math.PI * ease(clamp(u / 1.6, 0, 1)), LF.worry); look(V(0.4, 1.0, 1.2), headW(lot).add(V(0, -0.1, 0)), 44);
  },
  niemand(u, D) {             // Niemand.
    reset(); look(V(0.4, 0.9, -0.6), V(1.5, 0.6, 4), 50);
  },
  moos(u, D) {                // Aber im Moos neben ihr
    reset(); lotAt(LP, 0, LF.fear); look(V(-0.4, 0.8, 0.4), V(1.2, 0, -0.9), 46);
  },
  fuesse(u, D) {              // drückten sich zwei kleine Füße ein.
    reset(); PRINTS.forEach((p, i) => p.material.opacity = 0.85 * clamp((u - i * 0.35) / 0.3, 0, 1)); look(V(1.4, 0.9, -0.2), V(1.4, 0, -0.75), 44);
  },
  stimme(u, D) {              // „Verstecken.“
    reset(); lotAt(LP, 0, LF.fear); lot.head.rotation.y = 0.5 * Math.sin(u * 1.2); faceCam(lot, 0.7, 0.2, 0, 42);
  },
  stimme2(u, D) {             // „Du suchst. Ich zähle nicht.“
    reset(); lotAt(LP, 0, LF.fear); const k = ease(u / (D + 1)); look(V(lerp(-3, -2.4, k), 1.2, 2.8), V(0.4, 0.6, -1.2), 48);
  },
  keller_gang(u, D) {         // Die Stimme kam von überall.
    reset(); look(V(-2, 3.5, 3), V(2, 0, -6), 54, Math.sin(u * 0.4) * 0.02);
  },
  treppe(u, D) {              // Lotta lief in den alten Gewölbekeller.
    reset(); cellar(); const z = lerp(4.2, 2.6, ease(clamp(u / D, 0, 1))); lotAt(V(KX, lerp(2.0, 0.3, ease(clamp(u / D, 0, 1))), z), Math.PI, LF.worry, u); look(V(KX - 0.8, 1.1, -1.2), V(KX, 1.2, 3.2), 50);
  },
  gewoelbe(u, D) {            // Es war still.
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.worry); const k = ease(u / (D + 1)); look(V(KX - 0.4, 1.0, lerp(1.8, 1.4, k)), V(KX, 0.8, -8), 50);
  },
  ohr(u, D) {                 // Dann sprach jemand ganz leise,
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.fear); faceCam(lot, 0.6, -0.4, 0, 40);
  },
  ohr2(u, D) {                // direkt neben ihrem Ohr.
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.fear); const h = headW(lot); look(h.clone().add(V(0.32, 0.02, 0.05)), h, 44);
  },
  lotta_ruft(u, D) {          // „Wo bist du? Zeig dich!“
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.fear); lot.head.rotation.y = 0.6 * Math.sin(u * 1.5); faceCam(lot, 0.75, 0.15, 0, 42);
  },
  hand(u, D) {                // Eine kleine Hand legte sich in ihre. Eiskalt.
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.fear); const hp = W2(lot.R.hand || lot.R.el, 0, -0.12, 0); HANDM.opacity = 0.35; HAND.position.copy(hp).add(V(0.05, 0, 0)); HAND.rotation.set(Math.PI / 2, 0, 0);
    look(hp.clone().add(V(0.3, 0.15, -0.45)), hp, 42);
  },
  runter(u, D) {              // Lotta sah hinunter. Da war nichts.
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.fear); lot.head.rotation.x = 0.5; HAND.visible = false; faceCam(lot, 0.65, 0.4, -0.1, 42);
  },
  haelt(u, D) {               // Aber die Hand hielt fest.
    reset(); cellar(); lotAt(V(KX, 0, 0), Math.PI, LF.fear); lot.R.sh.rotation.x = -0.5 - 0.1 * Math.sin(u * 3); lot.R.sh.rotation.z = 0.15; HAND.visible = false;
    const hp = W2(lot.R.hand || lot.R.el, 0, -0.12, 0); look(hp.clone().add(V(-0.4, 0.15, 0.3)), hp, 42);
  },
  tiefer(u, D) {              // Und sie zog sie tiefer in den Keller. (Detail: Kämmerchen in der Nische)
    reset(); cellar(); KL.position.set(KX, 2.2, -6); NL.intensity = 9; const z = lerp(-6.5, -10.5, ease(clamp(u / D, 0, 1))); lotAt(V(KX - 0.6, 0, z), Math.PI, LF.blank, u * 0.6); lot.R.sh.rotation.x = -0.6;
    look(V(KX + 0.2, 0.9, -8.0), V(KX + 1.3, 0.15, -10.5), 46);
  },
  bus(u, D) {                 // Die Lehrerin fand Lotta eine Stunde später im Bus.
    reset(); bus(); pAt(tea, V(BX + 0.1, 0, 0.6), Math.PI); lotAt(V(BX - 0.4, 0.12, -2.1), Math.PI, LF.blank); sitPose(lot); look(V(BX + 0.3, 1.8, -4.6), V(BX - 0.2, 0.8, -1.2), 52);
  },
  lotta_bus(u, D) {           // Sie war ganz ruhig und aß ihr Brot.
    reset(); bus(); lotAt(V(BX - 0.4, 0.12, -2.1), Math.PI, LF.blank); sitPose(lot); lot.R.el.rotation.x = -1.3; faceCam(lot, 0.6, 0.2, 0, 42);
  },
  sitz(u, D) {                // Und auf dem leeren Sitz neben ihr lag ein zweites Brot.
    reset(); bus(); lotAt(V(BX - 0.4, 0.12, -2.1), Math.PI, LF.blank); sitPose(lot); const k = ease(u / (D + 1)); look(V(BX + 0.3, lerp(1.4, 1.2, k), -3.2), V(BX - 0.75, 0.65, -2.1), 48);
  },
  zaehne(u, D) {              // Angebissen. Mit ganz kleinen Zähnen.
    reset(); bus(); look(V(BX - 0.85, 0.85, -2.65), V(BX - 0.92, 0.6, -2.15), 38);
  },
  ende(u, D) {                // Wer sitzt jetzt neben Lotta im Bus?
    reset(); bus(); lotAt(V(BX - 0.4, 0.12, -2.1), Math.PI, LF.blank); sitPose(lot); lot.head.rotation.y = -0.5 * ease(clamp(u / 2, 0, 1)); look(V(BX + 0.1, 1.3, -3.4), V(BX - 0.1, 0.75, -2.1), 48);
  },
  ende2(u, D) {               // Schreib deine Theorie in die Kommentare.
    reset(); bus(); lotAt(V(BX - 0.4, 0.12, -2.1), Math.PI, LF.blank); sitPose(lot); lot.head.rotation.y = -0.5; faceCam(lot, lerp(0.9, 0.7, ease(u / (D + 1))), 0, 0, 42);
  },
  ende3(u, D) {               // Die beste Theorie wird Teil zwei.
    reset(); bus(); look(V(BX - 0.7, 1.2, lerp(-3.3, -2.9, ease(u / (D + 1)))), V(BX - 0.95, 0.65, -2.15), 44);
  },
};
window.HUDDRAW = (t) => {
  if (SEPIA) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(210,180,130,1)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
};

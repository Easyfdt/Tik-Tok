// ================= Plassenburg: Schöner Hof im Schnee, Turmzimmer, die Weiße Frau =================
scene.fog = new THREE.FogExp2(0x0a0e18, 0.012); scene.background = new THREE.Color(0x05070d);
cam.rotation.order = 'YXZ';
const RW = (t, a, b = a) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(a, b); return c; };
const mark = k => TL.marks[k];
const W2 = (grp, x, y, z) => { grp.updateWorldMatrix(true, false); return V(x, y, z).applyMatrix4(grp.matrixWorld); };
const softT = ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
softT.magFilter = softT.minFilter = THREE.LinearFilter;
const GY = -45; // Stadt Kulmbach unten

// ---------- Texturen ----------
const TX = {
  snow: ptex(32, 32, () => { const v = 200 + n() * 30; return [v * 0.92, v * 0.95, v]; }),
  stone: ptex(32, 32, (x, y) => { const j = y % 8 === 0 || (x + (y >> 3) * 9) % 16 === 0; const v = j ? 80 : 140 + n() * 22; return [v * 0.92, v * 0.86, v * 0.76]; }),
  floor: ptex(32, 32, (x, y) => { const j = x % 16 === 0 || y % 16 === 0; const v = j ? 50 : 95 + n() * 20; return [v * 0.9, v * 0.85, v * 0.78]; }),
};
// Arkaden des Schönen Hofs (drei Galerien, Schmuckbänder, Medaillons)
const arcT = ctex(128, 128, (g) => { g.fillStyle = '#a89a84'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${n() * 0.08})`; g.fillRect(n() * 128, n() * 128, 2, 2); }
  for (let r = 0; r < 3; r++) { const y0 = 8 + r * 40; g.fillStyle = '#8a7a64'; g.fillRect(0, y0 + 26, 128, 6); for (let x = 4; x < 128; x += 8) { g.fillStyle = '#6a5c4a'; g.beginPath(); g.arc(x, y0 + 29, 2, 0, 7); g.fill(); }
    for (let c = 0; c < 4; c++) { const x = 6 + c * 32; g.fillStyle = '#12141c'; g.beginPath(); g.moveTo(x, y0 + 24); g.lineTo(x, y0 + 8); g.arc(x + 10, y0 + 8, 10, Math.PI, 0); g.lineTo(x + 20, y0 + 24); g.fill();
      g.fillStyle = '#c8b898'; g.fillRect(x + 22, y0 + 2, 8, 22); g.fillStyle = '#7a6a54'; g.beginPath(); g.arc(x + 26, y0 + 8, 3, 0, 7); g.fill(); } } });
// Kunigundes Halle (Rückblende)
const tapT = ctex(32, 64, (g) => { g.fillStyle = '#3a1e1a'; g.fillRect(0, 0, 32, 64); g.strokeStyle = '#8a6a3a'; for (let y = 4; y < 64; y += 12) { g.beginPath(); g.arc(16, y, 4, 0, 7); g.stroke(); } });

// ================= Burgberg, Hof =================
const HW = 13, HD = 10, HH = 13; // halbe Breite, halbe Tiefe, Höhe der Flügel
{ const snow = M(RW(TX.snow, 8, 6), 0xd8e0ec);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(HW * 2, HD * 2), snow); g.rotation.x = -Math.PI / 2; scene.add(g);
  const hill = new THREE.Mesh(new THREE.CylinderGeometry(30, 62, -GY, 20, 1, true), M(RW(TX.snow, 20, 4), 0x8a96a8, { side: THREE.DoubleSide })); hill.position.y = GY / 2 - 0.1; scene.add(hill);
  const top = new THREE.Mesh(new THREE.CircleGeometry(30, 20), M(RW(TX.snow, 10, 10), 0xc8d0dc)); top.rotation.x = -Math.PI / 2; top.position.y = -0.05; scene.add(top);
  const wing = (w, d, x, z, ry) => { const g2 = new THREE.Group(); g2.position.set(x, 0, z); g2.rotation.y = ry; scene.add(g2); box(w, HH, d, M(RW(TX.stone, 4, 3), 0x9a8e7c), 0, HH / 2, 0, g2);
    plane(w, HH - 1.5, M(RW(arcT, w / 6, 1), 0xd8ccb8), 0, (HH - 1.5) / 2, d / 2 + 0.02, 0, g2);
    const roof = box(w, d * 0.72, d * 0.72, M(null, 0x4a342c), 0, HH, 0, g2); roof.rotation.x = Math.PI / 4;
    for (let i = 0; i < Math.floor(w / 4); i++) plane(0.9, 1.3, BASIC(rnd() < 0.2 ? 0x6a4a22 : 0x0a0c12), -w / 2 + 2 + i * 4, HH - 2.2, -d / 2 - 0.02, Math.PI, g2); return g2; };
  wing(HW * 2 + 8, 6, 0, -HD - 3, 0); wing(HW * 2 + 8, 6, 0, HD + 3, Math.PI); wing(HD * 2, 6, -HW - 3, 0, Math.PI / 2); wing(HD * 2, 6, HW + 3, 0, -Math.PI / 2); }
// Treppenturm in der Hofecke
const TP = V(-HW + 2.2, 0, -HD + 2.2);
const TOWER = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, HH + 6, 8), M(RW(TX.stone, 6, 5), 0xa09482)); TOWER.position.set(TP.x, (HH + 6) / 2, TP.z); scene.add(TOWER);
{ const cap = new THREE.Mesh(new THREE.ConeGeometry(2.6, 4, 8), M(null, 0x4a3a30)); cap.position.set(TP.x, HH + 8, TP.z); scene.add(cap); }
const TDA = Math.PI / 4; // Tür Richtung Hofmitte
const TDOOR = V(TP.x + Math.sin(TDA) * 2.2, 0, TP.z + Math.cos(TDA) * 2.2);
{ const fr = new THREE.Group(); fr.position.copy(TDOOR); fr.rotation.y = TDA; scene.add(fr); plane(1.1, 2.2, BASIC(0x08080a), 0, 1.1, 0.03, 0, fr); box(1.5, 0.3, 0.3, M(null, 0x8a7a64), 0, 2.35, 0.05, fr); }
const TWFIG = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xc8d4ec, transparent: true, opacity: 0.75, depthWrite: false })); TWFIG.scale.set(0.35, 0.8, 1);
const TWIN = plane(0.6, 1.0, BASIC(0x2a3650), TP.x + Math.sin(TDA) * 2.21, HH + 3.5, TP.z + Math.cos(TDA) * 2.21, TDA); TWFIG.position.copy(TWIN.position).add(V(Math.sin(TDA) * 0.05, -0.05, Math.cos(TDA) * 0.05)); scene.add(TWFIG);
// Fußspuren: zwei Paar kleine, nackte Füße zum Turm – enden an der Mauer
const STEPS = []; { const a = V(1.5, 0, 6.5), b = TDOOR.clone().add(V(1.2, 0, 0.5)); for (let i = 0; i < 26; i++) { const k = i / 25; const p = a.clone().lerp(b, k); const dir = Math.atan2(b.x - a.x, b.z - a.z);
  for (const off of [-0.35, 0.35]) { const side = (i % 2 ? 1 : -1) * 0.08; STEPS.push([p.x + Math.cos(dir) * (off + side), 0.02, p.z - Math.sin(dir) * (off + side), dir]); } } }
scatter(new THREE.CircleGeometry(0.06, 6), new THREE.MeshBasicMaterial({ color: 0x46506a }), STEPS, (o, p) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(-Math.PI / 2, 0, -p[3]); o.scale.set(0.75, 1.6, 1); });
// Laternen an den Arkaden
const LAMPS = []; for (const [x, z] of [[-6, -HD + 0.3], [6, -HD + 0.3], [-6, HD - 0.3], [6, HD - 0.3]]) { const l = new THREE.PointLight(0xffb060, 1.0, 9, 1.4); l.position.set(x, 3, z); scene.add(l); LAMPS.push(l);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffb060, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); s.scale.set(0.8, 0.8, 1); s.position.set(x, 3, z); scene.add(s); }
// Schneefall
const SNOW = new THREE.Group(); scene.add(SNOW); const SD = [];
{ const sm = new THREE.MeshBasicMaterial({ color: 0xe8eef8, transparent: true, opacity: 0.7 }); for (let i = 0; i < 500; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), sm); SNOW.add(f); SD.push([(rnd() - 0.5) * 30, rnd() * 14, (rnd() - 0.5) * 30, rnd() * 6]); } }
function snow(on, c = V(0, 0, 0)) { SNOW.visible = on; if (on) SNOW.children.forEach((f, i) => { const p = SD[i]; f.position.set(c.x + p[0] + Math.sin(TT * 0.6 + p[3]) * 0.4, ((p[1] - TT * 0.9) % 14 + 14) % 14, c.z + p[2]); }); }

// ================= Kulmbach unten (Häuser, Fenster) =================
const TOWN = []; const HOUSEP = [];
for (let i = 0; i < 260; i++) { const a = -0.9 + rnd() * 1.8 + (rnd() < 0.5 ? 0 : Math.PI), r = 70 + rnd() * 140; HOUSEP.push([Math.sin(a) * r, Math.cos(a) * r]); }
scatter(new THREE.BoxGeometry(6, 5, 7), M(null, 0x2a2c34), HOUSEP.map(([x, z]) => [x, GY + 2.5, z]), (o, p) => { o.position.set(...p); o.rotation.y = rnd() * 3; o.scale.set(0.8 + rnd() * 0.6, 0.8 + rnd() * 0.8, 0.8 + rnd() * 0.5); });
{ const tg = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M(RW(TX.snow, 60, 60), 0x5a6274)); tg.rotation.x = -Math.PI / 2; tg.position.y = GY; scene.add(tg);
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.4, 22, 8), M(null, 0x3a3c44)); ch.position.set(-20, GY + 11, 110); scene.add(ch); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.6, 10, 8), M(null, 0x2a2c30)); sp.position.set(-20, GY + 27, 110); scene.add(sp); }
const LP = [], LC = [];
HOUSEP.forEach(([x, z], i) => { const d = Math.hypot(x, z); for (let k = 0; k < 3; k++) if (rnd() < 0.7) { const sx = (rnd() - 0.5) * 4; LP.push(x - x / d * 4.6 + z / d * sx, GY + 1.5 + rnd() * 3, z - z / d * 4.6 - x / d * sx); LC.push(1, 0.72, 0.38); } });
const LGEO = new THREE.BufferGeometry(); LGEO.setAttribute('position', new THREE.Float32BufferAttribute(LP, 3)); LGEO.setAttribute('color', new THREE.Float32BufferAttribute(LC.slice(), 3));
const LIGHTS = new THREE.Points(LGEO, new THREE.PointsMaterial({ size: 4, sizeAttenuation: false, vertexColors: true, fog: false })); scene.add(LIGHTS);
const NL = LP.length / 3; const ORDER = Array.from({ length: NL }, (_, i) => i).sort(() => rnd() - 0.5);
function townLights(t) { const col = LGEO.attributes.color; const out = Math.floor(NL * clamp((t - mark('aus0')) / (mark('alle') - mark('aus0')), 0, 1));
  for (let j = 0; j < NL; j++) { const i = ORDER[j]; const on = j >= out; col.setXYZ(i, on ? 1 : 0.05, on ? 0.72 : 0.05, on ? 0.38 : 0.08); } col.needsUpdate = true; }
// Gerds Fenster (ein Haus direkt vor dem Turmfenster)
const GERDH = V(78, GY, 118);
box(7, 7, 7, M(null, 0x3a3c46), GERDH.x, GY + 3.5, GERDH.z);
const GWIN = plane(1.6, 2.0, BASIC(0xffc070, { fog: false }), GERDH.x, GY + 4.5, GERDH.z - 3.52, Math.PI);
const GWGLOW = new THREE.Sprite(new THREE.SpriteMaterial({ map: softT, color: 0xffb060, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); GWGLOW.scale.set(7, 7, 1); GWGLOW.position.set(GERDH.x, GY + 4.5, GERDH.z - 3.8); scene.add(GWGLOW);
const wifeT = ctex(32, 64, (g) => { g.fillStyle = '#1a1208'; g.beginPath(); g.arc(16, 18, 6, 0, 7); g.fill(); g.beginPath(); g.moveTo(4, 64); g.quadraticCurveTo(4, 28, 16, 26); g.quadraticCurveTo(28, 28, 28, 64); g.fill(); g.fillRect(9, 10, 14, 8); });
const WIFE = plane(0.7, 1.4, new THREE.MeshBasicMaterial({ map: wifeT, transparent: true, fog: false }), GERDH.x + 0.15, GY + 4.25, GERDH.z - 3.56, Math.PI);
const GWC = new THREE.Color(0xffc070), GWD = new THREE.Color(0x0a0a10);
function gerdWin(t) { const k = ease((t - mark('gerdaus')) / 0.8); GWIN.material.color.copy(GWC).lerp(GWD, k); GWGLOW.material.opacity = 0.8 * (1 - k); GWGLOW.visible = k < 1; WIFE.material.opacity = 1 - k; WIFE.visible = k < 1; }

// ================= Turmzimmer (x = 60, oben), Fenster nach +z =================
const RM = V(60, 0, 0);
const grab = from => { const g = new THREE.Group(); scene.children.slice(from).forEach(o => g.add(o)); scene.add(g); return g; };
const R0 = scene.children.length;
{ const sm = M(RW(TX.stone, 6, 2), 0x8a8070);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 3.6, 12, 1, true, 0.3, 2 * Math.PI - 0.6), new THREE.MeshLambertMaterial({ map: RW(TX.stone, 6, 2), color: 0x8a8070, side: THREE.BackSide, flatShading: true })); wall.position.set(RM.x, 1.8, RM.z); scene.add(wall);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(3, 12), M(RW(TX.floor, 3, 3), 0x7a7064)); fl.rotation.x = -Math.PI / 2; fl.position.set(RM.x, 0.01, RM.z); scene.add(fl);
  const ce = new THREE.Mesh(new THREE.CircleGeometry(3, 12), M(null, 0x3a342c)); ce.rotation.x = Math.PI / 2; ce.position.set(RM.x, 3.6, RM.z); scene.add(ce);
  // Treppenöffnung hinten (-z) mit Tür
  plane(1.2, 2.3, BASIC(0x10141c), RM.x, 1.15, RM.z - 3.05, 0); }
const DOORM = box(1.2, 2.3, 0.15, M(T.wood, 0x4a3a2a), RM.x, 1.15, RM.z - 2.92);
// Fensteröffnung (Wand ausgeschnitten wirkt über eine Rahmung + Glas)
const WINZ = RM.z + 2.95;
{ const fr = M(null, 0x6a604e); box(1.5, 0.15, 0.4, fr, RM.x, 0.95, WINZ); box(1.5, 0.15, 0.4, fr, RM.x, 2.75, WINZ); box(0.15, 1.9, 0.4, fr, RM.x - 0.72, 1.85, WINZ); box(0.15, 1.9, 0.4, fr, RM.x + 0.72, 1.85, WINZ); box(0.06, 1.75, 0.08, fr, RM.x, 1.85, WINZ);
  const wm = M(RW(TX.stone, 2, 1), 0x8a8070); box(1.9, 0.9, 0.3, wm, RM.x, 0.45, WINZ + 0.05); box(1.9, 0.85, 0.3, wm, RM.x, 3.2, WINZ + 0.05); for (const sx of [-1, 1]) box(0.25, 1.9, 0.3, wm, RM.x + sx * 0.9, 1.85, WINZ + 0.05); }
// die Wand-Röhre hat kein Loch: ein dunkles Fenster-„Loch“ wird durch eine Glasfläche mit Blick nach draußen ersetzt
const GLASS = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.65), new THREE.MeshBasicMaterial({ color: 0x9ab0d0, transparent: true, opacity: 0.08, depthWrite: false })); GLASS.position.set(RM.x, 1.85, WINZ - 0.02); scene.add(GLASS);
// Handabdrücke auf der beschlagenen Scheibe (verstecktes Detail)
const HPT = ctex(64, 64, (g) => { g.clearRect(0, 0, 64, 64); g.fillStyle = 'rgba(210,220,240,0.32)'; for (const [cx, cy] of [[20, 30], [42, 36]]) { g.beginPath(); g.ellipse(cx, cy + 6, 6, 7, 0, 0, 7); g.fill(); for (let f = 0; f < 5; f++) { g.beginPath(); g.ellipse(cx - 6 + f * 3, cy - 4 - (f === 0 ? -3 : Math.abs(2 - f)), 1.3, 3.5, (f - 2) * 0.12, 0, 7); g.fill(); } } });
HPT.magFilter = HPT.minFilter = THREE.LinearFilter;
const HPRINT = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshBasicMaterial({ map: HPT, transparent: true, depthWrite: false })); HPRINT.position.set(RM.x + 0.36, 1.45, WINZ - 0.04); HPRINT.rotation.y = Math.PI; scene.add(HPRINT);
const ROOMG = grab(R0);
// Loch in der Turmwand: Röhre an der Fensterstelle verdecken wir nicht, sondern schneiden durch ein schwarzes „Fenster“ – deshalb zeigt die Kamera Stadtblick nur durch einen Durchblick-Rahmen
const roomL = new THREE.PointLight(0x8aa0d0, 0.0, 7, 1.4); roomL.position.set(RM.x, 2.6, RM.z + 1.5); scene.add(roomL);
const moonIn = new THREE.SpotLight(0xa8c0f0, 0, 9, 0.6, 0.6, 1.2); moonIn.position.set(RM.x, 2.6, RM.z + 4); moonIn.target.position.set(RM.x, 0.5, RM.z - 1); scene.add(moonIn, moonIn.target);

// ================= Halle der Gräfin (Rückblende, x = -70) =================
const HALL = V(-70, 0, 0); const H0 = scene.children.length;
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(8, 14), M(RW(TX.floor, 4, 6), 0x6a5a4a)); fl.rotation.x = -Math.PI / 2; fl.position.copy(HALL).add(V(0, 0.01, 0)); scene.add(fl);
  for (const s of [-1, 1]) { plane(14, 5, M(RW(TX.stone, 6, 2), 0x8a7a6a), HALL.x + s * 4, 2.5, HALL.z, -s * Math.PI / 2); for (let i = 0; i < 3; i++) plane(1.2, 3.2, M(RW(tapT, 1, 1), 0xffffff), HALL.x + s * 3.97, 2.2, HALL.z - 4 + i * 4, -s * Math.PI / 2); }
  plane(8, 5, M(RW(TX.stone, 4, 2), 0x8a7a6a), HALL.x, 2.5, HALL.z - 7, 0); }
const HALLG = grab(H0);
const hallL = new THREE.PointLight(0xffa050, 0, 10, 1.3); hallL.position.set(HALL.x, 3, HALL.z - 2); scene.add(hallL);

// ================= Figuren =================
const GF = { calm: faceTex({ skin: '#d4b49c', hair: '#b8b4ac', lid: 0.2 }), worry: faceTex({ skin: '#d4b49c', hair: '#b8b4ac', fear: 0.45 }), fear: faceTex({ skin: '#d4b49c', hair: '#b8b4ac', fear: 0.9 }) };
const gerd = person({ face: GF.calm, top: 0x1e2a3e, pants: 0x1a1e28, skinHex: 0xd4b49c, hairHex: 0xb8b4ac, shoe: 0x111111, cap: 0x1a2232 });
const TORCH = box(0.05, 0.05, 0.22, M(null, 0x1a1a1a), 0, -0.12, 0.06, gerd.R.hand);
const BEAM = new THREE.SpotLight(0xfff0d0, 0, 14, 0.32, 0.5, 1.2); scene.add(BEAM, BEAM.target);
const FRAU = person({ face: ctex(32, 32, (g) => { g.fillStyle = '#040406'; g.fillRect(0, 0, 32, 32); }), top: 0xe8e8ec, pants: 0xe8e8ec, skinHex: 0xd8dce4, hairHex: 0xd8dce4, shoe: 0xe8e8ec });
{ const dress = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 10, 1, true), M(null, 0xe8eaf0, { side: THREE.DoubleSide })); dress.position.y = -0.42; FRAU.hips.add(dress);
  const veil = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.27, 0.62, 10, 1, true, 0.75, 2 * Math.PI - 1.5), new THREE.MeshLambertMaterial({ color: 0xe8ecf4, transparent: true, opacity: 0.62, side: THREE.DoubleSide, emissive: 0x1a1e26 })); veil.position.y = -0.17; FRAU.head.add(veil);
  const vtop = new THREE.Mesh(new THREE.SphereGeometry(0.135, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xf0f2f8, transparent: true, opacity: 0.7, emissive: 0x1a1e26 })); vtop.position.y = 0.03; FRAU.head.add(vtop); }
const FRAUGLOW = new THREE.PointLight(0xc8d8ff, 0, 3, 1.5); scene.add(FRAUGLOW);
const KUNI = person({ face: faceTex({ skin: '#e8ccb4', hair: '#4a2a1a', female: true, lid: 0.3 }), top: 0xd8d4c8, pants: 0xd8d4c8, skinHex: 0xe8ccb4, hairHex: 0x4a2a1a, shoe: 0x2a2a2a, longHair: true });
{ const dress = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.0, 10, 1, true), M(null, 0x6a2a2a, { side: THREE.DoubleSide })); dress.position.y = -0.42; KUNI.hips.add(dress); }
const ALBR = person({ face: faceTex({ skin: '#d8b498', hair: '#3a2a1a', lid: 0.2 }), top: 0x2a3a5a, pants: 0x2a2a2a, skinHex: 0xd8b498, hairHex: 0x3a2a1a, shoe: 0x1a1a1a });
const KIDS = [0, 1].map(() => { const k = person({ face: faceTex({ skin: '#ecd0b8', hair: '#c8a060', female: true }), top: 0xd8d4cc, pants: 0xd8d4cc, skinHex: 0xecd0b8, hairHex: 0xc8a060, shoe: 0xd8d4cc, longHair: true }); k.root.scale.setScalar(0.58); return k; });
const SHKIDS = [0, 1].map(() => { const k = person({ face: faceTex({ skin: '#0a0a0c', hair: '#050505', black: true }), top: 0x0a0a0c, pants: 0x0a0a0c, skinHex: 0x0a0a0c, hairHex: 0x050505, shoe: 0x050505, longHair: true }); k.root.scale.setScalar(0.58); return k; });
const ALLP = [gerd, FRAU, KUNI, ALBR, ...KIDS, ...SHKIDS]; for (const p of ALLP) p.root.rotation.order = 'YXZ';

// ================= Licht =================
const hemi = new THREE.HemisphereLight(0x6a7ca0, 0x1a1c24, 0.9); scene.add(hemi);
const moonL = new THREE.DirectionalLight(0x9ab0e0, 0.75); moonL.position.set(-30, 60, 50); moonL.target.position.set(0, 0, 0); scene.add(moonL, moonL.target);
{ const sky = ctex(8, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#020308'); gr.addColorStop(0.7, '#0c1424'); gr.addColorStop(1, '#18202e'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256); });
  sky.magFilter = sky.minFilter = THREE.LinearFilter; scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 20, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide, fog: false, depthWrite: false })));
  const moon = new THREE.Mesh(new THREE.CircleGeometry(6, 20), BASIC(0xf0f0e8, { fog: false })); moon.position.set(-90, 180, 150); moon.lookAt(0, 0, 0); scene.add(moon);
  const sp = []; for (let i = 0; i < 300; i++) { const a = rnd() * Math.PI * 2, e = 0.2 + rnd() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 380, Math.sin(e) * 380, Math.sin(a) * Math.cos(e) * 380); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc8d0e0, size: 1.2, sizeAttenuation: false, fog: false }))); }
const fill = new THREE.PointLight(0xe0e4f0, 0, 4, 1.4); scene.add(fill);
let FILL = 0.25;
function look(p, t, fov = 44, roll = 0) { fill.position.copy(p).add(V(0, 0.2, 0)); fill.intensity = FILL * 3 * clamp(p.distanceTo(t) / 1.6, 0.25, 1); cam.position.copy(p); cam.lookAt(t); cam.rotation.z += roll;
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } }
const headW = p => W2(p.head, 0, 0.02, 0);
function faceCam(p, d = 0.9, yaw = 0.3, dy = 0.03, fov = 40, ty = -0.02) { FILL = Math.min(FILL, 0.18); const h = headW(p); const f = V(0, 0, 1).applyQuaternion(p.head.getWorldQuaternion(new THREE.Quaternion())); f.y = 0; f.normalize().applyAxisAngle(V(0, 1, 0), yaw);
  look(h.clone().addScaledVector(f, d).add(V(0, dy, 0)), h.clone().add(V(0, ty, 0)), fov); }

// ---------- Stellungen ----------
function resetAll() { for (const p of ALLP) p.root.visible = false; ROOMG.visible = false; HALLG.visible = false; FILL = 0.25; snow(false); BEAM.intensity = 0; roomL.intensity = 0; moonIn.intensity = 0; hallL.intensity = 0; FRAUGLOW.intensity = 0; townLights(TT); gerdWin(TT); hemi.intensity = 0.9; moonL.intensity = 0.75; DOORM.visible = true; }
function reset() { resetAll(); }
function gerdPose(pos, ry, face = GF.calm, torch = true) { const p = gerd; resetP(p); p.root.visible = true; p.root.position.copy(pos); p.root.rotation.set(0, ry, 0); p.faceMat.map = face;
  if (torch) { p.R.sh.rotation.x = -0.9; p.R.el.rotation.x = -0.3; p.R.hand.updateWorldMatrix(true, false); BEAM.position.copy(W2(p.R.hand, 0, -0.12, 0.15)); BEAM.target.position.copy(W2(p.R.hand, 0, -0.9, 3.5)); BEAM.intensity = 6; } TORCH.visible = torch; }
// Weiße Frau am Turmfenster (Rücken zum Raum, Blick nach +z)
function frauPose(turn = 0, point = 0) { const p = FRAU; resetP(p); p.root.visible = true; p.root.position.set(RM.x - 0.1, 0, WINZ - 0.75); p.root.rotation.set(0, turn * Math.PI, 0);
  p.R.sh.rotation.x = -1.5 * point; p.R.sh.rotation.z = 0.1 * point; FRAUGLOW.position.copy(headW(p)).add(V(0, 0.2, -0.4)); FRAUGLOW.intensity = 0.6; }
function room() { ROOMG.visible = true; roomL.intensity = 1.3; moonIn.intensity = 4.5; hemi.intensity = 0.45; moonL.intensity = 0.2; }
const RGP = V(RM.x + 0.6, 0, RM.z - 1.8); // Gerd im Turmzimmer, an der Tür
const ryTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
window.HUDDRAW = null;

// ================= Shots =================
const SHOT = {
  flash(u, D) {
    reset(); room(); frauPose(0.35 + ease(u / D) * 0.65); const h = headW(FRAU); look(h.clone().add(V(0.25, 0.0, -1.35)), h.clone().add(V(0, -0.12, 0)), 40);
  },
  burg_berg(u, D) {
    reset(); const k = ease(u / (D + 1)); look(V(lerp(46, 40, k), lerp(4, 7, k), lerp(52, 46, k)), V(0, 7, 0), 46);
  },
  kuni(u, D) {              // Gräfin Kunigunde von Orlamünde
    reset(); HALLG.visible = true; hemi.intensity = 0.3; moonL.intensity = 0; hallL.intensity = 2.2; resetP(KUNI); KUNI.root.visible = true; KUNI.root.position.set(HALL.x, 0, HALL.z - 3); KUNI.root.rotation.set(0, 0, 0);
    const k = ease(u / (D + 1)); look(V(HALL.x + 0.6, 1.55, HALL.z - lerp(0.6, 1.2, k)), V(HALL.x, 1.45, HALL.z - 3), 38);
  },
  albrecht(u, D) {          // ein Mann: Vier Augen stehen uns im Weg
    reset(); HALLG.visible = true; hemi.intensity = 0.3; moonL.intensity = 0; hallL.intensity = 2.2; for (const [p, x, r] of [[KUNI, -0.7, Math.PI / 2], [ALBR, 0.7, -Math.PI / 2]]) { resetP(p); p.root.visible = true; p.root.position.set(HALL.x + x, 0, HALL.z - 2); p.root.rotation.set(0, r, 0); }
    const k = ease(u / (D + 1)); look(V(HALL.x + lerp(-0.3, 0.3, k), 1.6, HALL.z + 1.5), V(HALL.x, 1.4, HALL.z - 2), 44);
  },
  kinder(u, D) {            // sie glaubte, er meinte ihre beiden Kinder
    reset(); HALLG.visible = true; hemi.intensity = 0.25; moonL.intensity = 0; hallL.intensity = 1.6; KIDS.forEach((p, i) => { resetP(p); p.root.visible = true; p.root.position.set(HALL.x - 0.3 + i * 0.6, 0, HALL.z - lerp(1, 2.2, ease(u / (D + 2)))); p.root.rotation.set(0, Math.PI, 0); walkPose(p, TT * 4 + i * 2, 0.3); p.L.sh.rotation.z = i ? -0.4 : 0; p.R.sh.rotation.z = i ? 0 : 0.4; });
    look(V(HALL.x, 1.0, HALL.z - 6), V(HALL.x, 0.6, HALL.z), 44);
  },
  gaenge(u, D) {            // seitdem wandert sie durch die Gänge
    reset(); snow(true); const k = ease(u / (D + 1)); look(V(lerp(-8, -4, k), 4.6, -HD + 0.9), V(lerp(0, 6, k), 4.5, -HD + 0.6), 50);
  },
  frau_fern(u, D) {         // und wer sie sieht, verliert bald einen Menschen
    reset(); snow(true); resetP(FRAU); FRAU.root.visible = true; FRAU.root.position.set(8, 0, -HD + 1.2); FRAU.root.rotation.set(0, -Math.PI / 2, 0); FRAUGLOW.position.set(8, 1.8, -HD + 1.8); FRAUGLOW.intensity = 1.2;
    const k = ease(u / (D + 1)); look(V(-6, 1.6, -HD + 3), V(8, 1.3, -HD + 1.2), lerp(34, 26, k));
  },
  gerd_tor(u, D) {          // Gerd war seit dreißig Jahren Nachtwächter
    reset(); snow(true); const z = lerp(8.5, 6.5, u / (D + 1)); gerdPose(V(4, 0, z), Math.PI); walkPose(gerd, TT * 3.6, 0.3); gerd.R.sh.rotation.x = -0.9; look(V(5.5, 1.7, z - 3.6), V(4, 1.3, z), 46);
  },
  gerd_nah(u, D) {          // er hatte sie nie gesehen
    reset(); snow(true); gerdPose(V(4, 0, 6.5), Math.PI); faceCam(gerd, lerp(1.0, 0.85, ease(u / (D + 1))), 0.4, 0.04, 40, -0.03);
  },
  burg_nacht(u, D) {
    reset(); const k = ease(u / (D + 1)); look(V(-38, lerp(2, 5, k), 42), V(0, 9, 0), 44);
  },
  gerd_rundgang(u, D) {     // „Letzter Rundgang. Alles ruhig.“
    reset(); snow(true); gerdPose(V(3, 0, 5), Math.PI * 0.9); faceCam(gerd, lerp(0.95, 0.8, ease(u / (D + 1))), -0.3, 0.03, 40, -0.03);
  },
  hof_schnee(u, D) {        // im Schönen Hof lag Schnee
    reset(); snow(true, V(0, 0, 0)); const k = ease(u / (D + 1)); look(V(lerp(9, 7, k), 7, lerp(8, 7, k)), V(-3, 1, -2), 54);
  },
  spur(u, D) {              // bis auf eine Spur
    reset(); snow(true); gerdPose(V(2.4, 0, 7.6), Math.PI * 1.1); gerd.R.sh.rotation.x = -0.5; gerd.R.hand.updateWorldMatrix(true, false); BEAM.position.copy(W2(gerd.R.hand, 0, -0.12, 0.15)); BEAM.target.position.set(1, 0, 4);
    const k = ease(u / (D + 1)); look(V(3.6, 2.4, 9.6), V(0, 0, lerp(4, 2, k)), 48);
  },
  fuss_nah(u, D) {          // kleine, nackte Füße. Zwei Paar.
    reset(); snow(true); FILL = 0.35; const p = STEPS[20]; look(V(p[0] + 0.6, 0.9, p[2] + 0.7), V(p[0], 0, p[2]), 44);
  },
  spur_turm(u, D) {         // sie führten zum Turm
    reset(); snow(true); const k = ease(u / (D + 1)); look(V(3, lerp(1.0, 1.6, k), 7.5), V(TP.x, lerp(1, 6, k), TP.z), 50);
  },
  turm_unten(u, D) {
    reset(); snow(true); const gp = TDOOR.clone().add(V(2.6, 0, 2.6)); gerdPose(gp, ryTo(gp, TDOOR), GF.worry); const k = ease(u / (D + 1)); look(gp.clone().add(V(lerp(3.8, 3.2, k), 2.0, lerp(4.2, 3.6, k))), TDOOR.clone().add(V(0, 3.2, 0)), 56);
  },
  gerd_cta(u, D) {          // Folg Mystery Lost
    reset(); snow(true); const gp = TDOOR.clone().add(V(2.6, 0, 2.6)); gerdPose(gp, ryTo(gp, TDOOR), GF.worry); faceCam(gerd, lerp(1.1, 0.9, ease(u / (D + 1))), 0.45, 0.04, 40, -0.03);
  },
  turm_fenster(u, D) {
    reset(); snow(true); const k = ease(u / (D + 1)); look(TDOOR.clone().add(V(4.5, 1.2, 4.5)), TWIN.position, lerp(34, 22, k));
  },
  spur_ende(u, D) {         // und dort hörten sie einfach auf
    reset(); snow(true); FILL = 0.3; const e = STEPS[STEPS.length - 1]; look(V(e[0] + 1.6, 1.3, e[2] + 1.6), V(e[0] - 0.4, 0.3, e[2] - 0.4), 46);
  },
  turm_treppe(u, D) {
    reset(); room(); gerdPose(RGP, 0.2, GF.worry); const k = ease(u / (D + 1)); look(V(RM.x - 1.5, 2.0, RM.z - lerp(1.6, 1.2, k)), V(RM.x + 0.3, 1.2, RM.z + 1.5), 54);
  },
  frau_fenster(u, D) {      // oben am Fenster stand eine Frau
    reset(); room(); frauPose(0); const k = ease(u / (D + 1)); look(V(RM.x - lerp(1.4, 1.1, k), 1.6, RM.z - 1.2), V(RM.x, 1.5, WINZ), 46);
  },
  frau_nah(u, D) {          // weißes Kleid, weißer Schleier
    reset(); room(); frauPose(0); const h = headW(FRAU); const k = ease(u / (D + 1)); look(h.clone().add(V(lerp(-0.8, -0.6, k), -0.3, -1.0)), h.clone().add(V(0, -0.3, 0)), 40);
  },
  stadt(u, D) {             // sie sah hinunter auf die Stadt (Handabdrücke auf der Scheibe)
    reset(); room(); frauPose(0); const h = headW(FRAU); look(h.clone().add(V(0.35, 0.15, -0.6)), V(RM.x + 12, GY + 4, 118), 50);
  },
  lichter_aus(u, D) {       // und sie zählte jedes Licht, das ausging
    reset(); const k = ease(u / (D + 1)); look(V(RM.x, 1.9, WINZ + 0.3), V(RM.x + lerp(-10, 10, k), GY, 120), 54);
  },
  frau_stimme(u, D) {
    reset(); room(); frauPose(0); const h = headW(FRAU); look(h.clone().add(V(0.55, 0.05, -0.95)), h.clone().add(V(0, -0.1, 0)), 40);
  },
  tuer_zu(u, D) {
    reset(); room(); gerdPose(V(RM.x + 0.3, 0, RM.z - 1.6), Math.PI, GF.fear); const k = ease(u / (D + 1)); look(V(RM.x - 0.9, 1.75, RM.z + lerp(0.3, 0.0, k)), V(RM.x + 0.1, 1.2, RM.z - 2.9), 52);
  },
  frau_dreht(u, D) {        // die Frau drehte sich langsam um
    reset(); room(); frauPose(ease((TT - mark('dreht')) / 3) * 1.0); const k = ease(u / (D + 1)); look(V(RM.x + 0.9, 1.6, RM.z - 1.3), V(RM.x - 0.1, 1.45, WINZ - 0.75), lerp(40, 34, k));
  },
  schleier(u, D) {
    reset(); room(); frauPose(1); const h = headW(FRAU); const k = ease(u / (D + 1)); look(h.clone().add(V(0.12, -0.04, -lerp(1.3, 0.95, k))), h.clone().add(V(0, -0.06, 0)), 38);
  },
  gerd_angst(u, D) {        // und diese Dunkelheit sah ihn an
    reset(); room(); gerdPose(RGP, 0.2, GF.fear); faceCam(gerd, lerp(0.95, 0.75, ease(u / (D + 1))), 0.2, 0.03, 40, -0.03);
  },
  frau_zeigt(u, D) {        // die Frau hob die Hand und zeigte auf die Stadt
    reset(); room(); frauPose(0, ease((TT - mark('zeigt')) / 1.4)); gerdPose(RGP, 0.2, GF.fear, false); const k = ease(u / (D + 1)); look(V(RM.x + 1.3, 1.7, RM.z - lerp(0.9, 0.6, k)), V(RM.x - 0.2, 1.5, WINZ), 48);
  },
  fenster_licht(u, D) {
    reset(); const k = ease(u / (D + 1)); look(V(RM.x, 1.9, WINZ + 0.3), V(GERDH.x, GY + 4.5, GERDH.z), lerp(22, 11, k));
  },
  gerd_erkennt(u, D) {      // Gerd kannte dieses Fenster. Es war sein eigenes.
    reset(); room(); gerdPose(V(RM.x + 0.5, 0, WINZ - 1.3), 0, GF.fear, false); faceCam(gerd, lerp(0.9, 0.75, ease(u / (D + 1))), 0.3, 0.03, 40, -0.03);
  },
  frau_wartet(u, D) {
    reset(); look(V(RM.x, 1.9, WINZ + 0.3), V(GERDH.x, GY + 4.4, GERDH.z), lerp(7.5, 6, ease(u / (D + 1))));
  },
  licht_aus(u, D) {
    reset(); look(V(RM.x, 1.9, WINZ + 0.3), V(GERDH.x, GY + 4.4, GERDH.z), 6.5);
  },
  treppe_unten(u, D) {
    reset(); room(); DOORM.visible = false; SHKIDS.forEach((p, i) => { resetP(p); p.root.visible = true; const k = ease(u / (D + 2)); p.root.position.set(RM.x - 0.3 + i * 0.6, 0, RM.z - lerp(3.6, 2.0, k)); p.root.rotation.set(0, 0, 0); walkPose(p, TT * 6 + i * 1.5, 0.35); }); look(V(RM.x + 0.2, 0.55, RM.z + 1.4), V(RM.x, 0.35, RM.z - 2.4), 48);
  },
  gerd_ende(u, D) {         // „Bist du der Nächste?“
    reset(); room(); gerdPose(V(RM.x + 0.5, 0, WINZ - 1.3), Math.PI, GF.fear, false); faceCam(gerd, lerp(0.9, 0.7, ease(u / (D + 1))), -0.25, 0.03, 40, -0.03);
  },
  ende(u, D) {              // Würdest du jetzt nach Hause gehen?
    reset(); room(); gerdPose(V(RM.x + 0.5, 0, WINZ - 1.3), Math.PI, GF.fear, false); frauPose(1); FRAU.root.position.set(RM.x - 0.5, 0, WINZ - 0.6); const k = ease(u / (D + 2)); look(V(RM.x + lerp(1.6, 1.3, k), 1.9, RM.z - lerp(1.6, 1.2, k)), V(RM.x, 1.3, WINZ - 0.8), 50);
  },
};

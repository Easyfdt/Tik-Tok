// KEIN EINZIGER LAUT – Kirche von Bruchgrund (Folge 5+).
// Kirchenschiff lokal: x -5 … 5, z 0 (Eingang) … -18 (Altar), Höhe 8 (Spitzgewölbe).
// Bodengitter (Ende von Miras Leiter) bei x -3.6, z -4. Turmtreppe hinten links bei x -3.8, z 0.8 (Turmraum).
// Glockenstube als eigener Raum lokal bei (0, 0, 30): 4.4 x 4.4 m, offene Bögen, Blick auf die Stadt.
// Alle Lichter konstant (kein Flackern). Steuerung: shot.kirche = { mond, kerzen, tor, glocke, fill, stube }
import * as THREE from 'three';
import { canvasTex, noise, rnd, reseed, softTex } from './tex.js';

export function buildKirche(parent, at = [80, 0, 0]) {
  reseed(9700);
  const G = new THREE.Group(); G.position.set(...at); parent.add(G);
  const std = o => new THREE.MeshStandardMaterial(o);
  const mesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1], par = G) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; };
  const box = (w, h, d, mat, pos, rot = [0, 0, 0], par) => mesh(new THREE.BoxGeometry(w, h, d), mat, pos, rot, [1, 1, 1], par);
  // ---------- Texturen ----------
  const stoneT = (rx, ry, dark) => canvasTex(512, 512, (g, w, h) => { g.fillStyle = dark ? '#2e2c2a' : '#4a4640'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) for (let x = (y / 64) % 2 ? -64 : 0; x < w; x += 128) { const r = (dark ? 64 : 98) + rnd() * 30 | 0; g.fillStyle = `rgb(${r},${r * 0.96 | 0},${r * 0.9 | 0})`; g.fillRect(x + 3, y + 3, 122, 58); }
    for (let i = 0; i < 12; i++) { const x = rnd() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(20,22,18,0)'); gr.addColorStop(1, 'rgba(20,22,18,0.6)'); g.fillStyle = gr; g.fillRect(x, rnd() * h * 0.4, 20 + rnd() * 50, h); }
    for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(15,15,14,0.6)'; g.lineWidth = 2; g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd() - 0.5) * 60; y += rnd() * 40; g.lineTo(x, y); } g.stroke(); } // Risse
  }, [rx, ry]);
  const floorT = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 20, '#3a3632'); g.strokeStyle = 'rgba(12,12,10,0.7)'; g.lineWidth = 3; for (let i = 0; i <= w; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } for (let i = 0; i < 20; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 2, x, y, 30 + rnd() * 60); gr.addColorStop(0, 'rgba(10,10,8,0.5)'); gr.addColorStop(1, 'rgba(10,10,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, [5, 9]);
  const woodT = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, 18, '#4a321e'); g.strokeStyle = 'rgba(25,14,6,0.55)'; for (let i = 0; i < 34; i++) { g.lineWidth = 1 + rnd() * 2; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 16, w * 0.6, y + (rnd() - 0.5) * 16, w, y); g.stroke(); } });
  const glassT = (seed) => canvasTex(256, 512, (g, w, h) => { reseed(seed); const cols = ['#7a1a1a', '#1a3a7a', '#a07a1a', '#1a5a3a', '#5a1a6a', '#2a5a8a'];
    for (let y = 0; y < h; y += 40) for (let x = 0; x < w; x += 40) { g.fillStyle = cols[(rnd() * cols.length) | 0]; g.beginPath(); g.moveTo(x + rnd() * 10, y); g.lineTo(x + 40, y + rnd() * 10); g.lineTo(x + 40 - rnd() * 10, y + 40); g.lineTo(x, y + 40 - rnd() * 10); g.closePath(); g.fill(); }
    g.strokeStyle = '#0a0a0a'; g.lineWidth = 5; for (let y = 0; y < h; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 6); g.stroke(); } for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 4, h); g.stroke(); }
    // Figur mit Heiligenschein
    g.fillStyle = 'rgba(220,200,140,0.85)'; g.beginPath(); g.arc(w / 2, h * 0.3, 34, 0, 7); g.fill(); g.fillStyle = 'rgba(40,30,30,0.9)'; g.beginPath(); g.arc(w / 2, h * 0.3, 20, 0, 7); g.fill(); g.fillRect(w / 2 - 26, h * 0.34, 52, h * 0.4);
    for (let i = 0; i < 9; i++) { g.fillStyle = '#050505'; g.beginPath(); const x = rnd() * w, y = rnd() * h; g.moveTo(x, y); g.lineTo(x + 20 + rnd() * 30, y + rnd() * 20); g.lineTo(x + rnd() * 20, y + 25 + rnd() * 30); g.fill(); } // zerbrochene Stellen
  });
  const M = { stone: std({ map: stoneT(3, 2, false), roughness: 0.92 }), stoneD: std({ map: stoneT(2, 2, true), roughness: 0.95, side: THREE.DoubleSide }), floor: std({ map: floorT, roughness: 0.88 }), wood: std({ map: woodT, roughness: 0.8 }),
    iron: std({ color: 0x26262a, roughness: 0.55, metalness: 0.65 }), rust: std({ color: 0x5a3020, roughness: 0.85, metalness: 0.35 }), black: std({ color: 0x030303, roughness: 1 }), cloth: std({ color: 0x6a1a1a, roughness: 1 }), wax: std({ color: 0xe8dcc0, roughness: 0.6 }),
    bronze: std({ color: 0x6a4a22, roughness: 0.55, metalness: 0.6, envMapIntensity: 0 }), rope: std({ color: 0x8a7450, roughness: 1 }), paper: std({ color: 0xd8d0bc, roughness: 1 }) };

  // ---------- Kirchenschiff ----------
  const L = 18, Wd = 10, WH = 5.0;
  mesh(new THREE.PlaneGeometry(Wd, L), M.floor, [0, 0, -L / 2], [-Math.PI / 2, 0, 0]);
  // Seitenwände mit Fensteröffnungen (Pfeiler + Brüstung + Sturz)
  const winZ = [-3.0, -7.5, -12.0], winW = 1.4, winY0 = 1.8, winY1 = 4.4;
  for (const s of [-1, 1]) {
    let z0 = 0; for (const wz of winZ) { const a = wz + winW / 2; box(0.5, WH, z0 - a, M.stone, [s * 5.25, WH / 2, (z0 + a) / 2]); box(0.5, winY0, winW, M.stone, [s * 5.25, winY0 / 2, wz]); box(0.5, WH - winY1, winW, M.stone, [s * 5.25, (WH + winY1) / 2, wz]); z0 = wz - winW / 2; }
    box(0.5, WH, z0 + L, M.stone, [s * 5.25, WH / 2, (z0 - L) / 2]);
  }
  // Stirnwände (Eingang mit Tor, Altarwand mit Rundfenster)
  box(3.8, WH + 3, 0.5, M.stone, [-3.1, (WH + 3) / 2, 0.25]); box(3.8, WH + 3, 0.5, M.stone, [3.1, (WH + 3) / 2, 0.25]); box(2.4, WH + 3 - 3.2, 0.5, M.stone, [0, 3.2 + (WH + 3 - 3.2) / 2, 0.25]);
  box(Wd + 1, WH + 3, 0.5, M.stone, [0, (WH + 3) / 2, -L - 0.25]);
  // Tor (zwei Flügel, schwenkbar)
  const torL = new THREE.Group(); torL.position.set(-1.2, 0, 0.3); G.add(torL); box(1.2, 3.2, 0.1, M.wood, [0.6, 1.6, 0], [0, 0, 0], torL);
  const torR = new THREE.Group(); torR.position.set(1.2, 0, 0.3); G.add(torR); box(1.2, 3.2, 0.1, M.wood, [-0.6, 1.6, 0], [0, 0, 0], torR);
  for (const t of [torL, torR]) for (const y of [0.6, 2.6]) box(1.15, 0.08, 0.04, M.iron, [t === torL ? 0.6 : -0.6, y, 0.07], [0, 0, 0], t);
  const torOut = mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshBasicMaterial({ color: 0x1a2230 }), [0, 1.6, 0.6], [0, Math.PI, 0]); torOut.castShadow = false;
  // Spitzgewölbe: zwei geneigte Flächen + Rippen
  const roofH = 3.0, half = Wd / 2, slope = Math.hypot(half, roofH), ang = Math.atan2(roofH, half);
  for (const s of [-1, 1]) { const rg = new THREE.PlaneGeometry(slope, L); rg.rotateX(-Math.PI / 2); const r = mesh(rg, M.stoneD, [s * half / 2, WH + roofH / 2, -L / 2]); r.rotation.z = -s * ang; }
  for (let z = -1.5; z > -L; z -= 3.0) for (const s of [-1, 1]) { const rb = box(slope, 0.22, 0.25, M.stone, [s * half / 2, WH + roofH / 2 - 0.12, z]); rb.rotation.z = -s * ang; }
  // Säulen
  for (let z = -1.5; z > -L; z -= 3.0) for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.28, 0.32, WH, 14), M.stone, [s * 3.6, WH / 2, z]); box(0.8, 0.25, 0.8, M.stone, [s * 3.6, WH - 0.12, z]); box(0.8, 0.2, 0.8, M.stone, [s * 3.6, 0.1, z]); }
  // Kirchenbänke (einige umgestürzt)
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) {
    const z = -3.2 - i * 1.6, fallen = rnd() < 0.18, pew = new THREE.Group(); pew.position.set(s * 1.75, 0, z); G.add(pew);
    box(2.6, 0.06, 0.45, M.wood, [0, 0.45, 0], [0, 0, 0], pew); box(2.6, 0.5, 0.06, M.wood, [0, 0.75, 0.22], [0.1, 0, 0], pew); for (const x of [-1.25, 1.25]) box(0.06, 0.95, 0.5, M.wood, [x, 0.47, 0.02], [0, 0, 0], pew);
    if (fallen) { pew.rotation.set(-1.45, (rnd() - 0.5) * 0.5, 0); pew.position.y = 0.25; } else pew.rotation.y = (rnd() - 0.5) * 0.08;
  }
  // Altar, Stufen, Kerzen, Kreuz (schlicht)
  box(6, 0.2, 2.6, M.stone, [0, 0.1, -16.4]); box(6, 0.2, 1.8, M.stone, [0, 0.3, -16.8]);
  box(2.4, 1.0, 0.9, M.stone, [0, 0.9, -17.0]); box(2.6, 0.05, 1.0, M.cloth, [0, 1.42, -17.0]);
  const flames = []; const candleL = new THREE.PointLight(0xffb060, 0, 9, 1.4); candleL.position.set(0, 2.0, -16.6); candleL.castShadow = true; candleL.shadow.mapSize.set(512, 512); G.add(candleL);
  for (const [x, hh] of [[-0.9, 0.35], [-0.6, 0.25], [0.6, 0.3], [0.9, 0.4], [-0.3, 0.18]]) { mesh(new THREE.CylinderGeometry(0.035, 0.04, hh, 10), M.wax, [x, 1.45 + hh / 2, -17.0]); const f = mesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc070 }), [x, 1.45 + hh + 0.03, -17.0], [0, 0, 0], [1, 1.8, 1]); f.castShadow = false; flames.push(f); }
  box(0.12, 2.2, 0.12, M.wood, [0, 3.4, -17.9]); box(1.1, 0.12, 0.12, M.wood, [0, 3.9, -17.9]);
  // Rundfenster über dem Altar
  const rose = mesh(new THREE.CircleGeometry(1.2, 32), new THREE.MeshBasicMaterial({ map: glassT(31), color: 0x000000 }), [0, 5.6, -17.99], [0, 0, 0]); rose.castShadow = false; rose.receiveShadow = false;
  // Buntglasfenster (leuchtend, Farbe je nach Mond)
  const wins = []; for (const s of [-1, 1]) winZ.forEach((wz, i) => { const m = mesh(new THREE.PlaneGeometry(winW, winY1 - winY0), new THREE.MeshBasicMaterial({ map: glassT(40 + i + (s > 0 ? 10 : 0)), color: 0x000000, side: THREE.DoubleSide }), [s * 5.1, (winY0 + winY1) / 2, wz], [0, Math.PI / 2, 0]); m.castShadow = false; m.receiveShadow = false; wins.push(m); });
  // Mondlicht durch die linken Fenster (farbige Lichtkegel, konstant)
  const moon = []; winZ.forEach((wz, i) => { const sp = new THREE.SpotLight(i === 1 ? 0x9a7aff : 0x8aa0ff, 0, 14, 0.42, 0.8, 1.1); sp.position.set(-7.5, 6.2, wz + 0.5); sp.target.position.set(-0.5, 0, wz - 0.8); sp.castShadow = i === 1; if (sp.castShadow) sp.shadow.mapSize.set(1024, 1024); G.add(sp, sp.target); moon.push(sp); });
  const beamM = new THREE.MeshBasicMaterial({ map: canvasTex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const gx = g.createLinearGradient(0, 0, w, 0); gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, w, h); }), color: 0x9aa8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beams = []; winZ.forEach(wz => { const b = mesh(new THREE.PlaneGeometry(1.3, 5.6), beamM.clone(), [-3.2, 2.6, wz - 0.4], [0, Math.PI / 2, -0.95]); b.castShadow = false; b.receiveShadow = false; beams.push(b); });
  // Bodengitter (Leiter aus dem Kanal) + Schacht darunter
  const GX = -2.0, GZ = -1.6;
  mesh(new THREE.PlaneGeometry(1.2, 1.2), M.black, [GX, -0.02, GZ], [-Math.PI / 2, 0, 0]).castShadow = false;
  const grate = new THREE.Group(); grate.position.set(GX - 0.6, 0.02, GZ); G.add(grate); // Scharnier links
  for (let k = 0; k < 7; k++) box(0.04, 0.04, 1.2, M.iron, [0.06 + k * 0.18, 0, 0], [0, 0, 0], grate); for (const z of [-0.55, 0, 0.55]) box(1.2, 0.04, 0.04, M.iron, [0.6, 0, z], [0, 0, 0], grate);
  for (let i = 0; i < 4; i++) box(0.5, 0.035, 0.035, M.iron, [GX, -0.3 - i * 0.3, GZ - 0.5]); // Leitersprossen sichtbar im Schacht
  // Turmtür hinten links + Wendeltreppen-Ansatz
  box(1.0, 2.2, 0.08, M.wood, [-4.3, 1.1, -0.35], [0, 0.9, 0]); const stairs = new THREE.Group(); stairs.position.set(-4.2, 0, -1.2); G.add(stairs);
  for (let i = 0; i < 6; i++) { const st = box(0.9, 0.06, 0.35, M.stone, [0.45 * Math.cos(i * 0.5), 0.2 + i * 0.22, 0.45 * Math.sin(i * 0.5)], [0, -i * 0.5, 0], stairs); }
  // Schutt, Gesangbücher, Spinnweben, Pfützen
  for (let i = 0; i < 70; i++) box(0.2 + rnd() * 0.3, 0.08 + rnd() * 0.1, 0.15 + rnd() * 0.2, M.stone, [(rnd() - 0.5) * 9, 0.05, -rnd() * 17.5], [rnd() * 3, rnd() * 3, rnd() * 3]);
  for (let i = 0; i < 14; i++) box(0.14, 0.03, 0.2, M.paper, [(rnd() - 0.5) * 6, 0.02, -2 - rnd() * 13], [0, rnd() * 3, 0]);
  const torSpot = new THREE.SpotLight(0x9aaee0, 0, 16, 0.5, 0.7, 1.1); torSpot.position.set(0.6, 3.2, 6.5); torSpot.target.position.set(-0.4, 0, -5); torSpot.castShadow = true; torSpot.shadow.mapSize.set(1024, 1024); G.add(torSpot, torSpot.target);
  const hole = mesh(new THREE.CircleGeometry(0.9, 18), M.black, [2.6, 7.4, -9.0], [Math.PI / 2, 0, 0]); hole.castShadow = false; // Loch im Gewölbe
  const fill = new THREE.HemisphereLight(0x8090c0, 0x2a2420, 0); G.add(fill);

  // ---------- Glockenstube (lokal 0, 0, 30) ----------
  const T = new THREE.Group(); T.position.set(0, 0, 30); G.add(T); const S = 4.4, TH = 3.6;
  mesh(new THREE.PlaneGeometry(S, S), M.wood, [0, 0, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], T);
  for (const [x, z, ry] of [[0, -S / 2, 0], [0, S / 2, Math.PI], [-S / 2, 0, Math.PI / 2], [S / 2, 0, -Math.PI / 2]]) { // je Seite: zwei Pfeiler + Brüstung + Bogen-Sturz, Mitte offen
    const side = new THREE.Group(); side.position.set(x, 0, z); side.rotation.y = ry; T.add(side);
    box(1.1, TH, 0.4, M.stone, [-1.65, TH / 2, 0], [0, 0, 0], side); box(1.1, TH, 0.4, M.stone, [1.65, TH / 2, 0], [0, 0, 0], side); box(2.2, 0.9, 0.4, M.stone, [0, 0.45, 0], [0, 0, 0], side); box(2.2, 0.7, 0.4, M.stone, [0, TH - 0.35, 0], [0, 0, 0], side);
  }
  mesh(new THREE.ConeGeometry(3.6, 3.2, 4, 1, true), M.stoneD, [0, TH + 1.6, 0], [0, Math.PI / 4, 0], [1, 1, 1], T); // Turmhelm innen
  box(S, 0.3, 0.3, M.wood, [0, TH - 0.6, 0], [0, 0, 0], T); // Glockenbalken
  const bell = new THREE.Group(); bell.position.set(0, TH - 0.75, 0); bell.scale.setScalar(0.62); T.add(bell);
  const bp = []; for (let i = 0; i <= 12; i++) { const t = i / 12; bp.push(new THREE.Vector2(0.18 + 0.62 * Math.pow(t, 1.6) + (t > 0.9 ? 0.06 : 0), -t * 1.25)); }
  mesh(new THREE.LatheGeometry(bp, 32), std({ color: 0x5a4220, roughness: 0.75, metalness: 0.25, envMapIntensity: 0 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], bell);
  mesh(new THREE.SphereGeometry(0.12, 12, 10), M.iron, [0, -1.05, 0], [0, 0, 0], [1, 1, 1], bell); // Klöppel
  mesh(new THREE.CircleGeometry(0.84, 32), M.black, [0, -1.22, 0], [Math.PI / 2, 0, 0], [1, 1, 1], bell).castShadow = false; // dunkles Glockeninneres
  const ropeM = mesh(new THREE.CylinderGeometry(0.02, 0.02, TH - 0.9, 8), M.rope, [0.55, (TH - 0.9) / 2, 0.2], [0, 0, 0], [1, 1, 1], T);
  // Bodenluke der Treppe, Taubenfedern, Zeichnungen von Mira (Stadtplan)
  box(0.9, 0.04, 0.9, M.wood, [-1.4, 0.02, 1.4], [0, 0, 0], T);
  const mapT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#d8d0bc'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a2420'; g.lineWidth = 4; g.font = 'bold 30px "DejaVu Sans"'; g.fillStyle = '#2a2420';
    g.strokeRect(60, 60, 120, 90); g.fillText('KIRCHE', 62, 180); g.beginPath(); g.moveTo(180, 110); g.lineTo(420, 110); g.lineTo(420, 380); g.stroke(); g.strokeRect(330, 380, 150, 70); g.fillText('BAHNHOF', 326, 480);
    for (let x = 340; x < 470; x += 30) { g.beginPath(); g.moveTo(x, 395); g.lineTo(x, 435); g.stroke(); } g.fillStyle = '#8a1a14'; g.font = 'bold 40px "DejaVu Sans"'; g.fillText('ZUG!', 360, 340);
    g.beginPath(); g.arc(240, 300, 26, 0, 7); g.fill(); g.beginPath(); g.arc(120, 380, 26, 0, 7); g.fill(); g.font = 'bold 22px "DejaVu Sans"'; g.fillText('ER', 222, 345); g.fillText('ER', 102, 425); });
  const mapM = mesh(new THREE.PlaneGeometry(0.9, 0.9), std({ map: mapT, color: 0x9a9488, roughness: 1 }), [1.2, 0.03, -0.6], [-Math.PI / 2, 0, 0.3], [1, 1, 1], T); mapM.castShadow = false;
  // Stadt-Silhouette hinter den Bögen (gemalter Hintergrund, Ruinen + Bahnhof + Mond)
  const city = canvasTex(2048, 512, (g, w, h) => { const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#1a2640'); sky.addColorStop(0.7, '#4a5a80'); sky.addColorStop(1, '#6a7090'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(230,235,245,0.9)'; g.beginPath(); g.arc(w * 0.72, h * 0.1, 12, 0, 7); g.fill();
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.5})`; g.fillRect(rnd() * w, rnd() * h * 0.5, 2, 2); }
    g.fillStyle = '#080a10'; let x = 0; while (x < w) { const bw = 40 + rnd() * 120, bh = 60 + rnd() * 200; g.fillRect(x, h - bh, bw, bh); if (rnd() < 0.4) { g.beginPath(); g.moveTo(x, h - bh); g.lineTo(x + bw * 0.3, h - bh - 30 - rnd() * 40); g.lineTo(x + bw * 0.6, h - bh); g.fill(); } x += bw - 4; }
    g.fillRect(w * 0.15, h - 240, 180, 240); g.beginPath(); g.moveTo(w * 0.15, h - 240); g.lineTo(w * 0.15 + 90, h - 300); g.lineTo(w * 0.15 + 180, h - 240); g.fill(); // Bahnhofshalle
    g.fillStyle = 'rgba(255,190,110,0.6)'; g.fillRect(w * 0.15 + 70, h - 180, 30, 40); });
  const backdrop = mesh(new THREE.CylinderGeometry(40, 40, 18, 48, 1, true), new THREE.MeshBasicMaterial({ map: city, side: THREE.BackSide, fog: false }), [0, 2, 0], [0, 0, 0], [1, 1, 1], T); backdrop.castShadow = false; backdrop.receiveShadow = false;
  const moonT = new THREE.DirectionalLight(0xa8b8e0, 0); moonT.position.set(30, 18, -10); moonT.target = T; moonT.castShadow = true; moonT.shadow.mapSize.set(1024, 1024); moonT.shadow.camera.left = moonT.shadow.camera.bottom = -4; moonT.shadow.camera.right = moonT.shadow.camera.top = 4; T.add(moonT);
  const fillT = new THREE.HemisphereLight(0x7a88b0, 0x201a14, 0); T.add(fillT);
  const lampT = new THREE.PointLight(0xffb060, 0, 6, 1.5); lampT.position.set(1.85, 0.9, 1.6); T.add(lampT); const lampG = new THREE.Group(); lampG.position.set(1.85, 0, 1.75); T.add(lampG); box(0.14, 0.2, 0.14, M.iron, [0, 0.1, 0], [0, 0.3, 0], lampG);
  const lampF = mesh(new THREE.SphereGeometry(0.04, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc070 }), [0, 0.14, 0], [0, 0, 0], [1, 1.4, 1], lampG); lampF.castShadow = false;

  // ---------- Kirchendach + Nachbardach vor dem +x-Bogen der Glockenstube (Folge 6: Flucht übers Dach) ----------
  const tileT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#2a1a16'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) for (let x = (y / 32) % 2 ? -24 : 0; x < w; x += 48) { const r = 70 + rnd() * 40 | 0; g.fillStyle = `rgb(${r},${r * 0.55 | 0},${r * 0.45 | 0})`; g.fillRect(x + 2, y + 2, 44, 28); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + 2, y + 24, 44, 6); }
    for (let i = 0; i < 9; i++) { g.fillStyle = '#0a0808'; g.fillRect(rnd() * w, rnd() * h, 48, 32); } // fehlende Ziegel
  }, [3, 4]);
  const tileM = std({ map: tileT, color: 0x9a8a80, roughness: 0.95 });
  const R = new THREE.Group(); R.position.set(0, 0, 30); G.add(R); const dx = 8.6, dy = -3.2, len = Math.hypot(dx, dy), rAng = Math.atan2(-dy, dx);
  const roof = mesh(new THREE.BoxGeometry(len, 0.12, 7), tileM, [2.3 + dx / 2, -0.35 + dy / 2, 0], [0, 0, -rAng], [1, 1, 1], R);
  box(len, 0.2, 0.2, M.stoneD, [2.3 + dx / 2, -0.2 + dy / 2, 0], [0, 0, -rAng], R); // First/Grat-Leiste
  box(0.5, 0.25, 7.2, M.stone, [11.1, -3.65, 0], [0, 0, 0], R); // Traufe/Rinne
  box(7, 0.3, 9, M.stoneD, [14.8, -4.1, 0], [0, 0, 0], R); // Flachdach Nachbarhaus
  box(7, 0.8, 0.3, M.stone, [14.8, -3.55, 4.4], [0, 0, 0], R); box(7, 0.8, 0.3, M.stone, [14.8, -3.55, -4.4], [0, 0, 0], R);
  box(0.9, 1.6, 0.9, M.stoneD, [16.5, -3.15, -2.2], [0, 0.2, 0], R); // Schornstein
  const hatchR = box(1.0, 0.08, 1.0, M.wood, [15.5, -3.92, 1.8], [0, 0, 0], R); // Dachluke Nachbarhaus
  mesh(new THREE.PlaneGeometry(1.0, 1.0), M.black, [15.5, -3.945, 1.8], [-Math.PI / 2, 0, 0], [1, 1, 1], R).castShadow = false;
  box(9, 7, 0.4, M.stone, [6.6, -7.3, 3.6], [0, 0, 0], R); box(9, 7, 0.4, M.stone, [6.6, -7.3, -3.6], [0, 0, 0], R); // Kirchenwand unter dem Dach
  const ground = mesh(new THREE.PlaneGeometry(80, 80), std({ color: 0x0a0c10, roughness: 1 }), [10, -12, 0], [-Math.PI / 2, 0, 0], [1, 1, 1], R); ground.castShadow = false;
  const roofL = new THREE.DirectionalLight(0xa8b8e0, 0); roofL.position.set(20, 14, 12); roofL.target = R; R.add(roofL);
  const roofF = new THREE.HemisphereLight(0x7a88b0, 0x201a14, 0); roofF.position.set(8, 0, 0); R.add(roofF);

  // ---------- Steuerung ----------
  const ramp = (v, lt, d = 0) => Array.isArray(v) ? (() => { const q = Math.min(1, Math.max(0, (lt - v[2]) / (v[3] - v[2]))); return v[0] + (v[1] - v[0]) * q * q * (3 - 2 * q); })() : (v ?? d);
  function update(t, lt, shot, cam) {
    const k = shot.kirche || {}, on = !!shot.kirche, st = on && !!k.stube;
    const mo = on && !st ? ramp(k.mond, lt, 1) : 0, kz = on && !st ? ramp(k.kerzen, lt, 1) : 0;
    moon.forEach(sp => sp.intensity = 42 * mo); beams.forEach(b => { b.material.opacity = 0.09 * mo; if (cam && cam.isCamera) { const d = b.getWorldPosition(new THREE.Vector3()).distanceTo(cam.position); b.material.opacity *= Math.min(1, Math.max(0, (d - 1.5) / 2)); } });
    wins.forEach(w => w.material.color.setScalar(0.12 + 0.75 * mo)); rose.material.color.setScalar(0.1 + 0.6 * mo);
    candleL.intensity = 8 * kz; flames.forEach((f, i) => { f.visible = kz > 0.05; f.scale.set(1, 1.8 + Math.sin(t * 3 + i * 2) * 0.08, 1); });
    fill.intensity = on && !st ? (k.fill ?? 0.7) : 0;
    const to = ramp(k.tor, lt, 0); torSpot.intensity = on && !st ? 60 * Math.min(1, to / 1.0) : 0; torOut.material.color.setRGB(0.1 + 0.2 * Math.min(1, to), 0.13 + 0.25 * Math.min(1, to), 0.19 + 0.33 * Math.min(1, to)); torL.rotation.y = -ramp(k.tor, lt, 0); torR.rotation.y = ramp(k.tor, lt, 0); grate.rotation.z = ramp(k.gitter, lt, 0);
    const gl = ramp(k.glocke, lt, 0); bell.rotation.z = Math.sin(t * 2.2) * 0.35 * gl; ropeM.position.y = (TH - 0.9) / 2 - Math.max(0, Math.sin(t * 2.2)) * 0.15 * gl;
    moonT.intensity = st ? 1.0 : 0; fillT.intensity = st ? (k.fill ?? 0.6) : 0; lampT.intensity = st ? 1.6 * ramp(k.lampe, lt, 1) : 0; lampF.visible = st && ramp(k.lampe, lt, 1) > 0.05; backdrop.visible = st; R.visible = st; roofL.intensity = st ? 1.2 * (k.dach ?? 0) : 0; roofF.intensity = st ? 0.5 * (k.dach ?? 0) : 0; hatchR.rotation.x = -ramp(k.luke, lt, 0);
  }
  return { G, update, at: new THREE.Vector3(...at) };
}

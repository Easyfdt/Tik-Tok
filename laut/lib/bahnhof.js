// KEIN EINZIGER LAUT – Bahnhof von Bruchgrund (Folge 7+).
// Lokales System: Bahnsteig-Oberkante y 0, Bahnsteig z +1.5 … -2.0, Gleis 1 Mitte z -3.45 (Schotter y -0.95),
// zweiter Bahnsteig z -5.0 … -8.0. Halle x -22 … 22, Bogendach bis y 9, Enden offen (Nachthimmel).
// Zug (Lok + 2 Wagen) auf Gleis 1, Lok-Front bei x 6 (Fahrtrichtung +x), Führerstand x 4 … 6 (innen begehbar, Tür bei x 4.4 … 5.2).
// Alle Lichter konstant (kein Flackern). Steuerung: shot.bahnhof = { mond, lampen, zug (Scheinwerfer/Pult), fahrt (x-Versatz), tuer, fill }
import * as THREE from 'three';
import { canvasTex, noise, rnd, reseed } from './tex.js';

export function buildBahnhof(parent, at = [160, 0, 0]) {
  reseed(9900);
  const G = new THREE.Group(); G.position.set(...at); parent.add(G);
  const std = o => new THREE.MeshStandardMaterial(o);
  const mesh = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1], par = G) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; };
  const box = (w, h, d, mat, pos, rot = [0, 0, 0], par) => mesh(new THREE.BoxGeometry(w, h, d), mat, pos, rot, [1, 1, 1], par);
  // ---------- Texturen ----------
  const platT = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 26, '#5a5650'); g.strokeStyle = 'rgba(20,20,18,0.55)'; g.lineWidth = 3;
    for (let x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(20,18,16,${0.15 + rnd() * 0.3})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 8 + rnd() * 40, 4 + rnd() * 20, rnd() * 3, 0, 7); g.fill(); } }, [6, 2]);
  const edgeT = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#c8b040'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = '#2a2a24'; g.fillRect(x, 0, 16, h); } }, [20, 1]);
  const ballT = canvasTex(256, 256, (g, w, h) => { noise(g, w, h, 70, '#4a4440'); for (let i = 0; i < 900; i++) { const r = 50 + rnd() * 70 | 0; g.fillStyle = `rgb(${r},${r * 0.95 | 0},${r * 0.9 | 0})`; g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 5, 3 + rnd() * 4); } }, [16, 2]);
  const brickT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#2a2420'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) for (let x = (y / 24) % 2 ? -26 : 0; x < w; x += 52) { const r = 90 + rnd() * 40 | 0; g.fillStyle = `rgb(${r},${r * 0.58 | 0},${r * 0.45 | 0})`; g.fillRect(x + 2, y + 2, 48, 20); }
    for (let i = 0; i < 10; i++) { const x = rnd() * w, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(16,16,14,0)'); gr.addColorStop(1, 'rgba(16,16,14,0.7)'); g.fillStyle = gr; g.fillRect(x, rnd() * h * 0.3, 20 + rnd() * 50, h); } }, [8, 2]);
  const lokT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#7a2a20'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8c070'; g.fillRect(0, h * 0.62, w, 14);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(60,40,30,${0.2 + rnd() * 0.4})`; g.fillRect(rnd() * w, rnd() * h, 10 + rnd() * 60, 4 + rnd() * 20); } // Rost
    g.strokeStyle = 'rgba(0,0,0,0.4)'; g.lineWidth = 2; for (let x = 40; x < w; x += 90) { g.strokeRect(x, 20, 60, 50); } });
  const wagT = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#2e4a5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8c0a0'; g.fillRect(0, h * 0.7, w, 10);
    for (let x = 20; x < w; x += 100) { g.fillStyle = '#0c1014'; g.fillRect(x, 40, 70, 70); g.fillStyle = 'rgba(120,140,160,0.25)'; g.fillRect(x + 4, 44, 30, 62); }
    for (let i = 0; i < 25; i++) { g.fillStyle = `rgba(40,30,24,${0.2 + rnd() * 0.4})`; g.fillRect(rnd() * w, rnd() * h, 10 + rnd() * 50, 4 + rnd() * 16); } });
  const signT = canvasTex(1024, 192, (g, w, h) => { g.fillStyle = '#1e3a6a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8e8e8'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
    g.fillStyle = '#f0f0f0'; g.font = 'bold 110px "DejaVu Sans"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BRUCHGRUND', w / 2, h / 2 + 4); });
  const skyT = canvasTex(1024, 512, (g, w, h) => { const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#141e34'); sky.addColorStop(0.75, '#3a4870'); sky.addColorStop(1, '#4a5478'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.5})`; g.fillRect(rnd() * w, rnd() * h * 0.5, 2, 2); }
    g.fillStyle = '#06080c'; let x = 0; while (x < w) { const bw = 30 + rnd() * 90, bh = 40 + rnd() * 140; g.fillRect(x, h - bh, bw, bh); x += bw - 3; } });
  const M = { plat: std({ map: platT, roughness: 0.9 }), edge: std({ map: edgeT, roughness: 0.8 }), ball: std({ map: ballT, roughness: 1 }), brick: std({ map: brickT, roughness: 0.92 }),
    iron: std({ color: 0x2a2c30, roughness: 0.6, metalness: 0.55 }), rail: std({ color: 0x6a6460, roughness: 0.45, metalness: 0.8 }), sleeper: std({ color: 0x3a2a1e, roughness: 1 }),
    lok: std({ map: lokT, roughness: 0.7, metalness: 0.2 }), lokD: std({ color: 0x3a1a14, roughness: 0.75, metalness: 0.2 }), wag: std({ map: wagT, roughness: 0.75, metalness: 0.15 }), wagD: std({ color: 0x3a5060, roughness: 0.8 }),
    black: std({ color: 0x030303, roughness: 1 }), glass: std({ color: 0x1a2430, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.55, envMapIntensity: 0, side: THREE.DoubleSide, depthWrite: false }),
    wood: std({ color: 0x5a4430, roughness: 0.9 }), sign: std({ map: signT, roughness: 0.7 }), panel: std({ color: 0x2a3a34, roughness: 0.6, metalness: 0.3 }) };
  M.glow = new THREE.MeshBasicMaterial({ color: 0xffc070 }); M.gauge = new THREE.MeshBasicMaterial({ color: 0x3a9a5a }); M.redL = new THREE.MeshBasicMaterial({ color: 0x8a2a20 });

  // ---------- Bahnsteige, Gleise ----------
  const L = 44;
  box(L, 1.0, 3.5, M.plat, [0, -0.5, -0.25]); box(L, 0.04, 0.3, M.edge, [0, 0.02, -1.85]).castShadow = false; // Bahnsteig 1 + Warnkante
  box(L, 1.0, 3.0, M.plat, [0, -0.5, -6.5]); box(L, 0.04, 0.3, M.edge, [0, 0.02, -5.15]).castShadow = false;
  box(L, 0.1, 3.2, M.ball, [0, -1.0, -3.55]).receiveShadow = true; // Schotterbett
  for (const z of [-2.75, -4.15]) box(L, 0.14, 0.09, M.rail, [0, -0.88, z]);
  for (let x = -L / 2 + 0.3; x < L / 2; x += 0.75) box(0.22, 0.08, 2.2, M.sleeper, [x, -0.93, -3.45]).castShadow = false;
  // Rückwand (Empfangsgebäude) mit Türbögen, Seitenpfeiler
  box(L, 6, 0.4, M.brick, [0, 2.0, 1.7]);
  for (let x = -16; x <= 16; x += 8) mesh(new THREE.PlaneGeometry(1.6, 2.6), M.black, [x, 1.3, 1.49], [0, 0, 0]).castShadow = false;
  box(L, 0.5, 0.6, M.iron, [0, 5.0, 1.4]);
  // Stahlbögen + Glasdach (einige Scheiben zerbrochen)
  const Wd = 11.5, cz = -3.6;
  for (let x = -20; x <= 20; x += 5) {
    const arch = new THREE.TorusGeometry(Wd / 2, 0.12, 6, 24, Math.PI); const a = mesh(arch, M.iron, [x, 5.0, cz], [0, Math.PI / 2, 0]); a.scale.set(1, 0.7, 1);
    for (const s of [-1, 1]) box(0.3, 5.0, 0.3, M.iron, [x, 2.5, cz + s * Wd / 2]);
  }
  const roofGlass = []; for (let x = -20; x < 20; x += 5) for (let i = 0; i < 8; i++) { if (rnd() < 0.22) continue; const a0 = (i + 0.5) / 8 * Math.PI, r = Wd / 2;
    const p = mesh(new THREE.PlaneGeometry(5, r * Math.PI / 8 * 0.98), M.glass, [x + 2.5, 5.0 + Math.sin(a0) * r * 0.7, cz + Math.cos(a0) * r], [Math.atan2(-Math.sin(a0), 0.7 * Math.cos(a0)), 0, 0]); p.material = M.glass; p.castShadow = false; roofGlass.push(p); }
  // Bänke, Lampen, Schild, Gepäckwagen, Schutt
  for (const x of [-12, -4, 9, 16]) { box(1.6, 0.08, 0.45, M.wood, [x, 0.45, 0.6]); box(1.6, 0.4, 0.06, M.wood, [x, 0.75, 0.82]); for (const s of [-0.7, 0.7]) box(0.06, 0.45, 0.4, M.iron, [x + s, 0.22, 0.6]); }
  const lamps = [], lampF = [];
  for (const x of [-15, -5, 5, 15]) { box(0.08, 3.8, 0.08, M.iron, [x, 3.1, -1.0]); box(0.4, 0.25, 0.4, M.iron, [x, 3.0, -1.0]);
    const f = mesh(new THREE.SphereGeometry(0.12, 10, 8), M.glow, [x, 2.82, -1.0]); f.castShadow = false; lampF.push(f);
    const pl = new THREE.PointLight(0xffb060, 0, 9, 1.6); pl.position.set(x, 2.6, -1.0); G.add(pl); lamps.push(pl); }
  for (const x of [-8, 10]) { const s = mesh(new THREE.PlaneGeometry(3.6, 0.68), M.sign, [x, 4.1, -1.0], [0, 0, 0]); s.castShadow = false; const s2 = s.clone(); s2.rotation.y = Math.PI; s2.position.z -= 0.02; G.add(s2); box(0.04, 0.6, 0.04, M.iron, [x - 1.5, 4.7, -1.0]); box(0.04, 0.6, 0.04, M.iron, [x + 1.5, 4.7, -1.0]); }
  const cart = new THREE.Group(); cart.position.set(-9, 0, 0.0); G.add(cart); box(1.4, 0.1, 0.8, M.wood, [0, 0.55, 0], [0, 0, 0], cart); for (const [x, z] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]]) mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 12), M.iron, [x, 0.15, z], [Math.PI / 2, 0, 0], [1, 1, 1], cart);
  box(0.5, 0.4, 0.4, M.wood, [-0.2, 0.8, 0], [0, 0.3, 0], cart); box(0.4, 0.3, 0.35, M.wood, [0.35, 0.75, 0.1], [0, -0.2, 0], cart);
  for (let i = 0; i < 14; i++) box(0.2 + rnd() * 0.5, 0.1 + rnd() * 0.25, 0.2 + rnd() * 0.5, rnd() < 0.5 ? M.brick : M.plat, [-20 + rnd() * 40, 0.1, -6.5 + (rnd() - 0.5) * 2], [0, rnd() * 3, 0]);
  // Nachthimmel an beiden Hallenenden + über dem Dach
  for (const s of [-1]) { const sk = mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshBasicMaterial({ map: skyT, fog: false }), [s * 40, 6, -3.5], [0, -s * Math.PI / 2, 0]); sk.castShadow = sk.receiveShadow = false; }
  const top = mesh(new THREE.PlaneGeometry(120, 60), new THREE.MeshBasicMaterial({ color: 0x141e34, fog: false }), [0, 20, -3.5], [Math.PI / 2, 0, 0]); top.castShadow = top.receiveShadow = false;
  const ground = mesh(new THREE.PlaneGeometry(120, 40), std({ color: 0x0c0e12, roughness: 1 }), [0, -1.05, -3.5], [-Math.PI / 2, 0, 0]); ground.castShadow = false;

  // ---------- Zug ----------
  const Z = new THREE.Group(); Z.position.set(0, 0, -3.45); G.add(Z); const wheels = [];
  const wheelSet = (x0, x1, par) => { for (let x = x0; x <= x1 + 0.01; x += (x1 - x0) / 3) for (const s of [-1, 1]) { const w = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 16), M.iron, [x, -0.45, s * 0.7], [Math.PI / 2, 0, 0], [1, 1, 1], par); wheels.push(w); } };
  // Lok: Vorbau x 0 … 4 (niedriger), Führerstand x 4 … 6
  box(4.0, 2.2, 2.3, M.lok, [2.0, 0.85, 0], [0, 0, 0], Z); box(4.2, 0.25, 2.5, M.lokD, [2.0, 2.0, 0], [0, 0, 0], Z);
  box(6.4, 0.3, 2.7, M.lokD, [3.0, -0.25, 0], [0, 0, 0], Z); wheelSet(0.6, 5.4, Z);
  box(0.5, 0.6, 0.5, M.lokD, [1.2, 2.4, 0], [0, 0, 0], Z); // Schornstein
  const cab = new THREE.Group(); cab.position.set(5.0, 0, 0); Z.add(cab); const CW = 2.6;
  box(2.0, 0.12, CW, M.lokD, [0, 0.14, 0], [0, 0, 0], cab); // Boden innen (y ~0.2)
  box(2.2, 0.15, CW + 0.1, M.lokD, [0, 3.0, 0], [0, 0, 0], cab); // Dach
  box(0.12, 2.85, CW, M.lok, [-1.0, 1.55, 0], [0, 0, 0], cab); // Rückwand zum Vorbau
  // Front mit zwei Fenstern
  box(0.12, 1.2, CW, M.lok, [1.0, 0.75, 0], [0, 0, 0], cab); box(0.12, 0.5, CW, M.lok, [1.0, 2.7, 0], [0, 0, 0], cab); box(0.12, 1.1, 0.3, M.lok, [1.0, 1.9, 0], [0, 0, 0], cab);
  for (const s of [-1, 1]) { box(0.12, 1.1, 0.25, M.lok, [1.0, 1.9, s * (CW / 2 - 0.12)], [0, 0, 0], cab); mesh(new THREE.PlaneGeometry(0.85, 1.05), M.glass, [1.0, 1.9, s * 0.62], [0, Math.PI / 2, 0], [1, 1, 1], cab).castShadow = false; }
  // Seitenwand Gleisseite (geschlossen, Fenster), Bahnsteigseite mit Türöffnung x -0.6 … 0.2
  box(2.0, 2.85, 0.12, M.lok, [0, 1.55, -CW / 2], [0, 0, 0], cab); mesh(new THREE.PlaneGeometry(0.8, 0.7), M.glass, [0.3, 2.0, -CW / 2 - 0.07], [0, Math.PI, 0], [1, 1, 1], cab).castShadow = false;
  box(0.4, 2.85, 0.12, M.lok, [-0.8, 1.55, CW / 2], [0, 0, 0], cab); box(0.8, 2.85, 0.12, M.lok, [0.6, 1.55, CW / 2], [0, 0, 0], cab); box(0.8, 0.5, 0.12, M.lok, [-0.2, 2.72, CW / 2], [0, 0, 0], cab);
  const door = new THREE.Group(); door.position.set(-0.6, 0.2, CW / 2 + 0.07); cab.add(door); box(0.8, 2.3, 0.06, M.lok, [0.4, 1.15, 0], [0, 0, 0], door);
  for (const y of [0.25, 0.65]) box(0.6, 0.06, 0.25, M.iron, [-0.2, y - 0.9, CW / 2 + 0.25], [0, 0, 0], cab); // Trittstufen
  // Fahrpult: Pult, Hebel, Anzeigen
  box(0.5, 0.9, 1.6, M.panel, [0.65, 0.65, -0.3], [0, 0, 0.25], cab);
  const gauges = []; for (const [z, m] of [[-0.8, M.gauge], [-0.4, M.gauge], [0.0, M.redL]]) { const gm = mesh(new THREE.CircleGeometry(0.07, 16), m, [0.5, 1.12, z], [0, -Math.PI / 2 + 0.0, 0], [1, 1, 1], cab); gm.rotation.set(0, -Math.PI / 2, 0); gm.position.x = 0.42; gm.castShadow = false; gauges.push(gm); }
  const lever = new THREE.Group(); lever.position.set(0.45, 1.1, 0.25); cab.add(lever); box(0.04, 0.35, 0.04, M.iron, [0, 0.17, 0], [0, 0, 0], lever); mesh(new THREE.SphereGeometry(0.05, 10, 8), M.redL, [0, 0.36, 0], [0, 0, 0], [1, 1, 1], lever).castShadow = false;
  const seat = box(0.45, 0.08, 0.45, M.wood, [-0.2, 0.7, -0.7], [0, 0, 0], cab);
  const cabL = new THREE.PointLight(0xc0e8c8, 0, 4, 1.5); cabL.position.set(-0.3, 2.75, -0.2); cab.add(cabL);
  // Scheinwerfer
  const head = mesh(new THREE.CircleGeometry(0.18, 16), M.glow, [6.07, 1.0, 0], [0, Math.PI / 2, 0], [1, 1, 1], Z); head.castShadow = false;
  const headSp = new THREE.SpotLight(0xffe0b0, 0, 40, 0.35, 0.6, 1.2); headSp.position.set(6.2, 1.0, 0); headSp.target.position.set(20, 0.2, 0); Z.add(headSp, headSp.target);
  // Wagen
  const wagons = []; for (const [x0, i] of [[-1.0, 0], [-11.0, 1]]) { const wg = new THREE.Group(); wg.position.set(x0 - 4.6, 0, 0); Z.add(wg); wagons.push(wg); wg.userData.x0 = x0 - 4.6;
    box(0.6, 0.25, 0.25, M.iron, [4.85, -0.15, 0], [0, 0, 0], wg); // Kupplung vorne
    box(9.2, 2.6, 2.6, M.wag, [0, 1.15, 0], [0, 0, 0], wg); mesh(new THREE.CylinderGeometry(1.35, 1.35, 9.2, 16, 1, false, 0, Math.PI), M.wagD, [0, 2.45, 0], [0, 0, Math.PI / 2], [0.35, 1, 1], wg);
    box(9.4, 0.3, 2.7, M.lokD, [0, -0.25, 0], [0, 0, 0], wg); wheelSet(-3.6, 3.6, wg); }

  // ---------- Strecke ins Freie (x 22 … 720): Gleis, Masten, Bäume, Hügel ----------
  const OUT = new THREE.Group(); G.add(OUT); const X0 = 22, X1 = 720, OL = X1 - X0;
  const B0 = 560, B1 = 660, BL = B1 - B0; // alte Eisenbrücke über die Schlucht
  box(B0 - X0, 0.5, 4.4, M.ball, [(X0 + B0) / 2, -1.2, -3.45], [0, 0, 0], OUT); box(X1 - B1, 0.5, 4.4, M.ball, [(B1 + X1) / 2, -1.2, -3.45], [0, 0, 0], OUT);
  for (const z of [-2.75, -4.15]) box(OL, 0.14, 0.09, M.rail, [X0 + OL / 2, -0.88, z], [0, 0, 0], OUT);
  { const n = Math.floor(OL / 0.75), im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 0.08, 2.2), M.sleeper, n), m4 = new THREE.Matrix4(); for (let i = 0; i < n; i++) { m4.makeTranslation(X0 + 0.3 + i * 0.75, -0.93, -3.45); im.setMatrixAt(i, m4); } im.receiveShadow = true; OUT.add(im); }
  const grassM = std({ color: 0x141a16, roughness: 1 }); for (const [a, b] of [[X0 - 20, B0], [B1, X1 + 20]]) { const gr = mesh(new THREE.PlaneGeometry(b - a, 160), grassM, [(a + b) / 2, -1.3, -3.45], [-Math.PI / 2, 0, 0], [1, 1, 1], OUT); gr.castShadow = false; }
  { const rockM = std({ color: 0x24221f, roughness: 1 }), steelM = std({ color: 0x3a3430, roughness: 0.7, metalness: 0.5 });
    for (const x of [B0, B1]) { const w = box(6, 40, 160, rockM, [x + (x === B0 ? -3 : 3), -21.3, -3.45], [0, 0, 0], OUT); w.castShadow = false; }
    const river = mesh(new THREE.PlaneGeometry(BL + 20, 160), std({ color: 0x0a1418, roughness: 0.4, metalness: 0.2, envMapIntensity: 0 }), [(B0 + B1) / 2, -38, -3.45], [-Math.PI / 2, 0, 0], [1, 1, 1], OUT); river.castShadow = false;
    box(BL, 0.3, 3.6, steelM, [(B0 + B1) / 2, -1.12, -3.45], [0, 0, 0], OUT); // Fahrbahn
    for (const s of [-1, 1]) { const z = -3.45 + s * 2.0; box(BL, 0.35, 0.3, steelM, [(B0 + B1) / 2, -0.9, z], [0, 0, 0], OUT); box(BL, 0.35, 0.3, steelM, [(B0 + B1) / 2, 4.2, z], [0, 0, 0], OUT);
      for (let x = B0; x <= B1 + 0.01; x += 5) { box(0.25, 5.1, 0.25, steelM, [x, 1.65, z], [0, 0, 0], OUT); if (x < B1) box(0.18, 7.2, 0.18, steelM, [x + 2.5, 1.65, z], [0, 0, (Math.floor((x - B0) / 5) % 2 ? 1 : -1) * Math.atan2(5, 5.1)], OUT); } }
    for (let x = B0; x <= B1 + 0.01; x += 10) box(0.2, 0.2, 4.0, steelM, [x, 4.2, -3.45], [0, 0, 0], OUT); // Querstreben oben
    for (const x of [B0 + 33, B0 + 67]) { const p = box(5, 37, 5, rockM, [x, -19.8, -3.45], [0, 0, 0], OUT); p.castShadow = false; } }
  { const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.18, 6.5, 0.18), M.wood, Math.ceil(OL / 30)), m4 = new THREE.Matrix4(); for (let i = 0; i < pm.count; i++) { const px = X0 + 8 + i * 30; m4.makeTranslation(px, (px > B0 - 2 && px < B1 + 2) ? -200 : 1.9, 0.6); pm.setMatrixAt(i, m4); } OUT.add(pm);
    const cm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.1, 1.6), M.wood, pm.count); for (let i = 0; i < cm.count; i++) { const px = X0 + 8 + i * 30; m4.makeTranslation(px, (px > B0 - 2 && px < B1 + 2) ? -200 : 4.6, 0.6); cm.setMatrixAt(i, m4); } OUT.add(cm); }
  { const treeM = std({ color: 0x0c140f, roughness: 1 }), trunkM = std({ color: 0x1a120c, roughness: 1 }), n = 260, cone = new THREE.InstancedMesh(new THREE.ConeGeometry(1.6, 6, 6), treeM, n), tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.15, 0.2, 1.6, 6), trunkM, n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3();
    for (let i = 0; i < n; i++) { const side = rnd() < 0.5 ? -1 : 1; let x = X0 + 10 + rnd() * (OL - 10); if (x > B0 - 6 && x < B1 + 6) x = B0 - 6 - rnd() * 100; const z = -3.45 + side * (7 + rnd() * 30), k = 0.7 + rnd() * 0.9; sc.set(k, k, k); ps.set(x, -1.3 + 0.8 * k + 3 * k, z); m4.compose(ps, q, sc); cone.setMatrixAt(i, m4); ps.set(x, -1.3 + 0.8 * k, z); m4.compose(ps, q, sc); tr.setMatrixAt(i, m4); }
    cone.castShadow = true; OUT.add(cone, tr); }
  for (let i = 0; i < 14; i++) { const h = mesh(new THREE.SphereGeometry(30 + rnd() * 30, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 0x0a0e12, roughness: 1 }), [X0 + 40 + i * 50, -2, -3.45 + (i % 2 ? -1 : 1) * (70 + rnd() * 20)], [0, 0, 0], [1, 0.35, 1], OUT); h.castShadow = false; }
  const skyO = mesh(new THREE.SphereGeometry(300, 24, 12), new THREE.MeshBasicMaterial({ color: 0x1c2846, side: THREE.BackSide, fog: false }), [0, 0, 0], [0, 0, 0], [1, 1, 1], Z); skyO.castShadow = skyO.receiveShadow = false;
  const moonO = mesh(new THREE.CircleGeometry(5, 24), new THREE.MeshBasicMaterial({ color: 0xdde4f0, fog: false }), [80, 110, -220], [0, 0, 0], [1, 1, 1], Z); moonO.lookAt(new THREE.Vector3(0, 0, 0).add(G.position)); moonO.castShadow = false;
  const sunO = mesh(new THREE.CircleGeometry(14, 32), new THREE.MeshBasicMaterial({ color: 0xffc070, fog: false }), [280, -10, -60], [0, 0, 0], [1, 1, 1], Z); sunO.lookAt(new THREE.Vector3(0, 0, 0).add(G.position)); sunO.castShadow = false; sunO.visible = false;
  const glowO = mesh(new THREE.CircleGeometry(40, 32), new THREE.MeshBasicMaterial({ color: 0xff8a40, fog: false, transparent: true, opacity: 0.35, depthWrite: false }), [282, -10, -61], [0, 0, 0], [1, 1, 1], Z); glowO.lookAt(new THREE.Vector3(0, 0, 0).add(G.position)); glowO.castShadow = false; glowO.visible = false;
  const cNight = new THREE.Color(0x1c2846), cDawn = new THREE.Color(0xd08a68), lNight = new THREE.Color(0xa8b8e0), lDawn = new THREE.Color(0xffb878);
  // Mondlicht, das mit dem Zug mitwandert (Schatten bleiben scharf um den Zug)
  const moonR = new THREE.DirectionalLight(0xa8b8e0, 0); moonR.castShadow = true; moonR.shadow.mapSize.set(2048, 2048); Object.assign(moonR.shadow.camera, { left: -26, right: 26, top: 14, bottom: -14, near: 1, far: 80 }); moonR.shadow.normalBias = 0.04; moonR.target = Z; G.add(moonR);
  const fill = new THREE.HemisphereLight(0x8090c0, 0x2a2420, 0); G.add(fill);
  const moon = new THREE.DirectionalLight(0xa8b8e0, 0); moon.position.set(12, 20, 10); const mT = new THREE.Object3D(); mT.position.set(0, 0, -3.45); G.add(mT); moon.target = mT; moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -24, right: 24, top: 12, bottom: -12, near: 1, far: 60 }); moon.shadow.normalBias = 0.04; G.add(moon);

  // ---------- Steuerung ----------
  const ramp = (v, lt, d = 0) => Array.isArray(v) ? (() => { const q = Math.min(1, Math.max(0, (lt - v[2]) / (v[3] - v[2]))); return v[0] + (v[1] - v[0]) * (v[4] === 'lin' ? q : v[4] === 'an' ? q * q : q * q * (3 - 2 * q)); })() : (v ?? d);
  function update(t, lt, shot) {
    const k = shot.bahnhof || {}, on = !!shot.bahnhof;
    moon.intensity = on ? 1.4 * ramp(k.mond, lt, 1) : 0; fill.intensity = on ? (k.fill ?? 0.8) : 0;
    const la = on ? ramp(k.lampen, lt, 1) : 0; lamps.forEach(l => l.intensity = 6 * la); lampF.forEach(f => f.visible = la > 0.05);
    const zu = on ? ramp(k.zug, lt, 0) : 0; headSp.intensity = 80 * zu; head.material = zu > 0.05 ? M.glow : M.black; cabL.intensity = 2.5 * zu + (k.cab ?? 0); gauges.forEach(g => g.visible = zu > 0.05);
    lever.rotation.z = -0.6 * ramp(k.hebel, lt, 0);
    const fx = on ? ramp(k.fahrt, lt, 0) : 0; Z.position.x = fx; const ab = on ? ramp(k.ab, lt, 0) : 0; wagons[1].position.x = wagons[1].userData.x0 - ab; wheels.forEach(w => w.rotation.y = -fx / 0.42);
    const out = on && !!k.draussen, so = out ? ramp(k.sonne, lt, 0) : 0; moonR.intensity = out ? 1.3 * ramp(k.mond, lt, 1) * (1 + 2.2 * so) : 0; moonR.color.copy(lNight).lerp(lDawn, so);
    moonR.position.set(fx + 12 + 30 * so, 20 - 12 * so, 10 - 6 * so); if (out) moon.intensity = 0; skyO.material.color.copy(cNight).lerp(cDawn, so); moonO.visible = so < 0.5;
    sunO.visible = glowO.visible = so > 0.02; sunO.position.y = -12 + 34 * so; glowO.position.y = sunO.position.y; fill.intensity = on ? (k.fill ?? 0.8) * (1 + 1.5 * so) : 0;
    door.rotation.y = -1.6 * (on ? ramp(k.tuer, lt, 0) : 0);
  }
  const rideX = (shot, lt, ab) => shot.bahnhof ? ramp(shot.bahnhof.fahrt, lt, 0) - (ab ? ramp(shot.bahnhof.ab, lt, 0) : 0) : 0;
  return { G, update, rideX, at: new THREE.Vector3(...at) };
}

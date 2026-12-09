// Figuren im Pixar-Roblox-Stil (abgeleitet aus licht/figur/figur3.html), parametrisiert für Kleidung/Frisur/Größe
import * as THREE from 'three';
import { canvasTex, noise, heightCanvas, heightToNormal, rnd } from './tex.js';

// ---------- gemeinsame Detail-Texturen ----------
let T = null;
function tex() {
  if (T) return T;
  const knitH = heightCanvas(512, 512, (g, w, h) => {
    for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 6) { g.fillStyle = `rgba(255,255,255,${0.25 + rnd() * 0.1})`; g.beginPath(); g.ellipse(x + 3, y + 2, 2.4, 1.6, 0.5, 0, 7); g.fill(); }
    g.globalAlpha = 0.35; for (let i = 0; i < 9; i++) { const y = rnd() * h; const gr = g.createLinearGradient(0, y - 18, 0, y + 18); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, y - 18, w, 36); }
  });
  const ribH = heightCanvas(128, 128, (g, w, h) => { for (let x = 0; x < w; x += 8) { const gr = g.createLinearGradient(x, 0, x + 8, 0); gr.addColorStop(0, '#202020'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(1, '#202020'); g.fillStyle = gr; g.fillRect(x, 0, 8, h); } });
  const denimH = heightCanvas(512, 512, (g, w, h) => {
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1.5; for (let i = -h; i < w; i += 5) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); }
    g.globalAlpha = 0.5; for (let i = 0; i < 14; i++) { const y = rnd() * h, x = rnd() * w; const gr = g.createRadialGradient(x, y, 2, x, y, 40); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.save(); g.translate(x, y); g.scale(3, 0.35); g.translate(-x, -y); g.beginPath(); g.arc(x, y, 40, 0, 7); g.fill(); g.restore(); }
  });
  // Ripstop-Nylon (Outdoorjacke): feines Gitter + Knautschfalten
  const nylonH = heightCanvas(512, 512, (g, w, h) => {
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1.2; for (let i = 0; i < w; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    g.globalAlpha = 0.45; for (let i = 0; i < 18; i++) { const y = rnd() * h, x = rnd() * w; const gr = g.createRadialGradient(x, y, 2, x, y, 50); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.save(); g.translate(x, y); g.rotate(rnd() * 3); g.scale(3.5, 0.3); g.translate(-x, -y); g.beginPath(); g.arc(x, y, 50, 0, 7); g.fill(); g.restore(); }
  });
  const treadH = heightCanvas(128, 128, (g, w, h) => { g.fillStyle = '#fff'; for (let y = 0; y < h; y += 10) for (let x = (y / 10) % 2 * 6; x < w; x += 12) g.fillRect(x, y, 7, 5); });
  T = {
    knitN: heightToNormal(knitH, 3, [3, 3]), ribN: heightToNormal(ribH, 4, [10, 1]), denimN: heightToNormal(denimH, 2.5, [2, 3]),
    nylonN: heightToNormal(nylonH, 2.2, [3, 3]), treadN: heightToNormal(treadH, 4),
    // neutrale (graue) Farbtexturen, eingefärbt über material.color
    heather: canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 26, '#c8c8c8'); g.globalAlpha = 0.18; for (let i = 0; i < 3000; i++) { g.fillStyle = rnd() < 0.5 ? '#ffffff' : '#7a7a7a'; g.fillRect(rnd() * w, rnd() * h, 2, 1); } }, [3, 3]),
    denimC: canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 20, '#b4b4b4'); g.globalAlpha = 0.16; g.strokeStyle = '#ffffff'; for (let i = -h; i < w; i += 5) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); } g.globalAlpha = 0.25; for (let i = 0; i < 10; i++) { const x = rnd() * w, y = rnd() * h; const gr = g.createRadialGradient(x, y, 2, x, y, 70); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }, [2, 3]),
    plain: canvasTex(256, 256, (g, w, h) => noise(g, w, h, 10, '#d0d0d0'), [2, 2]),
    hair: canvasTex(256, 256, (g, w, h) => { noise(g, w, h, 30, '#a0a0a0'); g.globalAlpha = 0.3; g.strokeStyle = '#303030'; for (let i = 0; i < 160; i++) { const x = rnd() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 10, h * 0.3, x - 10, h * 0.6, x + 6, h); g.stroke(); } }, [2, 2]),
    // Schmutz/Staub-Overlay für Kleidung (Überlebende in Ruinen)
  };
  return T;
}

const ease = x => x * x * (3 - 2 * x);
export const EXPR = {
  neutral: { browUp: 0, browIn: 0, lid: 0.15, low: 0, pupil: 1, smile: 0.0, open: 0, wide: 0 },
  focus: { browUp: -0.15, browIn: 0.35, lid: 0.25, low: 0.15, pupil: 0.95, smile: -0.05, open: 0, wide: 0 },
  worry: { browUp: 0.4, browIn: 0.6, lid: 0.1, low: 0, pupil: 1, smile: -0.25, open: 0.05, wide: 0 },
  fear: { browUp: 1.0, browIn: 0.8, lid: -0.35, low: 0, pupil: 0.7, smile: -0.3, open: 0.4, wide: 0.3 },
  shock: { browUp: 1.2, browIn: 0.2, lid: -0.45, low: 0, pupil: 0.65, smile: -0.1, open: 0.85, wide: 0.1 },
  sad: { browUp: 0.5, browIn: 1.0, lid: 0.45, low: 0.1, pupil: 1.1, smile: -0.8, open: 0.05, wide: -0.1 },
  smile: { browUp: 0.25, browIn: -0.1, lid: 0.15, low: 0.55, pupil: 1.1, smile: 1.0, open: 0.25, wide: 0.3 },
  angry: { browUp: -0.5, browIn: -0.9, lid: 0.3, low: 0.25, pupil: 0.9, smile: -0.4, open: 0.1, wide: 0.2 },
  hush: { browUp: 0.3, browIn: 0.5, lid: 0.05, low: 0, pupil: 0.9, smile: -0.15, open: 0, wide: -0.3 },
};
const mixE = (a, b, k) => { const o = {}; for (const key in a) o[key] = a[key] + (b[key] - a[key]) * k; return o; };

export function makeFigure(o) {
  const t0 = tex();
  const S = o.scale ?? 1;
  const C = c => new THREE.Color(c);
  // ---------- Materialien pro Figur ----------
  const topKind = o.top || 'hoodie';
  const topMat = topKind === 'outdoor' ? new THREE.MeshPhysicalMaterial({ color: C(o.topCol), map: t0.plain, normalMap: t0.nylonN, normalScale: new THREE.Vector2(0.7, 0.7), roughness: 0.62, sheen: 0.3, sheenColor: C(0xffffff) })
    : topKind === 'rain' ? new THREE.MeshPhysicalMaterial({ color: C(o.topCol), map: t0.plain, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.35 })
      : new THREE.MeshPhysicalMaterial({ color: C(o.topCol), map: t0.heather, normalMap: t0.knitN, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.93, sheen: 1, sheenRoughness: 0.55, sheenColor: C(o.topCol).lerp(C(0xffffff), 0.35) });
  const top2 = new THREE.MeshPhysicalMaterial({ color: C(o.top2Col ?? o.topCol).multiplyScalar(o.top2Col ? 1 : 0.8), normalMap: t0.ribN, normalScale: new THREE.Vector2(1.2, 1.2), roughness: topKind === 'rain' ? 0.45 : 0.95, sheen: 0.6, sheenColor: C(0xffffff) });
  const pantsMat = new THREE.MeshPhysicalMaterial({ color: C(o.pantsCol ?? 0x5a7398), map: t0.denimC, normalMap: t0.denimN, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.9, sheen: 0.4, sheenColor: C(0xd0d8e8) });
  const M = {
    skin: new THREE.MeshPhysicalMaterial({ color: C(o.skin ?? 0xe6b496), roughness: 0.55, sheen: 0.4, sheenColor: C(0xffc8b0), clearcoat: 0.05 }),
    hair: new THREE.MeshPhysicalMaterial({ color: C(o.hairCol ?? 0x3b2416), map: t0.hair, roughness: 0.55, sheen: 1, sheenColor: C(o.hairCol ?? 0x3b2416).lerp(C(0xffffff), 0.3), clearcoat: 0.15, clearcoatRoughness: 0.5 }),
    eyeW: new THREE.MeshPhysicalMaterial({ color: 0xf2eee8, roughness: 0.2, clearcoat: 0.6 }),
    iris: new THREE.MeshStandardMaterial({ color: o.iris ?? 0x3d6b4f, roughness: 0.35 }),
    pupil: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.3 }),
    shine: new THREE.MeshBasicMaterial({ color: 0xe8e8e8 }),
    brow: new THREE.MeshStandardMaterial({ color: o.browCol ?? 0x2c1a10, roughness: 0.8 }),
    lip: new THREE.MeshStandardMaterial({ color: o.lipCol ?? 0xb8705e, roughness: 0.5 }),
    mouthIn: new THREE.MeshStandardMaterial({ color: 0x3a1414, roughness: 0.9 }),
    stitch: new THREE.MeshStandardMaterial({ color: o.stitchCol ?? 0xd8a24a, roughness: 0.75 }),
    stitchT: new THREE.MeshStandardMaterial({ color: C(o.topCol).multiplyScalar(0.55), roughness: 0.8 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xb8bcc2, metalness: 0.7, roughness: 0.45 }),
    metal: new THREE.MeshStandardMaterial({ color: 0xa08048, metalness: 0.7, roughness: 0.45 }),
    leather: new THREE.MeshPhysicalMaterial({ color: 0x3d2414, roughness: 0.6, clearcoat: 0.2, clearcoatRoughness: 0.6 }),
    shoeUp: new THREE.MeshPhysicalMaterial({ color: C(o.shoeCol ?? 0xdcd8d0), roughness: o.shoes === 'rain' ? 0.35 : 0.6, clearcoat: o.shoes === 'rain' ? 0.5 : 0 }),
    shoeAcc: new THREE.MeshStandardMaterial({ color: o.shoeAcc ?? 0x2f4a7a, roughness: 0.55 }),
    mid: new THREE.MeshStandardMaterial({ color: o.shoes === 'boot' ? 0x2a2420 : 0xe8e6e0, roughness: 0.75 }),
    tread: new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: 0.9, normalMap: t0.treadN }),
    lace: new THREE.MeshStandardMaterial({ color: o.laceCol ?? 0xe8e4dc, roughness: 0.8 }),
    sock: new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.95 }),
    dirt: new THREE.MeshStandardMaterial({ color: 0x4a4038, roughness: 1, transparent: true, opacity: 0.35, depthWrite: false }),
  };
  function mesh(geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) {
    const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  const joint = (parent, pos) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
  const cap = (r, l, s = 16) => new THREE.CapsuleGeometry(r, l, 8, s);
  const sph = (r, s = 32) => new THREE.SphereGeometry(r, s, s);
  const stitchGeo = new THREE.CapsuleGeometry(0.0016, 0.012 * 0.45, 2, 4);
  function stitchLine(parent, pts, mat = M.stitch, step = 0.012) {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); const n = Math.floor(curve.getLength() / step);
    for (let i = 0; i < n; i++) { const p = curve.getPointAt((i + 0.5) / n), tg = curve.getTangentAt((i + 0.5) / n); const m = new THREE.Mesh(stitchGeo, mat); m.position.copy(p); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg); parent.add(m); }
  }

  const root = new THREE.Group(); root.name = o.name || 'figur';
  const body = joint(root, [0, 0, 0]); body.scale.setScalar(S);
  const hips = joint(body, [0, 0.92, 0]);

  // ---------- Hose ----------
  const belt = joint(hips, [0, -0.035, 0]);
  mesh(new THREE.CylinderGeometry(0.168, 0.172, 0.06, 40, 1, true), pantsMat, belt, [0, -0.01, 0], [0, 0, 0], [1, 1, 0.74]);
  if (o.belt !== false) {
    mesh(new THREE.CylinderGeometry(0.171, 0.174, 0.032, 40, 1, true), M.leather, belt, [0, 0.005, 0], [0, 0, 0], [1, 1, 0.75]);
    const buckle = joint(belt, [0, 0.005, 0.131]);
    mesh(new THREE.TorusGeometry(0.019, 0.0035, 6, 4), M.steel, buckle, [0, 0, 0], [0, 0, Math.PI / 4], [1.2, 0.95, 1]);
  }
  for (const a of [-1.15, -0.55, 0.55, 1.15, Math.PI]) { const x = Math.sin(a) * 0.173, z = Math.cos(a) * 0.173 * 0.75; mesh(new THREE.BoxGeometry(0.012, 0.045, 0.006), pantsMat, belt, [x, 0.0, z], [0, a, 0]); }
  stitchLine(hips, [[0.012, 0.02, 0.13], [0.014, -0.06, 0.127], [0.002, -0.1, 0.12]]);
  for (const s of [-1, 1]) {
    stitchLine(hips, [[s * 0.06, 0.03, 0.125], [s * 0.1, -0.03, 0.11], [s * 0.15, -0.04, 0.075]]);
    const bp = joint(hips, [s * 0.085, -0.04, -0.118]);
    mesh(new THREE.BoxGeometry(0.075, 0.085, 0.006), pantsMat, bp, [0, 0, 0], [0.12, 0, 0]);
  }
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = joint(hips, [s * 0.105, -0.02, 0]);
    mesh(cap(0.092, 0.38), pantsMat, hip, [0, -0.21, 0]);
    mesh(sph(0.08), pantsMat, hip, [0, -0.42, 0]);
    stitchLine(hip, [[s * 0.091, 0.02, 0], [s * 0.092, -0.2, 0], [s * 0.084, -0.42, 0]], M.stitch, 0.014);
    if (o.pants === 'cargo') { const cp = joint(hip, [s * 0.088, -0.24, 0.01]); mesh(new THREE.BoxGeometry(0.03, 0.12, 0.1), pantsMat, cp, [0, 0, 0]); mesh(new THREE.BoxGeometry(0.034, 0.03, 0.104), pantsMat, cp, [0, 0.055, 0]); stitchLine(cp, [[s * 0.016, 0.04, -0.05], [s * 0.016, -0.06, -0.05], [s * 0.016, -0.06, 0.05], [s * 0.016, 0.04, 0.05]], M.stitch, 0.012); }
    if (o.dirt) mesh(sph(0.07, 16), M.dirt, hip, [0, -0.42, 0.04], [0, 0, 0], [1, 0.8, 0.6]); // Staub am Knie
    const knee = joint(hip, [0, -0.42, 0]);
    mesh(cap(0.078, 0.34), pantsMat, knee, [0, -0.2, 0]);
    for (let k = 0; k < 2; k++) mesh(new THREE.TorusGeometry(0.08 - k * 0.002, 0.006, 8, 24), pantsMat, knee, [0, -0.34 - k * 0.03, 0.004 * k], [Math.PI / 2 + (k ? -0.18 : 0.14), 0.1 * k, 0], [1, 1.05, 1]);
    const ankle = joint(knee, [0, -0.44, 0]);
    const shoe = joint(ankle, [0, -0.02, 0.045]);
    if (o.shoes === 'boot' || o.shoes === 'rain') {
      const hgt = o.shoes === 'rain' ? 0.22 : 0.13;
      mesh(new THREE.CylinderGeometry(0.07, 0.066, hgt, 24), M.shoeUp, ankle, [0, 0.03 + hgt / 2 - 0.06, 0]);
      mesh(cap(0.068, 0.13), M.shoeUp, shoe, [0, 0.0, 0], [Math.PI / 2, 0, 0], [1.08, 1, 0.82]);
      mesh(sph(0.068, 24), M.shoeUp, shoe, [0, -0.002, 0.105], [0, 0, 0], [1.05, 0.66, 0.92]);
      mesh(new THREE.BoxGeometry(0.145, 0.04, 0.3), M.mid, shoe, [0, -0.055, 0.02]);
      mesh(new THREE.BoxGeometry(0.143, 0.012, 0.298), M.tread, shoe, [0, -0.078, 0.02]);
      if (o.shoes === 'boot') { for (let k = 0; k < 5; k++) for (const e of [-1, 1]) mesh(new THREE.TorusGeometry(0.006, 0.0018, 6, 10), M.metal, shoe, [e * 0.03, 0.06 + k * 0.02, 0.06 - k * 0.012], [-0.4, 0, 0]); for (let k = 0; k < 5; k++) mesh(cap(0.003, 0.055, 6), M.lace, shoe, [0, 0.062 + k * 0.02, 0.064 - k * 0.012], [-0.4, 0, Math.PI / 2 + (k % 2 ? 0.3 : -0.3)]); }
      else mesh(new THREE.TorusGeometry(0.071, 0.008, 8, 24), M.shoeAcc, ankle, [0, 0.03 + hgt - 0.06, 0], [Math.PI / 2, 0, 0]);
    } else {
      mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 16), M.sock, ankle, [0, 0.035, 0]);
      mesh(cap(0.064, 0.13), M.shoeUp, shoe, [0, 0.0, 0], [Math.PI / 2, 0, 0], [1.05, 1, 0.78]);
      mesh(sph(0.064, 24), M.shoeUp, shoe, [0, -0.005, 0.105], [0, 0, 0], [1.03, 0.62, 0.9]);
      mesh(new THREE.BoxGeometry(0.06, 0.012, 0.09), M.shoeUp, shoe, [0, 0.052, 0.035], [-0.35, 0, 0]);
      for (let k = 0; k < 4; k++) { const z = 0.075 - k * 0.022, y = 0.049 - k * 0.004; mesh(cap(0.0028, 0.05, 6), M.lace, shoe, [0, y, z], [-0.35, 0, Math.PI / 2 + (k % 2 ? 0.35 : -0.35)]); }
      for (const e of [-1, 1]) { const st = mesh(new THREE.TorusGeometry(0.05, 0.006, 6, 24, Math.PI * 0.8), M.shoeAcc, shoe, [e * 0.063, -0.005, 0.03], [0, Math.PI / 2, Math.PI * 0.1]); st.scale.set(1, 0.55, 1); }
      mesh(new THREE.BoxGeometry(0.03, 0.035, 0.012), M.shoeAcc, shoe, [0, 0.035, -0.13], [0.2, 0, 0]);
      mesh(new THREE.BoxGeometry(0.135, 0.028, 0.29), M.mid, shoe, [0, -0.052, 0.02]);
      mesh(new THREE.BoxGeometry(0.133, 0.01, 0.288), M.tread, shoe, [0, -0.07, 0.02]);
    }
    legs.push({ hip, knee, ankle });
  }

  // ---------- Oberkörper ----------
  const spine = joint(hips, [0, 0.02, 0]);
  const long = topKind === 'rain' || topKind === 'outdoor';
  const prof = (long ? [[0.0, -0.16], [0.205, -0.16], [0.2, -0.05], [0.18, 0.05]] : [[0.0, 0], [0.172, 0], [0.18, 0.05]]).concat([[0.172, 0.18], [0.19, 0.34], [0.205, 0.46], [0.195, 0.52], [0.125, 0.57], [0.07, 0.59], [0, 0.59]]);
  mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r * (topKind === 'outdoor' ? 1.04 : 1), y)), 64), topMat, spine, [0, -0.02, 0], [0, 0, 0], [1, 1, 0.72]);
  const hemY = long ? -0.17 : -0.01;
  mesh(new THREE.TorusGeometry(long ? 0.205 : 0.172, long ? 0.014 : 0.03, 12, 56), long ? topMat : top2, spine, [0, hemY, 0], [Math.PI / 2, 0, 0], [1, 0.72, 1]);
  for (const s of [-1, 1]) {
    stitchLine(spine, [[s * 0.18, hemY + 0.03, 0], [s * 0.175, 0.2, 0], [s * 0.2, 0.42, 0]], M.stitchT, 0.012);
    stitchLine(spine, [[s * 0.06, 0.56, 0.08], [s * 0.13, 0.5, 0.11], [s * 0.2, 0.42, 0.06]], M.stitchT, 0.012);
  }
  const zip = topKind === 'outdoor' || topKind === 'zip' || topKind === 'rain';
  if (zip) { // Reißverschluss mit Zipper-Schieber
    const zz = 0.145;
    mesh(new THREE.BoxGeometry(0.014, 0.6 - (hemY + 0.02), 0.006), M.steel, spine, [0, (0.58 + hemY) / 2 + 0.01, zz], [-0.05, 0, 0]);
    const pull = joint(spine, [0, 0.47, zz + 0.01]); mesh(new THREE.BoxGeometry(0.016, 0.022, 0.006), M.steel, pull, [0, 0, 0]); mesh(new THREE.BoxGeometry(0.008, 0.04, 0.004), topKind === 'outdoor' ? M.shoeAcc : M.steel, pull, [0, -0.03, 0.002]);
    stitchLine(spine, [[0.018, hemY + 0.03, zz - 0.002], [0.02, 0.3, zz], [0.018, 0.56, zz - 0.03]], M.stitchT, 0.012);
    stitchLine(spine, [[-0.018, hemY + 0.03, zz - 0.002], [-0.02, 0.3, zz], [-0.018, 0.56, zz - 0.03]], M.stitchT, 0.012);
  }
  if (topKind === 'outdoor') { // Brusttaschen mit Patten, Stehkragen, Schulterpasse
    for (const s of [-1, 1]) { const p = joint(spine, [s * 0.09, 0.35, 0.135]); p.rotation.y = s * 0.25; mesh(new THREE.BoxGeometry(0.085, 0.095, 0.014), topMat, p, [0, 0, 0]); mesh(new THREE.BoxGeometry(0.092, 0.03, 0.02), top2, p, [0, 0.045, 0.004]); mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.006, 10), M.steel, p, [0, 0.042, 0.016], [Math.PI / 2, 0, 0]); stitchLine(p, [[-0.04, 0.03, 0.008], [-0.04, -0.045, 0.008], [0.04, -0.045, 0.008], [0.04, 0.03, 0.008]], M.stitchT, 0.01); }
    for (const s of [-1, 1]) { const p = joint(spine, [s * 0.13, 0.02, 0.135]); p.rotation.y = s * 0.45; mesh(new THREE.BoxGeometry(0.1, 0.11, 0.014), topMat, p, [0, 0, 0]); mesh(new THREE.BoxGeometry(0.106, 0.032, 0.02), top2, p, [0, 0.05, 0.004]); }
    mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.07, 32, 1, true), top2, spine, [0, 0.6, 0.0], [-0.08, 0, 0], [1, 1, 0.85]);
  } else if (topKind === 'rain') { // Knebelknöpfe + Kapuze + Stehkragen
    for (let k = 0; k < 4; k++) mesh(cap(0.008, 0.03, 6), M.leather, spine, [0.04, 0.45 - k * 0.14, 0.148], [0, 0, Math.PI / 2]);
    mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.06, 32, 1, true), topMat, spine, [0, 0.6, 0.0], [-0.08, 0, 0], [1, 1, 0.85]);
  } else { // Hoodie: Kängurutasche + Kordeln
    if (topKind === 'hoodie') {
      const pocket = joint(spine, [0, 0.12, 0.122]);
      const sh = new THREE.Shape(); sh.moveTo(-0.11, -0.06); sh.lineTo(0.11, -0.06); sh.lineTo(0.08, 0.06); sh.lineTo(-0.08, 0.06); sh.lineTo(-0.11, -0.06);
      mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.004, bevelSegments: 3 }), topMat, pocket, [0, 0, 0]);
      for (const s of [-1, 1]) mesh(cap(0.006, 0.1, 6), top2, pocket, [s * 0.095, 0, 0.014], [0, 0, s * 0.24]);
      stitchLine(pocket, [[-0.075, 0.055, 0.015], [0.075, 0.055, 0.015]], M.stitchT, 0.01);
    } else for (const s of [-1, 1]) { const p = joint(spine, [s * 0.1, 0.1, 0.13]); p.rotation.y = s * 0.4; mesh(cap(0.005, 0.1, 6), top2, p, [0, 0, 0.004], [0, 0, s * 0.3]); }
    mesh(new THREE.TorusGeometry(0.082, 0.032, 14, 40), topMat, spine, [0, 0.57, 0.0], [Math.PI / 2 + 0.25, 0, 0], [1.05, 0.9, 1]);
  }
  const cords = [];
  if (topKind !== 'outdoor') {
    mesh(sph(0.13, 32), topMat, spine, [0, 0.49, -0.13], [0.3, 0, 0], [1, 1.0, 0.45]); // Kapuze hängend
    mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 32, Math.PI), top2, spine, [0, 0.52, -0.075], [0.9, 0, 0], [1.1, 1, 1]);
    if (topKind !== 'rain') for (const s of [-1, 1]) {
      mesh(new THREE.TorusGeometry(0.008, 0.0025, 6, 14), M.steel, spine, [s * 0.04, 0.535, 0.123], [0.35, 0, 0]);
      const cg = joint(spine, [s * 0.04, 0.53, 0.135]); cg.rotation.x = 0.24;
      mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.19, 8), M.lace, cg, [0, -0.095, 0.01]);
      mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.022, 10), M.steel, cg, [0, -0.2, 0.01]);
      cords.push(cg);
    }
  }
  if (o.logo) mesh(new THREE.TorusGeometry(0.016, 0.0035, 6, 20, Math.PI * 1.4), M.stitch, spine, [0.085, 0.42, 0.138], [0, 0.35, 0.6]);
  if (o.backpack) { const bp = joint(spine, [0, 0.3, -0.16]); const bm = new THREE.MeshPhysicalMaterial({ color: o.backpack, normalMap: t0.nylonN, roughness: 0.7 }); mesh(new THREE.BoxGeometry(0.26, 0.32, 0.12), bm, bp, [0, 0, 0]); mesh(new THREE.BoxGeometry(0.2, 0.14, 0.05), bm, bp, [0, -0.06, -0.075]); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.035, 0.42, 0.012), M.leather, spine, [s * 0.11, 0.33, 0.0], [0, 0, 0], [1, 1, 1]).position.set(s * 0.11, 0.36, 0.13); stitchLine(bp, [[-0.1, 0.01, -0.101], [0.1, 0.01, -0.101]], M.stitch, 0.01); }

  // ---------- Arme ----------
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = joint(spine, [s * 0.215, 0.5, 0]);
    mesh(sph(0.068), topMat, sh, [-0.01 * s, -0.01, 0]);
    mesh(cap(0.068, 0.26), topMat, sh, [0, -0.17, 0]);
    stitchLine(sh, [[0, -0.02, -0.068], [0, -0.17, -0.069], [0, -0.32, -0.064]], M.stitchT, 0.013);
    const el = joint(sh, [0, -0.33, 0]);
    mesh(cap(0.06, 0.22), topMat, el, [0, -0.14, 0]);
    for (let k = 0; k < 3; k++) mesh(new THREE.TorusGeometry(0.06, 0.006, 6, 20, Math.PI), topMat, el, [0, 0.01 - k * 0.025, -0.004], [Math.PI / 2 + 0.2, 0, Math.PI + (k - 1) * 0.3]);
    mesh(new THREE.CylinderGeometry(0.055, 0.051, 0.06, 24), top2, el, [0, -0.29, 0]);
    const wr = joint(el, [0, -0.33, 0]);
    mesh(sph(0.05), M.skin, wr, [0, -0.03, 0], [0, 0, 0], [0.78, 1.12, 0.55]);
    mesh(cap(0.017, 0.035, 8), M.skin, wr, [s * -0.036, -0.02, 0.022], [0.3, 0, s * 0.7]);
    const fingers = [];
    for (let f = 0; f < 4; f++) { const fj = joint(wr, [(f - 1.5) * 0.0195, -0.07, 0.004]); mesh(cap(0.0125, 0.022, 8), M.skin, fj, [0, -0.015, 0]); const f2 = joint(fj, [0, -0.032, 0]); f2.rotation.x = 0.35; mesh(cap(0.0115, 0.016, 8), M.skin, f2, [0, -0.011, 0]); fingers.push([fj, f2]); }
    arms.push({ sh, el, wr, s, fingers });
  }
  // ---------- Kopf ----------
  const neck = joint(spine, [0, 0.58, 0]);
  mesh(cap(0.05, 0.05), M.skin, neck, [0, 0.03, 0]);
  const headPivot = joint(neck, [0, 0.2, 0.01]);
  const head = joint(headPivot, [0, 0, 0]); head.scale.setScalar(o.headScale ?? 1);
  { const g = sph(0.165, 64); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < 0) { const k = -y / 0.165; p.setX(i, p.getX(i) * (1 - (o.jaw ?? 0.18) * k * k)); p.setZ(i, p.getZ(i) * (1 - 0.08 * k * k) + 0.015 * k); } } g.computeVertexNormals(); mesh(g, M.skin, head, [0, -0.01, 0], [0, 0, 0], [0.92, 1.05, 0.95]); }
  mesh(sph(0.13, 40), M.skin, head, [0, -0.05, 0.012], [0, 0, 0], [0.98, 0.9, 0.98]);
  for (const s of [-1, 1]) mesh(sph(0.035, 16), M.skin, head, [s * 0.15, -0.01, -0.005], [0, 0, 0], [0.5, 1, 0.8]);
  mesh(sph(0.018, 16), M.skin, head, [0, -0.03, 0.16], [0, 0, 0], [0.9, 0.85, 1.0]);
  if (o.stubble) mesh(sph(0.132, 40, 20), new THREE.MeshStandardMaterial({ color: 0x3a2a20, roughness: 1, transparent: true, opacity: 0.22, depthWrite: false }), head, [0, -0.062, 0.018], [0, 0, 0], [0.99, 0.82, 0.99]);
  if (o.freckles) { const fm = new THREE.MeshStandardMaterial({ color: 0xb0704e, roughness: 0.9 }); for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, a = rnd(); const m = mesh(new THREE.CircleGeometry(0.0028, 8), fm, head, [s * (0.05 + a * 0.05), -0.02 - rnd() * 0.03, 0.15 - a * 0.03]); m.lookAt(m.position.clone().multiplyScalar(3)); } }
  const lids = [], lowLids = [], eyeGroups = [], pupils = [], brows = [];
  for (const s of [-1, 1]) {
    const e = joint(head, [s * 0.058, 0.025, 0.128]);
    mesh(sph(0.034), M.eyeW, e, [0, 0, 0], [0, 0, 0], [1, 1, 0.7]);
    const look = joint(e, [0, 0, 0]);
    mesh(new THREE.CircleGeometry(0.0195, 32), M.iris, look, [0, 0, 0.0238]);
    const pu = mesh(new THREE.CircleGeometry(0.0095, 24), M.pupil, look, [0, 0, 0.0242]);
    mesh(new THREE.CircleGeometry(0.0055, 16), M.shine, look, [0.008, 0.009, 0.0246]);
    mesh(new THREE.CircleGeometry(0.0022, 12), M.shine, look, [-0.006, -0.006, 0.0246]);
    lids.push(mesh(new THREE.SphereGeometry(0.0365, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.skin, e, [0, 0, 0], [-1.2, 0, 0], [1, 1, 0.76]));
    lowLids.push(mesh(new THREE.SphereGeometry(0.0362, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.skin, e, [0, 0, 0], [1.2, 0, 0], [1, 1, 0.76]));
    eyeGroups.push(look); pupils.push(pu);
    const bg = joint(head, [s * 0.06, 0.072, 0.142]);
    mesh(cap(o.browThick ?? 0.0085, 0.048, 8), M.brow, bg, [0, 0, 0], [0, 0, Math.PI / 2]);
    brows.push({ g: bg, s });
  }
  const mouthG = joint(head, [0, -0.085, 0.152]);
  let mouthIn = null, lipU = null, lipL = null, lastKey = '';
  function buildMouth(smile, open, wide) {
    const key = [smile, open, wide].map(v => v.toFixed(3)).join(); if (key === lastKey) return; lastKey = key;
    [mouthIn, lipU, lipL].forEach(m => { if (m) { mouthG.remove(m); m.geometry.dispose(); } });
    const w = 0.028 * (1 + wide * 0.35 + Math.max(0, smile) * 0.15), cy = smile * 0.012, oh = 0.002 + open * 0.04;
    const top = new THREE.CubicBezierCurve3(new THREE.Vector3(-w, cy, 0), new THREE.Vector3(-w * 0.4, -smile * 0.004 + oh * 0.3, 0.004), new THREE.Vector3(w * 0.4, -smile * 0.004 + oh * 0.3, 0.004), new THREE.Vector3(w, cy, 0));
    const bot = new THREE.CubicBezierCurve3(new THREE.Vector3(-w, cy, 0), new THREE.Vector3(-w * 0.45, -smile * 0.016 - oh, 0.004), new THREE.Vector3(w * 0.45, -smile * 0.016 - oh, 0.004), new THREE.Vector3(w, cy, 0));
    const sh = new THREE.Shape(); const pt = top.getPoints(20), pb = bot.getPoints(20).reverse();
    sh.moveTo(pt[0].x, pt[0].y); pt.forEach(p => sh.lineTo(p.x, p.y)); pb.forEach(p => sh.lineTo(p.x, p.y));
    mouthIn = mesh(new THREE.ShapeGeometry(sh), M.mouthIn, mouthG, [0, 0, 0.001]);
    lipU = mesh(new THREE.TubeGeometry(top, 20, 0.0045, 6), M.lip, mouthG);
    lipL = mesh(new THREE.TubeGeometry(bot, 20, 0.0055, 6), M.lip, mouthG);
  }
  // ---------- Haare ----------
  const hair = joint(head, [0, 0, -0.012]);
  const tuftGeo = sph(0.04, 16); { const p = tuftGeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setY(i, y * 2.6); const k = 1 - Math.max(0, y) / 0.04 * 0.75; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } tuftGeo.computeVertexNormals(); }
  const tufts = [], braid = [];
  const hs = o.hair || 'curly';
  mesh(sph(0.172, 40), M.hair, hair, [0, 0.07, -0.03], [0, 0, 0], hs === 'short' ? [0.96, 0.7, 0.95] : [0.97, 0.78, 0.96]);
  mesh(sph(0.16, 32), M.hair, hair, [0, -0.01, -0.07], [0, 0, 0], hs === 'short' ? [0.88, 0.78, 0.7] : [0.88, 0.85, 0.72]);
  if (hs === 'curly') {
    for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2, ring = i % 2 ? 0.09 : 0.06; const x = Math.sin(a) * ring, z = Math.cos(a) * ring * 0.9 - 0.01;
      tufts.push(mesh(tuftGeo, M.hair, hair, [x * 0.95, 0.165 - ring * 0.3, z * 0.95], [-1.35 - (z < 0 ? 0.35 : 0), x * 2.5, -x * 5], [1.1, 0.8 + (i % 3) * 0.12, 0.75])); }
    mesh(tuftGeo, M.hair, hair, [0.03, 0.155, 0.11], [1.45, 0, -0.5], [1.2, 0.9, 0.8]);
  } else if (hs === 'short') { // kurz, seitlich gescheitelt
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, x = Math.sin(a) * 0.07, z = Math.cos(a) * 0.065;
      tufts.push(mesh(tuftGeo, M.hair, hair, [x, 0.17, z], [-1.5 - (z < 0 ? 0.2 : 0), x * 2, -x * 4], [1.0, 0.45, 0.55])); }
    mesh(tuftGeo, M.hair, hair, [-0.04, 0.17, 0.1], [1.2, 0, 1.1], [1.3, 0.7, 0.7]);
    for (const s of [-1, 1]) mesh(sph(0.03, 12), M.hair, hair, [s * 0.148, 0.02, -0.02], [0, 0, 0], [0.35, 1.3, 0.9]); // Koteletten
  } else if (hs === 'braid' || hs === 'kid') { // glatt, Mittelscheitel, Pony-Strähnen; Zopf bzw. zwei kurze Zöpfe
    for (const s of [-1, 1]) { mesh(sph(0.1, 24), M.hair, hair, [s * 0.075, 0.1, 0.06], [0, 0, s * 0.5], [0.9, 0.55, 0.75]); mesh(sph(0.06, 16), M.hair, hair, [s * 0.14, -0.04, 0.02], [0, 0, 0], [0.45, 1.5, 0.8]); }
    const tie = new THREE.MeshStandardMaterial({ color: o.tieCol ?? 0xc04040, roughness: 0.6 });
    if (hs === 'braid') {
      const b0 = joint(hair, [0, 0.0, -0.17]); let par = b0;
      for (let i = 0; i < 10; i++) { const j = joint(par, [0, i === 0 ? 0 : -0.045, i === 0 ? 0 : -0.004]); const r = 0.034 - i * 0.0018; mesh(sph(r, 16), M.hair, j, [0, 0, 0], [0, 0, (i % 2 ? 0.4 : -0.4)], [1.15, 0.9, 1]); braid.push(j); par = j; }
      mesh(new THREE.TorusGeometry(0.016, 0.006, 8, 16), tie, par, [0, -0.025, 0], [Math.PI / 2, 0, 0]);
      const tip = mesh(tuftGeo, M.hair, par, [0, -0.07, 0], [Math.PI, 0, 0], [0.5, 0.6, 0.5]);
    } else {
      for (const s of [-1, 1]) { const b0 = joint(hair, [s * 0.15, 0.03, -0.08]); mesh(new THREE.TorusGeometry(0.018, 0.007, 8, 16), tie, b0, [0, 0, 0], [0, 0, Math.PI / 2]); const j = joint(b0, [s * 0.02, -0.01, 0]); mesh(tuftGeo, M.hair, j, [s * 0.01, -0.06, 0], [Math.PI, 0, s * 0.4], [0.8, 0.75, 0.8]); braid.push(j); }
    }
  }
  if (o.hood) { const hd = mesh(sph(0.2, 40), topMat, head, [0, 0.03, -0.02], [0, 0, 0], [1.02, 1.05, 1.05]); hd.geometry = new THREE.SphereGeometry(0.2, 40, 30, 0.9 * Math.PI / 2 + Math.PI, Math.PI * 1.6, 0, Math.PI * 0.72); }

  // ---------- Zustand/Animation ----------
  const blinkSeed = (o.name || 'x').length * 1.37;
  const lerp = (a, b, k) => a + (b - a) * k;
  let state = {};
  function update(t, st = {}) {
    state = st;
    const ex = st.expr2 ? mixE(EXPR[st.expr || 'neutral'], EXPR[st.expr2], st.exprK ?? 0) : EXPR[st.expr || 'neutral'];
    const crouch = st.crouch ?? 0, walk = st.walk ?? 0, hm = st.handsMouth ?? 0, sign = st.sign ?? 0, flinch = st.flinch ?? 0, kneel = st.kneel ?? 0, reach = st.reach ?? 0;
    const ph = t * (st.stepRate ?? 4.2) + (st.phase ?? 0), br = Math.sin(t * (2.0 + blinkSeed * 0.1) + blinkSeed) * (1 + flinch * 0.6);
    // Hocke: Oberschenkel nach vorn, Knie gebeugt; Hüfthöhe aus Beinlängen berechnet
    const a1 = -1.3 * crouch - kneel * 1.45, a2 = 2.3 * crouch + kneel * 1.5;
    const legH = 0.42 * Math.cos(a1) + 0.44 * Math.cos(a1 + a2);
    hips.position.y = 0.92 - (0.86 - legH) + Math.abs(Math.sin(ph)) * 0.018 * walk - flinch * 0.02;
    hips.position.z = (Math.sin(-a1) * 0.42 - Math.sin(a1 + a2) * 0.44) * -0.35;
    hips.rotation.y = Math.sin(ph) * 0.06 * walk;
    legs.forEach(({ hip, knee, ankle }, i) => {
      const sg = i ? 1 : -1, sw = Math.sin(ph) * sg;
      hip.rotation.x = a1 + sw * 0.32 * walk * (1 - crouch * 0.4) + (i ? kneel * 0.9 : 0);
      knee.rotation.x = a2 + Math.max(0, -Math.cos(ph) * sg) * 0.55 * walk + (i ? -kneel * 0.6 : 0);
      ankle.rotation.x = -(hip.rotation.x + knee.rotation.x) * 0.85 + (st.tiptoe ?? 0) * 0.35;
      hip.rotation.z = sg * 0.04 * crouch;
    });
    spine.scale.set(1 + br * 0.006, 1 + br * 0.01, 1 + br * 0.008);
    spine.rotation.x = crouch * 0.55 + kneel * 0.2 + walk * 0.06 - flinch * 0.1 + (st.lean ?? 0);
    spine.rotation.y = -Math.sin(ph) * 0.05 * walk + (st.twist ?? 0);
    arms.forEach(({ sh, el, wr, s, fingers }, i) => {
      const sg = i ? -1 : 1;
      let rx = Math.sin(ph) * sg * 0.35 * walk * (1 - hm) + Math.sin(t * 0.9 + i) * 0.03 - crouch * 0.55;
      let rz = s * (0.12 + br * 0.012 + flinch * 0.15);
      let ex2 = -0.25 - 0.3 * walk - crouch * 0.4 - Math.sin(t * 1.1 + i) * 0.03 - flinch * 0.6;
      // Hände vor den Mund (beide)
      rx = lerp(rx, -1.3, hm); rz = lerp(rz, -s * 0.72, hm); ex2 = lerp(ex2, -2.25, hm);
      // Handzeichen (rechte Hand, s=1): flache Hand nach oben „Stopp/Leise"
      if (s === 1) { rx = lerp(rx, -1.1, sign); rz = lerp(rz, 0.25, sign); ex2 = lerp(ex2, -1.75, sign); }
      // Greifen nach vorn (linke Hand, s=-1)
      if (s === -1) { rx = lerp(rx, -1.3, reach); ex2 = lerp(ex2, -0.3, reach); }
      if (st.armL && s === -1) { rx = st.armL[0]; rz = st.armL[1]; ex2 = st.armL[2]; }
      if (st.armR && s === 1) { rx = st.armR[0]; rz = st.armR[1]; ex2 = st.armR[2]; }
      sh.rotation.set(rx, 0, rz); el.rotation.set(ex2, 0, 0);
      wr.rotation.set(0, s === 1 ? -sign * 1.4 : 0, 0);
      const curl = (st.fist ?? 0.2) + hm * 0.3;
      fingers.forEach(([a, b]) => { a.rotation.x = -curl * 0.9 * (1 - sign); b.rotation.x = 0.35 + curl * (1 - sign); });
    });
    headPivot.rotation.y = (st.yaw ?? 0) + Math.sin(t * 0.7 + blinkSeed) * 0.04;
    headPivot.rotation.x = (st.pitch ?? -0.04) - crouch * 0.3 - kneel * 0.15 + Math.sin(ph) * 0.015 * walk + flinch * 0.08;
    headPivot.rotation.z = (st.tilt ?? 0);
    const ex_ = (st.eyeX ?? 0) + Math.sin(t * 1.7 + blinkSeed) * 0.0012, ey_ = (st.eyeY ?? 0);
    eyeGroups.forEach(e => { e.position.x = ex_; e.position.y = ey_; });
    // Blinzeln: deterministisch pro Figur
    let blink = 0; for (let k = 0; k < 12; k++) { const tb = 0.7 + k * 2.3 + ((k * 7.31 + blinkSeed) % 1.3); blink = Math.max(blink, 1 - Math.min(1, Math.abs(t - tb) / 0.08)); }
    blink = ease(blink) * (st.noBlink ? 0 : 1);
    brows.forEach(({ g, s }) => { g.position.y = 0.072 + ex.browUp * 0.014; g.rotation.z = s * -ex.browIn * 0.32; g.position.x = s * (0.06 - Math.max(0, -ex.browIn) * 0.006); });
    lids.forEach(l => { l.rotation.x = -1.2 + Math.max(0, ex.lid) * 0.9 + Math.min(0, ex.lid) * 0.5 + blink * (1.45 - Math.max(0, ex.lid) * 0.9); });
    lowLids.forEach(l => { l.rotation.x = 1.2 - ex.low * 0.75 - blink * 0.2; });
    pupils.forEach(p => p.scale.setScalar(ex.pupil));
    buildMouth(ex.smile, ex.open + (st.talk ? Math.max(0, Math.sin(t * 13) * 0.5 + Math.sin(t * 7.3) * 0.3) * st.talk : 0) + (st.breathe ?? 0) * Math.max(0, br) * 0.15, ex.wide);
    cords.forEach((c, i) => { c.rotation.x = 0.24 + Math.sin(t * 1.8 + i) * 0.05; c.rotation.z = Math.sin(t * 1.3 + i * 2) * 0.04; });
    tufts.forEach((tf, i) => tf.rotation.y = Math.sin(t * 2 + i) * 0.03);
    braid.forEach((b, i) => { b.rotation.x = Math.sin(t * 1.4 + i * 0.5) * 0.04 + (i === 0 ? 0.25 + crouch * 0.4 : 0.03); b.rotation.z = Math.sin(t * 1.1 + i * 0.6) * 0.03 + Math.sin(ph) * 0.04 * walk; });
  }
  update(0, {});
  return { root, head, headPivot, spine, hips, update, eyeWorld: () => head.localToWorld(new THREE.Vector3(0, 0.02, 0.12)) };
}

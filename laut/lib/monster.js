// Der „Schattenläufer": mattschwarz, organische Fasern, feuchte Stellen, keine Augen,
// Maul mit mehreren Reihen Nadelzähnen, sechs Tentakel-Krallenarme, zuckender Fühler am Hinterkopf.
import * as THREE from 'three';
import { canvasTex, noise, heightCanvas, heightToNormal, rnd, reseed } from './tex.js';

const ease = x => x * x * (3 - 2 * x);
const cl = x => Math.max(0, Math.min(1, x));

// verjüngter Schlauch, dessen Form jedes Bild neu aus einer Kurve berechnet wird
class TaperTube {
  constructor(mat, seg = 48, rad = 12, r0 = 0.05, r1 = 0.008, parent, rfn = null) {
    this.seg = seg; this.rad = rad; this.r0 = r0; this.r1 = r1; this.rfn = rfn;
    const n = (seg + 1) * (rad + 1), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), idx = [];
    for (let i = 0; i <= seg; i++) for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; uv[k * 2] = i / seg * 4; uv[k * 2 + 1] = j / rad; }
    for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + rad + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    this.geo = new THREE.BufferGeometry(); this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); this.geo.setIndex(idx);
    this.mesh = new THREE.Mesh(this.geo, mat); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; parent.add(this.mesh);
    this.tip = new THREE.Group(); parent.add(this.tip);
  }
  set(points, bulge = 0) {
    const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const fr = curve.computeFrenetFrames(this.seg, false), pos = this.geo.attributes.position.array, P = new THREE.Vector3();
    for (let i = 0; i <= this.seg; i++) {
      const u = i / this.seg; curve.getPointAt(u, P);
      // Verjüngung + leichte Muskelwülste
      const r = this.rfn ? this.rfn(u) : (this.r0 + (this.r1 - this.r0) * Math.pow(u, 0.7)) * (1 + Math.sin(u * 34) * 0.05 * (1 - u) + bulge * Math.exp(-Math.pow((u - 0.12) * 7, 2)));
      const N = fr.normals[i], B = fr.binormals[i];
      for (let j = 0; j <= this.rad; j++) { const a = j / this.rad * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = (i * (this.rad + 1) + j) * 3;
        pos[k] = P.x + r * (c * N.x + s * B.x); pos[k + 1] = P.y + r * (c * N.y + s * B.y); pos[k + 2] = P.z + r * (c * N.z + s * B.z); }
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.computeVertexNormals(); this.geo.computeBoundingSphere();
    const end = curve.getPointAt(1), tg = curve.getTangentAt(1); this.tip.position.copy(end); this.tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg);
    return curve;
  }
}

export function makeMonster(opts = {}) {
  reseed(opts.seed ?? 4242);
  // Fasern: lange feine Längsstreifen + Noppen
  const fiberH = heightCanvas(512, 512, (g, w, h) => {
    for (let i = 0; i < 900; i++) { const x = rnd() * w, y = rnd() * h, l = 30 + rnd() * 90; g.strokeStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.15 + rnd() * 0.25})`; g.lineWidth = 0.8 + rnd() * 1.6; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y + (rnd() - 0.5) * 8, x + l * 0.6, y + (rnd() - 0.5) * 8, x + l, y + (rnd() - 0.5) * 6); g.stroke(); }
    g.globalAlpha = 0.5; for (let i = 0; i < 30; i++) { const x = rnd() * w, y = rnd() * h, gr = g.createRadialGradient(x, y, 1, x, y, 26); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 26, y - 26, 52, 52); }
  });
  const fiberN = heightToNormal(fiberH, 3.2, [3, 2]);
  const fiberC = canvasTex(512, 512, (g, w, h) => { noise(g, w, h, 14, '#0e0e10'); g.globalAlpha = 0.35; for (let i = 0; i < 500; i++) { g.strokeStyle = rnd() < 0.5 ? '#1c1a1e' : '#040404'; g.lineWidth = 1; const x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + rnd() * 60, y + (rnd() - 0.5) * 6); g.stroke(); } }, [3, 2]);
  const skin = new THREE.MeshPhysicalMaterial({ color: 0x18171a, map: fiberC, normalMap: fiberN, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.82, sheen: 0.35, sheenRoughness: 0.8, sheenColor: new THREE.Color(0x30343c) });
  const wet = new THREE.MeshPhysicalMaterial({ color: 0x0a0a0c, normalMap: fiberN, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.6 });
  const tooth = new THREE.MeshPhysicalMaterial({ color: 0xcfcabc, roughness: 0.42, clearcoat: 0.3, clearcoatRoughness: 0.5 });
  const gum = new THREE.MeshPhysicalMaterial({ color: 0x2a0a0c, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  const claw = new THREE.MeshPhysicalMaterial({ color: 0x2a2622, roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.5 });
  const mesh = (geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  const joint = (parent, pos) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };

  const root = new THREE.Group(); root.name = 'schattenlaeufer';
  const S = opts.scale ?? 1;
  const body = joint(root, [0, 0, 0]); body.scale.setScalar(S);
  const torso = joint(body, [0, 1.15, 0]); // Brustkorb-Zentrum, Blick in +z
  // Rumpf: ein durchgehender, organischer Körper (Hals → Brustkorb → Taille → Becken → Schwanzstummel)
  const sm = (a, b, x) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
  const bodyR = u => { const r = 0.1 + 0.17 * sm(0.0, 0.18, u) - 0.13 * sm(0.3, 0.55, u) + 0.06 * sm(0.5, 0.64, u) * (1 - sm(0.64, 0.8, u)) - 0.12 * sm(0.66, 1, u);
    return Math.max(0.018, r) * (1 + Math.sin(u * 46) * 0.035 * (1 - sm(0.6, 1, u)) ); };
  const bodyTube = new TaperTube(skin, 90, 28, 0, 0, torso, bodyR);
  const spineSegs = [];
  // Wirbel-Dornen entlang des Rückens (werden mitbewegt)
  const thorns = []; for (let i = 0; i < 14; i++) thorns.push(mesh(new THREE.ConeGeometry(0.022 - i * 0.001, 0.1 - i * 0.004, 8), skin, torso));
  // feuchte Stellen an den Schultergelenken
  // Hals + Kopf
  const neck = joint(torso, [0, 0.3, 0.62]);
  const head = joint(neck, [0, 0.0, 0.05]);
  // Schädel: lang, glatt, ohne Augen/Nase/Ohren
  const skull = joint(head, [0, 0, 0]);
  mesh(new THREE.SphereGeometry(1, 48, 32), skin, skull, [0, 0.07, 0.06], [0, 0, 0], [0.16, 0.14, 0.3]);
  mesh(new THREE.SphereGeometry(1, 40, 24), wet, skull, [0, 0.12, -0.06], [0.25, 0, 0], [0.12, 0.08, 0.2]); // feuchter Scheitelwulst
  for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(1, 24, 16), skin, skull, [s * 0.1, 0.04, 0.02], [0, s * 0.3, 0], [0.06, 0.08, 0.2]); // Wangenknochen-Wülste
  // Oberkiefer mit Zahnreihen
  const upperJaw = joint(skull, [0, 0.0, 0.08]);
  mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), skin, upperJaw, [0, 0.02, 0.06], [0, 0, 0], [0.15, 0.06, 0.25]);
  mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), gum, upperJaw, [0, 0.015, 0.05], [0, 0, 0], [0.13, 0.04, 0.22]);
  const lowerJaw = joint(skull, [0, -0.02, -0.06]);
  mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), skin, lowerJaw, [0, -0.02, 0.18], [Math.PI, 0, 0], [0.135, 0.07, 0.24]);
  mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), gum, lowerJaw, [0, -0.012, 0.18], [Math.PI, 0, 0], [0.12, 0.05, 0.21]);
  mesh(new THREE.SphereGeometry(1, 24, 16), gum, lowerJaw, [0, -0.03, 0.12], [0, 0, 0], [0.08, 0.025, 0.14]); // Zunge/Rachen
  // Nadelzähne: drei Reihen entlang des Kieferrands (oben nach unten, unten nach oben)
  const toothGeo = new THREE.ConeGeometry(1, 1, 12); toothGeo.translate(0, -0.5, 0);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 21; i++) {
    const a = (i / 20 - 0.5) * Math.PI * 0.9, inset = 1 - row * 0.12;
    const x = Math.sin(a) * 0.13 * inset, z = 0.06 + Math.cos(a) * 0.22 * inset, len = (0.07 - row * 0.015) * (0.75 + 0.5 * Math.cos(a)) * (0.8 + rnd() * 0.4);
    mesh(toothGeo, tooth, upperJaw, [x, 0.012 - row * 0.004, z], [0.15 + row * 0.12 + (rnd() - 0.5) * 0.2, 0, -Math.sin(a) * 0.25], [0.0048 - row * 0.0008, len * 1.15, 0.0048 - row * 0.0008]);
    const m = mesh(toothGeo, tooth, lowerJaw, [x * 0.92, -0.008 + row * 0.004, z + 0.115], [Math.PI - 0.15 - row * 0.12 + (rnd() - 0.5) * 0.2, 0, Math.sin(a) * 0.25], [0.0045 - row * 0.0008, len, 0.0045 - row * 0.0008]);
  }
  // Speichelfäden (feucht) zwischen den Kiefern – passen sich der Maulöffnung an
  const drool = [];
  for (const s of [-0.06, 0.03, 0.08]) { const d = mesh(new THREE.CylinderGeometry(0.0025, 0.0018, 1, 6), wet, skull, [s, 0, 0.2]); drool.push(d); }

  // Fühler am Hinterkopf (zuckt, richtet sich auf Geräusche aus)
  const feelerBase = joint(head, [0, 0.13, -0.18]);
  const feeler = new TaperTube(wet, 28, 8, 0.022, 0.004, feelerBase);
  const feelerTip = mesh(new THREE.SphereGeometry(0.012, 12, 10), skin, feeler.tip, [0, 0.004, 0]);

  // Sechs Tentakel-Arme mit Krallen
  const arms = [];
  const sockets = [[0.2, 0.06, 0.32], [0.22, -0.02, 0.08], [0.15, -0.12, -0.3]];
  sockets.forEach((p, k) => [-1, 1].forEach(s => {
    const base = joint(torso, [s * p[0], p[1], p[2]]);
    
    const tube = new TaperTube(skin, 72, 14, 0.075 - k * 0.01, 0.01, base);
    // Krallen: ein großer Hakenkrallen + zwei kleine
    const hookGeo = new THREE.TorusGeometry(0.06, 0.012, 8, 16, Math.PI * 0.6); { const P = hookGeo.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getY(i), P.getX(i)); const tp = cl(1 - a / (Math.PI * 0.6)); const c = new THREE.Vector3(Math.cos(a) * 0.06, Math.sin(a) * 0.06, 0); const v = new THREE.Vector3(P.getX(i), P.getY(i), P.getZ(i)).sub(c).multiplyScalar(0.25 + 0.75 * tp); P.setXYZ(i, c.x + v.x, c.y + v.y, c.z + v.z); } hookGeo.computeVertexNormals(); }
    for (let c = 0; c < 3; c++) { const g = joint(tube.tip, [0, 0, 0]); g.rotation.set(0, c * 2.1, 0); mesh(hookGeo, claw, g, [-0.06 * (c ? 0.6 : 1), 0.0, 0], [0, 0, -0.3], c ? [0.6, 0.6, 0.6] : [1, 1, 1]); }
    arms.push({ base, tube, s, k, ph: k * 2.1 + (s > 0 ? 0 : Math.PI) });
  }));

  // ---------- Animation ----------
  let lastTwitch = -1;
  function update(t, st = {}) {
    const walk = st.walk ?? 0, rear = st.rear ?? 0, jaw = st.jaw ?? 0, speed = st.speed ?? 1, ph = t * 2.6 * speed + (st.phase ?? 0);
    const breathe = Math.sin(t * 1.6) * 0.5 + 0.5;
    torso.position.y = 1.15 + rear * 0.35 + Math.sin(ph * 2) * 0.03 * walk + breathe * 0.015;
    torso.rotation.x = -0.12 - rear * 0.45 + Math.sin(ph * 2) * 0.02 * walk;
    torso.rotation.z = Math.sin(ph) * 0.04 * walk;
    { const pts = [], sw = i => Math.sin(ph - i * 0.7) * 0.03 * walk + Math.sin(t * 0.8 - i * 0.5) * 0.015;
      const ctrl = [[0, 0.3, 0.62], [0, 0.2, 0.4], [0, 0.08, 0.15], [0, 0.0, -0.12], [0, -0.04, -0.4], [0, -0.1, -0.62], [0, -0.28, -0.85], [0, -0.5 + rear * 0.2, -1.05]];
      ctrl.forEach((c, i) => pts.push(new THREE.Vector3(c[0] + sw(i), c[1] + breathe * 0.01 * (i < 4 ? 1 : 0), c[2])));
      const curve = bodyTube.set(pts);
      thorns.forEach((th, i) => { const u = 0.12 + i * 0.05, p = curve.getPointAt(u), tg = curve.getTangentAt(u); const up = new THREE.Vector3(0, 1, 0).sub(tg.clone().multiplyScalar(tg.y)).normalize(); th.position.copy(p).addScaledVector(up, bodyR(u) * 0.95); th.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up.clone().addScaledVector(tg, -0.6).normalize()); }); }
    // Kopf: tastend, ohne Augen – pendelt, richtet sich nach Geräuschen
    head.rotation.y = (st.headYaw ?? 0) + Math.sin(t * 0.9) * 0.12 * (st.search ?? 1);
    head.rotation.x = (st.headPitch ?? 0.15) + Math.sin(t * 1.3) * 0.05;
    head.rotation.z = Math.sin(t * 0.7) * 0.08 * (st.search ?? 1) + (st.headTilt ?? 0);
    const jo = ease(cl(jaw));
    lowerJaw.rotation.x = 0.05 + jo * 0.75; upperJaw.rotation.x = -jo * 0.18;
    drool.forEach((d, i) => { const hgt = 0.01 + jo * (0.12 + i * 0.02); d.scale.set(1, hgt, 1); d.position.y = -hgt / 2 - 0.0; d.position.z = 0.17 + i * 0.012; d.visible = jo > 0.05; });
    // Fühler: Ruhe leicht nach hinten oben; Zucken = schnelle, kurze Ausrichtung (weich interpoliert, kein Einzelbild-Sprung)
    let aim = st.feelerAim ?? 0, tw = 0;
    for (const tt of (st.twitches || [])) { const d = t - tt; if (d > 0 && d < 0.5) tw = Math.max(tw, Math.sin(cl(d / 0.5) * Math.PI) * (1 - d * 1.2)); }
    const tr = Math.sin(t * 23) * 0.02 + Math.sin(t * 37) * 0.012; // Zittern
    const fp = [];
    for (let i = 0; i <= 5; i++) { const u = i / 5; const yaw = aim * u + tr * u + tw * 0.5 * Math.sin(u * 2) , up = 0.9 - u * 0.25 + (st.feelerUp ?? 0) * u + tw * 0.25 * u;
      fp.push(new THREE.Vector3(Math.sin(yaw) * 0.45 * u, Math.sin(up) * 0.4 * u + 0.02 * Math.sin(t * 3 + u * 4), -Math.cos(up) * 0.35 * u * Math.cos(yaw))); }
    feeler.set(fp);
    // Arme: untere 4 tragen und „gehen", obere 2 tasten/greifen in der Luft
    const P = new THREE.Vector3();
    arms.forEach((a, n) => {
      const { s, k } = a, pts = [];
      const reach = st.reach && st.reach[n] != null ? st.reach[n] : null;
      if (k === 0 && !(st.armsDown)) { // vordere Arme: erhoben, schlängeln, Krallen nach vorn gekrümmt
        const strike = st.strike ?? 0;
        for (let i = 0; i <= 9; i++) { const u = i / 9, wv = Math.sin(u * 5.5 - t * 1.6 + a.ph), wv2 = Math.cos(u * 4 - t * 1.1 + a.ph * 1.7);
          pts.push(new THREE.Vector3(s * (0.04 + u * (0.5 - strike * 0.3) + wv * 0.1 * u), 0.05 + Math.sin(u * 2.6) * (0.42 + rear * 0.2) - u * u * 0.55 + wv2 * 0.08 * u, u * (0.35 + strike * 1.0) + Math.sin(u * 3.2) * 0.25 + wv * 0.06 * u)); }
        // Krallenspitze nach innen einrollen
        const L = pts.length; pts[L - 1].x -= s * 0.08; pts[L - 1].y -= 0.06;
      } else { // tragende Arme: hoher Bogen nach außen, S-Kurve, Spitze rollt sich auf dem Boden ein; Fußpunkt wandert im Gang
        const g = (ph + a.ph) % (Math.PI * 2), lift = Math.max(0, Math.sin(g)) * walk, slide = Math.cos(g) * 0.3 * walk;
        const fx = s * (0.95 + k * 0.08), fz = (k === 1 ? 0.45 : -0.55) + slide, fy = -torso.position.y + lift * 0.2;
        const B = a.base.position;
        const foot = new THREE.Vector3(fx - B.x, fy - B.y, fz - B.z);
        for (let i = 0; i <= 10; i++) { const u = i / 10, wv = Math.sin(u * 7 + t * 1.2 + a.ph) * (1 - u) * u;
          const arch = Math.sin(Math.pow(u, 0.8) * Math.PI) * 0.55;
          pts.push(new THREE.Vector3(foot.x * Math.pow(u, 0.85) + s * wv * 0.12, foot.y * u * u + arch * 0.9 * (1 - u * 0.4), foot.z * u + wv * 0.15)); }
        // eingerollte Spitze am Boden
        const L = pts.length, e = pts[L - 1].clone(); pts[L - 1] = e.clone().add(new THREE.Vector3(s * 0.12, 0.02, 0.06)); pts.push(e.clone().add(new THREE.Vector3(s * 0.2, 0.06, 0.0)));
      }
      if (reach) { const r = reach; pts[pts.length - 1].lerp(new THREE.Vector3(...r.p), r.k); pts[pts.length - 2].lerp(new THREE.Vector3(...r.p).multiplyScalar(0.85), r.k * 0.8); }
      a.tube.set(pts, 0.25);
    });
  }
  update(0);
  return { root, head, torso, update };
}

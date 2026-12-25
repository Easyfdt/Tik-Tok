// ---------- Overlay ----------
const vig = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const r = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.75); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
  const id = g.getImageData(0, 0, W, H); let s2 = 99;
  for (let i = 0; i < id.data.length; i += 4) { s2 = (s2 * 16807) % 2147483647; const v = s2 / 2147483647; if (v < 0.5) { const k = (0.5 - v) * 0.1; const a0 = id.data[i + 3] / 255; id.data[i + 3] = (a0 + k * (1 - a0)) * 255; } }
  g.putImageData(id, 0, 0); return c; })();
function wrap(text, maxW) { const words = text.split(' '), lines = []; let cur = ''; for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (ctx.measureText(tt).width > maxW) { lines.push(cur); cur = w; } else cur = tt; } lines.push(cur); return lines; }
function drawText(text, y, font, color = '#efeadc', lh = 72) {
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = font;
  const lines = wrap(text, W * 0.82); const y0 = y - (lines.length - 1) * lh / 2;
  lines.forEach((l, i) => { ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(l, W / 2, y0 + i * lh); ctx.fillStyle = color; ctx.fillText(l, W / 2, y0 + i * lh); });
  ctx.restore();
}
function drawCaps(t) {   // TikTok-Untertitel: max. 4 Wörter, aktuelles Wort farbig
  const s = TL.subs.find(x => t >= x[0] && t < x[1]); if (!s) return;
  const [t0, , ws, isMia] = s;
  ctx.save(); ctx.font = '800 64px Inter, "DejaVu Sans", sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const items = ws.map(w => { const tx = w[0]; return { tx, ts: w[1], wd: ctx.measureText(tx).width }; });
  const sp = 20, maxW = W * 0.86, lines = [[]]; let lw = 0;
  for (const it of items) { const ln = lines[lines.length - 1]; if (ln.length && lw + sp + it.wd > maxW) { lines.push([it]); lw = it.wd; } else { lw += (ln.length ? sp : 0) + it.wd; ln.push(it); } }
  let cur = -1; items.forEach((it, i) => { if (t >= it.ts - 0.03) cur = i; });
  const cy = H * 0.7, lh = 82, y0 = cy - (lines.length - 1) * lh / 2, pop = 0.9 + 0.1 * ease((t - t0) / 0.12);
  ctx.translate(W / 2, cy); ctx.scale(pop, pop); ctx.translate(-W / 2, -cy);
  let idx = 0;
  lines.forEach((ln, li) => { const tw = ln.reduce((a, it) => a + it.wd, 0) + sp * (ln.length - 1); let x = W / 2 - tw / 2;
    for (const it of ln) { ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(0,0,0,0.92)'; ctx.strokeText(it.tx, x, y0 + li * lh);
      ctx.fillStyle = idx === cur ? (isMia ? '#ff6a55' : '#ffd23c') : (isMia ? '#ffd6cc' : '#ffffff'); ctx.fillText(it.tx, x, y0 + li * lh); x += it.wd + sp; idx++; } });
  ctx.restore();
}

window.renderFrame = (f) => {
  const t = f / FPS; TT = t;
  const s = TL.shots.find(x => t >= x.t0 && t < x.t1) || TL.shots[TL.shots.length - 1];
  SHOT[s.name](t - s.t0, Math.min(s.t1, TL.duration) - s.t0); if (typeof NACH !== 'undefined') NACH(); schwenk(s, t);
  renderer.render(scene, cam);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  nachziehen(); ctx.drawImage(vig, 0, 0);
  if (typeof GRAFIK !== 'undefined' && GRAFIK[s.name]) { ctx.save(); GRAFIK[s.name](t - s.t0, Math.min(s.t1, TL.duration) - s.t0, t); ctx.restore(); } if (typeof IMMER !== 'undefined') IMMER(t);
  drawCaps(t);
  if (TL.title) titelbild(t);
  return out.toDataURL('image/jpeg', 0.92).split(',')[1];
};
window.__dbg = { scene, cam, THREE }; window.ready = true;
</script></body></html>

let TT = 0;
window.renderFrame = (f) => {
  const t = f / FPS; TT = t;
  const s = TL.shots.find(x => t >= x.t0 && t < x.t1) || TL.shots[TL.shots.length - 1];
  SHOT[s.name](t - s.t0, s.t1 - s.t0);
  renderer.render(scene, cam);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  ctx.drawImage(vig, 0, 0);
  if (window.HUDDRAW) window.HUDDRAW(t);
  if (TL.title && t > TL.title[0] && t < TL.title[1]) { const a = Math.min(1, (t - TL.title[0]) / 0.3, (TL.title[1] - t) / 0.4); ctx.globalAlpha = a;
    drawText(TL.title[2], H * 0.33, '600 124px Corm, Georgia, serif', '#f2ede0'); drawText('TEIL 1', H * 0.395, '700 38px "DejaVu Sans", sans-serif', '#ffd84a'); ctx.globalAlpha = 1; }
  if (TL.follow && t >= TL.follow[0] && t < TL.follow[1]) { const a = Math.min(1, (t - TL.follow[0]) / 0.35, (TL.follow[1] - t) / 0.45); const sc = 0.92 + 0.08 * ease((t - TL.follow[0]) / 0.35);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, H * 0.17); ctx.scale(sc * 1.3, sc * 1.3); ctx.font = '800 50px "DejaVu Sans", sans-serif'; const tx = 'FOLG MYSTERY LOST'; const tw = ctx.measureText(tx).width; const pw = tw + 150, ph = 104;
    ctx.fillStyle = 'rgba(8,10,12,0.72)'; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 52); ctx.fill(); ctx.strokeStyle = 'rgba(255,216,74,0.9)'; ctx.lineWidth = 4; ctx.stroke();
    const cx = -pw / 2 + 58; ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(cx, 0, 30, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(cx - 15, -4, 30, 8); ctx.fillRect(cx - 4, -15, 8, 30);
    ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(tx, cx + 46, 2);
    ctx.font = '700 30px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(TL.follow[2] || '', 0, ph / 2 + 36); ctx.fillStyle = '#f4d890'; ctx.fillText(TL.follow[2] || '', 0, ph / 2 + 36);
    ctx.restore(); }
  drawCaps(t);
  if (TL.cta && t >= TL.cta[0]) { const a = Math.min(1, (t - TL.cta[0]) / 0.4); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(0, H * 0.11, W, H * 0.23);
    const parts = TL.cta[1].split(' · '); parts.forEach((p, i) => drawText(p, H * (0.155 + i * 0.055), '600 82px Corm, Georgia, serif', '#f2ede0', 86));
    drawText(TL.cta[2], H * (0.18 + parts.length * 0.055), '700 34px "DejaVu Sans", sans-serif', '#f4d890', 44); ctx.globalAlpha = 1; }
  return out.toDataURL('image/jpeg', 0.92).split(',')[1];
};
window.__dbg = { scene, cam, THREE, sara, tom, fake }; window.ready = true;
</script></body></html>

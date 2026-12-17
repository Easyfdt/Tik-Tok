function audio() {
  const X = mixer({ nora: 'volume=1.1,' }, 103);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('aufzug'), marks.los, marks.stop + 0.4, 0.6));
  fx.push(bed(OWN('aufzug'), marks.zu + 1.0, TOTAL, 0.6));
  fx.push(bed(OWN('keller'), marks.tuer - 0.3, marks.weg + 0.5, 0.6));
  fx.push(bed(path.join(__dirname, 'assets/schaufenster/stadt.mp3'), 0, L('n00').t0 + L('n00').d * 0.4, 0.4));
  fx.push(one(OWN('knopf'), marks.knopf2 - 0.05, 1.0)); fx.push(one(OWN('knopf'), marks.zu - 0.3, 1.0));
  fx.push(one(OWN('gitter'), marks.tuer - 0.1, 0.9)); fx.push(one(OWN('gitter'), marks.zu, 0.9));
  fx.push(one(OWN('stuhl'), marks.stuhl - 0.1, 1.1));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  hit(WtE('n02', 'aus') + 0.05, 0.65, 0.9);
  sting(WtE('n04', 'Keller') + 0.05, 0.9);
  riser(marks.tuer, 1.8, 0.35);
  heart(L('n06').t0, L('n08').t0 + L('n08').d, 0.36);
  sting(WtE('n06', 'Name') + 0.05, 0.8);
  hit(WtE('n06', 'feucht') + 0.05, 0.7, 0.7);
  riser(WtE('n08', 'Kabine'), 1.8, 0.35); hit(WtE('n08', 'Kabine') + 0.05, 0.6, 0.95);
  X.finish();
}

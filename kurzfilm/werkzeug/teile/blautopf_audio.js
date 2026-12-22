function audio() {
  const X = mixer({ san: 'volume=1.3,', tom: 'volume=1.2,highpass=f=300,lowpass=f=3200,' }, 238);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('teich'), 0, Wt('n02', 'Zwanzig'), 0.4));
  fx.push(bed(OWN('unterwasser'), Wt('n02', 'Zwanzig'), L('n06').t0, 0.45));
  fx.push(bed(OWN('teich'), L('n06').t0, TOTAL, 0.35));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'Und'), 0.35, 0.8);
  fx.push(one(OWN('leine'), marks.spannt, 0.7));
  heart(L('s00').t0, L('n06').t0, 0.2);
  hit(marks.gesicht, 0.45, 0.85);
  fx.push(one(OWN('auftauchen'), L('n05').t0 + 0.2, 0.5));
  sting(marks.leer, 0.6);
  fx.push(one(OWN('funk'), marks.lachen - 0.3, 0.8));
  hit(marks.nie, 0.35, 0.85);
  riser(L('n07').t0 - 0.2, 1.0, 0.3); sting(L('n07').t0, 0.85);
  X.finish();
}

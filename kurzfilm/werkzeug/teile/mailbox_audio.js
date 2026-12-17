function audio() {
  const PH = 'highpass=f=320,lowpass=f=3400,';
  const X = mixer({ mama: PH + 'volume=1.35,', vater: PH + 'lowpass=f=2400,aecho=0.8:0.7:70|160:0.3|0.18,volume=1.0,', zahl: 'highpass=f=200,lowpass=f=3600,aecho=0.8:0.6:50|120:0.25|0.12,volume=1.25,', lea: 'volume=1.1,' }, 101);
  const { fx, bed, one, sting, hit, riser, heart, S } = X;
  fx.push(bed(OWN('raum'), 0, TOTAL, 0.55));
  fx.push(bed(OWN('rausch'), marks.msg0, marks.msg1 + 0.4, 0.22, ',highpass=f=400'));
  fx.push(bed(OWN('rausch'), marks.over + 0.3, TOTAL, 0.08, ',highpass=f=600'));
  fx.push(one(OWN('vibra'), marks.vib - 0.1, 0.9));
  fx.push(one(OWN('rascheln'), WtE('n06', 'Zimmer') + 0.05, 0.9));
  fx.push(one(OWN('klopf'), marks.klopf, 1.2));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  hit(WtE('x00', 'Lea', 3) + 0.1, 0.75, 0.6);
  sting(WtE('n02', 'tot') + 0.05, 0.9);
  riser(WtE('m01', 'Flur'), 1.6, 0.3);
  hit(marks.over + 0.05, 0.65, 0.7);
  heart(L('z00').t0, L('l00').t0 + L('l00').d, 0.38);
  sting(WtE('n04b', 'Schritte') + 0.05, 0.8);
  riser(Wt('n06', 'Hinter'), 1.8, 0.35); hit(Wt('n06', 'Hinter') + 0.02, 0.6, 0.85);
  sting(WtE('n07', 'Live') + 0.05, 0.75);
  riser(WtE('n07', 'Wohnung'), 1.6, 0.35); hit(WtE('n07', 'Wohnung') + 0.05, 0.6, 0.95);
  X.finish();
}

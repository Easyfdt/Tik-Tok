function audio() {
  const X = mixer({ paul: 'volume=1.1,' }, 137);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wald'), 0, TOTAL, 0.6));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  hit(WtE('n00', 'Teufel') + 0.05, 0.6, 0.8);
  fx.push(one(OWN('wackel'), Wt('n01', 'Und') - 0.2, 0.45));
  sting(WtE('n01', 'fallen') + 0.05, 0.7);
  riser(Wt('n02', 'Im') - 1.0, 1.0, 0.3); hit(WtE('n02', 'Laub') + 0.05, 0.55, 0.85);
  sting(WtE('n03', 'jemanden') + 0.05, 0.7);
  heart(L('n04').t0, L('n05').t0 + L('n05').d, 0.34);
  hit(WtE('n04', 'leer') + 0.05, 0.6, 0.85); sting(WtE('n04', 'frisch') + 0.05, 0.7);
  fx.push(one(OWN('wackel'), L('p01').t0 - 1.5, 0.7));
  fx.push(one(OWN('wackel'), Wt('n05', 'Sie') - 0.2, 0.8));
  hit(WtE('n05', 'Gestalt') + 0.05, 0.6, 0.9);
  hit(WtE('n06', 'Weggekratzt') + 0.05, 0.6, 0.9);
  fx.push(one(OWN('wackel'), L('n07').t0 - 0.3, 1.0));
  riser(Wt('n07', 'Leg') - 1.2, 1.2, 0.4); hit(WtE('n07', 'sicher') + 0.05, 0.65, 1.0);
  X.finish();
}

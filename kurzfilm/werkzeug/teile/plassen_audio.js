function audio() {
  const X = mixer({ gerd: 'volume=1.1,', frau: 'volume=1.0,aecho=0.8:0.7:60|120:0.35|0.2,' }, 127);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('winter'), 0, TOTAL, 0.6));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  sting(WtE('n00', 'Weiß') + 0.05, 0.7);
  hit(WtE('n00', 'Kinder') + 0.05, 0.6, 0.85);
  sting(WtE('n01', 'Menschen') + 0.05, 0.7);
  riser(Wt('n02a', 'Kleine') - 1.0, 1.0, 0.3); hit(WtE('n02a', 'Paar') + 0.05, 0.55, 0.8);
  riser(L('n02b').t0 - 0.8, 0.8, 0.3); hit(WtE('n02b', 'auf') + 0.05, 0.65, 0.95);
  sting(WtE('n04', 'Frau') + 0.05, 0.75);
  heart(Wt('n04', 'Sie'), L('n05').t0 + L('n05').d, 0.34);
  riser(Wt('n05', 'Unter') - 1.2, 1.2, 0.35); hit(WtE('n05', 'Gesicht') + 0.05, 0.65, 1.0);
  sting(WtE('n06', 'eigenes') + 0.05, 0.75);
  hit(WtE('n07', 'aus') + 0.05, 0.6, 0.9);
  fx.push(one(OWN('fuesse'), Wt('n07', 'unten'), 0.75));
  riser(Wt('n07', 'Bist') - 1.0, 1.4, 0.4); hit(WtE('n07', 'Nächste') + 0.05, 0.65, 1.0);
  X.finish();
}

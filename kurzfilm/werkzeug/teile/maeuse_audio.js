function audio() {
  const X = mixer({ jana: 'volume=1.1,' }, 224);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('ufer'), 0, TOTAL, 0.45));
  fx.push(bed(OWN('pfeifen'), 0, FLASH, 0.4)); fx.push(one(OWN('kratzen'), 0, 0.5, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(WtE('n00', 'nichts') + 0.05, 0.6, 0.85);
  sting(WtE('n01', 'brannte') + 0.05, 0.7);
  fx.push(bed(OWN('pfeifen'), Wt('n01', 'pfeifen') - 0.2, Wt('n01', 'Er') + 1.5, 0.28));
  sting(WtE('n01', 'nach') + 0.05, 0.7);
  fx.push(one(OWN('kratzen'), marks.kratz - 0.1, 0.6, ',atrim=0:6,afade=out:st=5:d=1'));
  hit(marks.auf, 0.55, 0.85);
  fx.push(bed(OWN('pfeifen'), marks.pfeif - 0.2, marks.lauter, 0.25));
  hit(marks.licht, 0.6, 0.9); sting(WtE('n05', 'an', 2) + 0.05, 0.8);
  heart(L('n05').t0, marks.still, 0.3);
  hit(marks.dosen, 0.6, 0.9);
  fx.push(bed(OWN('pfeifen'), marks.lauter, marks.still, 0.5));
  sting(WtE('n07', 'gegeben') + 0.05, 0.75);
  fx.push(one(OWN('kratzen'), marks.schnauze - 0.6, 0.55, ',atrim=0:5,afade=out:st=4:d=1'));
  riser(marks.schnauze - 1.2, 1.2, 0.4); hit(WtE('n07', 'herein') + 0.05, 0.65, 1.0);
  X.finish();
}

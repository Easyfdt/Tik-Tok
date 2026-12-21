function audio() {
  const X = mixer({ felix: 'volume=1.1,', stimme: 'volume=1.25,' }, 225);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('see'), 0, TOTAL, 0.5));
  fx.push(one(OWN('seil'), 0, 0.45, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('seil'), marks.riss - 0.3, 0.4, ',atrim=0:3,afade=out:st=2:d=1')); hit(marks.riss, 0.6, 0.85);
  sting(L('s00').t0 - 0.1, 0.8);
  fx.push(one(OWN('seil'), marks.seil, 0.45, ',atrim=0:6,afade=out:st=5:d=1'));
  hit(marks.still, 0.5, 0.8); riser(marks.gestalt - 1.2, 1.2, 0.35); hit(marks.gestalt, 0.6, 0.9);
  fx.push(one(OWN('seil'), marks.spann - 0.1, 0.55, ',atrim=0:7,afade=out:st=6:d=1'));
  heart(marks.spann, L('n07').t0 + L('n07').d, 0.3);
  hit(L('f01').t0 - 0.05, 0.5, 0.8);
  sting(WtE('n06', 'Seil') + 0.05, 0.75);
  hit(marks.locker, 0.6, 0.9);
  fx.push(one(OWN('klopfen'), marks.klopf - 0.2, 0.9, ',atrim=0:6,afade=out:st=5:d=1'));
  X.finish();
}

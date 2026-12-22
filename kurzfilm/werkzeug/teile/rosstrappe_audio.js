function audio() {
  const X = mixer({ daniel: 'volume=1.1,' }, 230);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wind'), 0, TOTAL, 0.55));
  fx.push(one(OWN('atem'), 0, 0.7, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('huf'), Wt('n00', 'Auf') - 0.3, 0.4, ',atrim=0:3,afade=out:st=2:d=1'));
  fx.push(one(OWN('huf'), marks.leap, 0.6, ',atrim=0:7,afade=out:st=6:d=1'));
  hit(Wt('n01', 'So') + 0.4, 0.7, 0.9);
  sting(WtE('n04', 'Daniel') + 0.05, 0.75);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.32);
  fx.push(one(OWN('atem'), marks.breath + 1.2, 0.75, ',atrim=0:14,afade=out:st=12:d=2'));
  fx.push(one(OWN('atem'), marks.path + 2, 0.45, ',atrim=0:12,afade=out:st=10:d=2'));
  riser(L('n07').t0 - 1.0, 1.0, 0.35); hit(Wt('n07', 'Sie') - 0.1, 0.6, 0.9);
  hit(marks.rise, 0.6, 0.9); sting(WtE('n07', 'auf') + 0.05, 0.85);
  X.finish();
}

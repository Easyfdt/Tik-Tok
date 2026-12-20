function audio() {
  const X = mixer({ lukas: 'volume=1.1,' }, 222);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('rhein'), 0, TOTAL, 0.55));
  fx.push(bed(OWN('gesang'), 0, FLASH, 0.4)); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(bed(OWN('gesang'), marks.sing, L('n01').t0 + 4, 0.2));
  hit(WtE('n01', 'sie', 2) + 0.05, 0.6, 0.85);
  sting(WtE('n01', 'gesunken') + 0.05, 0.7);
  fx.push(bed(OWN('gesang'), Wt('n02', 'Lied') - 0.3, marks.stop, 0.16));
  riser(Wt('n04', 'Oben'), 1.2, 0.35); hit(WtE('n04', 'Frau') + 0.05, 0.6, 0.9);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.32);
  fx.push(one(OWN('echolot'), Wt('n05', 'Echolot') - 0.2, 0.5, ',atrim=0:9,afade=out:st=8:d=1'));
  hit(L('l01').t0 - 0.05, 0.5, 0.8);
  hit(marks.stop, 0.65, 0.95);
  sting(WtE('n06', 'oben') + 0.05, 0.75);
  sting(WtE('n07', 'an') + 0.05, 0.8);
  riser(Wt('n07', 'Und'), 1.3, 0.4); hit(WtE('n07', 'zu') + 0.05, 0.65, 1.0);
  X.finish();
}

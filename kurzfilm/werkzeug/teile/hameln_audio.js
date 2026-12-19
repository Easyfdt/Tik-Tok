function audio() {
  const X = mixer({ sabine: 'volume=1.1,' }, 211);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('gasse'), 0, TOTAL, 0.5));
  fx.push(bed(OWN('floete'), 0, FLASH, 0.35)); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(bed(OWN('floete'), Wt('n00', 'spielte'), L('n01').t0 + L('n01').d * 0.55, 0.22));
  hit(WtE('n01', 'zurück') + 0.05, 0.6, 0.85);
  sting(WtE('n01', 'Bungelosenstraße') + 0.05, 0.7);
  fx.push(bed(OWN('floete'), Wt('n02', 'Musik'), marks.stop, 0.12, ',volume=1'));
  hit(WtE('n02', 'leer') + 0.05, 0.6, 0.9);
  fx.push(one(OWN('schritte'), Wt('n04', 'rannte'), 0.5, ',atrim=0:4,afade=out:st=3.4:d=0.6'));
  fx.push(bed(OWN('floete'), Wt('n04', 'lauter'), marks.stop, 0.22));
  riser(Wt('n04', 'Und') - 1.0, 1.4, 0.35); hit(WtE('n04', 'Kinder') + 0.05, 0.6, 0.9);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.32);
  sting(WtE('n05', 'Tim') + 0.05, 0.7);
  hit(L('s01').t0 - 0.05, 0.5, 0.8);
  hit(marks.stop, 0.65, 0.95);
  sting(WtE('n07', 'hundertdreißig') + 0.05, 0.8);
  fx.push(bed(OWN('floete'), Wt('n07', 'Flöte'), TOTAL, 0.3));
  fx.push(one(OWN('schritte'), marks.go, 0.55, ',atrim=0:9,afade=out:st=8:d=1'));
  riser(Wt('n07', 'Und') - 1.0, 1.3, 0.4); hit(WtE('n07', 'mit') + 0.05, 0.65, 1.0);
  X.finish();
}

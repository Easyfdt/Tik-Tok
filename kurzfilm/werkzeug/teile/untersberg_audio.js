function audio() {
  const X = mixer({ lena: 'volume=1.05,', mandl: 'volume=1.1,' }, 231);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wind'), 0, L('n05').t0 - 0.5, 0.55));
  fx.push(bed(OWN('halle'), L('n05').t0 - 0.5, Wt('n06', 'Sie'), 0.6));
  fx.push(bed(OWN('wind'), Wt('n06', 'Sie'), TOTAL, 0.6));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('schritte'), L('n02').t0, 0.5, ',atrim=0:5,afade=out:st=4:d=1'));
  sting(Wt('n02', 'Und') + 0.05, 0.7);
  fx.push(one(OWN('tuer'), marks.door, 0.8));
  hit(Wt('n05', 'Und') - 0.1, 0.6, 0.7);
  heart(L('m00').t0, L('n07').t0 + L('n07').d, 0.3);
  fx.push(one(OWN('schritte'), Wt('n06', 'Sie'), 0.7, ',atrim=0:8,afade=out:st=7:d=1'));
  riser(L('n07').t0 - 0.2, 1.0, 0.3); hit(Wt('n07', 'Der') - 0.1, 0.6, 0.85);
  fx.push(one(OWN('tuer'), marks.close, 0.6, ',asetrate=36000,aresample=44100'));
  fx.push(one(OWN('klopfen'), marks.knock + 0.3, 1.0)); sting(marks.knock + 0.2, 0.85);
  X.finish();
}

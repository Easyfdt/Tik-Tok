function audio() {
  const X = mixer({ emre: 'volume=1.05,', gold: 'volume=2.3,aecho=0.8:0.6:60:0.3,' }, 232);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('nacht'), 0, L('n07').t0, 0.55));
  fx.push(bed(OWN('harfe'), L('n01').t0, Wt('n01', 'Bis'), 0.35));
  fx.push(bed(OWN('harfe'), Wt('n02', 'Und'), L('n06').t0 + L('n06').d, 0.3));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'Am') - 0.1, 0.6, 0.8);
  fx.push(one(OWN('schritte'), Wt('n04', 'Und'), 0.75, ',atrim=0:6,afade=out:st=5:d=1'));
  sting(Wt('n04', 'Direkt'), 0.8);
  heart(L('g00').t0, L('n06').t0 + L('n06').d, 0.32);
  fx.push(one(OWN('atem'), Wt('n05', 'Und') + 0.6, 0.5, ',atrim=0:4,afade=out:st=3:d=1'));
  hit(marks.hand + 1.0, 0.6, 0.85);
  fx.push(one(OWN('schloss'), Wt('n07', 'Er'), 0.5));
  fx.push(one(OWN('rieseln'), Wt('n07', 'Und'), 0.9, ',atrim=0:6,afade=out:st=5:d=1'));
  fx.push(one(OWN('schritte'), Wt('n07', 'Und', 2), 0.3, ',atrim=0:4,afade=out:st=3:d=1'));
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  X.finish();
}

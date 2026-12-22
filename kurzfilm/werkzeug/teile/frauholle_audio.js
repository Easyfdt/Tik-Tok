function audio() {
  const X = mixer({ mira: 'volume=1.3,', holle: 'volume=1.6,lowpass=f=2600,aecho=0.8:0.7:120:0.45,' }, 232);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wald'), 0, TOTAL, 0.5));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('summen'), L('n00').t0 + 9, 0.3, ',atrim=0:8,afade=in:d=1,afade=out:st=7:d=1'));
  hit(Wt('n01', 'Aber'), 0.3, 0.8);
  fx.push(one(OWN('platsch'), marks.platsch + 0.1, 0.8));
  fx.push(one(OWN('klingeln'), Wt('n04', 'Und') - 0.2, 0.55, ',atrim=0:6,afade=out:st=5:d=1'));
  heart(L('h00').t0, L('n06').t0 + L('n06').d, 0.2);
  sting(Wt('n05', 'Aber'), 0.75);
  fx.push(one(OWN('summen'), marks.steigt, 0.35, ',atrim=0:9,afade=in:d=1,afade=out:st=8:d=1'));
  fx.push(one(OWN('flucht'), L('n07').t0 - 0.2, 0.5, ',atrim=0:6,afade=out:st=5:d=1'));
  hit(marks.nachricht, 0.32, 0.85);
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  fx.push(one(OWN('summen'), L('n08').t0 + 2, 0.25, ',atrim=0:8,afade=in:d=1,afade=out:st=7:d=1'));
  X.finish();
}

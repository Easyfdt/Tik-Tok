function audio() {
  const X = mixer({ wil: 'volume=1.3,', mf: 'volume=1.6,asetrate=44100*0.94,aresample=44100,atempo=1.064,aecho=0.8:0.7:90:0.4,' }, 233);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('feld'), 0, marks.still, 0.45));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('sense'), L('n02').t0, 0.4, ',atrim=0:6,afade=out:st=5:d=1'));
  fx.push(one(OWN('glocke'), Wt('n01', 'Bis') - 0.3, 0.35, ',atrim=0:4,afade=out:st=3:d=1'));
  fx.push(one(OWN('stille'), marks.still, 0.5, ',afade=in:d=0.5'));
  fx.push(one(OWN('stille'), marks.still + 7.5, 0.4, ',afade=in:d=1'));
  heart(L('n04').t0, marks.glocke, 0.2);
  sting(Wt('n04', 'Und'), 0.7);
  fx.push(one(OWN('stille'), L('n05').t0 + 4, 0.4, ',afade=in:d=1,afade=out:st=7:d=1'));
  fx.push(one(OWN('glocke'), marks.glocke, 0.6));
  fx.push(bed(OWN('feld'), marks.glocke + 2, L('n07').t0, 0.3));
  fx.push(one(OWN('tuer'), marks.tuer, 0.6));
  hit(Wt('n07', 'Und'), 0.35, 0.85);
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  fx.push(one(OWN('stille'), L('n08').t0 + 1, 0.3, ',afade=in:d=1,afade=out:st=7:d=1'));
  X.finish();
}

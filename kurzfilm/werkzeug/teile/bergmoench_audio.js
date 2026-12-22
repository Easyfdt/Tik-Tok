function audio() {
  const X = mixer({ kat: 'volume=1.4,aecho=0.8:0.5:40:0.2,', moench: 'volume=1.2,asetrate=44100*0.86,aresample=44100,atempo=1.163,aecho=0.8:0.7:90:0.4,' }, 232);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('stollen'), L('n00').t0 + 3, TOTAL, 0.5));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'den') + 0.4, 0.6, 0.8);
  sting(Wt('n02', 'Aber'), 0.7);
  fx.push(one(OWN('pfeifen'), Wt('n03', 'Denn') + 0.4, 0.55, ',atrim=0:6,afade=out:st=5:d=1'));
  fx.push(one(OWN('pfeifen'), L('k00').t0 + L('k00').d - 0.6, 0.4, ',atrim=0:2.5,afade=out:st=2:d=0.5'));
  fx.push(one(OWN('lampe_aus'), marks.aus - 0.05, 0.6));
  heart(Wt('n04', 'Und'), L('n06').t0 + L('n06').d, 0.2);
  fx.push(one(OWN('riesenschritte'), L('n05').t0 - 0.3, 0.5, ',atrim=0:7,afade=out:st=6:d=1'));
  sting(Wt('n05', 'Und'), 0.8);
  hit(marks.helm, 0.45, 0.85);
  fx.push(one(OWN('lampe_aus'), L('n07').t0 - 0.1, 0.7));
  fx.push(one(OWN('pfeifen'), Wt('n07', 'Aber') + 0.3, 0.35, ',atrim=0:8,afade=out:st=7:d=1'));
  fx.push(one(OWN('pfeifen'), L('n08').t0 + 1.5, 0.25, ',atrim=0:8,afade=in:d=1,afade=out:st=7:d=1'));
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  X.finish();
}

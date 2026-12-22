function audio() {
  const X = mixer({ mal: 'volume=1.3,', kla: 'volume=1.5,asetrate=44100*1.14,aresample=44100,atempo=0.877,aecho=0.6:0.5:60:0.3,' }, 240);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('hafen'), 0, L('n07').t0, 0.5));
  fx.push(bed(OWN('morgen'), L('n07').t0, TOTAL, 0.45));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  for (const t of [Wt('n02', 'Ein'), Wt('n03', 'Denn'), L('m00').t0 + 0.2, Wt('n04', 'Und'), Wt('n05', 'Auf')]) fx.push(one(OWN('klopfen'), t, 0.7));
  fx.push(one(OWN('treppe'), L('n04').t0 - 0.3, 0.6));
  sting(Wt('n01', 'Doch'), 0.6);
  heart(L('m00').t0, L('n07').t0, 0.22);
  hit(marks.hinter, 0.4, 0.85); hit(marks.stopp, 0.5, 0.85);
  fx.push(one(OWN('knarren'), marks.knarr, 0.9));
  hit(Wt('n06', 'Und'), 0.3, 0.85);
  fx.push(one(OWN('klopfen'), Wt('n07', 'Man'), 0.6));
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  X.finish();
}

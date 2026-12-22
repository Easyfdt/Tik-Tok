function audio() {
  const X = mixer({ ans: 'volume=1.3,', geist: 'volume=1.6,asetrate=44100*0.86,aresample=44100,atempo=1.163,aecho=0.8:0.8:140:0.5,' }, 239);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('kirche'), 0, TOTAL, 0.5));
  fx.push(bed(OWN('choral'), marks.kerzen, L('n06').t0, 0.28));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'Niemand'), 0.3, 0.8);
  fx.push(one(OWN('tuer'), Wt('n02', 'Jeden'), 0.6));
  sting(Wt('n02', 'Außer'), 0.6);
  fx.push(one(OWN('kerzen'), marks.kerzen, 0.6));
  heart(L('a00').t0, L('n06').t0, 0.2);
  hit(marks.letzte, 0.4, 0.85);
  hit(marks.nahm, 0.4, 0.85);
  hit(Wt('n06', 'Aber'), 0.3, 0.85);
  riser(L('n07').t0 - 0.2, 1.0, 0.3); sting(L('n07').t0, 0.85);
  X.finish();
}

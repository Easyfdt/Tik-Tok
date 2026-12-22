function audio() {
  const X = mixer({ jon: 'volume=1.3,', wm: 'volume=1.6,asetrate=44100*0.88,aresample=44100,atempo=1.136,aecho=0.8:0.7:110:0.45,' }, 236);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('fluss'), 0, TOTAL, 0.45));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'Wer'), 0.35, 0.8);
  fx.push(one(OWN('rolle'), marks.haken - 0.1, 0.6));
  fx.push(one(OWN('klopfen'), marks.klopf - 0.6, 0.8));
  heart(L('w00').t0, marks.bruch, 0.2);
  fx.push(one(OWN('tropfen'), L('n05').t0, 0.5));
  sting(Wt('n05', 'Und'), 0.6);
  fx.push(one(OWN('scherben'), marks.bruch, 0.75));
  fx.push(one(OWN('tropfen'), Wt('n07', 'Und') + 0.5, 0.4));
  hit(Wt('n07', 'Mitten'), 0.35, 0.85);
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  X.finish();
}

function audio() {
  const X = mixer({ lot: 'volume=1.3,', hin: 'volume=1.5,asetrate=44100*1.12,aresample=44100,atempo=0.893,aecho=0.8:0.75:90:0.4,' }, 237);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('heide'), 0, L('n05').t0, 0.4));
  fx.push(bed(OWN('keller'), L('n05').t0, L('n07').t0, 0.5));
  fx.push(bed(OWN('bus'), L('n07').t0, TOTAL, 0.35));
  sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  hit(Wt('n01', 'Eiskalt'), 0.35, 0.8);
  sting(marks.weg, 0.5);
  fx.push(one(OWN('kichern'), Wt('h00', 'nicht') + 0.7, 0.55));
  fx.push(one(OWN('fuesse'), Wt('n04', 'Aber'), 0.5));
  fx.push(one(OWN('fuesse'), Wt('n05', 'Es'), 0.4));
  heart(marks.ohr, L('n07').t0, 0.2);
  hit(marks.hand, 0.4, 0.85);
  fx.push(one(OWN('kichern'), Wt('n06', 'Und') + 0.3, 0.45));
  hit(marks.zaehne, 0.35, 0.85);
  riser(L('n08').t0 - 0.2, 1.0, 0.3); sting(L('n08').t0, 0.85);
  X.finish();
}

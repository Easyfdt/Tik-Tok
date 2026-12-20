function audio() {
  const X = mixer({ elif: 'volume=1.1,' }, 223);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wald'), 0, marks.aus, 0.5)); fx.push(bed(OWN('wald'), marks.aus, TOTAL, 0.22));
  fx.push(bed(OWN('hufe'), 0, FLASH, 0.45)); fx.push(bed(OWN('trommel'), 0, FLASH, 0.3)); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(bed(OWN('hufe'), Wt('n00', 'Durch') - 0.2, L('n00').t0 + L('n00').d + 0.5, 0.3));
  fx.push(bed(OWN('trommel'), Wt('n00', 'Trommeln') - 0.1, L('n00').t0 + L('n00').d + 1.5, 0.3));
  fx.push(bed(OWN('hufe'), Wt('n01', 'Hufe') - 0.1, Wt('n01', 'Man'), 0.3));
  sting(WtE('n01', 'mit') + 0.05, 0.7);
  fx.push(bed(OWN('hufe'), marks.hufe, L('n02').t0 + L('n02').d + 1.0, 0.42));
  hit(marks.aus, 0.6, 0.85); hit(marks.licht, 0.5, 0.8);
  riser(marks.reiter - 1.2, 1.2, 0.35); hit(marks.reiter, 0.6, 0.9);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.32);
  hit(WtE('n05', 'an', 2) + 0.05, 0.65, 0.95);
  hit(marks.hand + 0.4, 0.55, 0.85);
  sting(WtE('n06', 'Gesattelt') + 0.05, 0.75);
  sting(WtE('n07', 'jemand') + 0.05, 0.8);
  fx.push(bed(OWN('trommel'), marks.drums - 0.1, TOTAL, 0.5));
  riser(Wt('n07', 'Und', 2), 1.2, 0.4); hit(WtE('n07', 'auf') + 0.05, 0.65, 1.0);
  X.finish();
}

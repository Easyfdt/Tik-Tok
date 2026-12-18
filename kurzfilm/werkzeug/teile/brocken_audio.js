function audio() {
  const X = mixer({ hanna: 'volume=1.1,' }, 113);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wind'), 0, TOTAL, 0.6));
  fx.push(bed(OWN('gesang'), Wt('n00', 'tanzen') - 0.3, Wt('n00', 'Und'), 0.35));
  fx.push(bed(OWN('gesang'), Wt('n04', 'Irgendwo') - 0.2, Wt('n05', 'verstummte') + 0.3, 0.55));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  sting(WtE('n00', 'Brockengespenst') + 0.05, 0.75);
  riser(Wt('n02a', 'Schatten') - 1.2, 1.2, 0.3); hit(WtE('n02a', 'Schatten') + 0.05, 0.6, 0.8);
  riser(WtE('n02b', 'auch'), 1.3, 0.3); hit(WtE('n02b', 'spät') + 0.05, 0.65, 0.95);
  sting(WtE('n04', 'winkte') + 0.05, 0.8);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.36);
  hit(WtE('n05', 'Barfuß') + 0.05, 0.6, 0.85);
  riser(Wt('n06', 'Ihre') - 1.2, 1.2, 0.35); hit(WtE('n06', 'leer') + 0.05, 0.6, 0.95);
  sting(WtE('n07', 'Namen') + 0.05, 0.75);
  riser(Wt('n07', 'drehte') - 0.5, 2.0, 0.4); hit(WtE('n07', 'ihr') + 0.05, 0.6, 1.0);
  X.finish();
}

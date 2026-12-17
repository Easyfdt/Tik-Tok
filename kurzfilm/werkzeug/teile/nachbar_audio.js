function audio() {
  const X = mixer({ ben: 'volume=1.15,' }, 107);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('nacht'), 0, TOTAL, 0.5));
  fx.push(bed(OWN('uhr'), L('n02').t0, TOTAL, 0.32));
  fx.push(bed(OWN('atem'), Wt('n04', 'Atmen') - 0.2, TOTAL, 0.55));
  fx.push(one(path.join(__dirname, 'assets/mailbox/vibra.mp3'), marks.vib - 0.1, 0.9));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  sting(WtE('n01', 'winkte') + 0.05, 0.75);
  hit(WtE('n02', 'Stuhl') + 0.05, 0.7, 0.85);
  heart(L('n04').t0, L('n07').t0 + L('n07').d, 0.38);
  riser(WtE('n05', 'um'), 1.4, 0.3); hit(WtE('n05', 'um') + 0.05, 0.65, 0.9);
  sting(WtE('n06', 'Fenster') + 0.05, 0.8);
  riser(WtE('n07', 'stand'), 2.0, 0.4); hit(WtE('n07', 'stand') + 0.05, 0.6, 1.0);
  sting(WtE('n07', 'Ben') + 0.05, 0.85);
  X.finish();
}

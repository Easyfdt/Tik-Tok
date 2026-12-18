function audio() {
  const X = mixer({ tarek: 'volume=1.1,' }, 109);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  const inLab = L('n04').t0 - 0.3;
  fx.push(bed(OWN('gewitter'), 0, inLab, 0.55));
  fx.push(bed(OWN('gruft'), inLab, TOTAL, 0.6));
  fx.push(bed(path.join(__dirname, 'assets/nachbar/atem.mp3'), Wt('n05', 'Und') - 0.3, TOTAL, 0.4));
  fx.push(one(path.join(__dirname, 'assets/mailbox/vibra.mp3'), L('n06').t0 + 0.1, 0.9));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  sting(WtE('n00', 'gegangen') + 0.05, 0.75);
  riser(Wt('n02', 'Hinter') - 1.2, 1.2, 0.3); hit(Wt('n02', 'Hinter'), 0.65, 0.85);
  sting(WtE('n02', 'Licht') + 0.05, 0.75);
  hit(WtE('n04', 'etwas') + 0.05, 0.6, 0.85);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.36);
  sting(WtE('n05', 'Atem') + 0.05, 0.8);
  riser(Wt('n06', 'Dippel') - 1.4, 1.4, 0.35); hit(WtE('n06', 'Dippel') + 0.05, 0.6, 0.95);
  sting(WtE('n07', 'hervor') + 0.05, 0.8);
  riser(WtE('n07', 'Ring'), 1.6, 0.35); hit(WtE('n07', 'getragen') + 0.05, 0.6, 1.0);
  X.finish();
}

function audio() {
  const X = mixer({ mila: 'volume=1.1,', teufel: 'volume=1.25,aecho=0.8:0.6:45|90:0.35|0.2,' }, 131);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wind'), 0, TOTAL, 0.6));
  sting(0.02, 0.85); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('stein'), Wt('n00', 'Der') - 0.2, 0.45));
  sting(WtE('n00', 'Hahnenschrei') + 0.05, 0.7);
  hit(WtE('n01', 'Hahn') + 0.05, 0.55, 0.8);
  hit(WtE('n01', 'Mauer') + 0.05, 0.6, 0.85);
  riser(Wt('n02a', 'Oben') - 1.0, 1.0, 0.3);
  fx.push(one(OWN('stein'), L('n02b').t0 - 0.2, 0.75));
  hit(WtE('n02b', 'langsam') + 0.05, 0.6, 0.9);
  fx.push(one(OWN('stein'), Wt('n04', 'Hinter') - 0.2, 0.8));
  fx.push(one(OWN('stein'), Wt('n04', 'Mila') + 0.5, 0.6));
  sting(WtE('n04', 'Stein') + 0.05, 0.75);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.34);
  hit(L('d00').t0 - 0.05, 0.55, 0.8);
  sting(WtE('n06', 'Ton') + 0.05, 0.75);
  hit(WtE('n07', 'schwarz') + 0.05, 0.6, 0.9);
  fx.push(one(OWN('stein'), Wt('n07', 'Und') - 0.1, 0.85));
  riser(Wt('n07', 'Gehalten') - 1.0, 1.3, 0.4); hit(WtE('n07', 'Krallen') + 0.05, 0.65, 1.0);
  X.finish();
}

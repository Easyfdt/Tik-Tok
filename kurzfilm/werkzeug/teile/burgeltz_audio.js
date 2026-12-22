function audio() {
  const X = mixer({ sophie: 'volume=1.1,', agnes: 'volume=1.2,aecho=0.8:0.6:40:0.3,' }, 229);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('tal'), 0, TOTAL, 0.55));
  fx.push(one(OWN('visier'), 0, 0.7, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('ruestung'), Wt('n00', 'zog') - 0.1, 0.35, ',atrim=0:4,afade=out:st=3:d=1'));
  fx.push(one(OWN('ruestung'), Wt('n01', 'Seitdem'), 0.25, ',atrim=0:6,afade=out:st=5:d=1'));
  fx.push(one(OWN('ruestung'), marks.step0, 0.55, ',atrim=0:14,afade=out:st=12:d=2'));
  hit(marks.appear, 0.6, 0.9); sting(Wt('n04', 'Ein') + 0.6, 0.7);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.3);
  hit(L('a00').t0 - 0.3, 0.5, 0.85);
  fx.push(one(OWN('ruestung'), marks.behind + 0.6, 0.6, ',atrim=0:9,afade=out:st=7:d=2'));
  riser(L('c01').t0 - 1.0, 1.0, 0.35);
  fx.push(one(OWN('visier'), marks.visor, 0.75, ',atrim=0:3'));
  hit(marks.stop, 0.6, 0.9); sting(WtE('n07', 'nah') + 0.05, 0.8);
  X.finish();
}

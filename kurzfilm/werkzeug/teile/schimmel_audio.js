function audio() {
  const X = mixer({ merle: 'volume=1.1,' }, 227);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('sturm'), 0, TOTAL, 0.5)); fx.push(bed(OWN('wasser'), marks.wasser - 0.5, TOTAL, 0.42));
  fx.push(one(OWN('hufe'), 0, 0.6, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('hufe'), Wt('n00', 'Und'), 0.5, ',atrim=0:4,afade=out:st=3:d=1'));
  fx.push(one(OWN('hufe'), Wt('n01', 'Seitdem'), 0.4, ',atrim=0:5,afade=out:st=4:d=1'));
  hit(Wt('n01', 'Heute') - 0.05, 0.55, 0.85);
  hit(marks.licht, 0.5, 0.8);
  hit(Wt('n04', 'Pferd') - 0.05, 0.6, 0.9); fx.push(one(OWN('hufe'), Wt('n04', 'Er'), 0.55, ',atrim=0:5,afade=out:st=4:d=1'));
  sting(WtE('n04', 'Haus') + 0.05, 0.75);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.3);
  riser(marks.wasser - 1.0, 1.0, 0.35); hit(marks.wasser, 0.6, 0.85);
  hit(Wt('n06', 'Zu') - 0.05, 0.6, 0.9); sting(WtE('n06', 'durchkam') + 0.05, 0.7);
  hit(marks.stiefel + 0.1, 0.65, 0.95);
  fx.push(one(OWN('hufe'), marks.davon, 0.55, ',atrim=0:5,afade=out:st=4:d=1'));
  riser(Wt('n07', 'Zum') - 1.0, 1.0, 0.4); hit(WtE('n07', 'Bruch') + 0.05, 0.65, 1.0);
  X.finish();
}

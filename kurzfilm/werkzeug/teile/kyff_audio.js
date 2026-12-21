function audio() {
  const X = mixer({ tobias: 'volume=1.1,', kaiser: 'volume=1.25,' }, 226);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('wind'), 0, marks.gang + 1, 0.5)); fx.push(bed(OWN('hoehle'), marks.gang, TOTAL, 0.55));
  fx.push(bed(OWN('hoehle'), 0, FLASH, 0.5)); fx.push(one(OWN('stein'), 0, 0.5, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(bed(OWN('hoehle'), marks.legend, marks.legend2 - 0.3, 0.3));
  hit(WtE('n01', 'auf', 2) + 0.05, 0.6, 0.85);
  hit(marks.zwerg, 0.55, 0.85);
  hit(marks.halle, 0.6, 0.9); riser(Wt('n04', 'Und') - 1.0, 1.0, 0.35);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.3);
  sting(WtE('n05', 'Mal') + 0.05, 0.75);
  hit(marks.wach, 0.6, 0.9);
  sting(WtE('n06', 'war') + 0.05, 0.75);
  fx.push(one(OWN('stein'), marks.grow - 0.2, 0.7, ',atrim=0:6,afade=out:st=5:d=1'));
  riser(Wt('n07', 'Das') - 1.0, 1.0, 0.4); hit(WtE('n07', 'Stück') + 0.05, 0.65, 1.0);
  X.finish();
}

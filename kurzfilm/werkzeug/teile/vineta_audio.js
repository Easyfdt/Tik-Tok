function audio() {
  const X = mixer({ nils: 'volume=1.1,', alt: 'volume=1.3,' }, 228);
  const { fx, bed, one, sting, hit, riser, heart } = X;
  fx.push(bed(OWN('meer'), 0, TOTAL, 0.5));
  fx.push(one(OWN('glocken'), 0, 0.6, ',atrim=0:1.4')); sting(0.02, 0.8); hit(FLASH, 0.7, 0.8);
  fx.push(one(OWN('aufstieg'), Wt('n00', 'In') - 0.2, 0.35, ',atrim=0:5,afade=out:st=4:d=1'));
  fx.push(one(OWN('glocken'), marks.under0, 0.45, ',atrim=0:9,afade=out:st=7:d=2'));
  fx.push(one(OWN('glocken'), Wt('n02', 'Und'), 0.16, ',atrim=0:12,afade=out:st=10:d=2'));
  fx.push(one(OWN('glocken'), Wt('n03', 'Denn'), 0.4, ',atrim=0:10,afade=out:st=8:d=2'));
  hit(marks.rise0, 0.6, 0.9); fx.push(one(OWN('aufstieg'), marks.rise0, 0.6, ',atrim=0:12,afade=out:st=10:d=2'));
  sting(WtE('n04', 'ansah') + 0.05, 0.75);
  heart(L('n05').t0, L('n07').t0 + L('n07').d, 0.3);
  hit(L('s00').t0 - 0.3, 0.55, 0.85);
  fx.push(one(OWN('glocken'), marks.fast, 0.55, ',atempo=1.5,atrim=0:14,afade=out:st=12:d=2'));
  riser(L('c01').t0 - 1.0, 1.0, 0.35);
  fx.push(one(OWN('aufstieg'), marks.sink0, 0.45, ',areverse,atrim=0:8,afade=in:d=1,afade=out:st=6:d=2'));
  hit(marks.grab, 0.7, 1.0); sting(WtE('n07', 'los') + 0.05, 0.8);
  X.finish();
}

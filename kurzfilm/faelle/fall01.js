// Akte 1: Bankraub Berlin-Zehlendorf 1995 (Quellen: taz 29.6.1995, the-berliner.com, Wikipedia „Banküberfall in Berlin-Zehlendorf 1995“)
module.exports = { nn: 41, slug: 'der-tunnelraub', titel: 'Wohin verschwanden die Räuber?', titelZeilen: 'Wohin verschwanden|die Räuber?', akte: 'Echter Fall · Akte 01', titelBis: 'Berlin',
  wisch: { bank_weit: 1, raeuber: -1, sturm2: 1, schnitt: -1, faecher: 1, kippe: -1, geld: 1 }, tempo: 1.14, pause: 0.2, raus: [], stille: [['Klopfen', 0.25], ['Nach', 0.9]], musik: 41,
  zahlen: { sechzehn: '16', siebzehn: '17', 'fünf': '5', siebzig: '70', zweihundertsieben: '207' },
  shots: [['geiseln', ''], ['scharf', 'Scharfschützen'], ['halle_leer', 'Und trotzdem'], ['flug', 'plötzlich weg'], ['bank_weit', 'Berlin'], ['blau', 'Die Polizei umstellt'], ['front', 'Niemand kommt rein'], ['tuer', 'Niemand kommt raus'], ['nebenraum', 'Stell dir'], ['lauschen', 'Und du hörst'], ['wand', 'Klopfen'],
    ['raeuber', 'Die Räuber fordern'], ['heli', 'und einen Hubschrauber'], ['saecke', 'Über fünf'], ['still', 'Dann wird'], ['sturm2', 'Nach siebzehn'], ['frei', 'Alle Geiseln'], ['weg', 'Aber die'], ['keller', 'Die Antwort'], ['loch', 'Ein Loch'], ['schnitt', 'Siebzig'], ['kanal', 'Dazwischen'], ['garage', 'Und am Ende'], ['faecher', 'Zweihundertsieben'], ['heli2', 'Und der Hubschrauber'], ['kippe', 'Eine Zigarettenkippe'], ['tafel', 'die Ermittler'],
    ['beute', 'Doch ein großer'], ['sack', 'bis heute verschwunden'], ['frage', 'Was glaubst'], ['geld', 'A'], ['wald', 'Oder B'], ['ende', 'Folg']],
  marks: { A: 'A', B: 'Oder B', folg: 'Folg' },
  ton({ S, marks, bed, one, hit, riser, at, TOTAL }) {
    bed('drone', 0, TOTAL, 0.45, ',lowpass=f=400'); bed('stadt', S('bank_weit').t0, S('nebenraum').t0, 0.35); bed('nacht', S('saecke').t0, S('sturm2').t0, 0.4); bed('room', S('nebenraum').t0, S('raeuber').t0, 0.5);
    hit(0.02, 0.7, 0.8); hit(S('halle_leer').t0, 0.72, 0.7); bed('heli', S('heli').t0, S('heli').t1, 0.5); hit(S('still').t0 + 0.1, 0.6, 0.6);
    one('klopfen', S('wand').t0 - 0.7, 1.0, ',lowpass=f=900'); one('klopfen', S('wand').t0 + 0.55, 0.9, ',lowpass=f=700'); riser(S('sturm2').t0, 1.2, 0.35); hit(S('sturm2').t0, 0.8, 0.8); hit(S('weg').t0, 0.62, 0.85);
    bed('keller', S('keller').t0, S('schnitt').t0, 0.4); bed('stollen', S('schnitt').t0, S('kanal').t0, 0.5); bed('tropfen', S('schnitt').t0, S('garage').t0, 0.6); bed('schritte', S('schnitt').t0, S('garage').t0, 0.35); hit(S('loch').t0, 0.75, 0.6);
    hit(S('faecher').t0, 0.8, 0.6); bed('wind', S('heli2').t0, S('kippe').t0, 0.5); hit(S('kippe').t0, 0.85, 0.45); bed('heartbeat', S('tafel').t0, S('frage').t0, 0.45); hit(S('sack').t0, 0.6, 0.8); bed('forest', S('wald').t0, S('ende').t0, 0.4); hit(S('ende').t0 + 2.4, 0.5, 0.8); riser(TOTAL - 0.3, 3, 0.35); } };

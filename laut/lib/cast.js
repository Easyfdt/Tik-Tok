// Die Gruppe aus „KEIN EINZIGER LAUT"
import { makeFigure } from './figure.js';
import { reseed } from './tex.js';
export function CAST() {
  reseed(777);
  return {
    // Jonas (24): Outdoorjacke oliv, Cargohose, Wanderstiefel, kurze dunkle Haare, Bartschatten, Rucksack
    jonas: makeFigure({ name: 'jonas', top: 'outdoor', topCol: 0x55603e, top2Col: 0x3a4230, pants: 'cargo', pantsCol: 0x6a6252, shoes: 'boot', shoeCol: 0x5a3a22, laceCol: 0x8a6a40,
      hair: 'short', hairCol: 0x2a1c14, browCol: 0x22160e, iris: 0x4a3a28, stubble: true, skin: 0xd9a587, backpack: 0x3a4a5a, dirt: true, jaw: 0.12 }),
    // Talia (21): Kapuzenjacke (Zip) petrol, schwarze Jeans, Sneaker, langer dunkler Zopf
    talia: makeFigure({ name: 'talia', top: 'zip', topCol: 0x2c5a62, pants: 'denim', pantsCol: 0x3a3c44, shoes: 'sneaker', shoeCol: 0x9aa0a8, shoeAcc: 0x2c5a62,
      hair: 'braid', hairCol: 0x1e1612, browCol: 0x1a120e, iris: 0x5a3e26, skin: 0xc89070, lipCol: 0xa8605a, tieCol: 0xd8b040, browThick: 0.0075, dirt: true, scale: 0.96, jaw: 0.24 }),
    // Elias (15): Hoodie rostrot (wie Vorlage), Jeans, weiße Sneaker, lockige braune Haare
    elias: makeFigure({ name: 'elias', top: 'hoodie', topCol: 0x9a4232, pants: 'denim', pantsCol: 0x5a7398, shoes: 'sneaker', hair: 'curly', hairCol: 0x4a2c18, iris: 0x3d6b4f, logo: true, scale: 0.92, freckles: true }),
    // Lena (8): gelbe Regenjacke mit Kapuze, blaue Gummistiefel, blonde Zöpfchen
    lena: makeFigure({ name: 'lena', top: 'rain', topCol: 0xe0b020, top2Col: 0xc89818, pants: 'denim', pantsCol: 0x6a80a8, shoes: 'rain', shoeCol: 0x2a5a9a, shoeAcc: 0x1a3a6a, belt: false,
      hair: 'kid', hairCol: 0xc8a060, browCol: 0x9a7040, iris: 0x4a7aa0, scale: 0.62, headScale: 1.32, freckles: true, tieCol: 0xd04a6a, jaw: 0.26 }),
  };
}

// Stalls are entered once, in the shop: shop.stixnvibes.com/admin → Stalls
// (tick "public"). The Find us section reads them live from the shop's
// /api/stalls. This list is only the fallback for when the shop can't be
// reached; leave it empty unless you need that.
export type PopUp = {
  date: string; // ISO date, e.g. "2026-11-08"
  name: string;
  place: string;
  note?: string;
};

export const popUps: PopUp[] = [];

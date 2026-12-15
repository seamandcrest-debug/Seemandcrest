// Server-side price check. Keep in sync with the tables in web/lib/jacket.js.
const BASE = { biker: 289, racer: 269, bomber: 249, trucker: 259, varsity: 279, cafe: 329 };
const LEATHER = { cow: 0, lamb: 80, goat: 50, buff: 60, suede: 45, pu: -60 };
const ADD = { Shearling: 40, 'YKK Gold': 12, Asymmetric: 18, 'Zip pockets': 15, Flap: 10 };
export const STYLES = Object.keys(BASE);
export const LEATHERS = Object.keys(LEATHER);
export const unitPrice = (d) =>
  BASE[d.style] + LEATHER[d.leatherType] +
  (d.finish === 'Distressed' ? 20 : 0) +
  (ADD[d.collar] || 0) + (ADD[d.zipper] || 0) + (ADD[d.pockets] || 0) +
  (d.custom ? 15 : 0) + (d.monogram ? 25 : 0) +
  (d.patches?.length || 0) * 10 + (d.measure ? 35 : 0);

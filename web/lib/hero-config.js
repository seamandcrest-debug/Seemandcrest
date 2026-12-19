// Homepage hero and announcement bar. Edit these numbers in one place.
export const HERO = {
  freeShippingOver: 150,
  fromPrice: 179,
  productionDays: '10–12',
  jacketsMade: 1000,
  happyCustomers: 500,
  countries: 20,
  rating: 4.9,
  reviewCount: 100,
};

export function formatCount(value) {
  return String(Math.trunc(Number(value))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Homepage product grid (varsity-only). Same shape as the `products` table.
export const SEED = [
  ['classic-black-letterman', 'Classic Black Letterman', 'varsity', 'cow', 'Melton wool + cowhide', 'Black', 279, 4.9],
  ['black-white-letterman', 'Black & White Letterman', 'varsity', 'cow', 'Melton wool + cowhide', 'Grey', 279, 4.8],
  ['burgundy-gold-varsity', 'Burgundy & Gold Varsity', 'varsity', 'cow', 'Melton wool + cowhide', 'Burgundy', 289, 4.9],
  ['navy-white-letterman', 'Navy & White Letterman', 'varsity', 'cow', 'Melton wool + cowhide', 'Navy', 279, 4.8],
  ['royal-cream-varsity', 'Navy Cream Varsity', 'varsity', 'lamb', 'Melton wool + lambskin', 'Cream', 309, 4.7],
  ['olive-leather-varsity', 'Olive Leather Varsity', 'varsity', 'cow', 'Melton wool + cowhide', 'Olive', 289, 4.6],
  ['cognac-heritage-varsity', 'Cognac Heritage Varsity', 'varsity', 'buff', 'Melton wool + buffalo', 'Cognac', 319, 4.8],
  ['red-black-letterman', 'Red & Black Letterman', 'varsity', 'cow', 'Melton wool + cowhide', 'Red', 279, 4.7],
  ['all-black-leather-varsity', 'All-Black Leather Varsity', 'varsity', 'cow', 'Full cowhide', 'Black', 349, 4.9],
  ['tan-brown-varsity', 'Tan Brown Varsity', 'varsity', 'goat', 'Melton wool + goatskin', 'Tan', 299, 4.5],
  ['dark-brown-letterman', 'Dark Brown Letterman', 'varsity', 'cow', 'Melton wool + cowhide', 'Dark Brown', 289, 4.6],
  ['cream-burgundy-varsity', 'Cream Burgundy Varsity', 'varsity', 'lamb', 'Melton wool + lambskin', 'Burgundy', 309, 4.8],
  ['grey-navy-varsity', 'Grey Navy Varsity', 'varsity', 'cow', 'Melton wool + cowhide', 'Navy', 279, 4.7],
  ['vegan-black-varsity', 'Vegan Black Varsity', 'varsity', 'pu', 'Melton wool + vegan PU', 'Black', 229, 4.4],
].map(([slug, name, style, leather, leather_label, color_name, price, rating]) => ({
  slug, name, style, leather, leather_label, color_name, price, rating,
}));

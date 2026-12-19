import { CATEGORIES } from './categories';
import { SEED } from './seed';
import { COL, DEF, jsvg } from './jacket';

const DESIGN = '/design-your-own/varsity-jackets';

function seedDesign(product) {
  return {
    ...structuredClone(DEF),
    style: 'varsity',
    leatherType: product.leather || 'cow',
    colorName: product.color_name,
    color: COL[product.color_name] || '#14110f',
    collar: 'Mandarin',
    cuffs: 'Ribbed',
    pockets: 'Standard',
  };
}

export function productHref(slug) {
  return `/products/${slug}`;
}

export function findProduct(slug) {
  const categories = Object.values(CATEGORIES).filter((cat) => cat.slug !== 'varsity-jackets');
  for (const category of categories) {
    const product = category.products.find((item) => item.slug === slug);
    if (product) {
      return {
        slug,
        name: product.name,
        price: product.price,
        rating: product.rating,
        reviews: product.reviews,
        material: product.mat,
        colorName: product.colorName,
        categoryName: category.name,
        categoryHref: `/${category.slug}`,
        parent: category.parent || null,
        designHref: category.design || (category.slug.startsWith('varsity') ? DESIGN : null),
        bullets: [
          product.mat,
          `${product.colorName} colourway`,
          'Made to order, sizes XS–6XL',
        ],
        views: [
          { id: 'front', label: 'Front', svg: category.render(product) },
        ],
      };
    }
  }

  const seed = SEED.find((item) => item.slug === slug);
  if (!seed) return null;
  const design = seedDesign(seed);
  return {
    slug,
    name: seed.name,
    price: seed.price,
    rating: seed.rating,
    reviews: 100,
    material: seed.leather_label,
    colorName: seed.color_name,
    categoryName: 'Varsity Jackets',
    categoryHref: '/varsity-jackets',
    parent: null,
    designHref: `${DESIGN}?start=${encodeURIComponent(seed.slug)}`,
    bullets: [
      seed.leather_label,
      `${seed.color_name} colourway`,
      'Made to order, sizes XS–6XL',
    ],
    views: [
      { id: 'front', label: 'Front', svg: jsvg(design) },
      { id: 'back', label: 'Back', svg: jsvg(design, { back: true }) },
    ],
  };
}

export function allProductSlugs() {
  const slugs = new Set(SEED.map((item) => item.slug));
  Object.values(CATEGORIES).forEach((category) => {
    category.products.forEach((product) => slugs.add(product.slug));
  });
  return [...slugs];
}

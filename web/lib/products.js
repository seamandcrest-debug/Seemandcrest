import { CATEGORIES } from './categories';
import { SEED } from './seed';
import { COL, DEF, jsvg } from './jacket';

export function productImages(live) {
  return Array.isArray(live?.images) ? live.images.filter((url) => typeof url === 'string' && url) : [];
}

function photoViews(images, name) {
  return images.map((src, i) => ({
    id: `photo-${i}`,
    label: i === 0 ? 'Photo' : `Photo ${i + 1}`,
    src,
    alt: name,
  }));
}

export function catalogCard(live, local) {
  return {
    ...(local || {}),
    slug: live.slug,
    name: live.name || local?.name,
    price: live.price ?? local?.price,
    rating: Number(live.rating ?? local?.rating ?? 4.5),
    reviews: live.reviews ?? local?.reviews ?? 0,
    colorName: live.color_name || local?.colorName,
    mat: live.leather_label || local?.mat,
    leather: live.leather || local?.leather,
    color: local?.color || COL[live.color_name] || '#14110f',
    images: productImages(live),
  };
}

function categoryForLive(live) {
  if (live.category && CATEGORIES[live.category]) return CATEGORIES[live.category];
  if (live.style === 'bomber') return CATEGORIES['bomber-jackets'];
  if (live.style === 'puffer') return CATEGORIES['puffer-jackets'];
  if (live.style === 'denim') return CATEGORIES['denim-jackets'];
  return CATEGORIES['varsity-jackets'];
}

export function productFromLive(live) {
  const local = findProduct(live.slug);
  if (local) return applyLiveProduct(local, live);
  const category = categoryForLive(live);
  const card = catalogCard(live);
  const href = `/${category.slug}`;
  return {
    slug: live.slug,
    name: live.name,
    price: live.price,
    rating: Number(live.rating ?? 4.5),
    reviews: live.reviews ?? 0,
    material: card.mat,
    colorName: card.colorName,
    categoryName: category.name,
    categoryHref: href,
    parent: category.parent || null,
    designHref: category.design || (String(category.slug).startsWith('varsity') ? '/design-your-own/varsity-jackets' : null),
    bullets: [
      card.mat,
      `${card.colorName} colourway`,
      'Made to order, sizes XS–6XL',
    ],
    views: productImages(live).length
      ? photoViews(productImages(live), live.name)
      : [{ id: 'front', label: 'Front', svg: category.render(card) }],
  };
}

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

export function applyLiveProduct(product, live) {
  if (!product || !live) return product;
  const material = live.leather_label || product.material;
  const colorName = live.color_name || product.colorName;
  return {
    ...product,
    name: live.name || product.name,
    price: live.price ?? product.price,
    rating: Number(live.rating ?? product.rating),
    reviews: live.reviews ?? product.reviews,
    material,
    colorName,
    bullets: [
      material,
      `${colorName} colourway`,
      'Made to order, sizes XS–6XL',
    ],
    images: productImages(live),
    views: productImages(live).length ? photoViews(productImages(live), live.name || product.name) : product.views,
  };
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

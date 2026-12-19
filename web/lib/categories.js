import { DEF, jsvg, shade } from './jacket';

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL'];

/* ——— SVG renderers (viewBox 460×600, same frame as jsvg) ——— */

const bomberSvg = (p) =>
  jsvg({
    ...structuredClone(DEF),
    style: 'bomber',
    leatherType: p.leather || 'pu',
    finish: p.finish || 'Matte',
    color: p.color,
    colorName: p.colorName,
    collar: p.collar || 'Mandarin',
    cuffs: 'Ribbed',
    pockets: p.pockets || 'Zip pockets',
    zipper: p.zipper || 'YKK Silver',
    hardware: p.hardware || 'Silver',
    lining: p.lining || 'Black satin',
    stitch: 'Matching',
  });

function varsitySvg(p) {
  const L = 410;
  const t = p.trim || '#f2f2f2';
  let h = jsvg({
    ...structuredClone(DEF),
    style: 'varsity',
    leatherType: p.leather || 'cow',
    finish: p.finish || 'Matte',
    color: p.color,
    colorName: p.colorName,
    collar: p.collar || 'Mandarin',
    cuffs: 'Ribbed',
    pockets: 'Standard',
    zipper: p.zipper || 'YKK Silver',
    hardware: p.hardware || 'Silver',
    lining: p.lining || 'Black satin',
    stitch: 'Matching',
  });
  h = h.replace(/(d="M130 90L62 140[^"]*" )fill="var\(--leather\)"/g, `$1fill="${p.sleeve || p.color}"`);
  if (p.bodyFilter) h = h.replace(/(d="M130 84Q230 62 330 84L346[^"]*" fill="var\(--leather\)" filter="url\(#)\w+/, `$1${p.bodyFilter}`);
  if (p.hood) {
    const hc = p.hoodColor || p.color;
    h = h.replace('<g>', `<g><path d="M150 96Q138 8 230 4Q322 8 310 96Z" fill="${hc}" filter="url(#soft)"/><path d="M150 96Q138 8 230 4Q322 8 310 96Z" fill="url(#edge)"/><path d="M174 92Q172 36 230 32Q288 36 286 92Z" fill="${shade(hc, -50)}"/>`);
  }
  const stripes = `<path d="M115 ${L + 8}Q230 ${L + 22} 345 ${L + 8}M115 ${L + 16}Q230 ${L + 30} 345 ${L + 16}" stroke="${t}" stroke-width="3.5" fill="none"/><path d="M29 ${L + 20}L85 ${L + 32}M28 ${L + 27}L84 ${L + 39}M431 ${L + 20}L375 ${L + 32}M432 ${L + 27}L376 ${L + 39}" stroke="${t}" stroke-width="3.5"/>`;
  const letter = p.letter === '' ? '' : `<text x="302" y="244" text-anchor="middle" font-family="Syne,Georgia,serif" font-weight="800" font-size="72" fill="${p.letterColor || t}" stroke="${p.letterEdge || p.sleeve || '#14110f'}" stroke-width="4" paint-order="stroke">${p.letter || 'S'}</text>`;
  return h.replace(/<\/g><\/svg>$/, stripes + letter + '</g></svg>');
}

function pufferSvg(p) {
  const u = 'pf-' + p.slug;
  const c = p.color;
  const band = shade(c, -38);
  const sleeve = 'M128 96L58 150 22 452 84 464 116 222Z';
  const body = 'M128 88Q230 66 332 88L350 470Q230 486 110 470Z';
  const rows = (x, y0, y1, step, w) => {
    let r = '';
    for (let y = y0; y < y1; y += step) r += `<rect x="${x}" y="${y}" width="${w}" height="${step}" fill="url(#${u}g)"/>`;
    return r;
  };
  const sl = `<g clip-path="url(#${u}s)"><path d="${sleeve}" fill="${c}"/>${rows(0, 96, 470, 42, 150)}</g>
<path d="M22 452L84 464 82 486 20 474Z" fill="${band}"/>
<path d="${sleeve}" fill="url(#hl)"/><path d="${sleeve}" fill="url(#edge)"/>`;
  let h = `<svg viewBox="0 0 460 600"><defs>
<linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c, -34)}"/><stop offset=".32" stop-color="${shade(c, 26)}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="${shade(c, -42)}"/></linearGradient>
<clipPath id="${u}s"><path d="${sleeve}"/></clipPath><clipPath id="${u}b"><path d="${body}"/></clipPath>
</defs><g>`;
  if (p.hood) {
    h += `<path d="M156 100Q144 18 230 12Q316 18 304 100Z" fill="url(#${u}g)"/><path d="M156 100Q144 18 230 12Q316 18 304 100Z" fill="url(#edge)"/><path d="M178 96Q176 44 230 40Q284 44 282 96Z" fill="${shade(c, -55)}"/>`;
  }
  h += sl + `<g transform="translate(460 0) scale(-1 1)">${sl}</g>`;
  h += `<g clip-path="url(#${u}b)"><path d="${body}" fill="${c}"/>${rows(100, 70, 500, 48, 260)}</g>`;
  h += `<path d="M110 470Q230 486 350 470L350 484Q230 500 110 484Z" fill="${band}"/>`;
  h += `<path d="${body}" fill="url(#hl)"/><path d="${body}" fill="url(#edge)"/>`;
  if (p.gloss) h += `<path d="${body}" fill="url(#gloss)" opacity=".4"/>`;
  if (!p.hood) {
    h += `<path d="M180 94Q230 106 280 94L276 44Q230 56 184 44Z" fill="url(#${u}g)"/><path d="M184 44Q230 56 276 44" stroke="${band}" stroke-width="3" fill="none"/>`;
  }
  h += `<path d="M150 352L174 414M310 352L286 414" stroke="${shade(c, -55)}" stroke-width="3" stroke-linecap="round"/>`;
  h += `<path d="M230 ${p.hood ? 98 : 52}V478" stroke="#1b1b1d" stroke-width="5" stroke-dasharray="2 2"/><rect x="225" y="${p.hood ? 104 : 58}" width="10" height="18" rx="3" fill="#cfd2d6"/><rect x="225" y="${p.hood ? 104 : 58}" width="10" height="18" rx="3" fill="url(#metal)"/>`;
  return h + '</g></svg>';
}

function denimSvg(p) {
  const u = 'dn-' + p.slug;
  const c = p.color;
  const st = p.stitch || '#c98a3c';
  const hw = p.hardware || '#b87333';
  const L = 430;
  const sleeve = `M130 90L62 140 30 ${L + 10} 86 ${L + 22} 118 210Z`;
  const body = `M130 84Q230 62 330 84L344 ${L}Q230 ${L + 14} 116 ${L}Z`;
  const dash = `stroke="${st}" stroke-dasharray="3 2" fill="none"`;
  const twill = `url(#${u}t)`;
  const sl = `<path d="${sleeve}" fill="${c}"/><path d="${sleeve}" fill="${twill}"/>
<path d="M30 ${L + 10}L86 ${L + 22} 84 ${L + 46} 27 ${L + 34}Z" fill="${shade(c, -14)}"/><path d="M30 ${L + 14}L86 ${L + 26}M28 ${L + 30}L84 ${L + 42}" ${dash}/>
<circle cx="74" cy="${L + 32}" r="4" fill="${hw}"/>
<path d="M124 100L68 146 40 ${L}" ${dash}/>
<path d="${sleeve}" fill="url(#hl)"/><path d="${sleeve}" fill="url(#edge)"/>`;
  let h = `<svg viewBox="0 0 460 600"><defs>
<pattern id="${u}t" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="transparent"/><path d="M0 0V6" stroke="rgba(255,255,255,.09)" stroke-width="2"/><path d="M3 0V6" stroke="rgba(0,0,0,.08)" stroke-width="1"/></pattern>
<radialGradient id="${u}w" cx=".5" cy=".42" r=".55"><stop offset="0" stop-color="#fff" stop-opacity="${p.fade ?? 0.22}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
</defs><g>`;
  h += sl + `<g transform="translate(460 0) scale(-1 1)">${sl}</g>`;
  h += `<path d="${body}" fill="${c}"/><path d="${body}" fill="${twill}"/><path d="${body}" fill="url(#${u}w)"/>`;
  h += `<path d="M116 ${L - 28}Q230 ${L - 14} 344 ${L - 28}L344 ${L}Q230 ${L + 14} 116 ${L}Z" fill="${shade(c, -10)}"/>`;
  h += `<path d="M118 ${L - 24}Q230 ${L - 10} 342 ${L - 24}M118 ${L - 4}Q230 ${L + 10} 342 ${L - 4}" ${dash}/>`;
  h += `<path d="M134 150Q230 170 326 150M134 156Q230 176 326 156" ${dash}/>`;
  h += `<path d="M222 92V${L + 6}M238 92V${L + 6}M218 92V${L + 6}" ${dash}/>`;
  [[146, 1], [252, 1]].forEach(([x]) => {
    h += `<path d="M${x + 4} 186h54v46h-54z" fill="${shade(c, 4)}"/><path d="M${x + 4} 186h54v46h-54z" ${dash}/>`;
    h += `<path d="M${x} 168h62v20l-31 12-31-12z" fill="${shade(c, -6)}"/><path d="M${x} 168h62v20l-31 12-31-12z" ${dash}/>`;
    h += `<circle cx="${x + 31}" cy="196" r="4.5" fill="${hw}"/>`;
    h += `<path d="M${x + 31} 232L${x + 26} ${L - 28}M${x + 37} 232L${x + 32} ${L - 28}" ${dash}/>`;
  });
  [120, 176, 236, 296, 356, L - 14].forEach((y) => {
    h += `<circle cx="230" cy="${y}" r="5" fill="${hw}"/><circle cx="228.5" cy="${y - 1.5}" r="1.6" fill="rgba(255,255,255,.55)"/>`;
  });
  h += `<path d="${body}" fill="url(#hl)"/><path d="${body}" fill="url(#edge)"/>`;
  const collar = p.sherpa ? '#efe6d6' : shade(c, 6);
  h += `<path d="M190 76Q230 92 270 76Q230 60 190 76Z" fill="${shade(c, -40)}"/>`;
  h += `<path d="M190 74L148 100 176 152 222 120ZM270 74L312 100 284 152 238 120Z" fill="${collar}" ${p.sherpa ? 'filter="url(#soft)"' : ''}/>`;
  if (!p.sherpa) h += `<path d="M190 80L156 101 178 144 216 120M270 80L304 101 282 144 244 120" ${dash}/>`;
  return h + '</g></svg>';
}

/* ——— product data (honest single prices, no fake discounts) ——— */

const P = (slug, name, mat, colorName, color, price, rating, reviews, extra = {}) => ({
  slug, name, mat, colorName, color, price, rating, reviews, ...extra,
});

export const CATEGORIES = {
  'bomber-jackets': {
    slug: 'bomber-jackets',
    name: 'Bomber Jackets',
    short: 'Bomber',
    render: bomberSvg,
    title: 'Custom Bomber Jackets — Leather, Suede, Satin & Nylon',
    description:
      'Shop custom bomber jackets in leather, suede, satin and nylon. Rib-knit collar, cuffs and hem, quilted lining, sizes XS–6XL. Honest prices, made to order.',
    keywords: ['custom bomber jacket', 'leather bomber jacket', 'satin bomber jacket', 'suede bomber jacket', 'nylon bomber jacket'],
    intro:
      'A Seam & Crest bomber has a rib-knit collar, cuffs and hem that keep their shape, plus a quilted lining for comfort. Pick a base below, then add names, team art or a logo before it goes into production.',
    products: [
      P('black-lambskin-bomber', 'Black Lambskin Leather Bomber', 'Leather', 'Black', '#16120f', 329, 4.9, 214, { leather: 'lamb', hardware: 'Gunmetal' }),
      P('brown-cowhide-bomber', 'Dark Brown Cowhide Bomber', 'Leather', 'Dark Brown', '#3b2a20', 299, 4.8, 167, { leather: 'cow', hardware: 'Gold' }),
      P('cognac-goatskin-bomber', 'Cognac Goatskin Bomber', 'Leather', 'Cognac', '#8a4b26', 319, 4.8, 98, { leather: 'goat', pockets: 'Flap', hardware: 'Gold' }),
      P('camel-suede-bomber', 'Camel Suede Bomber', 'Suede', 'Camel', '#a87a4f', 289, 4.7, 121, { leather: 'suede' }),
      P('black-suede-bomber', 'Black Suede Bomber', 'Suede', 'Black', '#1d1b1a', 289, 4.8, 88, { leather: 'suede', hardware: 'Black' }),
      P('red-satin-bomber', 'Red Satin Bomber', 'Satin', 'Red', '#a3161c', 129, 4.7, 143, { leather: 'pu', finish: 'Glossy' }),
      P('sky-blue-satin-bomber', 'Sky Blue Satin Bomber', 'Satin', 'Sky Blue', '#6f9fd1', 129, 4.6, 76, { leather: 'pu', finish: 'Glossy' }),
      P('black-nylon-bomber', 'Black Nylon Flight Bomber', 'Nylon', 'Black', '#1e1f22', 139, 4.8, 190, { leather: 'pu', lining: 'Red satin', pockets: 'Zip pockets' }),
      P('olive-nylon-bomber', 'Olive MA-1 Nylon Bomber', 'Nylon', 'Olive', '#4c5236', 139, 4.7, 132, { leather: 'pu', lining: 'Red satin' }),
    ],
    materials: [
      ['Leather', 'Lambskin, cowhide or goatskin. Holds body heat and blocks wind; softens with wear.', 'Fall & winter', 299],
      ['Suede', 'Brushed, velvet-like finish with a relaxed drape. Best for dry days.', 'Spring & fall', 289],
      ['Satin', 'Glossy polyester satin with a quilted lining — the classic team bomber.', 'Spring & summer evenings', 129],
      ['Nylon', 'Light, water-resistant flight-jacket nylon with a contrast lining.', 'All year', 139],
    ],
    guide: [
      ['Fit', 'A bomber should sit at the waist with sleeves ending at the wrist. Leave room for a light layer underneath — size up one if you wear hoodies under it.'],
      ['Season', 'Satin and nylon bombers cover spring through early fall. Leather and suede take you through colder months without the bulk of a coat.'],
      ['Customization', 'Chenille or embroidered names, team crests on the back, sleeve numbers and printed linings are all available on every base.'],
    ],
    faq: [
      ['What is a bomber jacket?', 'A short, waist-length jacket with rib-knit cuffs, collar and hem. It started as a flight jacket for pilots and is now a year-round staple in leather, satin, suede or nylon.'],
      ['Are leather bomber jackets warm?', 'Yes. Lambskin, cowhide and goatskin hold body heat and block wind, and every leather bomber has a quilted satin lining for cold days.'],
      ['Can I customize my bomber jacket?', 'Yes. Add names, numbers, embroidered or chenille patches and a printed lining. Tell us in the order notes and we send a design proof before production.'],
      ['How should a bomber jacket fit?', 'It should sit at the waist with sleeves ending at the wrist and allow a light layer underneath. If you are between sizes, choose the larger one.'],
      ['How long does delivery take?', 'Production usually takes 10–12 days after you approve the proof. Shipping then takes 3–10 business days with FedEx, DHL or UPS.'],
    ],
  },

  'puffer-jackets': {
    slug: 'puffer-jackets',
    name: 'Puffer Jackets',
    short: 'Puffer',
    render: pufferSvg,
    title: 'Custom Puffer Jackets — Matte, Glossy & Hooded',
    description:
      'Shop custom puffer jackets with baffle-quilted insulation, water-resistant shells and optional hoods. Add team names or logos. Sizes XS–6XL, honest prices.',
    keywords: ['custom puffer jacket', 'team puffer jacket', 'hooded puffer jacket', 'glossy puffer jacket', 'embroidered puffer jacket'],
    intro:
      'Seam & Crest puffers use baffle-quilted synthetic insulation inside a water-resistant shell, so they stay warm without feeling heavy. Choose a matte or glossy finish, with a stand collar or a hood, then add your embroidery.',
    products: [
      P('black-matte-puffer', 'Black Matte Puffer', 'Matte', 'Black', '#1c1c1f', 179, 4.8, 156),
      P('navy-matte-puffer', 'Navy Matte Puffer', 'Matte', 'Navy', '#1d2a44', 179, 4.7, 104),
      P('olive-hooded-puffer', 'Olive Hooded Puffer', 'Hooded', 'Olive', '#4d5337', 199, 4.8, 92, { hood: 1 }),
      P('black-hooded-puffer', 'Black Hooded Puffer', 'Hooded', 'Black', '#1a1a1d', 199, 4.9, 171, { hood: 1 }),
      P('cream-hooded-puffer', 'Cream Hooded Puffer', 'Hooded', 'Cream', '#d8cdb8', 209, 4.6, 63, { hood: 1 }),
      P('black-glossy-puffer', 'Black Glossy Puffer', 'Glossy', 'Black', '#141416', 219, 4.8, 118, { gloss: 1 }),
      P('red-glossy-puffer', 'Red Glossy Puffer', 'Glossy', 'Red', '#9e1b20', 219, 4.7, 71, { gloss: 1 }),
      P('silver-glossy-puffer', 'Silver Glossy Puffer', 'Glossy', 'Silver', '#9ea2a8', 229, 4.6, 54, { gloss: 1 }),
    ],
    materials: [
      ['Matte', 'Soft-touch nylon shell with a DWR finish. The easiest base for embroidery.', 'Late fall & winter', 179],
      ['Hooded', 'Same insulation with an attached quilted hood for wind and light snow.', 'Deep winter', 199],
      ['Glossy', 'High-shine ciré shell for a statement look; wipes clean easily.', 'Winter', 219],
    ],
    guide: [
      ['Warmth', 'Every puffer uses 160 g synthetic fill in the body and 120 g in the sleeves — warm down to around -10 °C with a sweater underneath.'],
      ['Fit', 'Puffers are cut with room for layering. Order your usual size for a relaxed fit, or one size down for a closer fit.'],
      ['Customization', 'Embroidery works best on the chest and upper sleeve. Large back graphics are applied as a patch so the quilting is not pierced.'],
    ],
    faq: [
      ['Is the insulation down or synthetic?', 'Synthetic. It keeps insulating when damp, is easier to wash, and is animal-free.'],
      ['Are your puffer jackets waterproof?', 'The shells are water-resistant with a DWR coating, so they handle light rain and snow. They are not fully seam-sealed rainwear.'],
      ['Can I add a logo to a puffer jacket?', 'Yes. Chest and sleeve embroidery are stitched directly; back graphics are applied as a patch so the baffles stay sealed.'],
      ['How do I wash a puffer jacket?', 'Machine wash cold on a gentle cycle with the zip closed, then tumble dry low with a couple of clean tennis balls to restore the loft.'],
      ['How long does delivery take?', 'Production usually takes 10–12 days after you approve the proof. Shipping then takes 3–10 business days with FedEx, DHL or UPS.'],
    ],
  },

  'denim-jackets': {
    slug: 'denim-jackets',
    name: 'Denim Jackets',
    short: 'Denim',
    render: denimSvg,
    title: 'Custom Denim Jackets — Trucker & Sherpa Styles',
    description:
      'Shop custom denim trucker jackets in light, mid and dark washes, plus sherpa-collar styles. Add embroidery or patches. Sizes XS–6XL, honest prices.',
    keywords: ['custom denim jacket', 'embroidered denim jacket', 'sherpa denim jacket', 'trucker jacket', 'personalized jean jacket'],
    intro:
      'Our denim jackets follow the classic trucker pattern: pointed collar, button chest pockets, copper-tone shank buttons and contrast stitching. Pick a wash, or go for a warm sherpa collar, then personalize it.',
    products: [
      P('light-wash-trucker', 'Light Wash Trucker', 'Light wash', 'Light blue', '#7f9cbd', 109, 4.7, 138, { fade: 0.3 }),
      P('mid-wash-trucker', 'Mid Wash Trucker', 'Mid wash', 'Mid blue', '#4a6a92', 109, 4.8, 201),
      P('dark-indigo-trucker', 'Dark Indigo Trucker', 'Dark wash', 'Indigo', '#24324f', 119, 4.8, 166, { fade: 0.12 }),
      P('black-denim-trucker', 'Black Denim Trucker', 'Dark wash', 'Black', '#26272b', 119, 4.7, 97, { fade: 0.1, stitch: '#8d8d92', hardware: '#5a5d63' }),
      P('mid-wash-sherpa', 'Mid Wash Sherpa Trucker', 'Sherpa', 'Mid blue', '#4a6a92', 149, 4.9, 112, { sherpa: 1 }),
      P('dark-sherpa', 'Dark Indigo Sherpa Trucker', 'Sherpa', 'Indigo', '#24324f', 159, 4.8, 84, { sherpa: 1, fade: 0.12 }),
      P('ecru-denim-trucker', 'Ecru Denim Trucker', 'Light wash', 'Ecru', '#d9cfbb', 119, 4.6, 58, { fade: 0.1, stitch: '#a88b5f' }),
    ],
    materials: [
      ['Light wash', 'Stone-washed 12 oz cotton denim — soft from day one with a vintage fade.', 'Spring & summer', 109],
      ['Mid wash', 'The all-rounder: classic blue that pairs with everything.', 'All year', 109],
      ['Dark wash', 'Rinse indigo or black denim that keeps a sharp, dressier look.', 'All year', 119],
      ['Sherpa', 'Faux-shearling collar and body lining for real cold-weather warmth.', 'Fall & winter', 149],
    ],
    guide: [
      ['Fit', 'Trucker jackets are cut to sit at the hip. Choose your usual size to layer over a tee, or size up to wear over a hoodie.'],
      ['Wash', 'Light washes look relaxed and vintage, dark washes look smarter and fade slowly over time. Sherpa adds warmth without changing the outline.'],
      ['Customization', 'Chain-stitch names, back embroidery, sew-on patches and leather back labels all suit denim well.'],
    ],
    faq: [
      ['What weight is the denim?', 'Most bases use 12 oz 100% cotton denim. Sherpa styles add a polyester faux-shearling lining.'],
      ['Will the denim shrink?', 'The fabric is pre-washed, so shrinkage is minimal. Wash cold and hang dry to keep the fit and colour.'],
      ['Can I add embroidery or patches?', 'Yes. Chain-stitch names, large back embroidery and sew-on patches all work; we send a proof before production.'],
      ['How should a denim jacket fit?', 'It should end at the hip with sleeves at the wrist bone and allow a tee or light sweater underneath.'],
      ['How long does delivery take?', 'Production usually takes 10–12 days after you approve the proof. Shipping then takes 3–10 business days with FedEx, DHL or UPS.'],
    ],
  },
};

/* ——— varsity sub-categories ——— */

const LAB = '/design-your-own/varsity-jackets';
const V = (slug, name, color, sleeve, trim, colorName, price, rating, reviews, extra = {}) => ({
  slug, name, color, sleeve, trim, colorName, price, rating, reviews, ...extra,
});

const VARSITY_FAQ = [
  ['Can I add my school name, letter and number?', 'Yes. Chenille letters, embroidered names, sleeve numbers and back arch lettering are available on every varsity jacket. We send a free design proof before production.'],
  ['How long does a custom varsity jacket take?', 'Production usually takes 10–12 days after you approve the proof, then 3–10 business days for tracked shipping.'],
  ['What sizes are available?', 'Unisex XS to 6XL, plus made-to-measure if you send us your chest, sleeve and length measurements.'],
];

const VARSITY_TYPES = [
  {
    type: 'wool-leather', name: 'Wool & Leather Varsity Jackets', short: 'Wool & leather', label: 'Wool Leather',
    blurb: 'Melton wool body with genuine cowhide sleeves — the classic letterman.',
    description: 'Shop custom wool and leather varsity jackets: 24 oz melton wool body, genuine cowhide sleeves, striped rib-knit trim. Add chenille letters and patches. XS–6XL.',
    intro: 'The original letterman build: a heavy 24 oz melton wool body, genuine cowhide leather sleeves and striped rib-knit collar, cuffs and hem. It is warm, structured and gets better with every season.',
    leather: 'cow', bodyFilter: 'soft', lab: 'wool-leather',
    products: [
      V('wl-black-white', 'Black & White Letterman', '#14110f', '#efe9dc', '#f2f2f2', 'Black / White', 279, 4.9, 312),
      V('wl-navy-gold', 'Navy & Gold Letterman', '#1b2740', '#e8dcc0', '#d4a73c', 'Navy / Cream', 279, 4.8, 201),
      V('wl-red-black', 'Red & Black Letterman', '#9b1c1f', '#14110f', '#f2f2f2', 'Red / Black', 279, 4.8, 176),
      V('wl-royal-white', 'Royal Blue & White Letterman', '#1f4fa3', '#f1ece2', '#f2f2f2', 'Royal / White', 279, 4.9, 154),
      V('wl-green-gold', 'Forest Green & Gold Letterman', '#1f4a2e', '#e9dfc4', '#d4a73c', 'Green / Cream', 289, 4.7, 98),
      V('wl-maroon-cream', 'Maroon & Cream Letterman', '#5a1a24', '#e8dcc0', '#e8dcc0', 'Maroon / Cream', 289, 4.8, 121),
    ],
  },
  {
    type: 'all-wool', name: 'All Wool Varsity Jackets', short: 'All wool', label: 'All Wool',
    blurb: 'Melton wool body and sleeves — warm, light and budget-friendly.',
    description: 'Shop custom all-wool varsity jackets in melton wool with contrast wool sleeves and striped rib trim. Lighter and lower-priced than leather. XS–6XL.',
    intro: 'All-wool varsity jackets use melton wool for both the body and the sleeves. You still get two-tone colour blocking and striped knit trim, with a lighter feel and a lower price than leather sleeves.',
    leather: 'suede', bodyFilter: 'soft', lab: 'all-wool',
    products: [
      V('aw-black-grey', 'Black & Grey Wool Varsity', '#14110f', '#8a8a8e', '#f2f2f2', 'Black / Grey', 199, 4.7, 143),
      V('aw-navy-grey', 'Navy & Heather Wool Varsity', '#1b2740', '#9a9aa0', '#f2f2f2', 'Navy / Heather', 199, 4.7, 101),
      V('aw-red-white', 'Red & White Wool Varsity', '#9b1c1f', '#efe9dc', '#f2f2f2', 'Red / White', 199, 4.8, 88),
      V('aw-royal-gold', 'Royal & Gold Wool Varsity', '#1f4fa3', '#d4a73c', '#d4a73c', 'Royal / Gold', 209, 4.6, 64),
      V('aw-purple-white', 'Purple & White Wool Varsity', '#4a2a73', '#efe9dc', '#f2f2f2', 'Purple / White', 209, 4.7, 57),
    ],
  },
  {
    type: 'faux-leather', name: 'Faux Leather Varsity Jackets', short: 'Faux leather', label: 'Faux Leather',
    blurb: 'Melton wool body with animal-free vegan leather sleeves.',
    description: 'Shop custom faux leather varsity jackets: melton wool body with vegan PU leather sleeves. Animal-free, easy care, full customization. XS–6XL.',
    intro: 'Faux leather varsity jackets pair a melton wool body with soft vegan PU sleeves. They look like the classic letterman, are completely animal-free and wipe clean easily.',
    leather: 'pu', bodyFilter: 'soft', lab: 'wool-leather',
    products: [
      V('fl-black-black', 'All-Black Vegan Varsity', '#1a1817', '#0f0f10', '#f2f2f2', 'Black / Black', 219, 4.6, 92),
      V('fl-navy-white', 'Navy & White Vegan Varsity', '#1b2740', '#efe9dc', '#f2f2f2', 'Navy / White', 219, 4.7, 77),
      V('fl-grey-black', 'Grey & Black Vegan Varsity', '#6b6b70', '#14110f', '#14110f', 'Grey / Black', 219, 4.5, 51),
      V('fl-burgundy-cream', 'Burgundy & Cream Vegan Varsity', '#5a1a24', '#e8dcc0', '#e8dcc0', 'Burgundy / Cream', 229, 4.6, 46),
    ],
  },
  {
    type: 'all-leather', name: 'Full Leather Varsity Jackets', short: 'Full leather', label: 'Full Leather',
    blurb: 'Genuine leather body and sleeves for a heavy, premium feel.',
    description: 'Shop custom full leather varsity jackets with genuine cowhide body and sleeves, quilted lining and striped rib trim. Premium, heavy and long-lasting. XS–6XL.',
    intro: 'Full leather varsity jackets are cut entirely from genuine cowhide — body and sleeves — with a quilted satin lining. They are heavier and more wind-proof than wool, and develop a patina over the years.',
    leather: 'cow', lab: 'all-leather',
    products: [
      V('al-black-white', 'Black & White Leather Varsity', '#16120f', '#efe9dc', '#f2f2f2', 'Black / White', 389, 4.9, 87),
      V('al-brown-cream', 'Brown & Cream Leather Varsity', '#3b2a20', '#e8dcc0', '#e8dcc0', 'Brown / Cream', 389, 4.8, 64),
      V('al-black-black', 'All-Black Leather Varsity', '#16120f', '#0f0d0c', '#d4a73c', 'Black / Black', 379, 4.9, 112),
      V('al-red-white', 'Red & White Leather Varsity', '#8e1a1d', '#efe9dc', '#f2f2f2', 'Red / White', 399, 4.7, 41),
    ],
  },
  {
    type: 'hooded', name: 'Hooded Varsity Jackets', short: 'Hooded', label: 'Hooded Style',
    blurb: 'Letterman build with an attached fleece-lined hood.',
    description: 'Shop custom hooded varsity jackets: melton wool body, leather sleeves and an attached fleece-lined hood in a contrast colour. XS–6XL.',
    intro: 'Hooded varsity jackets add an attached, fleece-lined hood to the classic wool and leather build. Pick the hood in the body colour or a contrast shade.',
    leather: 'cow', bodyFilter: 'soft', lab: 'wool-leather',
    products: [
      V('hd-black-grey', 'Black Hooded Varsity, Grey Hood', '#14110f', '#efe9dc', '#f2f2f2', 'Black / White', 309, 4.8, 96, { hood: 1, hoodColor: '#8a8a8e' }),
      V('hd-navy-navy', 'Navy Hooded Varsity', '#1b2740', '#e8dcc0', '#d4a73c', 'Navy / Cream', 309, 4.7, 72, { hood: 1 }),
      V('hd-red-black', 'Red Hooded Varsity, Black Hood', '#9b1c1f', '#14110f', '#f2f2f2', 'Red / Black', 309, 4.7, 58, { hood: 1, hoodColor: '#1a1a1c' }),
      V('hd-green-cream', 'Green Hooded Varsity', '#1f4a2e', '#e9dfc4', '#d4a73c', 'Green / Cream', 319, 4.6, 39, { hood: 1 }),
    ],
  },
  {
    type: 'retro', name: 'Retro Varsity Jackets', short: 'Retro', label: 'Retro Style',
    blurb: 'Stand-collar, vintage colourways and old-school chenille.',
    description: 'Shop custom retro varsity jackets with stand collars, vintage colourways and old-school chenille letters. Wool body, leather sleeves. XS–6XL.',
    intro: 'Retro varsity jackets bring back the 1950s campus look: a stand collar, muted vintage colourways and oversized chenille letters on a wool and leather build.',
    leather: 'cow', bodyFilter: 'soft', lab: 'retro', collar: 'Stand',
    products: [
      V('rt-cream-brown', 'Cream & Brown Retro Varsity', '#d9c9a8', '#3b2a20', '#3b2a20', 'Cream / Brown', 289, 4.8, 83, { letterColor: '#3b2a20', letterEdge: '#d9c9a8' }),
      V('rt-mustard-navy', 'Mustard & Navy Retro Varsity', '#b8862b', '#1b2740', '#1b2740', 'Mustard / Navy', 289, 4.7, 61),
      V('rt-olive-tan', 'Olive & Tan Retro Varsity', '#4a4f33', '#a0693a', '#e8dcc0', 'Olive / Tan', 299, 4.6, 44),
      V('rt-burgundy-cream', 'Burgundy & Cream Retro Varsity', '#5a1a24', '#d9c9a8', '#d9c9a8', 'Burgundy / Cream', 289, 4.8, 70),
    ],
  },
  {
    type: 'satin', name: 'Polyester Satin Varsity Jackets', short: 'Satin', label: 'Polyester Satin',
    blurb: 'Glossy baseball-style satin, light enough for spring.',
    description: 'Shop custom polyester satin varsity and baseball jackets with a glossy finish, quilted lining and striped knit trim. Lightweight and team-friendly. XS–6XL.',
    intro: 'Satin varsity jackets — often called baseball jackets — use glossy polyester satin with a light quilted lining. They are the go-to for teams, crews and spring-weather events.',
    leather: 'pu', finish: 'Glossy', lab: 'wool-leather',
    products: [
      V('st-black', 'Black Satin Varsity', '#18181b', '#18181b', '#f2f2f2', 'Black', 149, 4.7, 134),
      V('st-royal', 'Royal Blue Satin Varsity', '#1f4fa3', '#1f4fa3', '#f2f2f2', 'Royal Blue', 149, 4.8, 98),
      V('st-red', 'Red Satin Varsity', '#a3161c', '#a3161c', '#f2f2f2', 'Red', 149, 4.7, 87),
      V('st-pink', 'Pink Satin Varsity', '#d98ca3', '#d98ca3', '#f2f2f2', 'Pink', 149, 4.6, 52),
      V('st-gold', 'Gold Satin Varsity', '#c9a13b', '#c9a13b', '#14110f', 'Gold', 159, 4.6, 33, { letterEdge: '#14110f' }),
    ],
  },
  {
    type: 'fleece', name: 'Cotton Fleece Varsity Jackets', short: 'Cotton fleece', label: 'Cotton Fleece',
    blurb: 'Soft brushed cotton fleece — a varsity that feels like a hoodie.',
    description: 'Shop custom cotton fleece varsity jackets with a soft brushed fleece body and sleeves, snap front and striped rib trim. Comfortable and affordable. XS–6XL.',
    intro: 'Cotton fleece varsity jackets feel like your favourite sweatshirt but look like a letterman. The brushed fleece takes embroidery beautifully and is machine washable.',
    leather: 'suede', bodyFilter: 'soft', lab: 'all-wool',
    products: [
      V('fc-grey-navy', 'Heather Grey & Navy Fleece Varsity', '#9a9aa0', '#1b2740', '#1b2740', 'Grey / Navy', 129, 4.6, 76, { letterColor: '#1b2740', letterEdge: '#f2f2f2' }),
      V('fc-black-white', 'Black & White Fleece Varsity', '#1a1a1c', '#efe9dc', '#f2f2f2', 'Black / White', 129, 4.7, 63),
      V('fc-navy-grey', 'Navy & Grey Fleece Varsity', '#1b2740', '#9a9aa0', '#f2f2f2', 'Navy / Grey', 129, 4.6, 48),
      V('fc-cream-green', 'Cream & Green Fleece Varsity', '#e8dcc0', '#1f4a2e', '#1f4a2e', 'Cream / Green', 139, 4.5, 29, { letterColor: '#1f4a2e', letterEdge: '#e8dcc0' }),
    ],
  },
  {
    type: 'cotton-twill', name: 'Cotton Twill Varsity Jackets', short: 'Cotton twill', label: 'Cotton Twill',
    blurb: 'Durable, matte cotton twill for everyday wear.',
    description: 'Shop custom cotton twill varsity jackets: tough matte twill shell, quilted lining and striped rib trim. Great for clubs and everyday wear. XS–6XL.',
    intro: 'Cotton twill varsity jackets use a tightly woven, matte cotton shell that shrugs off daily wear. A quilted lining keeps them comfortable from spring to early winter.',
    leather: 'pu', bodyFilter: 'soft', lab: 'all-wool',
    products: [
      V('tw-khaki-navy', 'Khaki & Navy Twill Varsity', '#b5a27e', '#1b2740', '#1b2740', 'Khaki / Navy', 139, 4.6, 54, { letterColor: '#1b2740', letterEdge: '#efe9dc' }),
      V('tw-black', 'Black Twill Varsity', '#1c1c1e', '#1c1c1e', '#f2f2f2', 'Black', 139, 4.7, 61),
      V('tw-olive-cream', 'Olive & Cream Twill Varsity', '#4a4f33', '#e8dcc0', '#e8dcc0', 'Olive / Cream', 139, 4.5, 33),
      V('tw-navy-red', 'Navy & Red Twill Varsity', '#1b2740', '#9b1c1f', '#f2f2f2', 'Navy / Red', 149, 4.6, 27),
    ],
  },
];

const withDefaults = (t) => ({
  ...t,
  products: t.products.map((p) => ({
    mat: t.label,
    leather: t.leather,
    bodyFilter: t.bodyFilter,
    finish: t.finish,
    collar: t.collar,
    ...p,
  })),
});

VARSITY_TYPES.forEach((raw) => {
  const t = withDefaults(raw);
  const slug = `varsity-jackets/${t.type}`;
  const from = Math.min(...t.products.map((p) => p.price));
  CATEGORIES[slug] = {
    slug,
    name: t.name,
    short: t.short,
    render: varsitySvg,
    parent: { name: 'Varsity Jackets', href: '/varsity-jackets' },
    design: `${LAB}?type=${t.lab}`,
    title: `Custom ${t.name}`,
    description: t.description,
    keywords: [`custom ${t.name.toLowerCase()}`, `${t.short.toLowerCase()} letterman jacket`, 'custom varsity jacket', 'letterman jacket'],
    intro: t.intro,
    products: t.products,
    materials: [
      [t.label, t.blurb, 'Made to order', from],
      ['Chenille & embroidery', 'Chenille letters, embroidered names, sleeve numbers and back arch lettering.', 'Every jacket', 15],
      ['Made to measure', 'Send chest, sleeve and length measurements for a tailored fit.', 'Any build', 35],
    ],
    guide: [
      ['Fit', 'Varsity jackets are cut for a classic, slightly boxy fit at the hip. Choose your usual size, or size up if you layer a hoodie underneath.'],
      ['Colours', 'Pick separate body, sleeve and trim colours. Most schools match the body to their primary colour and the sleeves to their secondary.'],
      ['Customization', 'Add a chenille letter on the chest, a name script on the right, sleeve numbers and back arch lettering. You approve a proof before production.'],
    ],
    faq: [
      [`What is a ${t.short.toLowerCase()} varsity jacket?`, t.intro],
      ...VARSITY_FAQ,
      ['Can I design it myself?', `Yes — open the design lab to set colours, materials, patches and size with a live preview, then order. Start with the ${t.label} preset.`],
    ],
  };
});

const HUB_PRODUCTS = VARSITY_TYPES.flatMap((raw) => withDefaults(raw).products.slice(0, 2));

CATEGORIES['varsity-jackets'] = {
  slug: 'varsity-jackets',
  name: 'Varsity Jackets',
  short: 'Varsity',
  render: varsitySvg,
  design: LAB,
  subs: VARSITY_TYPES.map((t) => ({ slug: `varsity-jackets/${t.type}`, name: t.label, blurb: t.blurb })),
  title: 'Custom Varsity & Letterman Jackets — Wool, Leather, Satin & More',
  description:
    'Shop custom varsity and letterman jackets: wool & leather, all wool, faux leather, full leather, hooded, retro, satin, fleece and twill. Chenille letters, XS–6XL, honest prices.',
  keywords: ['custom varsity jacket', 'letterman jacket', 'custom letterman jacket', 'school varsity jacket', 'wool leather varsity'],
  intro:
    'Every Seam & Crest varsity jacket is made to order in your colours, with striped rib-knit trim, a quilted lining and room for chenille letters, names and numbers. Choose a build below or open the design lab.',
  products: HUB_PRODUCTS,
  materials: VARSITY_TYPES.slice(0, 4).map((t) => [
    t.label, t.blurb, t.short, Math.min(...t.products.map((p) => p.price)),
  ]),
  guide: [
    ['Wool vs leather sleeves', 'Leather sleeves are warmer, more wind-proof and age beautifully. All-wool and faux leather builds are lighter and lower-priced.'],
    ['Season', 'Wool & leather and full leather suit fall and winter. Satin, fleece and twill are better for spring and mild days.'],
    ['Team orders', 'Ordering 10 or more? Every jacket can carry its own name and number and you get bulk pricing with one shared proof.'],
  ],
  faq: [
    ['What is the difference between a varsity and a letterman jacket?', 'They are the same jacket. “Letterman” comes from the chenille letter students earned for sports and activities.'],
    ...VARSITY_FAQ,
    ['Which varsity build is the warmest?', 'Full leather is the warmest and most wind-proof, followed by wool & leather. Satin and twill are lightweight.'],
  ],
};

export const VARSITY_TYPE_SLUGS = VARSITY_TYPES.map((t) => t.type);
export const VARSITY_MENU = VARSITY_TYPES.map((t) => [t.label, `/varsity-jackets/${t.type}`]);

export const CATEGORY_LIST = ['varsity-jackets', 'bomber-jackets', 'puffer-jackets', 'denim-jackets']
  .map((slug) => ({ slug, name: CATEGORIES[slug].name }));

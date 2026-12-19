import { SEED } from '../lib/seed';
import { BRAND } from '../lib/jacket';

const SITE = 'https://atelier7.com';
const DESIGN = `${SITE}/design-your-own/varsity-jackets`;

const FAQS = [
  {
    q: 'Can I order just one custom varsity jacket?',
    a: 'Yes. There is no minimum order. Design a single letterman jacket for yourself, or build a matching set for a team, class, or club.',
  },
  {
    q: 'How do I design a letterman jacket online?',
    a: 'Open the varsity design lab, choose your silhouette and materials, set body and sleeve colors, add names or patches, preview the jacket, then place your order.',
  },
  {
    q: 'What materials can I choose?',
    a: 'Classic builds use melton wool bodies with cowhide or lambskin sleeves. Vegan leather and all-wool options are available in the design lab.',
  },
  {
    q: 'How much does a custom varsity jacket cost?',
    a: 'Base jackets show honest from-prices. Embroidery, chenille, names, and special materials update the total as you configure.',
  },
  {
    q: 'How long does production take?',
    a: 'Most made-to-order varsity jackets take about 10–12 days in production, plus courier transit.',
  },
];

export default function JsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND,
    url: SITE,
    description: 'Custom varsity and letterman jackets made to order in melton wool and leather.',
    email: 'hello@atelier7.com',
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND,
    url: SITE,
    potentialAction: {
      '@type': 'EntryPoint',
      urlTemplate: DESIGN,
      name: 'Design your varsity jacket',
    },
  };

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Custom varsity jackets',
    itemListElement: SEED.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: `${SITE}/products/${p.slug}`,
    })),
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const products = SEED.slice(0, 6).map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: `${p.leather_label} varsity jacket in ${p.color_name}. Custom letterman style from ${BRAND}.`,
    brand: { '@type': 'Brand', name: BRAND },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: String(p.price),
      availability: 'https://schema.org/PreOrder',
      url: `${SITE}/products/${p.slug}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(p.rating),
      reviewCount: '24',
    },
  }));

  const payload = [org, website, itemList, faq, ...products];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

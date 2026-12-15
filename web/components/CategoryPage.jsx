import Nav from './Nav';
import Footer from './Footer';
import Reveal from './Reveal';
import CategoryGrid from './CategoryGrid';
import { CATEGORIES, CATEGORY_LIST } from '../lib/categories';

const SITE = 'https://atelier7.com';
const DESIGN = '/design-your-own/varsity-jackets';
const MAIL = 'hello@atelier7.com';

const DIFF = [
  ['Made to order', 'Every jacket is cut and sewn after you order, in your size and colours.'],
  ['Honest prices', 'One clear price per jacket. No inflated “was” prices or countdown sales.'],
  ['Proof first', 'Personalized orders get a design proof to approve before production starts.'],
  ['Ships worldwide', 'Tracked FedEx, DHL or UPS delivery in 3–10 business days after dispatch.'],
];

export function categoryMetadata(slug) {
  const c = CATEGORIES[slug];
  if (!c) return {};
  const path = `/${slug}`;
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    alternates: { canonical: path },
    openGraph: { title: `${c.title} | Seam & Crest`, description: c.description, url: `${SITE}${path}`, type: 'website' },
    twitter: { card: 'summary_large_image', title: `${c.title} | Seam & Crest`, description: c.description },
  };
}

export default function CategoryPage({ slug }) {
  const c = CATEGORIES[slug];
  const path = `/${slug}`;
  const url = `${SITE}${path}`;
  const others = CATEGORY_LIST.filter((o) => o.slug !== slug);
  const crumbs = [['Home', '/'], ...(c.parent ? [[c.parent.name, c.parent.href]] : []), [c.name, path]];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, href], i) => ({
          '@type': 'ListItem', position: i + 1, name, item: `${SITE}${href === '/' ? '' : href}`,
        })),
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: c.name,
        description: c.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: c.products.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Product',
              name: p.name,
              color: p.colorName,
              material: p.mat,
              brand: { '@type': 'Brand', name: 'Seam & Crest' },
              offers: { '@type': 'Offer', price: p.price, priceCurrency: 'USD', availability: 'https://schema.org/MadeToOrder' },
              aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviews },
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />
      <Nav current={path} />
      <main id="top" className="cat-page">
        <header className="cat-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                {crumbs.map(([name, href], i) =>
                  i === crumbs.length - 1 ? (
                    <li key={href} aria-current="page">{name}</li>
                  ) : (
                    <li key={href}><a href={href}>{name}</a></li>
                  ),
                )}
              </ol>
            </nav>
            <h1>{c.name}</h1>
            <p className="cat-intro">{c.intro}</p>
            <div className="cat-links">
              <a href={c.design || DESIGN}>{c.design ? 'Customize in the design lab →' : 'Design your own →'}</a>
              <a href="/materials-colors">Materials & colors →</a>
              <a href="/size-guide">Size guide →</a>
              <a href="/bulk-orders">Team & group orders →</a>
            </div>
          </div>
        </header>

        {c.subs ? (
          <section className="wrap cat-subs" aria-labelledby="subs-heading">
            <h2 id="subs-heading">Shop by style</h2>
            <div className="cat-subs-grid">
              {c.subs.map((s) => (
                <a key={s.slug} href={`/${s.slug}`}>
                  <strong>{s.name}</strong>
                  <span>{s.blurb}</span>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <div className="wrap section cat-section">
          <CategoryGrid slug={slug} />
        </div>

        <section className="section cat-diff rv" aria-labelledby="diff-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="diff-heading">The Seam & Crest difference</h2>
              <p>One workshop process, clear costs and strong materials — for single jackets and full team runs.</p>
            </div>
            <div className="cat-diff-grid">
              {DIFF.map(([t, d]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section rv" id="materials-guide" aria-labelledby="mat-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="mat-heading">Choose your {c.short.toLowerCase()} material</h2>
              <p>Every base is available in sizes XS–6XL and can be personalized before production.</p>
            </div>
            <div className="cat-mats">
              {c.materials.map(([m, d, season, from]) => (
                <div key={m} className="cat-mat">
                  <h3>{m}</h3>
                  <p>{d}</p>
                  <dl>
                    <div><dt>Best for</dt><dd>{season}</dd></div>
                    <div><dt>From</dt><dd>${from}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
            <div className="cat-guide">
              {c.guide.map(([t, d]) => (
                <div key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section rv" id="faq" aria-labelledby="cat-faq-heading">
          <div className="wrap cat-faq">
            <div className="section-head">
              <h2 id="cat-faq-heading">Frequently asked questions</h2>
              <p>Still unsure? Email <a href={`mailto:${MAIL}`}>{MAIL}</a> and a real person will reply.</p>
            </div>
            <div className="faq">
              {c.faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section cat-others rv" aria-labelledby="others-heading">
          <div className="wrap">
            <h2 id="others-heading">Explore other styles</h2>
            <div className="cat-others-grid">
              {others.map((o) => (
                <a key={o.slug} href={`/${o.slug}`}>
                  <strong>{o.name}</strong>
                  <span>View collection →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta rv" aria-labelledby="cat-cta-heading">
          <div className="wrap">
            <h2 id="cat-cta-heading">Ordering for a school, team or company?</h2>
            <p>Send us your logo and quantities — 10+ jackets get bulk pricing and a free design proof.</p>
            <div className="row">
              <a className="btn acc" href="/bulk-orders">Get a bulk quote</a>
              <a className="btn ghost" href={DESIGN}>Design a letterman</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}

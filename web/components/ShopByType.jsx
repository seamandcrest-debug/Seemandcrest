import { CATEGORIES } from '../lib/categories';

const SLUGS = ['varsity-jackets', 'bomber-jackets', 'denim-jackets', 'puffer-jackets'];

export default function ShopByType() {
  const cards = SLUGS.map((slug) => {
    const c = CATEGORIES[slug];
    const p = c.products[0];
    return {
      slug,
      name: c.short || c.name,
      svg: c.render(p),
      from: Math.min(...c.products.map((x) => x.price)),
    };
  });

  return (
    <section className="section rv sbt" id="shop-by-type" aria-labelledby="sbt-heading">
      <div className="wrap">
        <div className="sbt-head">
          <span className="kicker">Collections</span>
          <h2 id="sbt-heading">Shop by jacket type</h2>
          <p>Varsity, bomber, denim, and puffer — each one made to order.</p>
        </div>
        <div className="sbt-grid">
          {cards.map((c) => (
            <a key={c.slug} className="sbt-card" href={`/${c.slug}`}>
              <div className="sbt-media" aria-hidden="true" dangerouslySetInnerHTML={{ __html: c.svg }} />
              <div className="sbt-label">
                <strong>{c.name}</strong>
                <span>{`From $${c.from}`}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

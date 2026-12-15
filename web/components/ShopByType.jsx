import { CATEGORIES } from '../lib/categories';

const CARDS = [
  ['bomber-jackets', 'sky-blue-satin-bomber'],
  ['puffer-jackets', 'black-hooded-puffer'],
  ['denim-jackets', 'mid-wash-trucker'],
].map(([slug, product]) => {
  const c = CATEGORIES[slug];
  const p = c.products.find((x) => x.slug === product) || c.products[0];
  return { slug, name: c.name, svg: c.render(p), from: Math.min(...c.products.map((x) => x.price)) };
});

export default function ShopByType() {
  return (
    <section className="section rv sbt" id="shop-by-type" aria-labelledby="sbt-heading">
      <div className="wrap">
        <div className="sbt-head">
          <h2 id="sbt-heading">Shop by Jacket Type</h2>
          <p>Browse our most popular collections.</p>
        </div>
        <div className="sbt-grid">
          {CARDS.map((c) => (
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

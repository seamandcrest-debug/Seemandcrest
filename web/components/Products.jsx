'use client';
import { useEffect, useState } from 'react';
import { COL, DEF, jsvg } from '../lib/jacket';
import { fetchProducts } from '../lib/api';
import { SEED } from '../lib/seed';

const DESIGN = '/design-your-own/varsity-jackets';

const toDesign = (p) => ({
  ...structuredClone(DEF),
  style: 'varsity',
  leatherType: p.leather || 'cow',
  colorName: p.color_name,
  color: COL[p.color_name] || '#14110f',
});

export default function Products() {
  const [list, setList] = useState(SEED);

  useEffect(() => {
    fetchProducts()
      .then((p) => {
        const varsity = (p || []).filter((x) => x.style === 'varsity');
        if (varsity.length) setList(varsity);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="products" className="section rv" aria-labelledby="products-heading">
      <div className="wrap">
        <div className="section-head">
          <h2 id="products-heading">Varsity jackets ready to customize</h2>
          <p>
            Pick a starting colorway, then open the design lab to set materials, patches, names, and fit.
            Honest from-prices — what you see is the base before extras.
          </p>
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <article key={p.slug} className="product">
              <a
                className="product-media"
                href={`${DESIGN}?start=${encodeURIComponent(p.slug)}`}
                aria-label={`Customize ${p.name}`}
              >
                <div
                  className="pv"
                  dangerouslySetInnerHTML={{ __html: jsvg(toDesign(p)) }}
                />
              </a>
              <h3 className="product-name">{p.name}</h3>
              <p className="product-meta">{p.leather_label} · {p.color_name}</p>
              <div className="product-row">
                <span className="product-price">From ${p.price}</span>
                <span className="product-rating">{Number(p.rating).toFixed(1)} / 5</span>
              </div>
              <a className="product-cta" href={`${DESIGN}?start=${encodeURIComponent(p.slug)}`}>
                Customize this jacket
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

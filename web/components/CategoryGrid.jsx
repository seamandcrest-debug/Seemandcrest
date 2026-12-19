'use client';
import { useMemo, useState } from 'react';
import { CATEGORIES } from '../lib/categories';
import { productHref } from '../lib/products';

const SORTS = [
  ['featured', 'Featured'],
  ['low', 'Price: low to high'],
  ['high', 'Price: high to low'],
  ['rating', 'Top rated'],
];

function Stars({ value }) {
  return (
    <span className="cg-stars" aria-label={`${value} out of 5 stars`}>
      <span style={{ width: `${(value / 5) * 100}%` }} />
    </span>
  );
}

export default function CategoryGrid({ slug }) {
  const cat = CATEGORIES[slug];
  const [mat, setMat] = useState('All');
  const [sort, setSort] = useState('featured');

  const mats = useMemo(() => {
    const m = {};
    cat.products.forEach((p) => { m[p.mat] = (m[p.mat] || 0) + 1; });
    return [['All', cat.products.length], ...Object.entries(m)];
  }, [cat]);

  const list = useMemo(() => {
    const l = cat.products.filter((p) => mat === 'All' || p.mat === mat);
    if (sort === 'low') return [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') return [...l].sort((a, b) => b.price - a.price);
    if (sort === 'rating') return [...l].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return l;
  }, [cat, mat, sort]);

  return (
    <section className="cg" aria-labelledby="cg-heading">
      <div className="cg-bar">
        <h2 id="cg-heading">Popular {cat.short.toLowerCase()} jackets</h2>
        <div className="cg-tools">
          <div className="cg-chips" role="group" aria-label="Filter by material">
            {mats.map(([m, n]) => (
              <button
                key={m}
                type="button"
                className={m === mat ? 'on' : undefined}
                aria-pressed={m === mat}
                onClick={() => setMat(m)}
              >
                {m} <span>{n}</span>
              </button>
            ))}
          </div>
          <label className="cg-sort">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </label>
        </div>
      </div>
      <p className="cg-count" aria-live="polite">{list.length} {list.length === 1 ? 'jacket' : 'jackets'}</p>

      <div className="pgrid cg-grid">
        {list.map((p) => (
          <article key={p.slug} className="product cg-card">
            <a
              className="product-media"
              href={productHref(p.slug)}
              aria-label={`View ${p.name}`}
            >
              <span className="cg-tag">{p.mat}</span>
              <div className="pv" dangerouslySetInnerHTML={{ __html: cat.render(p) }} />
            </a>
            <h3 className="product-name"><a href={productHref(p.slug)}>{p.name}</a></h3>
            <p className="product-meta">{p.mat} · {p.colorName} · XS–6XL</p>
            <div className="product-row">
              <span className="product-price">${p.price}</span>
              <span className="product-rating">
                <Stars value={p.rating} /> {p.rating.toFixed(1)} ({p.reviews})
              </span>
            </div>
            <a className="btn cg-cta" href={productHref(p.slug)}>
              View this jacket
            </a>
            {cat.design ? (
              <a className="product-cta" href={cat.design}>Customize in design lab →</a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}

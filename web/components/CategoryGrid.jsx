'use client';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, SIZES } from '../lib/categories';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || '';
const MAIL = 'hello@atelier7.com';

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

function QuickOrder({ cat, p, onClose }) {
  const [size, setSize] = useState('M');
  const [qty, setQty] = useState(1);
  const [custom, setCustom] = useState('');
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);
  const total = p.price * qty;
  const bulk = qty >= 10;

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const message = [
    `Order request: ${p.name}`,
    `Category: ${cat.name}`,
    `Material: ${p.mat} · Colour: ${p.colorName}`,
    `Size: ${size} · Quantity: ${qty}`,
    `Price: $${p.price} each · Estimated total: $${total}${bulk ? ' (bulk pricing requested)' : ''}`,
    custom ? `Personalization: ${custom}` : 'Personalization: none',
    name ? `Name: ${name}` : '',
  ].filter(Boolean).join('\n');

  const send = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Order request — ' + p.name)}&body=${encodeURIComponent(message)}`;
    setSent(true);
  };

  return (
    <div className="qo-back" onClick={onClose}>
      <div
        className="qo"
        role="dialog"
        aria-modal="true"
        aria-labelledby="qo-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="qo-x" onClick={onClose} aria-label="Close">×</button>
        <div className="qo-media" dangerouslySetInnerHTML={{ __html: cat.render(p) }} />
        <form className="qo-body" onSubmit={send}>
          <p className="qo-kicker">{p.mat} · {p.colorName}</p>
          <h3 id="qo-title">{p.name}</h3>
          <p className="qo-price">${p.price} <small>per jacket</small></p>

          <fieldset className="qo-field">
            <legend>Size</legend>
            <div className="qo-sizes">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={s === size ? 'on' : undefined}
                  aria-pressed={s === size}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="qo-field">
            <span>Quantity</span>
            <div className="qo-qty">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <input
                type="number"
                min="1"
                max="500"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
              />
              <button type="button" onClick={() => setQty((q) => Math.min(500, q + 1))} aria-label="Increase quantity">+</button>
            </div>
          </label>

          <label className="qo-field">
            <span>Personalization <small>(optional)</small></span>
            <input
              type="text"
              placeholder="Name, number, logo or patch idea"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              maxLength={160}
            />
          </label>

          <label className="qo-field">
            <span>Your name <small>(optional)</small></span>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
          </label>

          <div className="qo-total">
            <span>Estimated total</span>
            <strong>${total}</strong>
          </div>
          {bulk ? <p className="qo-note">10+ jackets qualify for bulk pricing — we will reply with a team quote.</p> : null}
          {custom ? <p className="qo-note">Personalization is quoted with your design proof before production.</p> : null}

          <button type="submit" className="btn acc qo-send">Send order request</button>
          {WA ? (
            <a
              className="btn qo-send"
              href={`https://wa.me/${WA}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send on WhatsApp
            </a>
          ) : null}
          {sent ? (
            <p className="qo-note" role="status">
              Your email app should open with the order details. No email app? Write to <a href={`mailto:${MAIL}`}>{MAIL}</a>.
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}

export default function CategoryGrid({ slug }) {
  const cat = CATEGORIES[slug];
  const [mat, setMat] = useState('All');
  const [sort, setSort] = useState('featured');
  const [active, setActive] = useState(null);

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
            <button
              type="button"
              className="product-media"
              onClick={() => setActive(p)}
              aria-label={`Order ${p.name}`}
            >
              <span className="cg-tag">{p.mat}</span>
              <div className="pv" dangerouslySetInnerHTML={{ __html: cat.render(p) }} />
            </button>
            <h3 className="product-name">{p.name}</h3>
            <p className="product-meta">{p.mat} · {p.colorName} · XS–6XL</p>
            <div className="product-row">
              <span className="product-price">${p.price}</span>
              <span className="product-rating">
                <Stars value={p.rating} /> {p.rating.toFixed(1)} ({p.reviews})
              </span>
            </div>
            <button type="button" className="btn cg-cta" onClick={() => setActive(p)}>
              Order this jacket
            </button>
            {cat.design ? (
              <a className="product-cta" href={cat.design}>Customize in design lab →</a>
            ) : null}
          </article>
        ))}
      </div>

      {active ? <QuickOrder cat={cat} p={active} onClose={() => setActive(null)} /> : null}
    </section>
  );
}

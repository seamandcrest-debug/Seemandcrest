'use client';
import { useMemo, useState } from 'react';
import { SIZES } from '../lib/categories';
import { recommendSize, toCm, toKg } from '../lib/size-from-body';

const MAIL = 'hello@atelier7.com';
const WA = process.env.NEXT_PUBLIC_WHATSAPP || '';

function Stars({ value }) {
  return (
    <span className="cg-stars" aria-hidden="true">
      <span style={{ width: `${(value / 5) * 100}%` }} />
    </span>
  );
}

export default function ProductView({ product }) {
  const [view, setView] = useState(0);
  const [size, setSize] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [note, setNote] = useState('');

  const heightCm = toCm(height, heightUnit);
  const weightKg = toKg(weight, weightUnit);
  const rec = useMemo(() => {
    if (!height || !weight) return null;
    return recommendSize(heightCm, weightKg);
  }, [height, weight, heightCm, weightKg]);

  const current = product.views[view] || product.views[0];
  const orderMessage = [
    `Order request: ${product.name}`,
    `Size: ${size || 'not selected'}`,
    `Price: $${product.price}`,
    rec && rec.size ? `Height/weight estimate: ${rec.size}` : '',
    note ? `Notes: ${note}` : '',
  ].filter(Boolean).join('\n');

  function changeHeightUnit(next) {
    if (height) {
      const cm = toCm(height, heightUnit);
      setHeight(String(Math.round((next === 'in' ? cm / 2.54 : cm) * 10) / 10));
    }
    setHeightUnit(next);
  }

  function changeWeightUnit(next) {
    if (weight) {
      const kg = toKg(weight, weightUnit);
      setWeight(String(Math.round((next === 'lb' ? kg / 0.453592 : kg) * 10) / 10));
    }
    setWeightUnit(next);
  }

  function order(e) {
    e.preventDefault();
    if (!size) {
      setNote((n) => n);
      document.getElementById('pp-size-error')?.focus();
      return;
    }
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Order request — ' + product.name)}&body=${encodeURIComponent(orderMessage)}`;
  }

  return (
    <div className="pp">
      <div className="wrap pp-grid">
        <div className="pp-gallery">
          <div className="pp-stage" dangerouslySetInnerHTML={{ __html: current.svg }} />
          {product.views.length > 1 ? (
            <div className="pp-thumbs" role="group" aria-label="Product views">
              {product.views.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={i === view ? 'on' : undefined}
                  aria-pressed={i === view}
                  aria-label={item.label}
                  onClick={() => setView(i)}
                >
                  <span dangerouslySetInnerHTML={{ __html: item.svg }} />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="pp-info">
          <p className="pp-kicker">{product.material} · {product.colorName}</p>
          <h1>{product.name}</h1>
          <p className="pp-rating">
            <Stars value={product.rating} />
            <span>{product.rating.toFixed(1)} ({product.reviews} reviews)</span>
          </p>
          <p className="pp-price">${product.price}</p>
          <div className="pp-sizeblock">
            <div className="pp-size-head">
              <span>Size</span>
              <a href="/size-guide">Size guide</a>
            </div>
            <div className="pp-sizes" role="group" aria-label="Choose a size">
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
            {!size ? <p id="pp-size-error" className="pp-hint" tabIndex={-1}>Choose a size, or use height and weight below.</p> : null}
          </div>

          <ul className="pp-bullets">
            {product.bullets.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <form className="pp-fit" onSubmit={(e) => e.preventDefault()}>
            <h2>Find your size</h2>
            <p>Enter height and weight for an estimated jacket size. A chest measurement on the size guide is more accurate.</p>
            <div className="pp-fit-fields">
              <label>
                Height
                <span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="1"
                    step="0.1"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder={heightUnit === 'cm' ? '175' : '69'}
                  />
                  <select value={heightUnit} onChange={(e) => changeHeightUnit(e.target.value)} aria-label="Height unit">
                    <option value="cm">cm</option>
                    <option value="in">in</option>
                  </select>
                </span>
              </label>
              <label>
                Weight
                <span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="1"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder={weightUnit === 'kg' ? '72' : '160'}
                  />
                  <select value={weightUnit} onChange={(e) => changeWeightUnit(e.target.value)} aria-label="Weight unit">
                    <option value="kg">kg</option>
                    <option value="lb">lb</option>
                  </select>
                </span>
              </label>
            </div>
            <div className="pp-fit-result" aria-live="polite">
              {rec?.error ? <p>{rec.error}</p> : null}
              {rec?.size ? (
                <>
                  <p>Estimated size <strong>{rec.size}</strong></p>
                  <p>
                    {rec.tooBig
                      ? 'This estimate is above our largest standard size. Choose made-to-measure in the design lab.'
                      : `About a ${rec.chest}" chest. This size fits a chest up to ${rec.chartChest}". Between sizes, choose the larger one.`}
                  </p>
                  <button type="button" className="btn" onClick={() => setSize(rec.size)}>Use size {rec.size}</button>
                </>
              ) : null}
            </div>
          </form>

          <label className="pp-note">
            Notes <small>(optional)</small>
            <input
              type="text"
              maxLength={160}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Name, number, or patch idea"
            />
          </label>

          <button type="button" className="btn acc pp-order" onClick={order} disabled={!size}>
            Order this jacket
          </button>
          {WA ? (
            <a
              className={'btn pp-order' + (!size ? ' is-disabled' : '')}
              href={size ? `https://wa.me/${WA}?text=${encodeURIComponent(orderMessage)}` : undefined}
              aria-disabled={!size}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => { if (!size) e.preventDefault(); }}
            >
              Order on WhatsApp
            </a>
          ) : null}

          <ul className="pp-trust">
            <li>Ships worldwide</li>
            <li>Free size alteration</li>
            <li>Card, bank transfer, or COD</li>
          </ul>

          <div className="pp-custom">
            <h2>Make it yours</h2>
            <p>Add a team logo, name, or patches. No minimum order. Production usually takes 10–12 days after you approve the proof.</p>
            {product.designHref ? (
              <a className="btn acc" href={product.designHref}>Start customizing</a>
            ) : (
              <a className="btn acc" href="/contact-us">Ask about customization</a>
            )}
            <a className="pp-bulk" href="/bulk-orders">Ordering in bulk? Request a quote</a>
          </div>
        </div>
      </div>

      <div className="pp-bar">
        <div>
          <strong>${product.price}</strong>
          <span>{size ? `Size ${size}` : 'Choose a size'}</span>
        </div>
        <button type="button" className="btn acc" onClick={order} disabled={!size}>Order this jacket</button>
      </div>
    </div>
  );
}

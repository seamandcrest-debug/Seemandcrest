'use client';
import { useEffect, useRef } from 'react';
import { jsvg, swap, DEF, COL, initReduce, reduce } from '../lib/jacket';
import { HERO, formatCount } from '../lib/hero-config';

const DESIGN = '/design-your-own/varsity-jackets';
const COLORS = ['Black', 'Burgundy', 'Navy', 'Olive'];

export default function Hero() {
  const jw = useRef(null);

  useEffect(() => {
    initReduce();
    if (!jw.current) return;
    let i = 0;
    const frame = () =>
      jsvg({
        ...DEF,
        style: 'varsity',
        leatherType: 'cow',
        colorName: COLORS[i],
        color: COL[COLORS[i]],
        collar: 'Notch',
      });
    swap(jw.current, frame());
    if (reduce) return;
    const t = setInterval(() => {
      i = (i + 1) % COLORS.length;
      swap(jw.current, frame());
    }, 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-copy glass">
        <p className="hero-kicker">Seam &amp; Crest · Made to order</p>
        <h1 id="hero-heading">Custom varsity and letterman jackets.</h1>
        <p className="hero-meta">
          <span>Ships worldwide</span>
          <span>From ${HERO.fromPrice}</span>
        </p>
        <p className="hero-lead">
          Melton wool, leather sleeves, chenille letters, and your colors. Design it online, then we cut it to order. Production usually takes {HERO.productionDays} days.
        </p>
        <div className="hero-actions">
          <a className="btn acc" href={DESIGN}>Design your jacket</a>
          <a className="btn hero-secondary" href="#products">Shop bestsellers</a>
        </div>
        <p className="hero-stats">
          {formatCount(HERO.jacketsMade)} jackets made
          <span aria-hidden="true"> · </span>
          {formatCount(HERO.happyCustomers)} happy customers
          <span aria-hidden="true"> · </span>
          {formatCount(HERO.countries)} countries
        </p>
        <p className="hero-rating">
          <span className="hero-stars" aria-hidden="true">★★★★★</span>
          <span>{HERO.rating}/5 from {formatCount(HERO.reviewCount)} reviews</span>
        </p>
      </div>
      <div className="hero-visual glass" aria-hidden="true">
        <div className="hero-jacket">
          <div className="jw" ref={jw} />
        </div>
      </div>
    </section>
  );
}

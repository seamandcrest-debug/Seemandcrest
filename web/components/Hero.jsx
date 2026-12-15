'use client';
import { useEffect, useRef } from 'react';
import { jsvg, swap, DEF, COL, initReduce, reduce, BRAND } from '../lib/jacket';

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
      <div className="hero-copy">
        <p className="hero-brand">{BRAND}</p>
        <h1 id="hero-heading">Custom varsity jackets, built to your colors.</h1>
        <p className="hero-lead">
          Melton wool, real leather sleeves, and letterman details — designed online, made to order. No fake discounts.
        </p>
        <div className="hero-actions">
          <a className="btn acc" href={DESIGN}>Design your varsity</a>
          <a className="btn" href="#products">Browse jackets</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-jacket">
          <div className="jw" ref={jw} />
        </div>
      </div>
    </section>
  );
}

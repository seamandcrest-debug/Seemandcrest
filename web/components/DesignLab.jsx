'use client';
import { useMemo } from 'react';
import Studio from './Studio';
import Order from './Order';
import CartDrawer from './CartDrawer';
import { SEED } from '../lib/seed';
import { designFromProduct, applyTypePreset, VARSITY_DEF } from '../lib/varsity';

const LAB_STEPS = [
  { t: 'Pick a build', d: 'Wool & leather, vegan, heritage buffalo — start locked on varsity.' },
  { t: 'Dial materials & colour', d: 'Leather type, body colour, hardware, lining — price updates live.' },
  { t: 'Add identity', d: 'Names, patches, monogram. Preview is your design proof.' },
  { t: 'Size & checkout', d: 'Standard or custom measure, then place the order with an honest total.' },
];

const LAB_FAQS = [
  {
    q: 'Is this only for varsity / letterman jackets?',
    a: 'Yes. This lab is locked to varsity so you never get lost in bomber or biker options. Every control is letterman-relevant.',
  },
  {
    q: 'Why don’t I see crossed-out “sale” prices?',
    a: 'We show the real running total as you configure. No fake discounts, no bait from-prices that jump at checkout.',
  },
  {
    q: 'Can I start from a jacket I saw on the homepage?',
    a: 'Yes. Product and silhouette links open this lab with that colorway or type preloaded. Change anything from there.',
  },
  {
    q: 'Do you send a design proof?',
    a: 'The live preview plus your order summary are the proof. Leave a note at checkout if you need an embroidery sheet before cut.',
  },
  {
    q: 'Can I change an order after placing it?',
    a: 'Within 24 hours and before production starts, message us with your order ID. After cut begins, materials are committed.',
  },
  {
    q: 'Is custom sizing available?',
    a: 'Yes. Use standard US unisex sizes, or enter measurements in the Size tab for a made-to-measure fit.',
  },
];

export default function DesignLab({ start, type }) {
  const initial = useMemo(() => {
    let d = structuredClone(VARSITY_DEF);
    if (start) {
      const product = SEED.find((p) => p.slug === start);
      if (product) d = designFromProduct(product);
    }
    if (type) d = applyTypePreset(d, type);
    d.style = 'varsity';
    return d;
  }, [start, type]);

  const TYPE_LABELS = {
    'wool-leather': 'Wool & leather',
    'all-leather': 'All-leather varsity',
    'all-wool': 'All-wool varsity',
    retro: 'Retro letterman',
  };
  const startLabel = start
    ? SEED.find((p) => p.slug === start)?.name
    : type
      ? TYPE_LABELS[type] || type.replace(/-/g, ' ')
      : null;

  return (
    <div className="lab">
      <section className="lab-intro wrap">
        <p className="lab-kicker">Design lab · Varsity only</p>
        <h1>Design your own varsity jacket</h1>
        <p className="lab-lead">
          Live 3D-style preview, honest pricing, and checkout on one page.
          {startLabel ? (
            <>
              {' '}
              Starting from <strong>{startLabel}</strong> — change anything.
            </>
          ) : (
            <> Choose a build, then refine leather, colours, patches, and fit.</>
          )}
        </p>
        <ol className="lab-steps">
          {LAB_STEPS.map((s, i) => (
            <li key={s.t}>
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <strong>{s.t}</strong>
              <span>{s.d}</span>
            </li>
          ))}
        </ol>
      </section>

      <Studio
        opts={{
          lockedStyle: 'varsity',
          initial,
          labTitle: 'Varsity design lab',
        }}
      />

      <section className="lab-promise wrap">
        <h2>Built to beat the usual design-lab traps</h2>
        <ul>
          <li>
            <strong>Honest totals</strong> — live price with a clear breakdown. No $130→$52 theatre.
          </li>
          <li>
            <strong>Varsity-locked</strong> — no hunting through hoodies and coach jackets to find letterman.
          </li>
          <li>
            <strong>Checkout here</strong> — save, cart, and order without bouncing to a separate PDP maze.
          </li>
          <li>
            <strong>Size clarity</strong> — guide + custom measure in the same Size tab you already use.
          </li>
        </ul>
      </section>

      <Order />

      <section className="section lab-faq" id="lab-faq" aria-labelledby="lab-faq-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="lab-faq-heading">Design lab FAQ</h2>
            <p>Straight answers before you cut fabric.</p>
          </div>
          <div className="faq">
            {LAB_FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CartDrawer />
    </div>
  );
}

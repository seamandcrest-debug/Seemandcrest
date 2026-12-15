'use client';
import { useState } from 'react';
import { COLORS } from '../lib/support';
import { CATEGORIES } from '../lib/categories';

const render = CATEGORIES['varsity-jackets'].render;
const PARTS = [['body', 'Body'], ['sleeve', 'Sleeves'], ['trim', 'Trim & letter']];

export default function ColorPreview() {
  const [c, setC] = useState({ body: 'Navy', sleeve: 'Cream', trim: 'Gold' });
  const [part, setPart] = useState('body');
  const hex = (n) => COLORS.find(([name]) => name === n)[1];
  const svg = render({
    slug: 'preview', color: hex(c.body), sleeve: hex(c.sleeve), trim: hex(c.trim),
    leather: 'cow', bodyFilter: 'soft', letterEdge: hex(c.sleeve),
  });

  return (
    <div className="colp">
      <div className="colp-media" dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="colp-ui">
        <div className="colp-parts" role="tablist" aria-label="Jacket part">
          {PARTS.map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={part === k} className={part === k ? 'on' : undefined} onClick={() => setPart(k)}>
              <i style={{ background: hex(c[k]) }} />
              {l}
              <small>{c[k]}</small>
            </button>
          ))}
        </div>
        <div className="colp-sw" role="radiogroup" aria-label={`${part} colour`}>
          {COLORS.map(([n, h]) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={c[part] === n}
              aria-label={n}
              title={n}
              className={c[part] === n ? 'on' : undefined}
              style={{ background: h }}
              onClick={() => setC((o) => ({ ...o, [part]: n }))}
            />
          ))}
        </div>
        <a className="btn acc" href="/design-your-own/varsity-jackets">Design this in the lab</a>
      </div>
    </div>
  );
}

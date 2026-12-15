'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CATEGORIES } from '../lib/categories';

const PHOTOS = [
  { id: 'p1', group: 'Varsity', title: 'Finished wool & leather letterman', note: 'Workshop photo', src: '/images/varsity-real.jpg' },
  { id: 'p2', group: 'Varsity', title: 'From sketch to finished letterman', note: 'Workshop photo', src: '/images/From%20sketch%20to%20finished%20letterman.webp' },
  { id: 'p3', group: 'Varsity', title: 'Technical sketch before sampling', note: 'Design sketch', src: '/images/varsity-sketch.jpg' },
];

const RENDERS = [
  ['varsity-jackets/wool-leather', 'Varsity', [0, 1, 3]],
  ['varsity-jackets/hooded', 'Varsity', [0]],
  ['varsity-jackets/retro', 'Varsity', [0]],
  ['varsity-jackets/satin', 'Varsity', [1]],
  ['bomber-jackets', 'Bomber', [0, 3, 5]],
  ['puffer-jackets', 'Puffer', [3, 6]],
  ['denim-jackets', 'Denim', [1, 4]],
].flatMap(([slug, group, idx]) => idx.map((i) => {
  const p = CATEGORIES[slug].products[i];
  return { id: `${slug}-${p.slug}`, group, title: p.name, note: 'Design render', slug, p };
}));

const ITEMS = [...PHOTOS, ...RENDERS];
const GROUPS = ['All', 'Varsity', 'Bomber', 'Puffer', 'Denim'];

function Media({ item }) {
  if (item.src) return <img src={item.src} alt={item.title} loading="lazy" />;
  return <div className="gal-svg" dangerouslySetInnerHTML={{ __html: CATEGORIES[item.slug].render(item.p) }} />;
}

export default function Gallery() {
  const [group, setGroup] = useState('All');
  const [open, setOpen] = useState(-1);
  const list = useMemo(() => ITEMS.filter((i) => group === 'All' || i.group === group), [group]);

  const step = useCallback((d) => setOpen((o) => (o + d + list.length) % list.length), [list.length]);
  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, step]);

  const cur = list[open];
  return (
    <div className="gal">
      <div className="cg-chips gal-chips" role="group" aria-label="Filter gallery">
        {GROUPS.map((g) => (
          <button key={g} type="button" className={g === group ? 'on' : undefined} aria-pressed={g === group} onClick={() => { setGroup(g); setOpen(-1); }}>{g}</button>
        ))}
      </div>
      <div className="gal-grid">
        {list.map((item, i) => (
          <button key={item.id} type="button" className={'gal-item' + (item.src ? ' photo' : '')} onClick={() => setOpen(i)} aria-label={`Open ${item.title}`}>
            <Media item={item} />
            <span className="gal-cap"><strong>{item.title}</strong><small>{item.note}</small></span>
          </button>
        ))}
      </div>
      {cur ? (
        <div className="gal-lb" role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setOpen(-1)}>
          <div className="gal-lb-in" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="qo-x" onClick={() => setOpen(-1)} aria-label="Close">×</button>
            <div className={'gal-lb-media' + (cur.src ? ' photo' : '')}><Media item={cur} /></div>
            <div className="gal-lb-bar">
              <button type="button" onClick={() => step(-1)} aria-label="Previous">‹</button>
              <span><strong>{cur.title}</strong> · {cur.note} · {open + 1}/{list.length}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next">›</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

'use client';
import { useMemo, useState } from 'react';
import { FAQ_GROUPS } from '../lib/support';

export default function FaqSearch() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('All');
  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    return FAQ_GROUPS
      .filter(([g]) => group === 'All' || g === group)
      .map(([g, items]) => [g, items.filter(([qq, a]) => !term || (qq + ' ' + a).toLowerCase().includes(term))])
      .filter(([, items]) => items.length);
  }, [q, group]);

  return (
    <div className="fqs">
      <div className="fqs-tools">
        <input type="search" placeholder="Search questions…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search FAQs" />
        <div className="cg-chips" role="group" aria-label="FAQ topic">
          {['All', ...FAQ_GROUPS.map(([g]) => g)].map((g) => (
            <button key={g} type="button" className={g === group ? 'on' : undefined} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
      </div>
      {groups.length ? groups.map(([g, items]) => (
        <div key={g} className="fqs-group">
          <h2>{g}</h2>
          <div className="faq">
            {items.map(([qq, a]) => (
              <details key={qq}>
                <summary>{qq}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      )) : (
        <p className="fqs-empty">No questions match “{q}”. <a href="/contact-us">Ask us directly</a>.</p>
      )}
    </div>
  );
}

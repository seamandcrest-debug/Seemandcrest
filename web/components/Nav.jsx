'use client';
import { useEffect, useRef, useState } from 'react';
import { useStore, store } from '../lib/store';
import { VARSITY_MENU } from '../lib/categories';

const DESIGN = '/design-your-own/varsity-jackets';

export const MENUS = [
  { label: 'Varsity Jackets', href: '/varsity-jackets', items: VARSITY_MENU },
  {
    label: 'Other Styles',
    items: [
      ['Bomber Jackets', '/bomber-jackets'],
      ['Puffer Jackets', '/puffer-jackets'],
      ['Denim Jackets', '/denim-jackets'],
    ],
  },
  { label: 'Design Your Own', items: [['Letterman Jacket', DESIGN]] },
  { label: 'Bulk Orders', href: '/bulk-orders' },
  {
    label: 'Support',
    items: [
      ['Size Guide', '/size-guide'],
      ['Materials & Colors', '/materials-colors'],
      ['Embroidery & Patches', '/patches-embroidery'],
      ['How to Customize', '/how-to-customize'],
      ['FAQs', '/faqs'],
      ['Photo Gallery', '/customer-photos'],
      ['Track Your Order', '/track-order'],
      ['Contact Us', '/contact-us'],
    ],
  },
];

const canHover = () => matchMedia('(hover: hover) and (min-width: 1081px)').matches;

function Chevron() {
  return (
    <svg className="mchev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Nav({ variant = 'home', current }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const ref = useRef(null);
  const { cart } = useStore();
  const lab = variant === 'lab';

  const close = () => { setOpen(false); setMenu(null); };

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenu(null); };
    const onKey = (e) => { if (e.key === 'Escape') setMenu(null); };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className={'site-nav' + (open ? ' open' : '')} ref={ref}>
      <div className="wrap inner">
        <a className="logo" href="/" onClick={close}>
          <img src="/images/logo.png" alt="Seam & Crest" />
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
        <nav className="links" aria-label="Primary">
          {MENUS.map((m) => {
            const items = m.items || [];
            const isOpen = items.length > 0 && menu === m.label;
            const active = m.href === current || items.some(([, href]) => href === current);
            const toggle = () => setMenu(isOpen && !canHover() ? null : m.label);
            return (
              <div
                key={m.label}
                className={'mnu' + (isOpen ? ' open' : '') + (active ? ' active' : '')}
                onMouseEnter={() => { if (items.length && canHover()) setMenu(m.label); }}
                onMouseLeave={() => { if (canHover()) setMenu(null); }}
              >
                <div className="mhead">
                  {m.href ? (
                    <a className="mbtn" href={m.href} onClick={close} aria-current={m.href === current ? 'page' : undefined}>
                      {m.label}
                    </a>
                  ) : (
                    <button type="button" className="mbtn" aria-expanded={isOpen} aria-haspopup="true" onClick={toggle}>
                      {m.label}
                    </button>
                  )}
                  {items.length ? (
                    <button
                      type="button"
                      className="mtog"
                      aria-label={`${isOpen ? 'Hide' : 'Show'} ${m.label} menu`}
                      aria-expanded={isOpen}
                      onClick={toggle}
                    >
                      <Chevron />
                    </button>
                  ) : null}
                </div>
                {items.length ? (
                  <div className="mdrop" role="menu">
                    {items.map(([label, href]) => (
                      <a
                        key={label}
                        href={href}
                        role="menuitem"
                        className={href === current ? 'on' : undefined}
                        onClick={close}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
        {lab ? (
          <button
            type="button"
            className="btn acc nav-cta cart-btn"
            id="cartBtn"
            onClick={() => store.set({ drawer: true })}
            aria-label={`Open cart, ${cart.length} items`}
          >
            Cart
            {cart.length > 0 ? <span className="badge" id="badge">{cart.length}</span> : null}
          </button>
        ) : (
          <a className="btn acc nav-cta" href={DESIGN}>
            Design your jacket
          </a>
        )}
      </div>
    </header>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { useStore } from '../lib/store';
import { jsvg, spec, price, BRAND } from '../lib/jacket';
import { postOrder } from '../lib/api';

const WA = process.env.NEXT_PUBLIC_WHATSAPP || 'PLACEHOLDER_NUMBER';
const RX = { email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, phone: /^\+?[\d\s()-]{7,}$/ };
const FIELDS = [
  ['name', 'Full name*'],
  ['phone', 'Phone / WhatsApp*'],
  ['email', 'Email*'],
  ['country', 'Country*'],
  ['city', 'City*'],
  ['addr', 'Full address*'],
];

export default function Order() {
  const { design: d } = useStore();
  const [f, setF] = useState({
    name: '',
    phone: '',
    email: '',
    country: '',
    city: '',
    addr: '',
    notes: '',
    pay: 'Cash on delivery',
    ack: false,
  });
  const [touched, setTouched] = useState({});
  const [qty, setQty] = useState(1);
  const [eta, setEta] = useState('');
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    setEta(new Date(Date.now() + 14 * 864e5).toDateString());
  }, []);

  const msg = (k) => {
    const v = f[k].trim();
    return !v ? 'Required' : RX[k] && !RX[k].test(v) ? 'Enter a valid ' + k : '';
  };
  const ok = FIELDS.every(([k]) => !msg(k)) && f.ack;
  const on = (k) => (e) =>
    setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const total = price(d).t * qty;
  const waLink = (id) =>
    `https://wa.me/${WA}?text=` +
    encodeURIComponent(
      `${BRAND} order ${id || '(not saved yet)'}\n${spec(d)}\nQty ${qty} · Total $${total}\n${f.name}, ${f.phone}, ${f.email}\n${f.addr}, ${f.city}, ${f.country}\nPayment: ${f.pay}\nNotes: ${f.notes}`,
    );

  const submit = async (e) => {
    e.preventDefault();
    setTouched(Object.fromEntries(FIELDS.map(([k]) => [k, 1])));
    if (!ok) return;
    setBusy(true);
    setErr('');
    try {
      setRes(
        await postOrder({
          customer: {
            name: f.name.trim(),
            phone: f.phone.trim(),
            email: f.email.trim(),
            country: f.country.trim(),
            city: f.city.trim(),
            address: f.addr.trim(),
          },
          design: d,
          quantity: qty,
          payment: f.pay,
          notes: f.notes,
          ack: f.ack,
        }),
      );
    } catch (x) {
      setErr(x.message);
    }
    setBusy(false);
  };

  return (
    <section id="order" className="lab-order section rv">
      <div className="wrap">
        <div className="section-head">
          <h2>Order your design</h2>
          <p>
            Review the live total, confirm fit, and place the order. Made to order — typical production
            10–12 days.
          </p>
        </div>
        <div id="ord">
          <div id="sum" className="glass" suppressHydrationWarning>
            <h3 style={{ marginBottom: 10 }}>Your design</h3>
            {mounted ? (
              <>
                <div
                  className="pv jw"
                  style={{ position: 'relative' }}
                  dangerouslySetInnerHTML={{ __html: jsvg(d) }}
                />
                <ul>
                  {spec(d)
                    .split(' · ')
                    .map((x, i) => (
                      <li key={i}>{x}</li>
                    ))}
                </ul>
                <p style={{ marginTop: 10 }}>
                  Total <b className="acc-text">${total}</b> · Est. delivery {eta}
                </p>
              </>
            ) : (
              <p style={{ color: 'rgba(255,255,255,.55)' }}>Loading your design…</p>
            )}
          </div>
          <form className="glass" onSubmit={submit} noValidate>
            {FIELDS.map(([k, l]) => (
              <div className="f" key={k}>
                <input
                  name={k}
                  placeholder=" "
                  value={f[k]}
                  onChange={on(k)}
                  onBlur={() => setTouched({ ...touched, [k]: 1 })}
                />
                <label>{l}</label>
                <div className="e">{touched[k] ? msg(k) : ''}</div>
              </div>
            ))}
            <div className="chips" style={{ alignItems: 'center' }}>
              Quantity{' '}
              <button type="button" className="c" onClick={() => setQty(Math.max(1, qty - 1))}>
                −
              </button>
              <b>{qty}</b>
              <button type="button" className="c" onClick={() => setQty(Math.min(10, qty + 1))}>
                +
              </button>
            </div>
            <div className="f">
              <textarea placeholder=" " rows={2} value={f.notes} onChange={on('notes')} />
              <label>Notes (spelling, embroidery sheet, rush)</label>
            </div>
            <div className="chips">
              {['Cash on delivery', 'Bank transfer', 'Card'].map((p) => (
                <label key={p}>
                  <input
                    type="radio"
                    name="pay"
                    checked={f.pay === p}
                    onChange={() => setF({ ...f, pay: p })}
                  />{' '}
                  {p}
                </label>
              ))}
            </div>
            <label>
              <input type="checkbox" checked={f.ack} onChange={on('ack')} /> I understand this is made
              to order
            </label>
            {err && (
              <div className="e">
                {err} —{' '}
                <a href={waLink()} target="_blank" rel="noopener noreferrer">
                  send on WhatsApp instead
                </a>
              </div>
            )}
            <button type="submit" className="btn acc" disabled={!ok || busy}>
              {busy ? 'Placing…' : 'Place order'}
            </button>
          </form>
        </div>
      </div>
      <div className={'modal' + (res ? ' open' : '')}>
        <div className="glass">
          <h2>Order received</h2>
          <p style={{ marginBottom: 18 }}>Your order ID is {res?.id}</p>
          <a
            className="btn acc"
            href={waLink(res?.id)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            Send on WhatsApp
          </a>{' '}
          <button type="button" className="btn" onClick={() => setRes(null)}>
            Close
          </button>
        </div>
      </div>
    </section>
  );
}

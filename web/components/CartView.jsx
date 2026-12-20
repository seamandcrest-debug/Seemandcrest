'use client';
import { useEffect, useMemo, useState } from 'react';
import { postOrder } from '../lib/api';
import { watchSession } from '../lib/account';
import {
  catalogCount,
  clearCatalogCart,
  getCart,
  hydrateCart,
  removeCatalogItem,
  subscribeCart,
  syncCartForSession,
  updateCatalogItem,
} from '../lib/cart';

const PAYMENTS = ['Cash on delivery', 'Bank transfer', 'Card'];
const RX = { email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, phone: /^\+?[\d\s()-]{7,20}$/ };

export default function CartView() {
  const [items, setItems] = useState([]);
  const [session, setSession] = useState(null);
  const [customer, setCustomer] = useState({
    name: '', phone: '', email: '', country: '', city: '', address: '',
  });
  const [pay, setPay] = useState(PAYMENTS[0]);
  const [note, setNote] = useState('');
  const [ack, setAck] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [placed, setPlaced] = useState(null);

  useEffect(() => {
    hydrateCart();
    setItems(getCart().catalog);
    const stopCart = subscribeCart(() => setItems(getCart().catalog));
    const stopAuth = watchSession((next) => {
      setSession(next);
      if (next?.user?.email) {
        setCustomer((current) => ({
          ...current,
          email: current.email || next.user.email,
          name: current.name || next.user.user_metadata?.full_name || '',
        }));
      }
      syncCartForSession(next);
    });
    return () => {
      stopCart();
      stopAuth();
    };
  }, []);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0),
    [items],
  );

  const fieldError = (key) => {
    const value = customer[key].trim();
    if (!value) return 'Required';
    if (key === 'email' && !RX.email.test(value)) return 'Enter a valid email';
    if (key === 'phone' && !RX.phone.test(value)) return 'Enter a valid phone';
    if (key === 'address' && value.length < 5) return 'Enter the full address';
    if ((key === 'name' || key === 'country' || key === 'city') && value.length < 2) return 'Required';
    return '';
  };
  const formReady = ack && items.length && Object.keys(customer).every((key) => !fieldError(key));

  async function checkout(e) {
    e.preventDefault();
    if (!formReady) {
      setErr('Fill in your details, choose a payment method, and confirm this is made to order.');
      return;
    }
    setBusy(true);
    setErr('');
    try {
      const result = await postOrder({
        customer: {
          name: customer.name.trim(),
          phone: customer.phone.trim(),
          email: customer.email.trim(),
          country: customer.country.trim(),
          city: customer.city.trim(),
          address: customer.address.trim(),
        },
        items: items.map((item) => ({ slug: item.slug, size: item.size, quantity: item.quantity })),
        payment: pay,
        notes: note.trim(),
        ack: true,
      });
      await clearCatalogCart();
      setPlaced(result);
    } catch (error) {
      setErr(error.message || 'Could not place the order');
    }
    setBusy(false);
  }

  if (placed) {
    return (
      <div className="ef-done">
        <strong>Order saved</strong>
        <p>Your order number is {placed.id}. Total ${placed.total}. Track it with this number and your email.</p>
        {session ? <p><a href="/profile">View it on your profile</a></p> : <p>You can create an account later with the same email to see this order on your profile.</p>}
      </div>
    );
  }

  return (
    <div className="cart-page">
      <p className="auth-lead">
        {session
          ? 'This cart is saved to your account.'
          : 'This cart is saved on this device. Sign in if you want it kept with your account. Checkout does not need an account.'}
        {!session ? <> <a href="/login?next=/cart">Sign in</a> or <a href="/signup">create an account</a>.</> : null}
      </p>
      {items.length ? (
        <ul className="cart-list">
          {items.map((item) => (
            <li key={`${item.slug}-${item.size}`}>
              <a href={`/products/${item.slug}`}>
                {item.image ? <img src={item.image} alt="" /> : <span className="cart-fallback">{item.name.slice(0, 1)}</span>}
              </a>
              <div>
                <h2><a href={`/products/${item.slug}`}>{item.name}</a></h2>
                <p>Size {item.size} · ${item.price}</p>
                <label>
                  Qty
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={item.quantity}
                    onChange={(e) => updateCatalogItem(item.slug, item.size, Number(e.target.value))}
                  />
                </label>
              </div>
              <button type="button" className="btn" onClick={() => removeCatalogItem(item.slug, item.size)}>Remove</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Your cart is empty. <a href="/varsity-jackets">Browse jackets</a>.</p>
      )}
      <p className="cart-total">{catalogCount()} {catalogCount() === 1 ? 'jacket' : 'jackets'} · ${total}</p>

      {items.length ? (
        <form className="ef" onSubmit={checkout}>
          <h2>Checkout</h2>
          <p>No account needed. We save the order, then send a design proof before production. Typical production is 10–12 days.</p>
          <div className="ef-row">
            {[
              ['name', 'Full name'],
              ['phone', 'Phone / WhatsApp'],
              ['email', 'Email'],
              ['country', 'Country'],
              ['city', 'City'],
              ['address', 'Full address'],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  type={key === 'email' ? 'email' : 'text'}
                  value={customer[key]}
                  onChange={(e) => setCustomer((current) => ({ ...current, [key]: e.target.value }))}
                />
              </label>
            ))}
          </div>
          <label>
            Notes <small>(optional)</small>
            <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={160} />
          </label>
          <div className="pp-pay" role="radiogroup" aria-label="Payment method">
            {PAYMENTS.map((method) => (
              <label key={method}>
                <input type="radio" name="cart-pay" checked={pay === method} onChange={() => setPay(method)} />
                {method}
              </label>
            ))}
          </div>
          <label className="pp-ack">
            <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} />
            I understand this jacket is made to order
          </label>
          {err ? <p className="pp-order-error" role="alert">{err}</p> : null}
          <button className="btn acc" type="submit" disabled={busy}>{busy ? 'Placing…' : 'Place order'}</button>
        </form>
      ) : null}
    </div>
  );
}

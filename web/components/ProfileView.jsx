'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { watchSession } from '../lib/account';
import { releaseCartSession } from '../lib/cart';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

function money(value) {
  return `$${Number(value || 0).toFixed(0)}`;
}

function orderLines(order) {
  if (Array.isArray(order.items) && order.items.length) return order.items;
  if (order.kind === 'catalog') {
    return [{
      name: order.name || order.product_slug,
      size: order.size,
      quantity: order.quantity,
      price: order.total,
    }];
  }
  return [{
    name: `Design lab · ${order.style || 'custom'}`,
    size: order.size,
    quantity: order.quantity,
    price: order.total,
  }];
}

export default function ProfileView() {
  const [session, setSession] = useState(undefined);
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => watchSession(setSession), []);

  useEffect(() => {
    if (session === undefined || leaving) return undefined;
    if (!session) {
      window.location.href = '/login?next=/profile';
      return undefined;
    }
    let active = true;
    setBusy(true);
    fetch(`${API}/api/account`, { headers: { Authorization: `Bearer ${session.access_token}` } })
      .then(async (r) => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(data.error || 'Could not load profile');
        if (!active) return;
        setProfile(data.profile);
        setOrders(data.orders || []);
        setName(data.profile?.full_name || '');
        setPhone(data.profile?.phone || '');
      })
      .catch((err) => active && setError(err.message))
      .finally(() => active && setBusy(false));
    return () => { active = false; };
  }, [session]);

  async function saveProfile(e) {
    e.preventDefault();
    if (!session) return;
    setBusy(true);
    setError('');
    setNote('');
    try {
      const r = await fetch(`${API}/api/account`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ full_name: name.trim(), phone: phone.trim() }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Could not save profile');
      setProfile(data.profile);
      setNote('Profile saved.');
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  async function signOut() {
    setLeaving(true);
    await supabase?.auth.signOut();
    releaseCartSession();
    window.location.href = '/';
  }

  if (leaving) return <p>Signing out…</p>;
  if (session === undefined || (!session && !error)) return <p>Checking your account…</p>;
  if (!session) return <p>Redirecting to sign in…</p>;

  return (
    <div className="profile-page">
      <form className="ef" onSubmit={saveProfile}>
        <h2>Your details</h2>
        <p>{profile?.email || session.user?.email}</p>
        <label>
          Full name
          <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
        </label>
        <label>
          Phone
          <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        {error ? <p className="pp-order-error" role="alert">{error}</p> : null}
        {note ? <p className="pp-order-ok" role="status">{note}</p> : null}
        <div className="admin-actions">
          <button className="btn acc" type="submit" disabled={busy}>Save profile</button>
          <button className="btn" type="button" onClick={signOut}>Sign out</button>
        </div>
      </form>

      <section className="profile-orders" aria-labelledby="orders-heading">
        <h2 id="orders-heading">Previous orders</h2>
        {orders.length ? orders.map((order) => (
          <article key={order.code} className="admin-card">
            <div>
              <p className="qo-kicker">{order.code} · {order.status}</p>
              <h3>{new Date(order.created_at).toLocaleDateString()}</h3>
              <ul>
                {orderLines(order).map((item, index) => (
                  <li key={`${order.code}-${index}`}>
                    {item.name} · Size {item.size || '—'} · Qty {item.quantity} · {money(item.price)}
                  </li>
                ))}
              </ul>
              <p>{order.quantity} × {money(order.total)} · {order.payment}</p>
              <p><a href={`/track-order?code=${encodeURIComponent(order.code)}`}>Track this order</a></p>
            </div>
          </article>
        )) : <p>No orders on this account yet. Guest orders placed with this email will show here too.</p>}
      </section>
    </div>
  );
}

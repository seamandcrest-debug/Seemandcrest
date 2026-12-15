'use client';
import { useState } from 'react';
import { trackOrder } from '../lib/api';
import { ORDER_STATUSES } from '../lib/support';

export default function TrackOrder() {
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState({ status: 'idle' });

  const submit = async (e) => {
    e.preventDefault();
    setState({ status: 'loading' });
    try {
      const order = await trackOrder(code.trim().toUpperCase(), email.trim());
      setState({ status: 'found', order });
    } catch (err) {
      setState({
        status: 'error',
        msg: err.status === 404
          ? 'We could not find an order with that number and email. Check the confirmation email and try again.'
          : 'Tracking is temporarily unavailable. Please try again shortly or contact us with your order number.',
      });
    }
  };

  const o = state.order;
  const idx = o ? Math.max(0, ORDER_STATUSES.findIndex(([k]) => k === o.status)) : -1;

  return (
    <div className="trk">
      <form className="ef trk-form" onSubmit={submit}>
        <label>Order number
          <input required placeholder="ORD-1A2B3C4D" pattern="[Oo][Rr][Dd]-[0-9A-Fa-f]{8}" title="Format: ORD- followed by 8 characters" value={code} onChange={(e) => setCode(e.target.value)} />
        </label>
        <label>Email used for the order
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <button type="submit" className="btn acc" disabled={state.status === 'loading'}>
          {state.status === 'loading' ? 'Checking…' : 'Track order'}
        </button>
        {state.status === 'error' ? <p className="qo-note" role="alert">{state.msg}</p> : null}
      </form>

      <div className="trk-out" aria-live="polite">
        {o ? (
          <>
            <p className="qo-kicker">Order {o.code}</p>
            <h2>{ORDER_STATUSES[idx][1]}</h2>
            <p className="trk-meta">
              Placed {new Date(o.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
              {' · '}{o.quantity} {o.quantity === 1 ? 'jacket' : 'jackets'} · ${Number(o.total).toFixed(0)}
            </p>
            <ol className="trk-steps">
              {ORDER_STATUSES.map(([k, label], i) => (
                <li key={k} className={i < idx ? 'done' : i === idx ? 'now' : undefined}>
                  <span />{label}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <h2>Where is my jacket?</h2>
            <p>Enter the order number from your confirmation email (it starts with <b>ORD-</b>) and the email you ordered with.</p>
            <ol className="trk-steps muted">
              {ORDER_STATUSES.map(([k, label]) => <li key={k}><span />{label}</li>)}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}

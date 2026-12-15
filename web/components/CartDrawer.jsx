'use client';
import { useStore, store, go } from '../lib/store';
import { STY, price } from '../lib/jacket';

export default function CartDrawer() {
  const { cart, drawer } = useStore();
  const total = cart.reduce((a, c) => a + price(c).t, 0);
  const close = () => store.set({ drawer: false });
  return (
    <aside className={'dr glass' + (drawer ? ' open' : '')} id="dr" aria-hidden={!drawer}>
      <h3 style={{ marginBottom: 14 }}>Cart</h3>
      <ul id="cl">
        {cart.length ? (
          cart.map((c, i) => (
            <li key={i}>
              <span>
                {STY[c.style]?.n || 'Varsity'} · {c.colorName} · {c.size}
                <br />
                <small>${price(c).t}</small>
              </span>
              <button
                type="button"
                className="c"
                onClick={() => store.set({ cart: cart.filter((_, j) => j !== i) })}
              >
                Remove
              </button>
            </li>
          ))
        ) : (
          <li>Your cart is empty.</li>
        )}
      </ul>
      <h3>Total ${total}</h3>
      <button
        type="button"
        className="btn acc"
        style={{ marginTop: 12 }}
        onClick={() => {
          close();
          go('order');
        }}
      >
        Checkout
      </button>{' '}
      <button type="button" className="btn" onClick={close}>
        Close
      </button>
    </aside>
  );
}

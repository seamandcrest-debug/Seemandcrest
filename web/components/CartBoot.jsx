'use client';
import { useEffect } from 'react';
import { watchSession } from '../lib/account';
import { hydrateCart, setDesignCart, syncCartForSession } from '../lib/cart';
import { store } from '../lib/store';

export default function CartBoot() {
  useEffect(() => {
    hydrateCart();
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem('a7cart-design') || '[]'); } catch { saved = []; }
    if (Array.isArray(saved) && saved.length && !(store.get().cart || []).length) {
      store.set({ cart: saved });
    }
    const stop = watchSession((session) => {
      syncCartForSession(session).then(() => {
        let remote = [];
        try { remote = JSON.parse(localStorage.getItem('a7cart-design') || '[]'); } catch { remote = []; }
        if (Array.isArray(remote) && remote.length) store.set({ cart: remote });
      });
    });
    const unsub = store.sub(() => {
      setDesignCart(store.get().cart || []);
    });
    return () => {
      stop();
      unsub();
    };
  }, []);
  return null;
}

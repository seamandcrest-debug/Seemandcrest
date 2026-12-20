'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { watchSession } from '../lib/account';
import { syncCartForSession } from '../lib/cart';

export default function AuthForm({ mode }) {
  const signup = mode === 'signup';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(!signup);

  useEffect(() => {
    if (signup) return undefined;
    return watchSession((session) => {
      if (session) {
        window.location.replace('/profile');
        return;
      }
      setChecking(false);
    });
  }, [signup]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!supabase) {
      setError('Accounts are not configured.');
      return;
    }
    setBusy(true);
    setError('');
    setNote('');
    try {
      if (signup) {
        const { data, error: signError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/profile`,
          },
        });
        if (signError) throw signError;
        if (data.session) {
          await syncCartForSession(data.session);
          window.location.href = '/profile';
          return;
        }
        setNote('Account created. If email confirmation is on, open the message we sent, then sign in.');
      } else {
        const { data, error: signError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signError || !data.session) throw signError || new Error('Email or password is wrong.');
        await syncCartForSession(data.session);
        const next = new URLSearchParams(window.location.search).get('next');
        window.location.href = next && next.startsWith('/') ? next : '/profile';
      }
    } catch (err) {
      const message = err.message || 'Could not continue.';
      setError(
        message === 'Invalid login credentials' ? 'Email or password is wrong.'
          : message === 'Email not confirmed' ? 'Confirm your email first, then sign in.'
            : /rate limit/i.test(message) ? 'Too many emails were sent just now. Wait a few minutes, then try again.'
              : message,
      );
    }
    setBusy(false);
  }

  if (!signup && checking) {
    return <p>Checking sign-in…</p>;
  }

  return (
    <form className="ef auth-card" onSubmit={onSubmit}>
      <p className="auth-lead">
        {signup
          ? 'Create an account to save your cart and see past orders. You can still shop and order as a guest.'
          : 'Sign in to keep your cart and order history. Checkout still works without an account.'}
      </p>
      {signup ? (
        <label>
          Full name
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required minLength={2} />
        </label>
      ) : null}
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={signup ? 'new-password' : 'current-password'}
          required
          minLength={6}
        />
      </label>
      {!signup ? (
        <p className="auth-forgot">
          <a
            className="btn ghost"
            href={email.trim() ? `/forgot-password?email=${encodeURIComponent(email.trim())}` : '/forgot-password'}
          >
            Forgot password
          </a>
        </p>
      ) : null}
      {error ? <p className="pp-order-error" role="alert">{error}</p> : null}
      {note ? <p className="pp-order-ok" role="status">{note}</p> : null}
      <button className="btn acc" type="submit" disabled={busy}>
        {busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}
      </button>
      <p className="auth-switch">
        {signup ? (
          <>Already have an account? <a href="/login">Sign in</a></>
        ) : (
          <>New here? <a href="/signup">Create an account</a></>
        )}
      </p>
    </form>
  );
}

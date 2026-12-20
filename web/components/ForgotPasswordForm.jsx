'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [next, setNext] = useState('/login');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preset = params.get('email');
    const dest = params.get('next');
    if (preset) setEmail(preset);
    if (dest && dest.startsWith('/')) setNext(dest);
  }, []);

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
      const redirect = new URL('/reset-password', window.location.origin);
      if (next !== '/login') redirect.searchParams.set('next', next);
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: redirect.toString(),
      });
      if (resetError) throw resetError;
      setNote('If this email has an account, we sent a reset link. Open that email to confirm and choose a new password.');
    } catch (err) {
      const message = err.message || 'Could not send the reset email.';
      setError(/rate limit/i.test(message) ? 'Too many emails were sent just now. Wait a few minutes, then try again.' : message);
    }
    setBusy(false);
  }

  return (
    <form className="ef auth-card" onSubmit={onSubmit}>
      <p className="auth-lead">
        Enter the email on your account. We will send a confirmation link so you can choose a new password.
      </p>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
      </label>
      {error ? <p className="pp-order-error" role="alert">{error}</p> : null}
      {note ? <p className="pp-order-ok" role="status">{note}</p> : null}
      <button className="btn acc" type="submit" disabled={busy}>
        {busy ? 'Please wait…' : 'Send reset email'}
      </button>
      <p className="auth-switch">
        Remembered it? <a href={next === '/admin' ? '/admin' : '/login'}>Back to sign in</a>
      </p>
    </form>
  );
}

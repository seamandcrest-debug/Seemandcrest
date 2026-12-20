'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

async function recoverSession() {
  if (!supabase) return false;
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const access_token = hash.get('access_token');
  const refresh_token = hash.get('refresh_token');
  if (access_token && refresh_token) {
    const { error } = await supabase.auth.setSession({ access_token, refresh_token });
    if (error) throw error;
    window.history.replaceState({}, '', window.location.pathname + window.location.search);
    return true;
  }
  const code = new URLSearchParams(window.location.search).get('code');
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw error;
    return true;
  }
  const { data } = await supabase.auth.getSession();
  return !!data.session;
}

export default function ResetPasswordForm() {
  const [ready, setReady] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    recoverSession()
      .then((ok) => {
        if (!active) return;
        setAllowed(ok);
        if (!ok) setError('This reset link is invalid or has expired. Request a new one.');
      })
      .catch((err) => {
        if (!active) return;
        setAllowed(false);
        setError(err.message || 'This reset link is invalid or has expired. Request a new one.');
      })
      .finally(() => active && setReady(true));
    return () => { active = false; };
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    if (!supabase) return;
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setBusy(true);
    setError('');
    setNote('');
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setNote('Password updated. You can sign in with the new password.');
      const next = new URLSearchParams(window.location.search).get('next');
      window.setTimeout(() => {
        window.location.href = next && next.startsWith('/') ? next : '/login';
      }, 900);
    } catch (err) {
      setError(err.message || 'Could not update the password.');
    }
    setBusy(false);
  }

  if (!ready) return <p>Checking your reset link…</p>;

  if (!allowed) {
    return (
      <div className="auth-card">
        <p className="pp-order-error" role="alert">{error}</p>
        <p className="auth-switch"><a href="/forgot-password">Request a new reset email</a></p>
      </div>
    );
  }

  return (
    <form className="ef auth-card" onSubmit={onSubmit}>
      <p className="auth-lead">Choose a new password for your account.</p>
      <label>
        New password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
          minLength={6}
        />
      </label>
      <label>
        Confirm password
        <input
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          autoComplete="new-password"
          required
          minLength={6}
        />
      </label>
      {error ? <p className="pp-order-error" role="alert">{error}</p> : null}
      {note ? <p className="pp-order-ok" role="status">{note}</p> : null}
      <button className="btn acc" type="submit" disabled={busy}>
        {busy ? 'Please wait…' : 'Save new password'}
      </button>
    </form>
  );
}

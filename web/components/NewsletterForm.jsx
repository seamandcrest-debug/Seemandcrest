'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error');
      setMessage('Enter a valid email address.');
      return;
    }
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not save your email');
      setStatus('done');
      setMessage('Your email is saved. We will send the first-order offer.');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Could not save your email. Write to hello@atelier7.com and we will send the offer.');
    }
  }

  return (
    <form className="ft-news-form" onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === 'sending' || status === 'done'}
        required
      />
      <button className="btn acc" type="submit" disabled={status === 'sending' || status === 'done'}>
        {status === 'sending' ? 'Saving…' : 'Get the offer'}
      </button>
      {message ? (
        <p className={'ft-news-msg' + (status === 'error' ? ' is-error' : '')} role={status === 'error' ? 'alert' : 'status'}>
          {message}
        </p>
      ) : null}
    </form>
  );
}

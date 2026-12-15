'use client';
import { useState } from 'react';
import { postEnquiry } from '../lib/api';

const MAIL = 'hello@atelier7.com';
const STYLES = ['Varsity / letterman', 'Bomber', 'Puffer', 'Denim', 'Not sure yet'];
const TOPICS = ['Order question', 'Design help', 'Sizing', 'Shipping & delivery', 'Returns & exchanges', 'Other'];

export default function EnquiryForm({ kind = 'contact', defaultSegment = '' }) {
  const bulk = kind === 'bulk';
  const [f, setF] = useState({
    name: '', email: '', phone: '', organization: '', segment: defaultSegment || 'Schools & Teams',
    quantity: bulk ? 25 : '', style: STYLES[0], deadline: '', topic: TOPICS[0], message: '',
  });
  const [state, setState] = useState({ status: 'idle', msg: '' });
  const set = (k) => (e) => setF((o) => ({ ...o, [k]: e.target.value }));

  const summary = () => (bulk
    ? [`Bulk quote request (${f.segment})`, `Organization: ${f.organization}`, `Quantity: ${f.quantity}`, `Style: ${f.style}`, f.deadline ? `Needed by: ${f.deadline}` : '', `Name: ${f.name}`, `Email: ${f.email}`, f.phone ? `Phone: ${f.phone}` : '', '', f.message]
    : [`Topic: ${f.topic}`, `Name: ${f.name}`, `Email: ${f.email}`, f.phone ? `Phone: ${f.phone}` : '', '', f.message]
  ).filter(Boolean).join('\n');

  const submit = async (e) => {
    e.preventDefault();
    setState({ status: 'sending', msg: '' });
    const payload = {
      kind,
      name: f.name.trim(),
      email: f.email.trim(),
      phone: f.phone.trim(),
      organization: bulk ? `${f.segment}: ${f.organization.trim()}` : '',
      quantity: bulk ? Number(f.quantity) || 0 : undefined,
      style: bulk ? f.style : '',
      deadline: bulk ? f.deadline : '',
      topic: bulk ? 'Bulk quote' : f.topic,
      message: f.message.trim(),
    };
    try {
      await postEnquiry(payload);
      setState({ status: 'done', msg: bulk ? 'Thanks — your quote request is in. We reply within one business day.' : 'Thanks — your message is in. We reply within one business day.' });
    } catch {
      const subject = bulk ? `Bulk quote — ${f.organization || f.segment}` : `Contact — ${f.topic}`;
      window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary())}`;
      setState({ status: 'fallback', msg: `We could not reach our server, so your email app was opened with your message. If nothing opened, write to ${MAIL}.` });
    }
  };

  if (state.status === 'done') {
    return <div className="ef-done" role="status"><strong>Message sent</strong><p>{state.msg}</p></div>;
  }

  return (
    <form className="ef" onSubmit={submit}>
      {bulk ? (
        <>
          <fieldset className="ef-seg">
            <legend>Ordering for</legend>
            {['Schools & Teams', 'Corporate', 'Private Label'].map((s) => (
              <label key={s} className={f.segment === s ? 'on' : undefined}>
                <input type="radio" name="segment" value={s} checked={f.segment === s} onChange={set('segment')} />
                {s}
              </label>
            ))}
          </fieldset>
          <div className="ef-row">
            <label>School, team or company<input required minLength={2} maxLength={100} value={f.organization} onChange={set('organization')} /></label>
            <label>Quantity<input type="number" required min={10} max={100000} value={f.quantity} onChange={set('quantity')} /></label>
          </div>
          <div className="ef-row">
            <label>Jacket style
              <select value={f.style} onChange={set('style')}>{STYLES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <label>Needed by <small>(optional)</small><input type="date" value={f.deadline} onChange={set('deadline')} /></label>
          </div>
        </>
      ) : (
        <label>Topic
          <select value={f.topic} onChange={set('topic')}>{TOPICS.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
      )}
      <div className="ef-row">
        <label>Your name<input required minLength={2} maxLength={80} autoComplete="name" value={f.name} onChange={set('name')} /></label>
        <label>Email<input type="email" required maxLength={120} autoComplete="email" value={f.email} onChange={set('email')} /></label>
      </div>
      <label>Phone / WhatsApp <small>(optional)</small><input type="tel" maxLength={30} autoComplete="tel" value={f.phone} onChange={set('phone')} /></label>
      <label>{bulk ? 'Tell us about the design' : 'Message'}
        <textarea
          required
          minLength={5}
          maxLength={2000}
          rows={5}
          placeholder={bulk ? 'Colours, logo, names and numbers, size breakdown…' : 'How can we help?'}
          value={f.message}
          onChange={set('message')}
        />
      </label>
      <button type="submit" className="btn acc" disabled={state.status === 'sending'}>
        {state.status === 'sending' ? 'Sending…' : bulk ? 'Request my quote' : 'Send message'}
      </button>
      {state.msg ? <p className="qo-note" role="status">{state.msg}</p> : null}
    </form>
  );
}

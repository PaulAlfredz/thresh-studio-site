'use client';
import { useState } from 'react';
import { site } from '../content/site';

const needs = ['Brand', 'Web', 'App', 'Motion', 'Not sure yet'];
// [Placeholder ranges until Paul confirms real budgets]
const budgets = ['Under $5k', '$5k to $15k', '$15k to $40k', '$40k+', 'Not sure yet, let’s talk'];

// Posts to /api/contact, which emails the studio through Resend.
// If Resend isn't set up yet, it falls back to opening the visitor's email app.
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const send = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get('name') || !f.get('email')) { setStatus('Please add your name and email.'); return; }
    const data = { name: f.get('name'), email: f.get('email'), company: f.get('company'), needs: f.getAll('need'), budget: f.get('budget'), message: f.get('message'), website: f.get('website') };
    setSending(true); setStatus('');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (r.ok) { setSent(true); setStatus('Thanks. Your message is with us, and we’ll reply within one working day.'); e.target.reset(); return; }
      if (r.status === 400) { setStatus('Please check your name and email.'); return; }
      if (r.status !== 501) throw new Error('send failed');
    } catch {
      setStatus(`That didn’t send. Please email us at ${site.email}.`); return;
    } finally { setSending(false); }
    const body = [`Name: ${data.name}`, `Email: ${data.email}`, `Company: ${data.company || '-'}`, `Needs: ${data.needs.join(', ') || '-'}`, `Budget: ${data.budget || '-'}`, '', data.message || ''].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project from ' + data.name)}&body=${encodeURIComponent(body)}`;
    setStatus('Your email app should open with the message ready to send.');
  };
  return (
    <form className="form" onSubmit={send} noValidate>
      <label className="field"><span>Your name</span><input name="name" autoComplete="name" placeholder="Ada Obi" required /></label>
      <label className="field"><span>Email</span><input name="email" type="email" autoComplete="email" placeholder="ada@company.com" required /></label>
      <label className="field full"><span>Company</span><input name="company" autoComplete="organization" placeholder="Company name" /></label>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="pills">
          {needs.map((n) => <label className="pill" key={n}><input type="checkbox" name="need" value={n} /><span>{n}</span></label>)}
        </div>
      </fieldset>
      <fieldset>
        <legend>Rough budget <span className="muted">(optional)</span></legend>
        <div className="pills">
          {budgets.map((n) => <label className="pill" key={n}><input type="radio" name="budget" value={n} /><span>{n}</span></label>)}
        </div>
      </fieldset>
      <label className="field full"><span>Tell us about it</span><textarea name="message" rows={4} placeholder="What you are making, and when you need it." /></label>
      <label className="sr-only" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className="actions">
        <button type="submit" className="btn lg" disabled={sending || sent}>{sending ? 'Sending…' : sent ? 'Sent' : 'Send message'}</button>
        <span className="muted" style={{ fontSize: 15 }}>We reply within one working day.</span>
      </div>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

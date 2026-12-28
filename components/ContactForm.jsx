'use client';
import { useState } from 'react';
import { site } from '../content/site';

const needs = ['Brand', 'Web', 'App', 'Motion', 'Not sure yet'];
// [Placeholder ranges until Paul confirms real budgets]
const budgets = ['Under $5k', '$5k to $15k', '$15k to $40k', '$40k+'];

// For now the form opens the visitor's email app with everything filled in.
// Swap `send` for a call to an /api route when the studio's mail service is set up.
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get('name') || !f.get('email')) { setStatus('Please add your name and email.'); return; }
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      `Company: ${f.get('company') || '-'}`,
      `Needs: ${f.getAll('need').join(', ') || '-'}`,
      `Budget: ${f.get('budget') || '-'}`,
      '',
      f.get('message') || '',
    ].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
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
        <legend>Budget</legend>
        <div className="pills">
          {budgets.map((n) => <label className="pill" key={n}><input type="radio" name="budget" value={n} /><span>{n}</span></label>)}
        </div>
      </fieldset>
      <label className="field full"><span>Tell us about it</span><textarea name="message" rows={4} placeholder="What you are making, and when you need it." /></label>
      <div className="actions">
        <button type="submit" className="btn lg">Send message</button>
        <span className="muted" style={{ fontSize: 15 }}>We reply within one working day.</span>
      </div>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

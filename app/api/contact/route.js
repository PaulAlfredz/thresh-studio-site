// Sends the contact form through Resend.
// Needs these in Vercel (Settings > Environment Variables):
//   RESEND_API_KEY   the Resend key (added by Paul, never in code)
//   CONTACT_FROM     a sender on a domain verified in Resend, e.g. "Thresh Studio <hello@threshstudioz.com>"
//   CONTACT_TO       where enquiries go (defaults to the studio inbox)
// Without RESEND_API_KEY it answers 501 and the form falls back to opening the visitor's email app.

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n) => String(s || '').slice(0, n).trim();

export async function POST(req) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: 'not_configured' }, { status: 501 });

  let d;
  try { d = await req.json(); } catch { return Response.json({ ok: false, error: 'bad_request' }, { status: 400 }); }
  if (d.website) return Response.json({ ok: true }); // honeypot: bots fill the hidden field

  const name = clip(d.name, 120), email = clip(d.email, 200);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false, error: 'missing_fields' }, { status: 400 });
  const company = clip(d.company, 200), budget = clip(d.budget, 60), message = clip(d.message, 5000);
  const needs = (Array.isArray(d.needs) ? d.needs : []).slice(0, 6).map((n) => clip(n, 40)).join(', ');

  const rows = [['Name', name], ['Email', email], ['Company', company], ['Needs', needs], ['Budget', budget]]
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#6b6a72">${k}</td><td style="padding:6px 0">${esc(v || '-')}</td></tr>`).join('');
  const html = `<div style="font-family:Inter,Arial,sans-serif;color:#18171c;font-size:15px"><p style="font-size:20px;margin:0 0 16px">New project enquiry</p><table>${rows}</table><div style="height:2px;width:80px;background:#c9b98f;margin:20px 0"></div><p style="white-space:pre-wrap;line-height:1.6">${esc(message)}</p></div>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || 'Thresh Studio <onboarding@resend.dev>',
      to: [process.env.CONTACT_TO || 'threshstudioz@gmail.com'],
      reply_to: email,
      subject: `New project from ${name}${company ? ' (' + company + ')' : ''}`,
      html,
    }),
  });
  if (!r.ok) {
    console.error('Resend error', r.status, await r.text().catch(() => ''));
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
}

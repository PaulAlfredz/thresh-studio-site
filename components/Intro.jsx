export default function Intro({ title, lead, extra, home = false }) {
  return (
    <section className={`wrap intro${home ? ' home' : ''}`}>
      <h1 className="h1 rise">{title}</h1>
      <div className="goldline" />
      {(lead || extra) && (
        <div className="intro-row">
          {lead && <p className="lead rise" style={{ animationDelay: '.15s' }}>{lead}</p>}
          {extra}
        </div>
      )}
    </section>
  );
}

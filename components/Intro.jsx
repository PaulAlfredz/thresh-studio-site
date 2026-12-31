import SplitHeadline from './SplitHeadline';
export default function Intro({ title, lead, extra, home = false }) {
  return (
    <section className={`wrap intro${home ? ' home' : ''}`}>
      <SplitHeadline text={title} className="h1" />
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

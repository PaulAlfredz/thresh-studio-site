import Link from 'next/link';
import ReadText from '../../components/ReadText';
import Intro from '../../components/Intro';
import Footer from '../../components/Footer';

export const metadata = { title: 'Services' };

const svc = [
  ['Brand', 'Identity systems, brandbooks and launch kits.', ['Logo and identity system', 'Brandbook and templates', 'Launch kit for social and print']],
  ['Web', 'Websites designed and built to sell, and easy for your team to update.', ['Strategy and site map', 'Design and development', 'A CMS your team can use']],
  ['App', 'Product design and development, from prototype to store release.', ['Product and UX design', 'iOS, Android and web apps', 'Launch and updates']],
  ['Motion', 'Launch films, product explainers and motion systems.', ['Launch and campaign films', 'Product explainers', 'Motion rules for the brand']],
];
const steps = [
  ['Talk', 'A 30 minute call about what you need and when.'],
  ['Plan', 'A written plan and a fixed quote, within a week.'],
  ['Make', 'Design and build in short rounds, with a review each week.'],
  ['Launch', 'We ship it, hand it over and stay on call.'],
];
const ways = [
  ['Partner', 'Brand, web, app and film from one team, on a monthly plan. For companies that want one partner for all of it.', 'Talk about a partnership'],
  ['Project', 'One thing, done well: a site, an app, a brand or a film. Fixed scope and fixed price.', 'Get a quote'],
];

export default function Services() {
  return (
    <>
      <Intro title="One team, from the first sketch to the launch film." lead="We design and build brands, websites and apps, then make the films that launch them. Hire us for one project or for all of it." />
      <section className="wrap" style={{ paddingBottom: 130 }}>
        {svc.map(([t, d, l]) => (
          <div className="svc reveal" key={t}>
            <ReadText text={t} className="h2" />
            <p className="lead" style={{ maxWidth: 'none' }}>{d}</p>
            <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--line)' }} />
      </section>
      <section className="wrap" style={{ paddingBottom: 130 }}>
        <ReadText text="How we work" className="h2" style={{ marginBottom: 48 }} />
        <div className="steps">
          {steps.map(([t, d], i) => (
            <div className="step reveal" key={t} style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="mono muted" style={{ margin: '0 0 16px' }}>Step {i + 1}</p>
              <p className="t">{t}</p>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <ReadText text="Two ways to work with us" className="h2" style={{ marginBottom: 48 }} />
        <div className="ways">
          {ways.map(([t, d, c]) => (
            <div className="way reveal" key={t}>
              <p className="t">{t}</p>
              <p>{d}</p>
              <Link href="/contact" className="link" style={{ borderBottomColor: 'var(--charcoal)' }}>{c}</Link>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

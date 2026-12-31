import Intro from '../../components/Intro';
import ReadText from '../../components/ReadText';
import Media from '../../components/Media';
import ClientLogos from '../../components/ClientLogos';
import Footer from '../../components/Footer';
import { site } from '../../content/site';

export const metadata = { title: 'Studio' };

const beliefs = [
  ['One team, start to finish', 'The people who design it are the people who build it and film it.'],
  ['Made to be used', 'Every site and app is built so your team can run it after we leave.'],
  ['Quiet work, loud results', 'We keep the design calm so your product is what people remember.'],
];

export default function Studio() {
  return (
    <>
      <Intro title="A small studio in Lagos, working with companies everywhere." lead="Thresh Studio is a design and build partner. We make the brand, the product and the film, so they look and feel like one thing." />
      <section className="wrap" style={{ paddingBottom: 130 }}>
        <Media src="/media/team.jpg" alt="The team at work (stock placeholder)" ratio="21 / 9" className="reveal-img" priority />
      </section>
      <section className="wrap rows" style={{ paddingBottom: 130 }}>
        <ReadText text="What we believe" className="h2" />
        <div className="beliefs">
          {beliefs.map(([t, d]) => (
            <div className="belief reveal" key={t}><p className="t">{t}</p><p>{d}</p></div>
          ))}
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 130 }}>
        <div className="person">
          <Media src="/media/founder.jpg" alt="Chisom Dick Paul, smiling, in a herringbone jacket" ratio="4 / 5" className="reveal-img" />
          <div className="reveal">
            <p className="quote" style={{ marginBottom: 24 }}>“[A line from you on why you started Thresh Studio.]”</p>
            <p style={{ margin: 0, fontSize: 18 }}>Chisom Dick Paul</p>
            <p className="muted" style={{ margin: '4px 0 0' }}>Creative director and founder</p>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <ReadText text="Who we work with" className="h2" style={{ marginBottom: 40 }} />
        <div className="logos reveal" style={{ marginTop: 0, borderTop: '1px solid var(--line)', paddingTop: 40 }}>
          <ClientLogos scale={1.2} />
        </div>
      </section>
      <Footer />
    </>
  );
}

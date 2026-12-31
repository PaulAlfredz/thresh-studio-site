import Link from 'next/link';
import Reel from '../components/Reel';
import Lift from '../components/Lift';
import SplitHeadline from '../components/SplitHeadline';
import ScrollGrow from '../components/ScrollGrow';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import { projects } from '../content/projects';
import { site } from '../content/site';

const what = [
  ['Brand', 'Identity systems, brandbooks and launch kits.'],
  ['Web', 'Websites designed and built to sell, and easy for your team to update.'],
  ['App', 'Product design and development, from prototype to store release.'],
  ['Motion', 'Launch films, product explainers and motion systems.'],
];

export default function Home() {
  const [a, b, c, d] = projects;
  return (
    <>
      <div className="glow" aria-hidden="true" />
      <section className="wrap intro home screen">
        <SplitHeadline text="We make brands, products, apps and the films that launch them." className="h1" />
        <div className="goldline" style={{ marginTop: 44 }} />
        <div className="intro-row" style={{ marginTop: 56 }}>
          <p className="lead rise" style={{ animationDelay: '.35s', maxWidth: 520 }}>A design and build partner for the whole company, from the first sketch to the launch film. Based in Lagos, working worldwide.</p>
          <a href="#work" className="link rise" style={{ animationDelay: '.5s' }}>See the work ↓</a>
        </div>
      </section>

      <section aria-label="Showreel" className="wrap screen reel-screen">
        <ScrollGrow>
          <Lift bare slotClass="reel lift-reel" z={5}><Reel {...site.showreel} label="showreel" /></Lift>
        </ScrollGrow>
      </section>

      <section id="work" className="wrap section">
        <div className="sec-head">
          <h2 className="h2">Selected work</h2>
          <Link href="/work" className="link">All work</Link>
        </div>
        <div className="grid2">
          <ProjectCard p={a} ratio="21 / 9" className="span2" priority />
          <ProjectCard p={b} />
          <ProjectCard p={c} className="offset" />
          <ProjectCard p={d} ratio="21 / 9" className="span2" />
        </div>
      </section>

      <section className="wrap section rows">
        <h2 className="h2">What we do</h2>
        <div>
          {what.map(([t, dsc]) => (
            <div className="row reveal" key={t}>
              <p className="t">{t}</p>
              <p className="d">{dsc}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="What clients say" className="wrap section">
        <div className="proof reveal">
          <p className="quote">“{site.quote.text}”</p>
          <div className="who">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.quote.photo} alt="" />
            <div>
              <p style={{ margin: 0, fontWeight: 500 }}>{site.quote.name}</p>
              <p className="muted" style={{ margin: '2px 0 0', fontSize: 14 }}>{site.quote.role}</p>
            </div>
          </div>
        </div>
        <div className="logos reveal">
          <span className="muted" style={{ fontSize: 15, marginRight: 8 }}>Trusted by</span>
          {site.clients.map((n, i) => (
            <span key={i} className={`n${i === 0 ? ' on' : ''}`}>{n}</span>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

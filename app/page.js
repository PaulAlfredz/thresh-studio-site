import Link from 'next/link';
import Reel from '../components/Reel';
import Intro from '../components/Intro';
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
      <Intro
        home
        title="We make brands, products, apps and the films that launch them."
        lead="A design and build partner for the whole company, from the first sketch to the launch film. Based in Lagos, working worldwide."
        extra={<a href="#work" className="link">See the work ↓</a>}
      />

      <section aria-label="Showreel" className="wrap section" style={{ paddingBottom: 140 }}>
        <Reel {...site.showreel} label="showreel" />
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

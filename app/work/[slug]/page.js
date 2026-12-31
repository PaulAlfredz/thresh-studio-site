import Link from 'next/link';
import ReadText from '../../../components/ReadText';
import { notFound } from 'next/navigation';
import Reel from '../../../components/Reel';
import Lift from '../../../components/Lift';
import Media from '../../../components/Media';
import BrandTile from '../../../components/BrandTile';
import Footer from '../../../components/Footer';
import SplitHeadline from '../../../components/SplitHeadline';
import ShozCase from '../../../components/ShozCase';
import CaseTheme from '../../../components/CaseTheme';
import { openProjects as projects, getProject } from '../../../content/projects';
import { layoutRows } from '../../../lib/gallery';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.client}: ${p.kind}`, description: p.summary, openGraph: p.cover ? { images: [p.share || p.cover] } : undefined } : {};
}

function Block({ b, big = false }) {
  switch (b.type) {
    case 'film':
      return <section className={`wrap${big ? ' screen reel-screen' : ''}`} style={big ? undefined : { paddingBottom: 110 }}><Lift bare slotClass="reel tall lift-reel" z={5}><Reel src={b.src} poster={b.poster} duration={b.duration} label="film" tall /></Lift></section>;
    case 'text':
      return (
        <div className="block reveal">
          <ReadText text={b.heading} className="h2" />
          <p>{b.body}</p>
        </div>
      );
    case 'media':
      return <section className="wrap" style={{ paddingBottom: big ? 120 : 96 }}><Media {...b} ratio={b.ratio || '21 / 9'} showFormat className="reveal-img" /></section>;
    case 'pair':
    case 'trio':
    case 'gallery':
      return (
        <section className="wrap gallery" style={{ paddingBottom: 96 }}>
          {layoutRows(b.items).map((row, r) => (
            <div className={`g-row${row.length === 2 && row.every((m) => m.a < 1) ? ' two-small' : ''}`} key={r}>
              {row.map((m, i) => (
                <Media key={i} {...m} ratio={m.ratio || `${m.a}`} showFormat className="reveal-img" style={{ flexGrow: m.a }} />
              ))}
            </div>
          ))}
        </section>
      );
    case 'stats':
      return (
        <section className="wrap" style={{ paddingBottom: 120 }}>
          <div className="stats">
            {b.items.map((s, i) => (
              <div className="stat reveal" key={i}><p className="v">{s.value}</p><p className="l">{s.label}</p></div>
            ))}
          </div>
        </section>
      );
    case 'shoz':
      return <ShozCase />;
    default:
      return null;
  }
}

// Text blocks that sit next to each other share one section with a closing rule.
function group(blocks) {
  const out = [];
  blocks.forEach((b) => {
    const last = out[out.length - 1];
    if (b.type === 'text' && last?.type === 'texts') last.items.push(b);
    else if (b.type === 'text') out.push({ type: 'texts', items: [b] });
    else out.push(b);
  });
  return out;
}

export default async function Case({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  // The first film or picture goes straight under the title, so it shows in the first screen.
  const li = p.blocks.findIndex((b) => b.type === 'film' || b.type === 'media');
  const lead = li === -1 ? null : p.blocks[li];
  const rest = li === -1 ? p.blocks : p.blocks.filter((_, k) => k !== li);
  return (
    <>
      <CaseTheme />
      <section className="wrap" style={{ paddingTop: 96, paddingBottom: 72 }}>
        <Link href="/work" className="muted" style={{ fontSize: 15 }}>← All work</Link>
        <SplitHeadline text={p.client} className="h1 xl" style={{ marginTop: 36 }} />
        <p className="lead rise" style={{ animationDelay: '.3s', marginTop: 28, maxWidth: 760, fontSize: 'clamp(20px, 1.7vw, 24px)' }}>{p.summary}</p>
        <div className="meta4">
          {[['Client', p.client], ['What we made', p.kind], ['Year', p.year], ['Team', p.team]].map(([l, v]) => (
            <div key={l}><p className="l">{l}</p><p>{v}</p></div>
          ))}
        </div>
      </section>

      {lead && <Block b={lead} big />}

      {group(rest).map((b, k) =>
        b.type === 'texts' ? (
          <section className="wrap blocks" key={k}>{b.items.map((t, j) => <Block b={t} key={j} />)}</section>
        ) : (
          <Block b={b} key={k} />
        )
      )}

      <section className="wrap section" style={{ paddingBottom: 140 }}>
        <Link href={`/work/${next.slug}`} className="next" data-cursor="view">
          <div>
            <p className="muted" style={{ margin: '0 0 12px', fontSize: 15 }}>Next project</p>
            <p className="t">{next.client} →</p>
          </div>
          {next.cover ? <Media src={next.cover} alt={next.coverAlt} ratio="4 / 3" /> : <BrandTile width={220} />}
        </Link>
      </section>
      <Footer big={false} />
    </>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import Reel from '../../../components/Reel';
import Media from '../../../components/Media';
import BrandTile from '../../../components/BrandTile';
import Footer from '../../../components/Footer';
import CaseTheme from '../../../components/CaseTheme';
import { projects, getProject } from '../../../content/projects';
import { layoutRows } from '../../../lib/gallery';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.client}: ${p.kind}`, description: p.summary, openGraph: p.cover ? { images: [p.cover] } : undefined } : {};
}

function Block({ b }) {
  switch (b.type) {
    case 'film':
      return <section className="wrap" style={{ paddingBottom: 130 }}><Reel src={b.src} poster={b.poster} duration={b.duration} label="film" tall /></section>;
    case 'text':
      return (
        <div className="block reveal">
          <h2 className="h2">{b.heading}</h2>
          <p>{b.body}</p>
        </div>
      );
    case 'media':
      return <section className="wrap" style={{ paddingBottom: 110 }}><Media {...b} ratio={b.ratio || '21 / 9'} showFormat className="reveal-img" /></section>;
    case 'pair':
    case 'trio':
    case 'gallery':
      return (
        <section className="wrap gallery" style={{ paddingBottom: 110 }}>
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
        <section className="wrap" style={{ paddingBottom: 130 }}>
          <div className="stats">
            {b.items.map((s, i) => (
              <div className="stat reveal" key={i}><p className="v">{s.value}</p><p className="l">{s.label}</p></div>
            ))}
          </div>
        </section>
      );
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
  return (
    <>
      <CaseTheme />
      <section className="wrap" style={{ paddingTop: 110, paddingBottom: 72 }}>
        <Link href="/work" className="muted" style={{ fontSize: 15 }}>← All work</Link>
        <h1 className="h1 xl rise" style={{ marginTop: 36 }}>{p.client}</h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 760, fontSize: 'clamp(20px, 1.7vw, 24px)' }}>{p.summary}</p>
        <div className="meta4">
          {[['Client', p.client], ['What we made', p.kind], ['Year', p.year], ['Team', p.team]].map(([l, v]) => (
            <div key={l}><p className="l">{l}</p><p>{v}</p></div>
          ))}
        </div>
      </section>

      {group(p.blocks).map((b, k) =>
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

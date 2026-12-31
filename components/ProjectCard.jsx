import Link from 'next/link';
import Media from './Media';
import BrandTile from './BrandTile';
import ClothCard from './ClothCard';
import SoonTile from './SoonTile';

export default function ProjectCard({ p, ratio = '4 / 3', className = '', priority = false }) {
  // Coming soon: same card, but not a link, so it can't be opened yet.
  if (p.soon) {
    return (
      <div className={`card soon reveal ${className}`} aria-label={`${p.client}, ${p.kind}, coming soon`}>
        <div className="frame">
          <SoonTile name={p.client} cover={p.cover} alt={p.coverAlt} ratio={ratio} />
        </div>
        <div className="cap">
          <p>
            {p.client} <span className="k">— {p.kind}</span>
          </p>
          <span className="mono muted">Coming soon</span>
        </div>
      </div>
    );
  }
  return (
    <Link href={`/work/${p.slug}`} className={`card reveal ${className}`} data-cursor="view">
      <ClothCard ratio={ratio} href={`/work/${p.slug}`} label={`${p.client}, ${p.kind}`}>
        <div className="frame">
          {p.cover ? <Media src={p.cover} alt={p.coverAlt} ratio={ratio} priority={priority} /> : <BrandTile ratio={ratio} />}
        </div>
      </ClothCard>
      <div className="cap">
        <p>
          {p.client} <span className="k">— {p.kind}</span>
        </p>
        <span className="mono muted">{p.year}</span>
      </div>
    </Link>
  );
}

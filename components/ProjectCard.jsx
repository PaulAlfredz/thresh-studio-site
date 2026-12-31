import Link from 'next/link';
import Media from './Media';
import BrandTile from './BrandTile';
import ClothCard from './ClothCard';

export default function ProjectCard({ p, ratio = '4 / 3', className = '', priority = false }) {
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

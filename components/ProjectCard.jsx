import Link from 'next/link';
import Media from './Media';
import BrandTile from './BrandTile';

export default function ProjectCard({ p, ratio = '4 / 3', className = '', priority = false }) {
  return (
    <Link href={`/work/${p.slug}`} className={`card reveal ${className}`} data-cursor="view">
      <div className="frame" data-px="">
        {p.cover ? <Media src={p.cover} alt={p.coverAlt} ratio={ratio} priority={priority} /> : <BrandTile ratio={ratio} />}
      </div>
      <div className="cap">
        <p>
          {p.client} <span className="k">— {p.kind}</span>
        </p>
        <span className="mono muted">{p.year}</span>
      </div>
    </Link>
  );
}

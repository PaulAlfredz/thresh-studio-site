import { site } from '../content/site';

// One-colour client logos. Optical sizing: wide wordmarks sit shorter and square marks taller,
// so every logo reads at about the same weight. `scale` enlarges the whole row (Studio page).
function Logo({ c, scale, hidden }) {
  const h = c.src ? Math.round(scale * (c.size || 1) * Math.min(44, Math.max(26, 40 * Math.pow(120 / c.w, 0.35)))) : 0;
  return (
    <span className="logo-item" title={hidden ? undefined : c.name}>
      {c.src && (
        <span className="logo-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt={hidden || c.mark ? '' : c.name} width={Math.round((c.w * h) / 120)} height={h} loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-colour" src={c.src.replace('/logos/', '/logos/colour/')} alt="" aria-hidden="true" width={Math.round((c.w * h) / 120)} height={h} loading="lazy" />
        </span>
      )}
      {(c.mark || !c.src) && <span className="logo-name" style={{ ...(scale !== 1 && { fontSize: 24 * scale }), '--brand': c.color }}>{c.name}</span>}
    </span>
  );
}

// A marquee: the list is drawn twice and the track slides left by half its width, so it loops
// with no seam. It pauses on hover (so a logo can show its colours) and for reduced motion.
export default function ClientLogos({ scale = 1 }) {
  return (
    <div className="marquee" role="list" aria-label="Clients">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div className="marquee-set" key={k} aria-hidden={k === 1 ? 'true' : undefined}>
            {site.clients.map((c) => <Logo key={c.name} c={c} scale={scale} hidden={k === 1} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

import { site } from '../content/site';

// One-colour client logos. Optical sizing: wide wordmarks sit shorter and square marks taller,
// so every logo reads at about the same weight. `scale` enlarges the whole row (Studio page).
export default function ClientLogos({ scale = 1 }) {
  return site.clients.map((c) => {
    const h = c.src ? Math.round(scale * (c.size || 1) * Math.min(44, Math.max(26, 40 * Math.pow(120 / c.w, 0.35)))) : 0;
    return (
      <span key={c.name} className="logo-item" title={c.name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {c.src && (
          <span className="logo-art">
            <img src={c.src} alt={c.mark ? '' : c.name} width={Math.round((c.w * h) / 120)} height={h} loading="lazy" />
            <img className="logo-colour" src={c.src.replace('/logos/', '/logos/colour/')} alt="" aria-hidden="true" width={Math.round((c.w * h) / 120)} height={h} loading="lazy" />
          </span>
        )}
        {(c.mark || !c.src) && <span className="logo-name" style={{ ...(scale !== 1 && { fontSize: 24 * scale }), '--brand': c.color }}>{c.name}</span>}
      </span>
    );
  });
}

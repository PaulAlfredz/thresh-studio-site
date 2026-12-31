// Cover for a project whose case study isn't up yet. With a cover image it shows the image
// and a small "Coming soon" tag; without one it falls back to the charcoal name tile.
export default function SoonTile({ name, cover, alt = '', ratio = '4 / 3', small = false }) {
  if (cover) {
    return (
      <div className={`soontile has-cover${small ? ' small' : ''}`} style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt={alt} loading="lazy" />
        <p className="s mono tag">Coming soon</p>
      </div>
    );
  }
  return (
    <div className={`soontile${small ? ' small' : ''}`} style={{ aspectRatio: ratio }}>
      <p className="n">{name}</p>
      <p className="s mono">Coming soon</p>
    </div>
  );
}

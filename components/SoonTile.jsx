// Cover for a project whose case study isn't up yet.
export default function SoonTile({ name, ratio = '4 / 3', small = false }) {
  return (
    <div className={`soontile${small ? ' small' : ''}`} style={{ aspectRatio: ratio }}>
      <p className="n">{name}</p>
      <p className="s mono">Coming soon</p>
    </div>
  );
}

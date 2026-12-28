import Logo from './Logo';
export default function BrandTile({ ratio = '4 / 3', width = 300 }) {
  return (
    <div className="brandtile" style={{ aspectRatio: ratio }}>
      <Logo width={width} />
      <div className="bar" style={{ width }} />
    </div>
  );
}

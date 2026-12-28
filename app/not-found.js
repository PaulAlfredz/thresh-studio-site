import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="wrap intro" style={{ minHeight: '60vh' }}>
      <h1 className="h1">This page has moved or never existed.</h1>
      <div className="goldline" />
      <p className="lead" style={{ marginTop: 48 }}><Link href="/" className="link">Back to the studio</Link></p>
    </section>
  );
}

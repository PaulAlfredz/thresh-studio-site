import Link from 'next/link';
import Footer from '../../../../components/Footer';

// The Shoz brand book, page by page. Pictures: public/media/shoz/brand-book/ (01 to 41, two widths each).
const pages = [
  'Cover', 'Inside this book', '01 Brand', 'At a glance', 'Brand overview: your shop, run from the chat', 'How we talk',
  '02 Logo', 'Primary logo', 'Logo construction', 'Safe zone', 'Logo usage', 'Logo variations', 'Logo do’s and don’ts',
  '03 Colour', 'Colour palette: Night, Leaf, Mango, Mint and Paper', 'Colours that go together',
  '04 Letters', 'Typefaces: League Spartan Black and Inter Medium', 'Letters at work',
  '05 Graphics', 'The smile line', 'Icons', 'Drawings', 'How to build a promo',
  '06 Motion', 'One thing carries the story', 'The hand-off', 'Match cuts', 'Four eases', 'Timing', 'How each thing moves', 'How every film ends', 'Motion do’s and don’ts',
  '07 In use', 'Posters', 'On the phone', 'Shopfront', 'Business cards', 'Bags and stickers', 'The seller comes first', 'Check before you post',
];

const title = 'Shoz brand book';
const description = 'The rules behind the Shoz brand: logo, colours, letters, graphics and motion, in 41 pages.';
export const metadata = { title, description, openGraph: { title, description, images: ['/media/shoz/share.jpg'] } };

export default function BrandBook() {
  return (
    <>
      <section className="wrap" style={{ paddingTop: 96, paddingBottom: 72 }}>
        <Link href="/work/shoz" className="muted" style={{ fontSize: 15 }}>← Back to Shoz</Link>
        <h1 className="h1 xl" style={{ marginTop: 36 }}>Shoz brand book</h1>
        <p className="lead" style={{ marginTop: 28, maxWidth: 760, fontSize: 'clamp(20px, 1.7vw, 24px)' }}>{description}</p>
      </section>
      <section className="wrap" style={{ display: 'grid', gap: 'clamp(12px, 2vw, 32px)' }}>
        {pages.map((name, i) => {
          const src = `/media/shoz/brand-book/${String(i + 1).padStart(2, '0')}`;
          return (
            <img key={src} src={`${src}-1920.webp`} srcSet={`${src}-900.webp 900w, ${src}-1920.webp 1920w`} sizes="(max-width: 1440px) 94vw, 1330px"
              width={1920} height={1080} alt={`Page ${i + 1}: ${name}`} loading={i ? 'lazy' : 'eager'}
              style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 'clamp(4px, 0.8vw, 10px)' }} />
          );
        })}
      </section>
      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 140 }}>
        <Link href="/work/shoz" className="link" style={{ fontSize: 20 }}>Back to the Shoz case study</Link>
      </section>
      <Footer big={false} />
    </>
  );
}

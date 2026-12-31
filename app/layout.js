import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import Header from '../components/Header';
import Motion from '../components/Motion';
import TapeFrame from '../components/TapeFrame';
import { site } from '../content/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--f-inter', display: 'swap' });
const tight = Inter_Tight({ subsets: ['latin'], weight: ['500', '800'], variable: '--f-tight', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Thresh Studio: brands, products, apps and films', template: '%s · Thresh Studio' },
  description: 'A design and build partner for the whole company, from the first sketch to the launch film. Based in Lagos, working worldwide.',
  openGraph: { siteName: 'Thresh Studio', type: 'website', images: ['/media/crew.jpg'] },
  icons: { icon: '/brand/thresh-studio-logo.svg' },
};

// The design is drawn at 1440px wide. On wider screens the whole page scales up
// with the window, so it keeps the board's proportions instead of floating in the middle.
const ZOOM = `(function(){var d=document.documentElement;d.classList.add('js');function z(){var w=window.innerWidth;d.style.setProperty('--z',w>1440?(w/1440).toFixed(4):'1')}z();window.addEventListener('resize',z)})();`;

export const viewport = { themeColor: '#f1f0f3' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${tight.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ZOOM }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <TapeFrame>
          <div className="page">
            <Header />
            <main id="main">{children}</main>
          </div>
        </TapeFrame>
        <Motion />
      </body>
    </html>
  );
}

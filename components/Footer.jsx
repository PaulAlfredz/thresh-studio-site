import Link from 'next/link';
import ReadText from './ReadText';
import { site } from '../content/site';

export default function Footer({ big = true }) {
  return (
    <footer className={`footer${big ? '' : ' small'}`}>
      <div className="wrap">
        {big && (
          <div className="foot-top">
            <ReadText as="p" text="Let’s make the next thing together." className="foot-big" />
            <div className="foot-cta">
              <Link href="/contact" className="btn lg">Start a project</Link>
              <a href={`mailto:${site.email}`} className="foot-mail">{site.email}</a>
            </div>
          </div>
        )}
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Thresh Studio</span>
          <nav aria-label="Social">
            {site.social.map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

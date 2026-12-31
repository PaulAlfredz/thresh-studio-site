'use client';
import { useEffect, useRef, useState } from 'react';
import ReadText from './ReadText';

// Client words: one at a time, with round arrows. On a change the old words
// slide up and out, then the new words rise in one after another.
export default function Testimonials({ quotes, image, imageAlt }) {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState('in'); // out -> pre -> in
  const t = useRef([]);
  const n = quotes.length;
  const q = quotes[i];

  useEffect(() => () => t.current.forEach(clearTimeout), []);

  const go = (dir) => {
    if (phase !== 'in') return;
    const next = (i + dir + n) % n;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setI(next); return; }
    setPhase('out');
    t.current.push(setTimeout(() => {
      setI(next);
      setPhase('pre');
      t.current.push(setTimeout(() => setPhase('in'), 40));
    }, 520));
  };

  const words = q.text.split(' ');
  const pad = (v) => String(v).padStart(2, '0');

  return (
    <div className="tst">
      <div className="tst-head">
        <ReadText text="What our clients say about working with us." className="tst-title" />
        {image && (
          <div className="tst-img" data-speed="-0.16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={imageAlt || ''} loading="lazy" />
          </div>
        )}
      </div>
      <div className="goldline tst-rule" />

      <div className="tst-body">
        <div className="tst-mark" aria-hidden="true" data-speed="0.22">“</div>
        <div className="tst-quote-wrap">
          <blockquote className={`tst-quote ph-${phase}${q.credit ? ' credit' : ''}`} aria-live="polite">
            {words.map((w, k) => (
              <span className="tw" key={`${i}-${k}`}>
                <span style={{ '--k': k }}>{w}</span>
              </span>
            ))}
          </blockquote>
        </div>

        <div className="tst-foot">
          <div className={`tst-who ph-${phase}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={q.photo} alt="" />
            <div>
              <p className="tst-name">{q.name}</p>
              <p className="muted tst-role">{q.role}</p>
            </div>
          </div>
          {n > 1 && (
            <div className="tst-nav">
              <span className="tst-count">{pad(i + 1)} / {pad(n)}</span>
              <span className="tst-bar" aria-hidden="true"><span style={{ width: `${((i + 1) / n) * 100}%` }} /></span>
              <button type="button" className="tst-arrow" aria-label="Previous testimonial" onClick={() => go(-1)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" className="tst-arrow" aria-label="Next testimonial" onClick={() => go(1)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

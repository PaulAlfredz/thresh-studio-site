'use client';
import { Fragment, useEffect, useRef } from 'react';

// Big text that "reads in" as it scrolls up: every word starts faint and
// fills to full colour one after another, tied to the scroll position.
export default function ReadText({ text, as: Tag = 'h2', className = '', style, start = 0.92, end = 0.42 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = [...el.querySelectorAll('.rw')];
    const n = words.length;
    el.classList.add('read-on');
    let raf = 0;
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      // 0 when the text's top reaches `start` of the screen height, 1 at `end`
      const p = Math.min(1, Math.max(0, (vh * start - r.top) / (vh * (start - end))));
      words.forEach((w, i) => {
        const o = Math.min(1, Math.max(0, (p * (n + 2) - i) / 2));
        w.style.opacity = (0.16 + 0.84 * o).toFixed(3);
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [text, start, end]);
  return (
    <Tag ref={ref} className={`read ${className}`} style={style}>
      {text.split(' ').map((word, i, all) => (
        <Fragment key={i}>
          <span className="rw">{word}</span>
          {i < all.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

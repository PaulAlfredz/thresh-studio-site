'use client';
import { useEffect, useRef } from 'react';

// Starts slightly inset and opens to full width as it scrolls up the screen.
export default function ScrollGrow({ children, from = 0.92 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      const e = 1 - Math.pow(1 - t, 3);
      el.style.transform = `scale(${from + (1 - from) * e})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [from]);
  return <div ref={ref} className="reel-grow">{children}</div>;
}

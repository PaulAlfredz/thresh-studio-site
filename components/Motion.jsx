'use client';
import { useEffect, useRef, useState } from 'react';
import { scrollTop, onScroll } from '../lib/scroll';
import { usePathname } from 'next/navigation';

// Site-wide motion: the custom cursor (dot + ring) on mouse devices,
// and scroll reveals for anything with class "reveal" or "reveal-img".
export default function Motion() {
  const dot = useRef(null);
  const ring = useRef(null);
  const path = usePathname();
  // bumps when the page moves into the VHS canvas, so reveals and parallax re-attach
  const [mount, setMount] = useState(0);
  useEffect(() => {
    const f = () => setMount((n) => n + 1);
    window.addEventListener('tape:mount', f);
    return () => window.removeEventListener('tape:mount', f);
  }, []);

  // Scroll reveals, re-run on every page change
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in), .reveal-img:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path, mount]);

  // Subtle parallax: pictures drift a little slower than the page inside their frames,
  // and the hero glow drifts the other way. Set as --py, used in globals.css.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll('[data-px]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const c = (r.top + r.height / 2 - vh / 2) / vh; // -1 .. 1 across the screen
        el.style.setProperty('--py', `${(c * -9).toFixed(2)}%`);
      });
      // Whole elements that move at their own speed: data-speed="0.2" drifts down
      // as the page scrolls up, a negative value drifts up.
      document.querySelectorAll('[data-speed]').forEach((el) => {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) return;
        const d = box.top + box.height / 2 - vh / 2;
        el.style.setProperty('--sy', `${(d * parseFloat(el.dataset.speed || 0)).toFixed(1)}px`);
      });
      const g = document.querySelector('.glow');
      if (g) g.style.setProperty('--gy', `${Math.min(scrollTop(), 1200) * 0.25}px`);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    const off = onScroll(on);
    window.addEventListener('resize', on);
    const t = setTimeout(apply, 400);
    return () => { off(); window.removeEventListener('resize', on); cancelAnimationFrame(raf); clearTimeout(t); };
  }, [path, mount]);

  // Cursor
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine) return;
    const root = document.documentElement;
    const m = { x: -100, y: -100 }, r = { x: -100, y: -100 };
    let raf;
    const move = (e) => {
      m.x = e.clientX; m.y = e.clientY;
      root.classList.add('has-cursor');
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea, label');
      const kind = t ? (t.dataset.cursor || 'link') : '';
      if (ring.current) {
        ring.current.className = `cursor-ring${kind ? ' ' + kind : ''}`;
        ring.current.textContent = kind === 'view' ? 'View' : '';
      }
    };
    const leave = () => root.classList.remove('has-cursor');
    const tick = () => {
      const k = reduce ? 1 : 0.18;
      r.x += (m.x - r.x) * k; r.y += (m.y - r.y) * k;
      if (dot.current) dot.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', leave); };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

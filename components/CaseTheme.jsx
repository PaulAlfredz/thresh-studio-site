'use client';
import { useEffect } from 'react';

// Case study pages open in the light theme and fade to the dark theme as you
// scroll past the opening screen. Colours are blended on every scroll frame.
const LIGHT = { paper: '#f1f0f3', 'paper-2': '#fafafb', charcoal: '#18171c', mist: '#e4e3e8', muted: '#6b6a72', body: '#3f3e45', line: '#d3d2d8' };
const DARK = { paper: '#141317', 'paper-2': '#1b1a1f', charcoal: '#ecebef', mist: '#232228', muted: '#9a99a1', body: '#c4c3ca', line: '#34333a' };

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

export default function CaseTheme() {
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0, last = -1;
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      // starts after the opening screen, fully dark one screen later
      const t = Math.min(1, Math.max(0, (window.scrollY - vh * 0.6) / (vh * 1.1)));
      const e = t * t * (3 - 2 * t); // smooth start and end
      if (Math.abs(e - last) < 0.002) return;
      last = e;
      for (const k in LIGHT) root.style.setProperty(`--${k}`, mix(LIGHT[k], DARK[k], e));
      root.dataset.theme = e > 0.5 ? 'dark' : 'light';
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      for (const k in LIGHT) root.style.removeProperty(`--${k}`);
      delete root.dataset.theme;
    };
  }, []);
  return null;
}

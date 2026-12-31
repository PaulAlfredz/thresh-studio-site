'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { VHS } from './canvasui/VHS';
import SmoothScroll from './SmoothScroll';
import { scroller } from '../lib/scroll';

// VHS version: the whole page plays back like a worn tape. The page scrolls inside
// the frame; on browsers without HTML-in-canvas it shows the plain page.
export default function TapeFrame({ children }) {
  const path = usePathname();
  useEffect(() => {
    const s = scroller();
    if (s) s.scrollTop = 0;
    window.dispatchEvent(new Event('tape:mount'));
  }, [path]);
  // Tell the site motion when the page moves into the tape canvas.
  useEffect(() => {
    const mo = new MutationObserver(() => window.dispatchEvent(new Event('tape:mount')));
    const root = document.querySelector('.tape');
    if (root) mo.observe(root, { childList: true });
    return () => mo.disconnect();
  }, []);
  return (
    <>
    <SmoothScroll />
    <VHS
      className="tape"
      wave={1} jitter={0.25} crease={0.1} switching={0.05} speed={0.5}
      aberration={2} bloom={0.4} grain={0.1} scanlines={0.1} saturation={1}
      barrel={0} vignette={0} switchingHeight={0.02} acBeat={1} exposure={1}
    >
      {children}
    </VHS>
    </>
  );
}

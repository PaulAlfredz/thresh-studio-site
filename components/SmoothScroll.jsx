'use client';
import { useEffect } from 'react';
import { scroller } from '../lib/scroll';

// VHS version: eased wheel scrolling for the tape frame. The wheel sets a target
// and the page glides to it, so scrolling feels weighty and smooth. It also catches
// the wheel over cards and videos, which sit in a layer above the page.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let target = 0, cur = 0, raf = 0, last = -1;
    const EASE = 0.075;
    const tick = () => {
      const s = scroller();
      if (!s) { raf = 0; return; }
      cur += (target - cur) * EASE;
      if (Math.abs(target - cur) < 0.3) cur = target;
      s.scrollTop = cur;
      last = s.scrollTop;
      window.dispatchEvent(new Event('tape:scrolled')); // lifted cards follow in the same frame
      raf = cur === target ? 0 : requestAnimationFrame(tick);
    };
    const onWheel = (e) => {
      const s = scroller();
      if (!s || e.ctrlKey || document.querySelector('.reel.is-full')) return;
      // let inner scrolling boxes (like a long textarea) scroll themselves
      const inner = e.target.closest?.('textarea, select, [data-own-scroll]');
      if (inner && inner.scrollHeight > inner.clientHeight) return;
      e.preventDefault();
      if (!raf) { cur = s.scrollTop; target = cur; }
      const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * s.clientHeight : e.deltaY;
      target = Math.max(0, Math.min(s.scrollHeight - s.clientHeight, target + d));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    // keyboard, scrollbar, links and page changes move the page directly: follow them
    const onScroll = () => {
      const s = scroller();
      if (!s || last < 0) return;
      if (Math.abs(s.scrollTop - last) > 2) { cancelAnimationFrame(raf); raf = 0; cur = target = last = s.scrollTop; }
    };
    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true });
      document.removeEventListener('scroll', onScroll, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

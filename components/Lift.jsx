'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// VHS version helper. The tape effect draws the page through a canvas, and the
// browser can't draw videos or other WebGL effects inside it. Anything wrapped in
// Lift is shown in a layer above the tape instead, pinned to its slot in the page.
// Where the tape effect isn't running, children render in place as normal.
const zoom = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1;

export default function Lift({ slotClass = '', slotStyle, z = 3, bare = false, children }) {
  const slot = useRef(null);
  const box = useRef(null);
  const [lift, setLift] = useState(false);

  useEffect(() => {
    const check = () => setLift(Boolean(slot.current?.closest('canvas')));
    check();
    window.addEventListener('tape:mount', check);
    return () => window.removeEventListener('tape:mount', check);
  }, []);

  useEffect(() => {
    if (!lift) return;
    let raf = 0;
    const put = () => {
      const s = slot.current, b = box.current;
      if (!s || !b) return;
      const r = s.getBoundingClientRect();
      const k = zoom();
      const off = r.bottom < -300 || r.top > innerHeight + 300;
      b.style.visibility = off ? 'hidden' : 'visible';
      b.style.left = `${r.left / k}px`;
      b.style.top = `${r.top / k}px`;
      b.style.width = `${r.width / k}px`;
      b.style.height = `${r.height / k}px`;
    };
    const place = () => { raf = requestAnimationFrame(place); put(); };
    window.addEventListener('tape:scrolled', put);
    document.addEventListener('scroll', put, { capture: true, passive: true });
    place();
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    return () => { cancelAnimationFrame(raf); window.removeEventListener('tape:scrolled', put); document.removeEventListener('scroll', put, { capture: true }); };
  }, [lift]);

  const kids = typeof children === 'function' ? children(lift) : children;
  if (!lift) {
    // bare: in place, the child brings its own size, so the slot adds nothing
    return bare
      ? <div ref={slot} data-lift-slot="">{kids}</div>
      : <div ref={slot} className={slotClass} style={slotStyle} data-lift-slot="">{kids}</div>;
  }
  return (
    <>
      <div ref={slot} className={slotClass} style={slotStyle} data-lift-slot="" />
      {createPortal(<div ref={box} className="lifted" style={{ zIndex: z }}>{kids}</div>, document.body)}
    </>
  );
}

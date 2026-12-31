'use client';
import { Fragment, useLayoutEffect, useRef } from 'react';

// Headline that rises in line by line from behind a mask.
// Words are grouped into lines after layout, so it works at any width.
export default function SplitHeadline({ text, as: Tag = 'h1', className = '', delay = 0, style }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll('.w')];
    let line = -1, top = null;
    words.forEach((w) => {
      const t = w.offsetTop;
      if (top === null || Math.abs(t - top) > 4) { line += 1; top = t; }
      w.style.setProperty('--d', `${delay + line * 110}ms`);
    });
    el.classList.add('split-ready');
  }, [text, delay]);
  return (
    <Tag ref={ref} className={`split ${className}`} style={style} aria-label={text}>
      {text.split(' ').map((word, i, all) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true"><span>{word}</span></span>
          {i < all.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

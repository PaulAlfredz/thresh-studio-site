// The VHS version scrolls the page inside the tape frame instead of the window.
// These helpers work for both.
export const scroller = () => (typeof document === 'undefined' ? null : document.querySelector('[data-scroller]'));
export const scrollTop = () => scroller()?.scrollTop || window.scrollY || 0;
export const onScroll = (fn) => {
  document.addEventListener('scroll', fn, { capture: true, passive: true });
  return () => document.removeEventListener('scroll', fn, { capture: true });
};

'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

// Showreel / film with the PLAY mark.
// The mark is white with mix-blend-mode: difference, so it inverts against
// whatever frame is under it. It follows the mouse with a soft lag and leans
// with speed. Playing, the same mark reads "Pause" with the timecode and fades
// after 2 seconds of stillness. On touch screens it sits still in the centre.

const fmt = (s) => {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

export default function Reel({ src, poster, duration = '1:20', label = 'showreel', tall = false, note }) {
  const box = useRef(null);
  const mark = useRef(null);
  const video = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0, r: 0 });
  const hovering = useRef(false);
  const idle = useRef(null);
  const [full, setFull] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [time, setTime] = useState('0:00');
  const [fine, setFine] = useState(false);

  const centre = useCallback(() => {
    const b = box.current, m = mark.current;
    if (!b || !m) return;
    target.current = { x: b.clientWidth / 2 - m.offsetWidth / 2, y: b.clientHeight / 2 - m.offsetHeight / 2 };
  }, []);

  // Follow loop
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setFine(mq.matches);
    centre();
    pos.current = { ...target.current, r: 0 };
    let raf;
    const tick = () => {
      const p = pos.current, t = target.current;
      const k = reduce ? 1 : 0.12;
      const dx = (t.x - p.x) * k;
      p.x += dx;
      p.y += (t.y - p.y) * k;
      p.r += (Math.max(-6, Math.min(6, dx * 0.25)) - p.r) * 0.15;
      if (mark.current) mark.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.r}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onResize = () => { if (!hovering.current) centre(); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [centre]);

  const wake = useCallback(() => {
    setHidden(false);
    clearTimeout(idle.current);
    if (playing) idle.current = setTimeout(() => setHidden(true), 2000);
  }, [playing]);

  const onMove = (e) => {
    if (!fine) return;
    const r = box.current.getBoundingClientRect();
    const m = mark.current;
    target.current = { x: e.clientX - r.left - m.offsetWidth / 2, y: e.clientY - r.top - m.offsetHeight / 2 };
    wake();
  };
  const onEnter = () => {
    hovering.current = true;
    document.documentElement.classList.add('over-reel');
    if (video.current && !playing) video.current.playbackRate = 0.9;
  };
  const onLeave = () => {
    hovering.current = false;
    document.documentElement.classList.remove('over-reel');
    if (video.current && !playing) video.current.playbackRate = 1;
    centre();
    setHidden(false);
  };

  const fadeVolume = (v, to, ms) => {
    const from = v.volume, start = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - start) / ms);
      v.volume = from + (to - from) * k;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const play = () => {
    const v = video.current;
    if (!v) return;
    if (!full) {
      setFull(true);
      v.currentTime = 0;
      v.loop = false;
    }
    v.muted = false;
    v.volume = 0;
    v.playbackRate = 1;
    v.play();
    fadeVolume(v, 1, 400);
    setPlaying(true);
  };
  const pause = () => {
    video.current?.pause();
    setPlaying(false);
    setHidden(false);
    clearTimeout(idle.current);
  };
  const close = useCallback(() => {
    const v = video.current;
    setFull(false);
    setPlaying(false);
    setHidden(false);
    clearTimeout(idle.current);
    if (v) { v.muted = true; v.loop = true; v.play().catch(() => {}); }
    requestAnimationFrame(centre);
  }, [centre]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [full, close]);

  useEffect(() => { if (playing) wake(); }, [playing, wake]);

  const onTime = () => {
    const v = video.current;
    if (v && full) setTime(fmt(v.currentTime));
  };

  const toggle = () => (playing ? pause() : play());

  return (
    <div
      ref={box}
      className={`reel${tall ? ' tall' : ''}${full ? ' is-full' : ''}`}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={(e) => { if (e.target === box.current || e.target === video.current) toggle(); }}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${label} preview`}
        onTimeUpdate={onTime}
        onEnded={close}
      />
      <button
        ref={mark}
        type="button"
        className={`playmark${hidden ? ' hidden' : ''}`}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        onClick={toggle}
        onFocus={() => setHidden(false)}
      >
        {playing ? (
          <svg viewBox="0 0 10 12" aria-hidden="true"><path d="M1 0h3v12H1zM6 0h3v12H6z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0 L10 6 L0 12 Z" fill="currentColor" /></svg>
        )}
        <span>{playing ? 'Pause' : 'Play'}</span>
        <span className="meta">{full ? `${time} / ${duration}` : duration}</span>
      </button>
      {full && (
        <button type="button" className="close" onClick={close} style={{ display: 'block' }}>
          Close (Esc)
        </button>
      )}
      {note && !full && <p className="note">{note}</p>}
    </div>
  );
}

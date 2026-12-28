'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';

const items = [
  ['/work', 'Work'],
  ['/services', 'Services'],
  ['/studio', 'Studio'],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="wrap header">
      <Link href="/" aria-label="Thresh Studio, home" className="logo">
        <Logo width={112} title="Thresh Studio" />
      </Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="main-nav" aria-label="Main" className={`nav${open ? ' open' : ''}`}>
        {items.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>
            {label}
          </Link>
        ))}
        <Link href="/contact" className="btn">Start a project</Link>
      </nav>
    </header>
  );
}

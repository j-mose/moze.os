'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { href: '#identity', label: '01' },
  { href: '#origin', label: '02' },
  { href: '#work', label: '03' },
  { href: '#stack', label: '04' },
  { href: '#contact', label: '05' },
];

export function Nav() {
  const [active, setActive] = useState('#identity');
  useEffect(() => {
    function onScroll() {
      const ids = SECTIONS.map((s) => s.href.slice(1));
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) cur = id;
      }
      setActive(`#${cur}`);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav
      aria-label="Section navigation"
      className="fixed top-1/2 -translate-y-1/2 left-4 z-40 hidden md:flex flex-col gap-3"
    >
      {SECTIONS.map((s) => (
        <a
          key={s.href}
          href={s.href}
          className={`font-mono text-[10px] tracking-widest ${
            active === s.href
              ? 'text-[var(--primary)]'
              : 'text-[var(--text-secondary)]/50 hover:text-[var(--primary)]'
          }`}
        >
          {s.label}
        </a>
      ))}
      <Link
        href="/now"
        className="mt-3 font-mono text-[10px] tracking-widest text-[var(--text-secondary)]/50 hover:text-[var(--primary)]"
      >
        → now
      </Link>
    </nav>
  );
}

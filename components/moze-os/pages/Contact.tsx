'use client';
import { PointCloud } from '@/components/effects/PointCloud';

const LINKS = [
  { label: 'email', href: 'mailto:john@massedcompute.com' },
  { label: 'github', href: 'https://github.com/j-mose' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/john-mosley-170594330/' },
];

export function Contact() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="mirror" />
      <div className="relative z-10 max-w-prose space-y-6">
        <div className="font-mono text-xs text-[var(--primary)]">~/contact</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">contact</h2>
        <div
          className="w-24 h-24 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
          aria-label="Photo placeholder"
        />
        <p className="text-base text-[var(--text)]">Available for the interesting problems.</p>
        <div className="flex flex-col gap-2">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.label === 'email' ? undefined : '_blank'}
              rel={l.label === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={`Contact via ${l.label}`}
              className="font-mono text-sm text-[var(--primary)] hover:underline"
            >
              → {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

import Link from 'next/link';
import { now } from '@/lib/content/now';

export const metadata = { title: 'now · moze.dev', description: 'Currently focused on.' };

export default function NowPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24 font-mono">
      <Link
        href="/"
        className="text-xs text-[var(--text-secondary)] hover:text-[var(--primary)]"
      >
        ← back
      </Link>
      <div className="max-w-2xl mx-auto mt-12">
        <div className="text-xs text-[var(--primary)] mb-4">$ moze --now</div>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-8 font-sans">
          Currently.
        </h1>
        <ul className="space-y-3 text-base">
          {now.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[var(--primary)]">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-xs text-[var(--text-secondary)]">
          last updated: {now.lastUpdated}
        </div>
        <div className="mt-2 text-xs text-[var(--text-secondary)] opacity-70">
          a{' '}
          <a
            href="https://nownownow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            /now
          </a>{' '}
          page.
        </div>
      </div>
    </main>
  );
}

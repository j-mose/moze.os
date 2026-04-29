import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)] font-mono px-6">
      <div className="max-w-2xl">
        <div className="text-[var(--primary)] mb-2">$ moze --resolve</div>
        <div className="text-red-400">moze: command not found.</div>
        <div className="text-[var(--text-secondary)] mt-1">did you mean ...?</div>
        <ul className="mt-6 space-y-2">
          <li>
            <Link href="/#identity" className="text-[var(--primary)] hover:underline">
              → identity
            </Link>
          </li>
          <li>
            <Link href="/#work" className="text-[var(--primary)] hover:underline">
              → work
            </Link>
          </li>
          <li>
            <Link href="/#contact" className="text-[var(--primary)] hover:underline">
              → contact
            </Link>
          </li>
        </ul>
        <div className="mt-12 text-xs text-[var(--text-secondary)]">
          <Link href="/">[ back to /index ]</Link>
        </div>
      </div>
    </main>
  );
}

import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)] font-mono px-6">
      <div className="max-w-2xl">
        <div className="text-[var(--primary)] mb-2">$ moze --resolve</div>
        <div className="text-red-400">moze: command not found.</div>
        <div className="text-[var(--text-secondary)] mt-1">did you mean...</div>
        <ul className="mt-6 space-y-2">
          <li><Link href="/" className="text-[var(--primary)] hover:underline">→ home</Link></li>
          <li><Link href="/moze-os" className="text-[var(--primary)] hover:underline">→ launch mozeOS</Link></li>
          <li><Link href="/moze-os/about/me" className="text-[var(--primary)] hover:underline">→ about/me</Link></li>
        </ul>
      </div>
    </main>
  );
}

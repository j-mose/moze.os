'use client';
import { stack } from '@/lib/content/stack';

function Pills({ items, accentVar }: { items: readonly string[]; accentVar: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="font-mono text-xs px-3 py-1.5 rounded-full border text-[var(--text)]"
          style={{ borderColor: `color-mix(in oklch, ${accentVar} 35%, transparent)` }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

const DEPTH = [
  ['python', 'production'],
  ['typescript', 'production'],
  ['bash', 'production'],
  ['go', 'comfortable'],
  ['c', 'comfortable'],
  ['c++', 'comfortable'],
  ['rust', 'learning'],
];

const REACH_FOR_DAILY = [
  'tmux',
  'gh',
  'jq',
  'fzf',
  'ripgrep',
  'rsync',
  'systemd',
  'curl',
];

export function Skills() {
  return (
    <article className="relative h-full p-8 md:py-14 md:pl-14 md:pr-16 overflow-y-auto">
      <div className="relative z-10 max-w-none space-y-12">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/skills</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">skills</h2>
        </header>

        <section className="space-y-3 max-w-4xl">
          <div className="font-mono text-xs text-[var(--primary)]">{'// languages'}</div>
          <Pills items={stack.languages} accentVar="var(--primary)" />
          <div className="font-mono text-[10px] text-[var(--text-secondary)] mt-1">¹ {stack.languagesFootnote}</div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// ai-native tooling'}</div>
            <Pills items={stack.aiTools} accentVar="var(--secondary)" />
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// ops & platform'}</div>
            <Pills items={stack.infra} accentVar="var(--accent)" />
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// depth ranking'}</div>
            <dl className="grid grid-cols-[120px_1fr] gap-x-4 gap-y-1 font-mono text-sm">
              {DEPTH.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-[var(--primary)]">{k}</dt>
                  <dd className="text-[var(--text-secondary)]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// reach for daily'}</div>
            <Pills items={REACH_FOR_DAILY} accentVar="var(--primary)" />
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// specialty'}</div>
            <p className="text-base leading-relaxed text-[var(--text)]">
              Automating the messy middle of GPU operations — VM provisioning,
              fleet reconciliation, and the API surface developers actually touch.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

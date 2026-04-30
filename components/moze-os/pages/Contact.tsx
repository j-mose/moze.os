'use client';

const EMAIL = 'john@massedcompute.com';
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

const LINKS = [
  { label: 'email', display: EMAIL, href: GMAIL_COMPOSE },
  { label: 'github', display: 'github', href: 'https://github.com/j-mose' },
  { label: 'linkedin', display: 'linkedin', href: 'https://www.linkedin.com/in/john-mosley-170594330/' },
];

const TOPICS_OF_INTEREST = [
  'GPU cluster automation & orchestration',
  'self-healing infra patterns',
  'developer-experience tooling',
  'observability for inference workloads',
];

const TIMEZONE = 'CST (UTC-6) — typically online 8am to 5pm';

export function Contact() {
  return (
    <article className="relative h-full p-8 md:py-14 md:pl-14 md:pr-16 overflow-y-auto">
      <div className="relative z-10 max-w-none space-y-12">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/contact</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">contact</h2>
        </header>

        <section className="flex gap-6 items-center">
          <div
            className="w-24 h-24 shrink-0 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
            aria-label="Photo placeholder"
          />
          <div className="font-mono flex items-center gap-3">
            <span className="text-[var(--text-secondary)] text-sm">status:</span>
            <span className="inline-flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse"
                aria-hidden
              />
              <span className="text-[var(--text)]">Probably talking to Claude</span>
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// channels'}</div>
            <div className="flex flex-col gap-2">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Contact via ${l.label}`}
                  className="font-mono text-sm text-[var(--primary)] hover:underline"
                >
                  → {l.display}
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="font-mono text-xs text-[var(--primary)]">{'// topics i nerd out about'}</div>
            <ul className="font-mono text-sm space-y-1.5 text-[var(--text)]">
              {TOPICS_OF_INTEREST.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-[var(--primary)]">·</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{`// what i'm open to`}</div>
            <p className="text-base leading-relaxed text-[var(--text)]">
              Sample paragraph — collaboration, contract work, full-time roles,
              interesting problems in GPU infra / devops / automation. Replace
              with what you actually want to say.
            </p>
          </section>
        </div>

        <section className="space-y-2 max-w-4xl">
          <div className="font-mono text-xs text-[var(--primary)]">{'// timezone'}</div>
          <p className="font-mono text-sm text-[var(--text-secondary)]">{TIMEZONE}</p>
        </section>
      </div>
    </article>
  );
}

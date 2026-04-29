'use client';

const LINKS = [
  { label: 'email', href: 'mailto:john@massedcompute.com' },
  { label: 'github', href: 'https://github.com/j-mose' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/john-mosley-170594330/' },
];

export function Contact() {
  return (
    <article className="relative h-full p-8 md:p-14 overflow-y-auto">
      <div className="relative z-10 max-w-2xl space-y-10">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/contact</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight">contact</h2>
        </header>

        <section className="flex gap-6 items-center">
          <div
            className="w-24 h-24 shrink-0 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
            aria-label="Photo placeholder"
          />
          <p className="text-base text-[var(--text)]">Available for the interesting problems.</p>
        </section>

        <section className="space-y-3">
          <div className="font-mono text-xs text-[var(--primary)]">{'// channels'}</div>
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
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{`// what i'm open to`}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Sample paragraph — collaboration, contract work, full-time roles,
            interesting problems in GPU infra / devops / automation. Replace
            with what you actually want to say.
          </p>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// response time'}</div>
          <p className="font-mono text-sm text-[var(--text-secondary)]">
            email: usually within a day · github: when i&apos;m in the codebase
          </p>
        </section>
      </div>
    </article>
  );
}

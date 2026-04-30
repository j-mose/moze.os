'use client';
import { projects } from '@/lib/content/projects';

type Props = { slug: string };

const SAMPLE_METRICS = [
  ['hours saved / mo', '~40'],
  ['incidents prevented', '12+'],
  ['runbook entries deleted', '7'],
  ['avg. response time', '< 30s'],
];

const SAMPLE_LESSONS = [
  'idempotent scripts pay for themselves the first time someone re-runs them by accident',
  'a 5-line health check is worth more than a 500-line dashboard nobody opens',
  'logging the *intent* (not just the action) makes future-you faster',
];

const SAMPLE_TECH_NOTES = [
  ['runtime', 'Node 20 · long-lived daemon'],
  ['storage', 'sqlite for state, postgres for audit'],
  ['observability', 'prometheus + loki + simple alert rules'],
  ['deploy', 'systemd unit, ansible-managed'],
];

export function Project({ slug }: Props) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    return (
      <article className="relative h-full p-8 md:py-14 md:pl-14 md:pr-16">
        <div className="font-mono text-sm text-red-400">cat: {slug}: no such project</div>
      </article>
    );
  }
  return (
    <article className="relative h-full p-8 md:py-14 md:pl-14 md:pr-16 overflow-y-auto">
      <div className="relative z-10 max-w-none space-y-12">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/projects/{p.slug}</div>
          <h2 className="text-2xl md:text-4xl font-medium tracking-tight">{p.title}</h2>
          <div className="font-mono text-sm text-[var(--primary)]">{p.oneLiner}</div>
        </header>

        <section className="space-y-2 max-w-4xl">
          <div className="font-mono text-xs text-[var(--primary)]">{'// what it does'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">{p.story}</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// why it exists'}</div>
            <p className="text-base leading-relaxed text-[var(--text)]">
              Sample paragraph — describe the manual toil this replaced, and what
              scale or pain point made automating it worth the effort.
            </p>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// outcome'}</div>
            <p className="text-base leading-relaxed text-[var(--text)]">
              Sample paragraph — quantified impact if you have one (X hours saved,
              Y incidents prevented, Z runbook entries deleted). Otherwise the
              qualitative story.
            </p>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// stack'}</div>
            <p className="font-mono text-sm text-[var(--text-secondary)]">
              Sample stack — Node · Bash · Proxmox API · Slack webhooks
            </p>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// metrics'}</div>
            <dl className="grid grid-cols-[180px_1fr] gap-x-4 gap-y-1 font-mono text-sm">
              {SAMPLE_METRICS.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-[var(--text-secondary)]">{k}</dt>
                  <dd className="text-[var(--primary)]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// tech notes'}</div>
            <dl className="grid grid-cols-[120px_1fr] gap-x-4 gap-y-1 font-mono text-sm">
              {SAMPLE_TECH_NOTES.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-[var(--primary)]">{k}</dt>
                  <dd className="text-[var(--text-secondary)]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-2">
            <div className="font-mono text-xs text-[var(--primary)]">{'// lessons learned'}</div>
            <ul className="font-mono text-sm space-y-1.5 text-[var(--text)]">
              {SAMPLE_LESSONS.map((l) => (
                <li key={l} className="flex gap-2">
                  <span className="text-[var(--primary)]">·</span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="space-y-2 max-w-4xl">
          <div className="font-mono text-xs text-[var(--primary)]">{'// links'}</div>
          <ul className="font-mono text-sm space-y-1 text-[var(--primary)]">
            <li>→ source: github.com/sample/repo</li>
            <li>→ writeup: sample blog post or docs link</li>
            <li>→ demo: optional video or screenshot</li>
          </ul>
        </section>
      </div>
    </article>
  );
}

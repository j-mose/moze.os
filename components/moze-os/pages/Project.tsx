'use client';
import { projects } from '@/lib/content/projects';

type Props = { slug: string };

export function Project({ slug }: Props) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    return (
      <article className="relative h-full p-8 md:p-14">
        <div className="font-mono text-sm text-red-400">cat: {slug}: no such project</div>
      </article>
    );
  }
  return (
    <article className="relative h-full p-8 md:p-14 overflow-y-auto">
      <div className="relative z-10 max-w-2xl space-y-10">
        <header className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">~/projects/{p.slug}</div>
          <h2 className="text-2xl md:text-4xl font-medium tracking-tight">{p.title}</h2>
          <div className="font-mono text-sm text-[var(--primary)]">{p.oneLiner}</div>
        </header>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// what it does'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">{p.story}</p>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// why it exists'}</div>
          <p className="text-base leading-relaxed text-[var(--text)]">
            Sample paragraph — describe the manual toil this replaced, and what
            scale or pain point made automating it worth the effort.
          </p>
        </section>

        <section className="space-y-2">
          <div className="font-mono text-xs text-[var(--primary)]">{'// stack'}</div>
          <p className="font-mono text-sm text-[var(--text-secondary)]">
            Sample stack — Node · Bash · Proxmox API · Slack webhooks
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
      </div>
    </article>
  );
}

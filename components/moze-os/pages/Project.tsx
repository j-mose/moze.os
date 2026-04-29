'use client';
import { projects } from '@/lib/content/projects';
import { PointCloud } from '@/components/effects/PointCloud';

type Props = { slug: string };

export function Project({ slug }: Props) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    return (
      <article className="relative h-full p-8 md:p-12">
        <div className="font-mono text-sm text-red-400">cat: {slug}: no such project</div>
      </article>
    );
  }
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="cluster" />
      <div className="relative z-10 max-w-prose space-y-4">
        <div className="font-mono text-xs text-[var(--primary)]">~/projects/{p.slug}</div>
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight">{p.title}</h2>
        <div className="font-mono text-sm text-[var(--primary)]">{p.oneLiner}</div>
        <p className="text-base leading-relaxed text-[var(--text)]">{p.story}</p>
      </div>
    </article>
  );
}

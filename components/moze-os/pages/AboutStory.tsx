'use client';
import { about } from '@/lib/content/about';
import { PointCloud } from '@/components/effects/PointCloud';

export function AboutStory() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="horizontal-drift" />
      <div className="relative z-10 max-w-prose space-y-6">
        <div className="font-mono text-xs text-[var(--primary)]">~/about/story</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">story</h2>
        <p className="text-base md:text-lg leading-relaxed text-[var(--text)]">{about.paragraph}</p>
        <blockquote className="border-l-2 border-[var(--primary)] pl-4 font-mono text-sm text-[var(--text-secondary)] italic">
          {about.philosophy}
        </blockquote>
        <ul className="font-mono text-sm text-[var(--text-secondary)] space-y-1">
          <li>2023 · HopeNet · Database admin & on-site tech support (intern)</li>
          <li>2024 · GE Healthcare · Data analyst (intern)</li>
          <li>2025 · Massed Compute · DevOps engineer</li>
        </ul>
      </div>
    </article>
  );
}

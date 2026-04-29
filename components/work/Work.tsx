'use client';
import dynamic from 'next/dynamic';
import { CaseStudyCard } from './CaseStudyCard';
import { SelfHealingPlayground } from './SelfHealingPlayground';
import { projects } from '@/lib/content/projects';
import { SelfHealingMotifFallback } from './motifs/SelfHealingMotif';
import { AlertPulseMotifFallback } from './motifs/AlertPulseMotif';
import { ReconcileMotifFallback } from './motifs/ReconcileMotif';

const SelfHealingMotif = dynamic(
  () => import('./motifs/SelfHealingMotif').then((m) => m.SelfHealingMotif),
  { ssr: false, loading: () => <SelfHealingMotifFallback /> },
);
const AlertPulseMotif = dynamic(
  () => import('./motifs/AlertPulseMotif').then((m) => m.AlertPulseMotif),
  { ssr: false, loading: () => <AlertPulseMotifFallback /> },
);
const ReconcileMotif = dynamic(
  () => import('./motifs/ReconcileMotif').then((m) => m.ReconcileMotif),
  { ssr: false, loading: () => <ReconcileMotifFallback /> },
);

const motifFor = {
  'self-healing': <SelfHealingMotif />,
  'alert-pulse': <AlertPulseMotif />,
  reconcile: <ReconcileMotif />,
} as const;

export function Work() {
  return (
    <section
      id="work"
      className="relative w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24"
    >
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 03 / Work ]
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs text-[var(--primary)] mb-4">$ moze --work</div>
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.05] mb-12">
          Three case studies.
        </h2>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {projects.map((p) => (
            <CaseStudyCard
              key={p.slug}
              title={p.title}
              oneLiner={p.oneLiner}
              story={p.story}
              motif={motifFor[p.motif]}
            >
              {p.playground && <SelfHealingPlayground config={p.playground} />}
            </CaseStudyCard>
          ))}
        </div>
      </div>
    </section>
  );
}

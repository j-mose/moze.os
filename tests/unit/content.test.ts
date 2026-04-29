import { describe, it, expect } from 'vitest';
import { about } from '@/lib/content/about';
import { projects } from '@/lib/content/projects';
import { stack } from '@/lib/content/stack';
import { now } from '@/lib/content/now';

describe('content modules', () => {
  it('about has paragraph and timeline', () => {
    expect(about.paragraph.length).toBeGreaterThan(50);
    expect(about.timeline).toHaveLength(3);
    expect(about.timeline[0]).toHaveProperty('year');
    expect(about.timeline[0]).toHaveProperty('org');
    expect(about.timeline[0]).toHaveProperty('role');
  });

  it('projects has three with required shape', () => {
    expect(projects).toHaveLength(3);
    for (const p of projects) {
      expect(p.slug).toMatch(/^[a-z-]+$/);
      expect(p.title).toBeTruthy();
      expect(p.oneLiner).toBeTruthy();
      expect(p.story.length).toBeGreaterThan(50);
      expect(['self-healing', 'alert-pulse', 'reconcile']).toContain(p.motif);
    }
  });

  it('self-healing project has playground config', () => {
    const sh = projects.find((p) => p.motif === 'self-healing')!;
    expect(sh.playground).toBeDefined();
    expect(sh.playground!.steps.length).toBeGreaterThan(2);
  });

  it('stack has languages, ai-tools, infra', () => {
    expect(stack.languages.length).toBeGreaterThan(3);
    expect(stack.aiTools).toContain('Cursor');
    expect(stack.aiTools).toContain('Claude Code');
    expect(stack.infra).toContain('Proxmox');
  });

  it('now has a list', () => {
    expect(Array.isArray(now.items)).toBe(true);
    expect(now.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

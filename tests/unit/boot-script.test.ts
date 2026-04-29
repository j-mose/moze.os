import { describe, it, expect } from 'vitest';
import { bootScript, totalBootDurationMs } from '@/components/boot/boot-script';

describe('boot-script', () => {
  it('has 9 lines plus final headline', () => {
    expect(bootScript.lines).toHaveLength(9);
    expect(bootScript.headline).toContain('DevOps engineer at Massed Compute');
  });

  it('uses three speed bands', () => {
    const speeds = new Set(bootScript.lines.map((l) => l.speed));
    expect(speeds.size).toBe(3);
    expect(speeds).toContain('fast');
    expect(speeds).toContain('medium');
    expect(speeds).toContain('realistic');
  });

  it('has expected pauses', () => {
    expect(bootScript.pauses).toMatchObject({ afterFast: 800, afterMedium: 400, beforeHeadline: 600 });
  });

  it('totalBootDurationMs is bounded', () => {
    const ms = totalBootDurationMs();
    expect(ms).toBeGreaterThan(2000);
    expect(ms).toBeLessThan(17000);
  });
});

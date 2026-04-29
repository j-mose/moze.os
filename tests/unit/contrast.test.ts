import { describe, it, expect } from 'vitest';
import { contrastRatio } from '@/lib/contrast';

describe('contrastRatio', () => {
  it('returns ~21 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 0);
  });
  it('asserts NVIDIA primary on bg meets AA large-text', () => {
    expect(contrastRatio('#76b900', '#0a0a0a')).toBeGreaterThan(3);
  });
  it('asserts text on bg meets AA body in all themes', () => {
    expect(contrastRatio('#fafafa', '#0a0a0a')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#fafafa', '#0a0a0f')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#fafafa', '#050510')).toBeGreaterThanOrEqual(4.5);
  });
});

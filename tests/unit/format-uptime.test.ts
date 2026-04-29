import { describe, it, expect } from 'vitest';
import { formatUptime } from '@/lib/format-uptime';

describe('formatUptime', () => {
  it('handles zero seconds', () => {
    expect(formatUptime(0)).toBe('0d 0h 0m 0s');
  });
  it('handles 1 minute 23 seconds', () => {
    expect(formatUptime(83 * 1000)).toBe('0d 0h 1m 23s');
  });
  it('handles full days', () => {
    expect(formatUptime((1 * 86400 + 2 * 3600 + 3 * 60 + 4) * 1000)).toBe('1d 2h 3m 4s');
  });
});

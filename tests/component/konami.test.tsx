import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { KonamiListener } from '@/components/easter-egg/KonamiListener';

const SEQ = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

describe('KonamiListener', () => {
  it('fires onMatch on full sequence', () => {
    const onMatch = vi.fn();
    render(<KonamiListener onMatch={onMatch} />);
    SEQ.forEach((k) => fireEvent.keyDown(window, { key: k }));
    expect(onMatch).toHaveBeenCalledTimes(1);
  });
  it('does not fire on partial', () => {
    const onMatch = vi.fn();
    render(<KonamiListener onMatch={onMatch} />);
    SEQ.slice(0, 5).forEach((k) => fireEvent.keyDown(window, { key: k }));
    expect(onMatch).not.toHaveBeenCalled();
  });
});

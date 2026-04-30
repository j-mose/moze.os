import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MozeLogo } from '@/components/moze-os/MozeLogo';

describe('MozeLogo', () => {
  it('renders mozeOS text in bright state', () => {
    render(<MozeLogo state="bright" />);
    expect(screen.getByText('mozeOS')).toBeInTheDocument();
  });

  it('renders mozeOS text in dim state and is aria-hidden', () => {
    const { container } = render(<MozeLogo state="dim" />);
    expect(screen.getByText('mozeOS')).toBeInTheDocument();
    const wrapper = container.querySelector('[aria-hidden="true"]');
    expect(wrapper).not.toBeNull();
  });
});

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Contact } from '@/components/moze-os/pages/Contact';

describe('Contact (moze-os)', () => {
  it('renders three contact links', () => {
    render(<Contact />);
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute(
      'href',
      'https://mail.google.com/mail/?view=cm&fs=1&to=john%40massedcompute.com',
    );
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/j-mose');
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/john-mosley-170594330/');
  });
});

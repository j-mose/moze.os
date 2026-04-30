import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FileBrowser } from '@/components/moze-os/FileBrowser';

const ENTRIES = [
  { name: 'about', kind: 'dir' as const },
  { name: 'projects', kind: 'dir' as const },
  { name: 'skills', kind: 'file' as const },
  { name: 'contact', kind: 'file' as const },
];

describe('FileBrowser', () => {
  it('renders all entries', () => {
    render(<FileBrowser entries={ENTRIES} highlightedFileIndex={null} onOpen={() => {}} />);
    expect(screen.getByText('about/')).toBeInTheDocument();
    expect(screen.getByText('skills')).toBeInTheDocument();
  });

  it('highlights only the file at the given file index', () => {
    // file index 0 = first FILE in entries (skills); index 1 = contact
    const { container } = render(<FileBrowser entries={ENTRIES} highlightedFileIndex={1} onOpen={() => {}} />);
    const highlighted = container.querySelector('[data-highlighted="true"]');
    expect(highlighted?.textContent).toBe('contact');
  });

  it('calls onOpen for the file at the given index', () => {
    const onOpen = vi.fn();
    render(<FileBrowser entries={ENTRIES} highlightedFileIndex={0} onOpen={onOpen} />);
    // Simulating Enter is the parent's responsibility; here we test that data-name matches
    const highlighted = document.querySelector('[data-highlighted="true"]') as HTMLElement;
    highlighted?.click();
    expect(onOpen).toHaveBeenCalledWith('skills');
  });
});

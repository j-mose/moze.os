'use client';

type Entry = { name: string; kind: 'file' | 'dir' };

type Props = {
  entries: Entry[];
  highlightedFileIndex: number | null;
  onOpen: (name: string) => void;
};

export function FileBrowser({ entries, highlightedFileIndex, onOpen }: Props) {
  let fileSeen = -1;
  return (
    <ul className="font-mono text-sm" role="listbox" aria-label="directory listing">
      {entries.map((e) => {
        const isFile = e.kind === 'file';
        if (isFile) fileSeen += 1;
        const highlighted = isFile && fileSeen === highlightedFileIndex;
        return (
          <li
            key={e.name}
            data-name={e.name}
            data-highlighted={highlighted ? 'true' : undefined}
            role="option"
            aria-selected={highlighted}
            onClick={() => isFile && onOpen(e.name)}
            className={
              highlighted
                ? 'bg-[var(--primary)] text-[var(--bg)] px-1 cursor-pointer'
                : isFile
                  ? 'text-[var(--text)] hover:text-[var(--primary)] cursor-pointer'
                  : 'text-[var(--text-secondary)]'
            }
          >
            {isFile ? e.name : e.name + '/'}
          </li>
        );
      })}
    </ul>
  );
}

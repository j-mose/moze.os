'use client';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/lib/theme-provider';
import { runCommand, type CommandResult } from './commands';

type Entry = { input: string; result: CommandResult };

export function TerminalOverlay() {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  const { setTheme } = useTheme();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === '~' && !open) {
        setOpen(true);
        e.preventDefault();
      }
      if (e.key === 'Escape' && open) setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (open) ref.current?.focus();
  }, [open]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const result = runCommand(input, {
      setTheme,
      clear: () => setEntries([]),
      close: () => setOpen(false),
    });
    setEntries((prev) => [...prev, { input, result }]);
    setInput('');
  }

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-label="MozeOS terminal"
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl bg-[var(--bg)] border border-[var(--border)] rounded-md font-mono text-sm">
        <div className="px-4 py-2 border-b border-[var(--border)] flex justify-between text-xs">
          <span className="text-[var(--primary)]">MozeOS shell</span>
          <button
            onClick={() => setOpen(false)}
            aria-label="close terminal"
            className="text-[var(--text-secondary)]"
          >
            [×]
          </button>
        </div>
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
          <div className="text-[var(--text-secondary)]">
            type `help` for commands. esc or `exit` to close.
          </div>
          {entries.map((e, i) => (
            <div key={i}>
              <div>
                <span className="text-[var(--primary)]">$</span> {e.input}
              </div>
              <pre
                className={`whitespace-pre-wrap ${
                  e.result.isError ? 'text-red-400' : 'text-[var(--text)]'
                }`}
              >
                {e.result.output}
              </pre>
            </div>
          ))}
          <form onSubmit={submit} className="flex items-center gap-2">
            <span className="text-[var(--primary)]">$</span>
            <input
              ref={ref}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              role="textbox"
              aria-label="terminal command input"
              className="bg-transparent flex-1 outline-none text-[var(--text)]"
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        </div>
      </div>
    </div>
  );
}

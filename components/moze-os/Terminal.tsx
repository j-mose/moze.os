'use client';
import { useEffect, useRef, useState } from 'react';
import { runCommand, formatPrompt } from '@/lib/moze-os/commands';
import { listDir, getNode } from '@/lib/moze-os/filesystem';
import { FileBrowser } from './FileBrowser';
import { useTheme } from '@/lib/theme-provider';

type Props = {
  cwd: string;
  setCwd: (path: string) => void;
  openFile: (path: string) => void;
  openFilePath: string | null;
  closeFile: () => void;
  shutdown: () => void;
  restart: () => void;
};

type ScrollItem =
  | { kind: 'echo'; prompt: string; input: string }
  | { kind: 'lines'; lines: string[] }
  | { kind: 'ls'; cwd: string; entries: { name: string; kind: 'file' | 'dir' }[] };

const HISTORY_KEY = 'moze-history';
const HISTORY_MAX = 50;

const PHANTOM_COMMANDS = [
  'ls',
  'whoami',
  'apt list',
  'ps',
  'ping moze',
  'cat skills',
  'cd projects',
  'tree',
  'help',
];
const TYPE_MS = 80;
const BACKSPACE_MS = 40;
const HOLD_MS = 2500;

type PhantomMode = 'typing' | 'holding' | 'deleting';

export function Terminal({ cwd, setCwd, openFile, openFilePath, closeFile, shutdown, restart }: Props) {
  const [input, setInput] = useState('');
  const [scroll, setScroll] = useState<ScrollItem[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number | null>(null);
  const [highlightFileIdx, setHighlightFileIdx] = useState<number | null>(null);
  const [activeLs, setActiveLs] = useState<{ cwd: string; entries: { name: string; kind: 'file' | 'dir' }[] } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();
  const [phantomIdx, setPhantomIdx] = useState(0);
  const [phantomText, setPhantomText] = useState('');
  const [phantomMode, setPhantomMode] = useState<PhantomMode>('typing');

  useEffect(() => {
    if (input !== '') {
      setPhantomText('');
      setPhantomMode('typing');
      return;
    }
    let cancelled = false;
    const target = PHANTOM_COMMANDS[phantomIdx];
    if (phantomMode === 'typing') {
      if (phantomText.length < target.length) {
        const t = setTimeout(() => {
          if (!cancelled) setPhantomText(target.slice(0, phantomText.length + 1));
        }, TYPE_MS);
        return () => { cancelled = true; clearTimeout(t); };
      }
      const t = setTimeout(() => { if (!cancelled) setPhantomMode('holding'); }, 0);
      return () => { cancelled = true; clearTimeout(t); };
    }
    if (phantomMode === 'holding') {
      const t = setTimeout(() => { if (!cancelled) setPhantomMode('deleting'); }, HOLD_MS);
      return () => { cancelled = true; clearTimeout(t); };
    }
    // deleting
    if (phantomText.length > 0) {
      const t = setTimeout(() => {
        if (!cancelled) setPhantomText(phantomText.slice(0, -1));
      }, BACKSPACE_MS);
      return () => { cancelled = true; clearTimeout(t); };
    }
    const t = setTimeout(() => {
      if (cancelled) return;
      setPhantomIdx((i) => (i + 1) % PHANTOM_COMMANDS.length);
      setPhantomMode('typing');
    }, 200);
    return () => { cancelled = true; clearTimeout(t); };
  }, [input, phantomIdx, phantomMode, phantomText]);

  // Load persisted history
  useEffect(() => {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed.slice(-HISTORY_MAX));
      } catch {}
    }
    inputRef.current?.focus();
  }, []);

  // Auto-scroll
  useEffect(() => {
    scrollRef.current?.scrollTo?.({ top: scrollRef.current.scrollHeight });
  }, [scroll]);

  // When cwd changes externally (e.g. router URL change), run an implicit ls
  useEffect(() => {
    const node = getNode(cwd);
    if (node?.kind === 'dir') {
      const entries = listDir(cwd);
      setActiveLs({ cwd, entries });
      setHighlightFileIdx(entries.some((e) => e.kind === 'file') ? 0 : null);
    } else {
      setActiveLs(null);
      setHighlightFileIdx(null);
    }
  }, [cwd]);

  function persistHistory(next: string[]) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next.slice(-HISTORY_MAX)));
  }

  function exec(raw: string) {
    const trimmed = raw.trim();
    const echo: ScrollItem = { kind: 'echo', prompt: formatPrompt(cwd), input: raw };
    if (!trimmed) {
      setScroll((s) => [...s, echo]);
      return;
    }
    // Special-case clear: wipe scroll WITHOUT echoing the clear command itself,
    // and also close any open file panel so 'clear' returns to a true blank slate.
    if (trimmed === 'clear') {
      setScroll([]);
      closeFile();
      const nextHist = [...history, raw];
      setHistory(nextHist);
      persistHistory(nextHist);
      setHistoryIdx(null);
      setInput('');
      return;
    }
    const result = runCommand(raw, {
      cwd,
      setCwd,
      openFile,
      closeFile,
      setTheme,
      getTheme: () => theme,
      clear: () => setScroll([]),
      shutdown,
      restart,
    });
    const items: ScrollItem[] = [echo];
    if (result.directoryListing) {
      items.push({ kind: 'ls', cwd, entries: result.directoryListing });
      setActiveLs({ cwd, entries: result.directoryListing });
      setHighlightFileIdx(result.directoryListing.some((e) => e.kind === 'file') ? 0 : null);
    } else if (result.lines.length) {
      items.push({ kind: 'lines', lines: result.lines });
    }
    setScroll((s) => [...s, ...items]);
    const nextHist = [...history, raw];
    setHistory(nextHist);
    persistHistory(nextHist);
    setHistoryIdx(null);
    setInput('');
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      if (input.trim() === '' && highlightFileIdx !== null && activeLs) {
        const files = activeLs.entries.filter((x) => x.kind === 'file');
        const target = files[highlightFileIdx];
        if (target) {
          exec(`cat ${target.name}`);
          return;
        }
      }
      e.preventDefault();
      exec(input);
      return;
    }
    if (e.key === 'ArrowUp') {
      if (input.trim() !== '') {
        // history nav
        e.preventDefault();
        if (!history.length) return;
        const idx = historyIdx === null ? history.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(idx);
        setInput(history[idx]);
        return;
      }
      // file selection
      if (activeLs && highlightFileIdx !== null) {
        e.preventDefault();
        const files = activeLs.entries.filter((x) => x.kind === 'file');
        setHighlightFileIdx((highlightFileIdx - 1 + files.length) % files.length);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      if (input.trim() !== '') {
        e.preventDefault();
        if (historyIdx === null) return;
        const idx = historyIdx + 1;
        if (idx >= history.length) {
          setHistoryIdx(null);
          setInput('');
        } else {
          setHistoryIdx(idx);
          setInput(history[idx]);
        }
        return;
      }
      if (activeLs && highlightFileIdx !== null) {
        e.preventDefault();
        const files = activeLs.entries.filter((x) => x.kind === 'file');
        setHighlightFileIdx((highlightFileIdx + 1) % files.length);
      }
      return;
    }
    if (e.key === 'Escape') {
      // Esc cascades: if you're typing, just clear the input.
      // Otherwise, if a file panel is open, close it.
      // Otherwise, drop the file-row highlight.
      if (input !== '') {
        setInput('');
        return;
      }
      if (openFilePath) {
        closeFile();
        return;
      }
      setHighlightFileIdx(null);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(/\s+/);
      const last = parts[parts.length - 1] ?? '';
      const entries = listDir(cwd).map((x) => x.name);
      const matches = entries.filter((n) => n.startsWith(last));
      if (matches.length === 1) {
        const isDirEntry = listDir(cwd).find((e) => e.name === matches[0])?.kind === 'dir';
        parts[parts.length - 1] = matches[0] + (isDirEntry ? '/' : '');
        setInput(parts.join(' '));
      } else if (matches.length > 1) {
        setScroll((s) => [...s, { kind: 'lines', lines: [matches.join('  ')] }]);
      }
      return;
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="font-mono text-sm text-[var(--text)] h-full overflow-hidden flex flex-col"
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-4 flex flex-col">
        {(() => {
          // Only the most recent ls block gets the arrow-key highlight; older ls
          // blocks in the scrollback freeze without one.
          let lastLsIdx = -1;
          for (let i = scroll.length - 1; i >= 0; i--) {
            if (scroll[i].kind === 'ls') { lastLsIdx = i; break; }
          }
          return scroll.map((item, i) => {
            if (item.kind === 'echo') {
              return (
                <div key={i} className="flex gap-2">
                  <span className="text-[var(--primary)] whitespace-pre">{item.prompt}</span>
                  <span>{item.input}</span>
                </div>
              );
            }
            if (item.kind === 'lines') {
              return item.lines.map((l, j) => (
                <div key={`${i}-${j}`} className="whitespace-pre-wrap text-[var(--text-secondary)]">{l}</div>
              ));
            }
            return (
              <FileBrowser
                key={i}
                entries={item.entries}
                highlightedFileIndex={i === lastLsIdx ? highlightFileIdx : null}
                onOpen={(name) => exec(`cat ${name}`)}
              />
            );
          });
        })()}
        <form
          onSubmit={(e) => { e.preventDefault(); exec(input); }}
          className="flex items-center gap-2"
        >
          <span className="text-[var(--primary)] whitespace-pre">{formatPrompt(cwd)}</span>
          <input
            ref={inputRef}
            role="textbox"
            aria-label="terminal input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={input === '' ? phantomText : ''}
            className="bg-transparent flex-1 outline-none text-[var(--text)] placeholder:text-[var(--text-secondary)]/50 placeholder:italic"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}

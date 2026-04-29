'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BootSequence } from './BootSequence';
import { MozeLogo } from './MozeLogo';
import { Terminal } from './Terminal';
import { FilePage } from './FilePage';
import { StatusBar } from './StatusBar';
import { fsPathToUrlPath } from '@/lib/moze-os/prompt';
import { BLACK_SCREEN_MS } from '@/lib/moze-os/boot-script';

type Phase = 'boot' | 'black' | 'logo' | 'terminal';
type Props = {
  initialFsPath: string;
  initialOpenFile: string | null;
};

const SESSION_KEY = 'moze-booted';

export function MozeOS({ initialFsPath, initialOpenFile }: Props) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('boot');
  const [cwd, setCwd] = useState(initialFsPath);
  const [openFile, setOpenFile] = useState<string | null>(initialOpenFile);

  // On mount: skip boot if already booted this session
  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === '1') {
      setPhase('terminal');
    }
  }, []);

  // Phase advancing
  useEffect(() => {
    if (phase !== 'black') return;
    const t = setTimeout(() => setPhase('logo'), BLACK_SCREEN_MS);
    return () => clearTimeout(t);
  }, [phase]);

  // Session flag set when terminal mounts
  useEffect(() => {
    if (phase === 'terminal' && typeof window !== 'undefined') {
      sessionStorage.setItem(SESSION_KEY, '1');
    }
  }, [phase]);

  // Sync cwd with URL
  const updateCwd = useCallback(
    (path: string) => {
      setCwd(path);
      router.push(fsPathToUrlPath(path));
    },
    [router],
  );

  const updateOpenFile = useCallback(
    (path: string) => {
      setOpenFile(path);
      // also update URL to the file
      router.push(fsPathToUrlPath(path));
    },
    [router],
  );

  const handleShutdown = useCallback(() => {
    setTimeout(() => router.push('/'), 600);
  }, [router]);

  const handleRestart = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.reload();
  }, []);

  if (phase === 'boot') {
    return <BootSequence onComplete={() => setPhase('black')} />;
  }
  if (phase === 'black') {
    return <div className="fixed inset-0 z-[60] bg-[var(--bg)]" />;
  }
  if (phase === 'logo') {
    return <MozeLogo onComplete={() => setPhase('terminal')} />;
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-[var(--bg)]">
      <div className="flex-1 grid grid-cols-[3fr_2fr] overflow-hidden">
        <div className="px-6 py-6 overflow-hidden">
          <Terminal
            cwd={cwd}
            setCwd={updateCwd}
            openFile={updateOpenFile}
            closeFile={() => setOpenFile(null)}
            shutdown={handleShutdown}
            restart={handleRestart}
          />
        </div>
        <div className="relative overflow-hidden">
          <FilePage path={openFile} />
        </div>
      </div>
      <StatusBar />
    </div>
  );
}

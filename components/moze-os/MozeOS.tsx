'use client';
import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { BootSequence } from './BootSequence';
import { MozeLogo } from './MozeLogo';
import { Terminal } from './Terminal';
import { FilePage } from './FilePage';
import { StatusBar } from './StatusBar';
import { fsPathToUrlPath } from '@/lib/moze-os/prompt';
import { BLACK_SCREEN_MS, LOGO_FADE_MS, LOGO_HOLD_MS } from '@/lib/moze-os/boot-script';
import { PointCloud, type PointCloudVariant } from '@/components/effects/PointCloud';

function variantFor(_openFile: string | null, _cwd: string): PointCloudVariant {
  // For now every page uses the same 'stars in space' field.
  // Sphere/horizontal-drift/cluster/mirror/pulse variants remain in
  // PointCloud.tsx for future per-page differentiation.
  return 'scattered';
}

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

  // After the logo's bright reveal, hand off to the terminal phase.
  // The logo itself stays mounted; only its `state` prop changes.
  useEffect(() => {
    if (phase !== 'logo') return;
    const t = setTimeout(() => setPhase('terminal'), LOGO_FADE_MS + LOGO_HOLD_MS);
    return () => clearTimeout(t);
  }, [phase]);

  // Session flag set when terminal mounts
  useEffect(() => {
    if (phase === 'terminal' && typeof window !== 'undefined') {
      sessionStorage.setItem(SESSION_KEY, '1');
    }
  }, [phase]);

  // Local cwd updates don't change the URL — only file-open does.
  // Syncing the URL on every cd would re-render the catch-all route and
  // reset the terminal's scroll state, which feels broken.
  const updateCwd = useCallback((path: string) => {
    setCwd(path);
  }, []);

  // Opening a file updates state, snaps cwd to the file's parent dir, and
  // updates the URL bar via history.replaceState (NOT router.replace, which
  // would remount the catch-all route's Suspense boundary and wipe scroll).
  const updateOpenFile = useCallback((path: string) => {
    setOpenFile(path);
    const parent = path.split('/').slice(0, -1).join('/');
    setCwd(parent);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', fsPathToUrlPath(path));
    }
  }, []);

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

  // From 'logo' onward we render the same shell — the logo persists across
  // the boundary so it can fade from bright reveal to dim background glow
  // without unmounting.
  const showShell = phase === 'terminal';

  return (
    <div className="h-screen w-screen flex flex-col bg-[var(--bg)] relative overflow-hidden">
      <MozeLogo state={showShell ? 'dim' : 'bright'} />
      {showShell && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.4, ease: 'easeOut', delay: 0.3 }}
            className="fixed inset-0 z-[2] pointer-events-none"
            aria-hidden
          >
            <PointCloud
              variant={variantFor(openFile, cwd)}
              pulseKey={openFile ?? '__none__'}
              className="!fixed inset-0"
            />
          </motion.div>
          <div className="flex-1 grid grid-cols-[3fr_5fr] overflow-hidden relative z-10">
            <div className="px-6 py-6 overflow-hidden">
              <Terminal
                cwd={cwd}
                setCwd={updateCwd}
                openFile={updateOpenFile}
                openFilePath={openFile}
                closeFile={() => setOpenFile(null)}
                shutdown={handleShutdown}
                restart={handleRestart}
              />
            </div>
            <div className="relative overflow-hidden">
              <FilePage path={openFile} onClose={() => setOpenFile(null)} />
            </div>
          </div>
          <StatusBar />
        </>
      )}
    </div>
  );
}

'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Hero } from '@/components/hero/Hero';
import { LaunchTransition } from '@/components/hero/LaunchTransition';

export default function Home() {
  const router = useRouter();
  const [launching, setLaunching] = useState(false);

  function handleLaunch() {
    if (launching) return;
    // A fresh launch from the hero should always show the boot sequence,
    // even if the user has visited mozeOS earlier in this tab session.
    if (typeof window !== 'undefined') sessionStorage.removeItem('moze-booted');
    setLaunching(true);
  }

  function handleTransitionComplete() {
    router.push('/moze-os');
  }

  return (
    <main>
      <Hero launching={launching} onLaunch={handleLaunch} />
      {launching && <LaunchTransition onComplete={handleTransitionComplete} />}
    </main>
  );
}

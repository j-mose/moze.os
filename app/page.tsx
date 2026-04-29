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

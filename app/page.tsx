'use client';
import { useState } from 'react';
import { BootSequence } from '@/components/boot/BootSequence';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { Work } from '@/components/work/Work';
import { Stack } from '@/components/stack/Stack';
import { Contact } from '@/components/contact/Contact';
import { KonamiListener } from '@/components/easter-egg/KonamiListener';

export default function Home() {
  const [booted, setBooted] = useState(false);
  return (
    <main>
      {!booted && <BootSequence onComplete={() => setBooted(true)} />}
      <Hero />
      <About />
      <Work />
      <Stack />
      <Contact />
      <KonamiListener onMatch={() => alert('// MozeOS · root access denied · nice try')} />
    </main>
  );
}

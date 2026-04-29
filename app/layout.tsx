import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme-provider';
import { LenisProvider } from '@/lib/lenis-provider';
import { SoundProvider } from '@/lib/sound-provider';
import { ThemeSwitcher } from '@/components/chrome/ThemeSwitcher';
import { SoundToggle } from '@/components/chrome/SoundToggle';
import { Nav } from '@/components/chrome/Nav';
import { TerminalOverlay } from '@/components/easter-egg/TerminalOverlay';
import { UptimeFooter } from '@/components/chrome/UptimeFooter';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://moze.dev'),
  title: 'moze.dev — DevOps engineer at Massed Compute',
  description: 'Building self-healing automation for GPU cloud infrastructure.',
  openGraph: {
    title: 'moze.dev',
    description:
      'DevOps engineer at Massed Compute. Building self-healing automation for GPU cloud infrastructure.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="nvidia" className={`${geist.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#identity"
          className="sr-only focus:not-sr-only fixed top-2 left-2 z-50 bg-[var(--bg-elevated)] px-3 py-1 text-xs"
        >
          skip to content
        </a>
        <ThemeProvider>
          <SoundProvider>
            <LenisProvider>
              <Nav />
              <ThemeSwitcher />
              <SoundToggle />
              {children}
              <UptimeFooter />
              <TerminalOverlay />
            </LenisProvider>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

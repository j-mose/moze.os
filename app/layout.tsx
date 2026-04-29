import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme-provider';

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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

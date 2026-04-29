import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/about/About';
import { ThemeSwitcher } from '@/components/chrome/ThemeSwitcher';

export default function Home() {
  return (
    <main>
      <div className="fixed top-6 left-6 z-50">
        <ThemeSwitcher />
      </div>
      <Hero />
      <About />
    </main>
  );
}

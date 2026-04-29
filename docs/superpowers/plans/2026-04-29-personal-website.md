# moze.dev Personal Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build moze.dev — a polished, animation-rich personal website for John Mosley (DevOps engineer at Massed Compute) featuring a MozeOS boot sequence, three case studies with 3D motifs, an interactive self-healing demo, easter-egg terminal, and three switchable themes.

**Architecture:** Next.js 15 App Router with React 19 + TypeScript. Theme tokens via CSS custom properties; content as static TypeScript modules (no CMS). Each visual section is a self-contained component composed in `app/page.tsx`. 3D components are R3F canvases lazy-loaded with `next/dynamic({ ssr: false })` + static fallbacks. Animation orchestrated by Motion (component-level) and GSAP+ScrollTrigger (scroll-driven). Smooth scroll via Lenis.

**Tech Stack:** Next.js 15 · React 19 · TypeScript 5.6 · Tailwind CSS v4 · Three.js · @react-three/fiber · @react-three/drei · motion · gsap · lenis · howler · vitest · @testing-library/react · @playwright/test · @axe-core/playwright · @lhci/cli

**Spec:** `docs/superpowers/specs/2026-04-29-personal-website-design.md`

---

## Closed-Loop Build Pattern

Every visual section task follows this pattern. Where you see "🎨 closed-loop visual verification," execute these steps:

1. Start dev server: `npm run dev` (background)
2. Use Playwright MCP: `mcp__playwright__browser_navigate` to `http://localhost:3000<anchor>`
3. `mcp__playwright__browser_resize` to `1440x900`, then `mcp__playwright__browser_take_screenshot` (PNG)
4. `mcp__playwright__browser_resize` to `390x844`, take a second screenshot
5. Cycle theme via the switcher (`mcp__playwright__browser_click`) and re-screenshot at desktop only for each of the three themes
6. Read each screenshot — evaluate against the spec for spacing, hierarchy, motion timing, color, content fidelity
7. If anything looks off, iterate the code and repeat steps 3–6 until the section reads as polished
8. Run `Skill` tool with `simplify` to clean up
9. Run `Skill` tool with `code-review` (if available) on the section's files
10. Run all tests + type-check + lint (per task spec); only mark step done when green

---

## File Structure (locked in this plan)

```
moze-dev/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── now/
│   │   └── page.tsx
│   └── not-found.tsx
├── components/
│   ├── boot/
│   │   ├── BootSequence.tsx
│   │   └── boot-script.ts
│   ├── hero/
│   │   ├── Hero.tsx
│   │   ├── ParticleNetwork.tsx
│   │   └── GPUModel.tsx
│   ├── about/
│   │   ├── About.tsx
│   │   └── Timeline3D.tsx
│   ├── work/
│   │   ├── Work.tsx
│   │   ├── CaseStudyCard.tsx
│   │   ├── SelfHealingPlayground.tsx
│   │   └── motifs/
│   │       ├── SelfHealingMotif.tsx
│   │       ├── AlertPulseMotif.tsx
│   │       └── ReconcileMotif.tsx
│   ├── stack/
│   │   ├── Stack.tsx
│   │   ├── LanguagePills.tsx
│   │   └── ToolPolyhedron.tsx
│   ├── contact/
│   │   └── Contact.tsx
│   ├── easter-egg/
│   │   ├── TerminalOverlay.tsx
│   │   ├── commands.ts
│   │   └── KonamiListener.tsx
│   ├── chrome/
│   │   ├── Nav.tsx
│   │   ├── ThemeSwitcher.tsx
│   │   ├── SoundToggle.tsx
│   │   └── UptimeFooter.tsx
│   └── ui/
│       ├── CodeSnippet.tsx
│       └── TerminalLine.tsx
├── lib/
│   ├── lenis-provider.tsx
│   ├── theme-provider.tsx
│   ├── sound-provider.tsx
│   ├── reduced-motion.ts
│   ├── format-uptime.ts
│   ├── contrast.ts
│   └── content/
│       ├── about.ts
│       ├── projects.ts
│       ├── stack.ts
│       └── now.ts
├── tests/
│   ├── unit/
│   ├── component/
│   └── e2e/
├── public/
│   ├── fonts/
│   ├── og-template/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── vitest.config.ts
├── playwright.config.ts
├── lighthouserc.json
├── .eslintrc.json
├── .prettierrc
├── .gitignore
└── .github/workflows/ci.yml
```

---

# PHASE A — Foundation

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `postcss.config.mjs`, `tailwind.config.ts`, `.eslintrc.json`, `.prettierrc`, `next-env.d.ts`

- [ ] **Step 1: Initialize Next.js**

```bash
cd /Users/johnmosley/personal-webiste
npx create-next-app@15 . --ts --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm --turbopack --no-git
```

Expected: scaffolds package.json, tsconfig, app/, public/, etc. (a `.next` build dir may also appear — gitignored.)

- [ ] **Step 2: Verify dev server starts**

```bash
npm run dev &
sleep 4
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
kill %1
```

Expected: `200`.

- [ ] **Step 3: Pin React 19 and Next 15**

Edit `package.json` `dependencies` to:

```json
"next": "15.0.3",
"react": "^19.0.0",
"react-dom": "^19.0.0"
```

Then:

```bash
npm install
```

- [ ] **Step 4: Add prettier**

```bash
npm install --save-dev prettier
```

Create `.prettierrc`:

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: scaffold next.js 15 + ts + tailwind"
```

---

## Task 2: Install design libraries

**Files:** `package.json`

- [ ] **Step 1: Install runtime libraries**

```bash
npm install three @react-three/fiber @react-three/drei motion gsap lenis howler
npm install --save-dev @types/three @types/howler
```

- [ ] **Step 2: Install testing libraries**

```bash
npm install --save-dev vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitest/ui
npm install --save-dev @playwright/test @axe-core/playwright
npm install --save-dev @lhci/cli
npx playwright install --with-deps
```

- [ ] **Step 3: Verify versions are compatible**

```bash
npm ls three @react-three/fiber motion gsap lenis 2>&1 | head -20
```

Expected: no peer dependency errors.

- [ ] **Step 4: Commit**

```bash
git add package.json package-lock.json && git commit -m "feat: install 3d, animation, testing libraries"
```

---

## Task 3: Configure Vitest + Testing Library

**Files:**
- Create: `vitest.config.ts`, `tests/setup.ts`

- [ ] **Step 1: Write vitest.config.ts**

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}', 'tests/component/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./', import.meta.url)),
    },
  },
});
```

- [ ] **Step 2: Write tests/setup.ts**

```ts
// tests/setup.ts
import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

// Stub matchMedia for components that read it
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

- [ ] **Step 3: Add npm scripts**

Edit `package.json` `scripts`:

```json
"scripts": {
  "dev": "next dev --turbopack",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "typecheck": "tsc --noEmit",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:e2e": "playwright test",
  "format": "prettier --write ."
}
```

- [ ] **Step 4: Smoke test — write a passing trivial test**

Create `tests/unit/sanity.test.ts`:

```ts
import { describe, it, expect } from 'vitest';

describe('sanity', () => {
  it('runs vitest', () => {
    expect(1 + 1).toBe(2);
  });
});
```

Run: `npm test`
Expected: `1 passed`.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: configure vitest + testing-library"
```

---

## Task 4: Configure Playwright + Lighthouse CI

**Files:**
- Create: `playwright.config.ts`, `lighthouserc.json`, `.github/workflows/ci.yml`

- [ ] **Step 1: Write playwright.config.ts**

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['iPhone 14'] } },
  ],
  webServer: {
    command: 'npm run build && npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
```

- [ ] **Step 2: Write lighthouserc.json**

```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000/", "http://localhost:3000/now"],
      "numberOfRuns": 3,
      "startServerCommand": "npm start",
      "startServerReadyPattern": "Ready in"
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 0.95 }],
        "categories:best-practices": ["error", { "minScore": 1.0 }],
        "categories:seo": ["error", { "minScore": 1.0 }]
      }
    },
    "upload": { "target": "temporary-public-storage" }
  }
}
```

- [ ] **Step 3: Write .github/workflows/ci.yml**

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  unit-and-types:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm test

  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run build
      - run: npm run test:e2e

  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - run: npx @lhci/cli@latest autorun
```

- [ ] **Step 4: Smoke E2E test**

Create `tests/e2e/smoke.spec.ts`:

```ts
import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/.+/);
});
```

Run: `npm run test:e2e -- --project=chromium`
Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: configure playwright + lighthouse-ci"
```

---

## Task 5: Self-host fonts (Geist + JetBrains Mono)

**Files:**
- Modify: `app/layout.tsx`, `app/globals.css`

- [ ] **Step 1: Configure next/font**

Replace `app/layout.tsx` with:

```tsx
import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'moze.dev',
  description: 'DevOps engineer at Massed Compute. Building self-healing automation for GPU cloud infrastructure.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="nvidia" className={`${geist.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Wire fonts into globals.css**

Replace `app/globals.css` with:

```css
@import 'tailwindcss';

:root {
  --font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-mono), ui-monospace, 'JetBrains Mono', monospace;
}

html { font-family: var(--font-sans); }
code, pre, kbd { font-family: var(--font-mono); }

body {
  margin: 0;
  background: var(--bg, #0a0a0a);
  color: var(--text, #fafafa);
  -webkit-font-smoothing: antialiased;
}
```

- [ ] **Step 3: Verify build still passes**

```bash
npm run build
```

Expected: builds successfully.

- [ ] **Step 4: Commit**

```bash
git add . && git commit -m "feat: self-host geist + jetbrains mono via next/font"
```

---

# PHASE B — Theme System

## Task 6: Theme tokens

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 1: Add theme token blocks**

Append to `app/globals.css`:

```css
:root, [data-theme='nvidia'] {
  --bg: #0a0a0a;
  --bg-elevated: #11111a;
  --text: #fafafa;
  --text-secondary: #a8a8a8;
  --border: #27272a;
  --primary: #76b900;
  --primary-glow: rgba(118, 185, 0, 0.35);
  --secondary: #fafafa;
  --accent: #52525b;
}

[data-theme='mint'] {
  --bg: #0a0a0f;
  --bg-elevated: #11111a;
  --text: #fafafa;
  --text-secondary: #a8a8c0;
  --border: #27272a;
  --primary: #6ee7b7;
  --primary-glow: rgba(110, 231, 183, 0.35);
  --secondary: #a78bfa;
  --accent: #facc15;
}

[data-theme='cyan'] {
  --bg: #050510;
  --bg-elevated: #0d0d1f;
  --text: #fafafa;
  --text-secondary: #a8b3d4;
  --border: #1f1f3a;
  --primary: #22d3ee;
  --primary-glow: rgba(34, 211, 238, 0.35);
  --secondary: #e879f9;
  --accent: #fbbf24;
}
```

- [ ] **Step 2: Commit**

```bash
git add app/globals.css && git commit -m "feat: define theme tokens via css custom properties"
```

---

## Task 7: Theme provider + persistence

**Files:**
- Create: `lib/theme-provider.tsx`, `tests/component/theme-provider.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/component/theme-provider.test.tsx`:

```tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { ThemeProvider, useTheme } from '@/lib/theme-provider';

function Probe() {
  const { theme, cycle } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={cycle} data-testid="cycle">cycle</button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('defaults to nvidia', () => {
    render(<ThemeProvider><Probe /></ThemeProvider>);
    expect(screen.getByTestId('theme').textContent).toBe('nvidia');
    expect(document.documentElement.getAttribute('data-theme')).toBe('nvidia');
  });

  it('cycles nvidia → mint → cyan → nvidia', () => {
    render(<ThemeProvider><Probe /></ThemeProvider>);
    const btn = screen.getByTestId('cycle');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('mint');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('cyan');
    act(() => btn.click());
    expect(screen.getByTestId('theme').textContent).toBe('nvidia');
  });

  it('persists to localStorage', () => {
    render(<ThemeProvider><Probe /></ThemeProvider>);
    act(() => screen.getByTestId('cycle').click());
    expect(localStorage.getItem('moze-theme')).toBe('mint');
  });

  it('reads from localStorage on mount', () => {
    localStorage.setItem('moze-theme', 'cyan');
    render(<ThemeProvider><Probe /></ThemeProvider>);
    expect(screen.getByTestId('theme').textContent).toBe('cyan');
  });
});
```

- [ ] **Step 2: Run test — confirm failure**

```bash
npm test -- theme-provider
```

Expected: FAIL — module not found.

- [ ] **Step 3: Implement ThemeProvider**

Create `lib/theme-provider.tsx`:

```tsx
'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type Theme = 'nvidia' | 'mint' | 'cyan';
const ORDER: Theme[] = ['nvidia', 'mint', 'cyan'];
const STORAGE_KEY = 'moze-theme';

type ThemeContextValue = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  cycle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('nvidia');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
    if (saved && ORDER.includes(saved)) setThemeState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const cycle = useCallback(() => {
    setThemeState((cur) => ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length]);
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme, cycle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
```

- [ ] **Step 4: Run test — confirm pass**

```bash
npm test -- theme-provider
```

Expected: 4 passed.

- [ ] **Step 5: Commit**

```bash
git add lib/ tests/ && git commit -m "feat: add theme provider with cycle + persistence"
```

---

## Task 8: ThemeSwitcher component

**Files:**
- Create: `components/chrome/ThemeSwitcher.tsx`, `tests/component/theme-switcher.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/theme-switcher.test.tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/lib/theme-provider';
import { ThemeSwitcher } from '@/components/chrome/ThemeSwitcher';

describe('ThemeSwitcher', () => {
  beforeEach(() => localStorage.clear());

  it('renders with the current theme label', () => {
    render(<ThemeProvider><ThemeSwitcher /></ThemeProvider>);
    expect(screen.getByRole('button', { name: /theme/i })).toBeInTheDocument();
    expect(screen.getByText(/nvidia/i)).toBeInTheDocument();
  });

  it('cycles theme on click', async () => {
    render(<ThemeProvider><ThemeSwitcher /></ThemeProvider>);
    await userEvent.click(screen.getByRole('button', { name: /theme/i }));
    expect(screen.getByText(/mint/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- theme-switcher
```

Expected: FAIL.

- [ ] **Step 3: Implement ThemeSwitcher**

```tsx
// components/chrome/ThemeSwitcher.tsx
'use client';
import { useTheme } from '@/lib/theme-provider';

export function ThemeSwitcher() {
  const { theme, cycle } = useTheme();
  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${theme}. Click to cycle.`}
      className="fixed top-4 right-4 z-50 font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors"
    >
      <span className="text-[var(--primary)]">$</span> moze --theme <span className="text-[var(--text)]">{theme}</span>
    </button>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- theme-switcher
```

Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add components/chrome/ tests/component/theme-switcher.test.tsx && git commit -m "feat: add theme switcher component"
```

---

## Task 9: Reduced-motion utility

**Files:**
- Create: `lib/reduced-motion.ts`, `tests/unit/reduced-motion.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/reduced-motion.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

describe('usePrefersReducedMotion', () => {
  let listeners: Array<(e: { matches: boolean }) => void> = [];

  beforeEach(() => {
    listeners = [];
    window.matchMedia = vi.fn().mockImplementation((q: string) => ({
      matches: false,
      media: q,
      addEventListener: (_: string, cb: (e: { matches: boolean }) => void) => listeners.push(cb),
      removeEventListener: vi.fn(),
    })) as unknown as typeof window.matchMedia;
  });

  it('returns false by default', () => {
    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(result.current).toBe(false);
  });

  it('updates when preference changes', () => {
    const { result } = renderHook(() => usePrefersReducedMotion());
    act(() => listeners.forEach((cb) => cb({ matches: true })));
    expect(result.current).toBe(true);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- reduced-motion
```

Expected: FAIL.

- [ ] **Step 3: Implement usePrefersReducedMotion**

```ts
// lib/reduced-motion.ts
'use client';
import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mql.matches);
    const onChange = (e: MediaQueryListEvent | { matches: boolean }) => setReduced(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return reduced;
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- reduced-motion
```

Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add lib/reduced-motion.ts tests/ && git commit -m "feat: add prefers-reduced-motion hook"
```

---

# PHASE C — Content Modules

## Task 10: Content modules

**Files:**
- Create: `lib/content/about.ts`, `lib/content/projects.ts`, `lib/content/stack.ts`, `lib/content/now.ts`

- [ ] **Step 1: Write content tests**

Create `tests/unit/content.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { about } from '@/lib/content/about';
import { projects } from '@/lib/content/projects';
import { stack } from '@/lib/content/stack';
import { now } from '@/lib/content/now';

describe('content modules', () => {
  it('about has paragraph and timeline', () => {
    expect(about.paragraph.length).toBeGreaterThan(50);
    expect(about.timeline).toHaveLength(3);
    expect(about.timeline[0]).toHaveProperty('year');
    expect(about.timeline[0]).toHaveProperty('org');
    expect(about.timeline[0]).toHaveProperty('role');
  });

  it('projects has three with required shape', () => {
    expect(projects).toHaveLength(3);
    for (const p of projects) {
      expect(p.slug).toMatch(/^[a-z-]+$/);
      expect(p.title).toBeTruthy();
      expect(p.oneLiner).toBeTruthy();
      expect(p.story.length).toBeGreaterThan(50);
      expect(['self-healing', 'alert-pulse', 'reconcile']).toContain(p.motif);
    }
  });

  it('self-healing project has playground config', () => {
    const sh = projects.find((p) => p.motif === 'self-healing')!;
    expect(sh.playground).toBeDefined();
    expect(sh.playground!.steps.length).toBeGreaterThan(2);
  });

  it('stack has languages, ai-tools, infra', () => {
    expect(stack.languages.length).toBeGreaterThan(3);
    expect(stack.aiTools).toContain('Cursor');
    expect(stack.aiTools).toContain('Claude Code');
    expect(stack.infra).toContain('Proxmox');
  });

  it('now has a list', () => {
    expect(Array.isArray(now.items)).toBe(true);
    expect(now.lastUpdated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
```

- [ ] **Step 2: Run — confirm failures**

```bash
npm test -- content
```

Expected: FAIL — modules not found.

- [ ] **Step 3: Write `lib/content/about.ts`**

```ts
// lib/content/about.ts
export const about = {
  paragraph:
    'Behavioral neuroscience major (pre-med) turned computer scientist. Graduated KU, December 2025. Watched the AI sector shift mid-degree and decided GPU cloud infrastructure was where the interesting problems would land.',
  philosophy:
    "Humans' time is best spent innovating and creating, not on tedious repetitive work. Automation frees people to use their gifts where humans are still uniquely valuable.",
  timeline: [
    { year: '2023', org: 'HopeNet', role: 'Database admin & on-site tech support', kind: 'intern' as const },
    { year: '2024', org: 'GE Healthcare', role: 'Data analyst', kind: 'intern' as const },
    { year: '2025', org: 'Massed Compute', role: 'DevOps engineer', kind: 'current' as const },
  ],
} as const;
```

- [ ] **Step 4: Write `lib/content/projects.ts`**

```ts
// lib/content/projects.ts
export type PlaygroundStep = {
  id: string;
  log: string;
  delayMs: number;
  status: 'fail' | 'progress' | 'success';
};

export type PlaygroundConfig = {
  trigger: string;
  steps: PlaygroundStep[];
};

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  story: string;
  motif: 'self-healing' | 'alert-pulse' | 'reconcile';
  playground?: PlaygroundConfig;
  codeSnippet?: { lang: string; code: string; caption?: string };
};

export const projects: Project[] = [
  {
    slug: 'self-healing-restore',
    title: 'Self-Healing VM Restore Pipeline',
    oneLiner: 'Detect → cleanup → retry. Three attempts before escalation.',
    story:
      'When a VM fails to restore in Proxmox, designated endpoints and server-side scripts handle it seamlessly. Failure is detected, the orphaned VM is deleted along with its cloud-init and lockfile, and the API is triggered to recreate it. The pipeline retries up to three times before stopping.',
    motif: 'self-healing',
    playground: {
      trigger: 'simulate restore failure',
      steps: [
        { id: 's1', log: '[detect] vm-7421 restore failed (timeout @ stage: clone)', delayMs: 600, status: 'fail' },
        { id: 's2', log: '[cleanup] deleting orphan vm vm-7421', delayMs: 700, status: 'progress' },
        { id: 's3', log: '[cleanup] removing cloud-init artifacts', delayMs: 500, status: 'progress' },
        { id: 's4', log: '[cleanup] releasing lockfile /var/lock/vm-7421.lock', delayMs: 500, status: 'progress' },
        { id: 's5', log: '[retry 1/3] POST /api/vm/recreate { id: vm-7421 } → 202 accepted', delayMs: 800, status: 'progress' },
        { id: 's6', log: '[restore] vm-7421 online · 47s · ✓', delayMs: 1100, status: 'success' },
      ],
    },
  },
  {
    slug: 'slack-alert-pipeline',
    title: 'Slack Alert Pipeline',
    oneLiner: 'Low-IP regions and VM-start failures, surfaced to the team automatically.',
    story:
      'Two automated alerts to the whole team in Slack — one when a region runs low on free IPs, another when a VM fails to start. Replaces silent failure modes with team-wide visibility.',
    motif: 'alert-pulse',
  },
  {
    slug: 'db-reconciliation-api',
    title: 'Database Reconciliation API',
    oneLiner: 'Server, GPU, and combination-test reconciliation, automated.',
    story:
      'Internal endpoints that replace tedious manual database updates. Server-table reconciliation finds the correct value for each column on a given Proxmox server and reports discrepancies to Slack. GPU-table reconciliation auto-fetches GPU bus IDs and serial numbers for all GPUs on a server. A combination-testing endpoint exercises all VM combinations on a server. Replaces a flow that previously meant manually checking every column, manually starting eight 1x VMs, SSH-ing into each to read the GPU serial, and updating tables by hand.',
    motif: 'reconcile',
  },
];
```

- [ ] **Step 5: Write `lib/content/stack.ts`**

```ts
// lib/content/stack.ts
export const stack = {
  languages: ['Node', 'Python', 'Bash', 'SQL', 'Markdown + English'],
  languagesFootnote: 'now compiles to code.',
  aiTools: ['Cursor', 'Claude Code', 'Perplexity'],
  infra: ['Proxmox', 'Linux CLI', 'GitHub'],
} as const;

export const polyhedronFaces = [
  { kind: 'real', label: 'Cursor' },
  { kind: 'real', label: 'Claude Code' },
  { kind: 'real', label: 'Perplexity' },
  { kind: 'real', label: 'Proxmox' },
  { kind: 'real', label: 'Linux CLI' },
  { kind: 'real', label: 'GitHub' },
  { kind: 'decor', label: '// uptime' },
  { kind: 'decor', label: '// lockfile' },
  { kind: 'decor', label: '// retry' },
  { kind: 'decor', label: '// reconcile' },
  { kind: 'decor', label: '// observe' },
  { kind: 'decor', label: '// automate' },
] as const;
```

- [ ] **Step 6: Write `lib/content/now.ts`**

```ts
// lib/content/now.ts
export const now = {
  lastUpdated: '2026-04-29',
  items: [
    'Building moze.dev (this site).',
    'Rolling out automated GPU reconciliation across the Massed Compute fleet.',
    'Eliminating the last manual steps in the VM provisioning pipeline.',
  ],
} as const;
```

- [ ] **Step 7: Run — confirm pass**

```bash
npm test -- content
```

Expected: 5 passed.

- [ ] **Step 8: Commit**

```bash
git add lib/content/ tests/ && git commit -m "feat: add content modules"
```

---

# PHASE D — Boot Sequence

## Task 11: Boot script data

**Files:**
- Create: `components/boot/boot-script.ts`, `tests/unit/boot-script.test.ts`

- [ ] **Step 1: Write tests**

```ts
// tests/unit/boot-script.test.ts
import { describe, it, expect } from 'vitest';
import { bootScript, totalBootDurationMs } from '@/components/boot/boot-script';

describe('boot-script', () => {
  it('has 9 lines plus final headline', () => {
    expect(bootScript.lines).toHaveLength(9);
    expect(bootScript.headline).toContain('DevOps engineer at Massed Compute');
  });

  it('uses three speed bands', () => {
    const speeds = new Set(bootScript.lines.map((l) => l.speed));
    expect(speeds.size).toBe(3);
    expect(speeds).toContain('fast');
    expect(speeds).toContain('medium');
    expect(speeds).toContain('realistic');
  });

  it('has expected pauses', () => {
    expect(bootScript.pauses).toMatchObject({ afterFast: 800, afterMedium: 400, beforeHeadline: 600 });
  });

  it('totalBootDurationMs is bounded', () => {
    const ms = totalBootDurationMs();
    expect(ms).toBeGreaterThan(2000);
    expect(ms).toBeLessThan(8000);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- boot-script
```

Expected: FAIL.

- [ ] **Step 3: Implement boot-script.ts**

```ts
// components/boot/boot-script.ts
export type BootSpeed = 'fast' | 'medium' | 'realistic';
export type BootLine = { text: string; speed: BootSpeed };

export const SPEED_MS_PER_CHAR: Record<BootSpeed, number> = {
  fast: 30,
  medium: 80,
  realistic: 50,
};

export const bootScript = {
  lines: [
    { text: '$ moze --boot', speed: 'fast' },
    { text: '[ok] kernel loaded', speed: 'fast' },
    { text: '[ok] mounting /identity ........... done', speed: 'fast' },
    { text: '[init] resolving network topology', speed: 'medium' },
    { text: '[init] connecting to gpu-cloud.massed', speed: 'medium' },
    { text: '[init] subscribing to alert pipeline', speed: 'medium' },
    { text: '$ ./hello --as devops', speed: 'realistic' },
    { text: '[ok] handshake complete', speed: 'realistic' },
    { text: '$ ./identity --resolve', speed: 'realistic' },
  ] satisfies BootLine[],
  pauses: {
    afterFast: 800,
    afterMedium: 400,
    beforeHeadline: 600,
  },
  headline: 'DevOps engineer at Massed Compute.',
  subhead: 'Building self-healing automation for GPU cloud infrastructure.',
} as const;

export function totalBootDurationMs(): number {
  const charsByBand = bootScript.lines.reduce<Record<BootSpeed, number>>(
    (acc, l) => ({ ...acc, [l.speed]: acc[l.speed] + l.text.length }),
    { fast: 0, medium: 0, realistic: 0 },
  );
  return (
    charsByBand.fast * SPEED_MS_PER_CHAR.fast +
    bootScript.pauses.afterFast +
    charsByBand.medium * SPEED_MS_PER_CHAR.medium +
    bootScript.pauses.afterMedium +
    charsByBand.realistic * SPEED_MS_PER_CHAR.realistic +
    bootScript.pauses.beforeHeadline
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- boot-script
```

Expected: 4 passed.

- [ ] **Step 5: Commit**

```bash
git add components/boot/boot-script.ts tests/ && git commit -m "feat: add boot script data with speed bands"
```

---

## Task 12: TerminalLine reusable component

**Files:**
- Create: `components/ui/TerminalLine.tsx`, `tests/component/terminal-line.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/terminal-line.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { TerminalLine } from '@/components/ui/TerminalLine';

describe('TerminalLine', () => {
  it('reveals characters over time when animated', () => {
    vi.useFakeTimers();
    render(<TerminalLine text="hello" msPerChar={20} onDone={() => {}} />);
    act(() => { vi.advanceTimersByTime(20); });
    expect(screen.getByTestId('terminal-line').textContent).toContain('h');
    act(() => { vi.advanceTimersByTime(80); });
    expect(screen.getByTestId('terminal-line').textContent).toContain('hello');
    vi.useRealTimers();
  });

  it('renders fully and calls onDone immediately when instant', () => {
    const onDone = vi.fn();
    render(<TerminalLine text="hello" msPerChar={20} instant onDone={onDone} />);
    expect(screen.getByTestId('terminal-line').textContent).toBe('hello');
    expect(onDone).toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- terminal-line
```

Expected: FAIL.

- [ ] **Step 3: Implement TerminalLine**

```tsx
// components/ui/TerminalLine.tsx
'use client';
import { useEffect, useState } from 'react';

type Props = {
  text: string;
  msPerChar: number;
  instant?: boolean;
  onDone?: () => void;
  className?: string;
};

export function TerminalLine({ text, msPerChar, instant = false, onDone, className }: Props) {
  const [shown, setShown] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) {
      onDone?.();
      return;
    }
    let cancelled = false;
    let i = 0;
    function tick() {
      if (cancelled) return;
      i += 1;
      setShown(i);
      if (i < text.length) setTimeout(tick, msPerChar);
      else onDone?.();
    }
    setTimeout(tick, msPerChar);
    return () => { cancelled = true; };
  }, [text, msPerChar, instant, onDone]);

  return (
    <div data-testid="terminal-line" className={className} aria-hidden="true">
      {text.slice(0, shown)}
    </div>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- terminal-line
```

Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add components/ui/TerminalLine.tsx tests/ && git commit -m "feat: add reusable typed-out terminal line"
```

---

## Task 13: BootSequence component

**Files:**
- Create: `components/boot/BootSequence.tsx`, `tests/component/boot-sequence.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/boot-sequence.test.tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { BootSequence } from '@/components/boot/BootSequence';

describe('BootSequence', () => {
  beforeEach(() => sessionStorage.clear());

  it('renders skip hint while playing', () => {
    render(<BootSequence onComplete={() => {}} />);
    expect(screen.getByText(/skip/i)).toBeInTheDocument();
  });

  it('calls onComplete after Esc', () => {
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    act(() => { fireEvent.keyDown(window, { key: 'Escape' }); });
    expect(onComplete).toHaveBeenCalled();
  });

  it('skips entirely if booted flag is set', () => {
    sessionStorage.setItem('moze-booted', '1');
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- boot-sequence
```

Expected: FAIL.

- [ ] **Step 3: Implement BootSequence**

```tsx
// components/boot/BootSequence.tsx
'use client';
import { useEffect, useState, useCallback } from 'react';
import { bootScript, SPEED_MS_PER_CHAR } from './boot-script';
import { TerminalLine } from '@/components/ui/TerminalLine';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

type Props = { onComplete: () => void };
const STORAGE_KEY = 'moze-booted';

export function BootSequence({ onComplete }: Props) {
  const prefersReduced = usePrefersReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);

  const finish = useCallback(() => {
    sessionStorage.setItem(STORAGE_KEY, '1');
    setHidden(true);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === '1') {
      finish();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finish]);

  // Once all lines are revealed, finish after `beforeHeadline` pause
  useEffect(() => {
    if (lineIdx >= bootScript.lines.length) {
      const t = setTimeout(finish, bootScript.pauses.beforeHeadline);
      return () => clearTimeout(t);
    }
  }, [lineIdx, finish]);

  if (hidden) return null;

  const line = bootScript.lines[lineIdx];
  const linesShown = bootScript.lines.slice(0, lineIdx);

  return (
    <div
      onClick={finish}
      role="presentation"
      className="fixed inset-0 z-40 flex items-end justify-start p-8 bg-[var(--bg)] font-mono text-sm text-[var(--text-secondary)]"
    >
      <div className="max-w-2xl">
        {linesShown.map((l, i) => (
          <div key={i} aria-hidden="true">{l.text}</div>
        ))}
        {line && (
          <TerminalLine
            text={line.text}
            msPerChar={SPEED_MS_PER_CHAR[line.speed]}
            instant={prefersReduced}
            onDone={() => {
              const next = lineIdx + 1;
              const isBoundary = (lineIdx + 1) % 3 === 0;
              const pause = isBoundary
                ? lineIdx < 3
                  ? bootScript.pauses.afterFast
                  : bootScript.pauses.afterMedium
                : 0;
              setTimeout(() => setLineIdx(next), pause);
            }}
          />
        )}
        <div aria-live="polite" className="sr-only">{bootScript.headline}</div>
        <div className="mt-6 text-xs text-[var(--text-secondary)] opacity-60">[ click or press Esc to skip ]</div>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- boot-sequence
```

Expected: 3 passed.

- [ ] **Step 5: Commit**

```bash
git add components/boot/BootSequence.tsx tests/ && git commit -m "feat: add boot sequence with varied timing and skip"
```

---

# PHASE E — Hero Section

## Task 14: ParticleNetwork canvas

**Files:**
- Create: `components/hero/ParticleNetwork.tsx`, `tests/component/particle-network.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/particle-network.test.tsx
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { ParticleNetwork } from '@/components/hero/ParticleNetwork';

describe('ParticleNetwork', () => {
  it('renders a canvas element', () => {
    const { container } = render(<ParticleNetwork />);
    expect(container.querySelector('canvas')).not.toBeNull();
  });

  it('respects reduced motion (renders, but adds frozen attribute)', () => {
    const { container } = render(<ParticleNetwork forceFrozen />);
    expect(container.querySelector('canvas')?.dataset.frozen).toBe('true');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- particle-network
```

Expected: FAIL.

- [ ] **Step 3: Implement ParticleNetwork**

```tsx
// components/hero/ParticleNetwork.tsx
'use client';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

type Props = { forceFrozen?: boolean; density?: number };

type Node = { x: number; y: number; vx: number; vy: number };

export function ParticleNetwork({ forceFrozen, density }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const frozen = forceFrozen ?? reduced;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      if (!canvas) return;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    }
    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 768;
    const count = density ?? (isMobile ? 30 : 60);
    const nodes: Node[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.15 * dpr,
      vy: (Math.random() - 0.5) * 0.15 * dpr,
    }));

    let raf = 0;
    function frame() {
      const c = canvas;
      const cc = ctx;
      if (!c || !cc) return;
      cc.clearRect(0, 0, c.width, c.height);
      const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary') || '#76b900';
      cc.strokeStyle = primary.trim();
      cc.fillStyle = primary.trim();
      cc.globalAlpha = 0.35;

      for (const n of nodes) {
        if (!frozen) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > c.width) n.vx *= -1;
          if (n.y < 0 || n.y > c.height) n.vy *= -1;
        }
        cc.beginPath();
        cc.arc(n.x, n.y, 1.5 * dpr, 0, Math.PI * 2);
        cc.fill();
      }
      cc.globalAlpha = 0.12;
      const max = 140 * dpr;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < max) {
            cc.beginPath();
            cc.moveTo(a.x, a.y);
            cc.lineTo(b.x, b.y);
            cc.stroke();
          }
        }
      }
      if (!frozen) raf = requestAnimationFrame(frame);
    }
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [frozen, density]);

  return (
    <canvas
      ref={ref}
      data-frozen={frozen ? 'true' : 'false'}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- particle-network
```

Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add components/hero/ParticleNetwork.tsx tests/ && git commit -m "feat: add particle network canvas"
```

---

## Task 15: GPUModel R3F component

**Files:**
- Create: `components/hero/GPUModel.tsx`, `tests/component/gpu-model.test.tsx`

- [ ] **Step 1: Write the failing test**

The 3D render itself isn't tested (Three.js + JSDOM is brittle); test the wrapper shape and fallback.

```tsx
// tests/component/gpu-model.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { GPUModelFallback } from '@/components/hero/GPUModel';

vi.mock('@react-three/fiber', () => ({ Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="r3f-canvas">{children}</div> }));
vi.mock('@react-three/drei', () => ({}));

describe('GPUModelFallback', () => {
  it('renders an SVG fallback', () => {
    const { container } = render(<GPUModelFallback />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- gpu-model
```

Expected: FAIL.

- [ ] **Step 3: Implement GPUModel + fallback**

```tsx
// components/hero/GPUModel.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, Suspense } from 'react';
import * as THREE from 'three';

function Slab({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.2;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouseRef.current.y * 0.4, 0.05);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, mouseRef.current.x * 0.2, 0.05);
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[2.4, 1.2, 0.18]} />
      <meshStandardMaterial color="#0f0f17" emissive="#76b900" emissiveIntensity={0.18} metalness={0.85} roughness={0.35} />
    </mesh>
  );
}

export function GPUModel() {
  const mouseRef = useRef({ x: 0, y: 0 });
  function onPointer(e: React.PointerEvent<HTMLDivElement>) {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  }
  return (
    <div onPointerMove={onPointer} className="w-full h-full" aria-label="3D illustration of a GPU module">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={0.7} />
        <Suspense fallback={null}>
          <Slab mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export function GPUModelFallback() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" role="img" aria-label="GPU module illustration">
      <rect x="10" y="10" width="220" height="120" rx="8" fill="#0f0f17" stroke="var(--primary)" strokeOpacity="0.5"/>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={20 + i * 26} y="22" width="20" height="8" fill="var(--primary)" fillOpacity={0.6 - i * 0.04} />
      ))}
      <text x="20" y="118" fill="var(--primary)" fontFamily="monospace" fontSize="9">NVIDIA · 80GB</text>
    </svg>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- gpu-model
```

Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add components/hero/GPUModel.tsx tests/ && git commit -m "feat: add 3d gpu model with svg fallback"
```

---

## Task 16: Hero composition

**Files:**
- Create: `components/hero/Hero.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Run `Skill` tool with name `frontend-design` and brief: "Compose Hero section for moze.dev. Dark near-black background with section label `[ 01 / IDENTITY ]` top-right, ambient particle network behind, small floating 3D GPU bottom-right, headline 'DevOps engineer at Massed Compute.' in sans-serif, subhead in mono. Below subhead: scroll prompt arrow."

Use the design output as guidance for the implementation; do not paste any decorative AI flourishes that weren't in the spec.

- [ ] **Step 2: Implement Hero**

```tsx
// components/hero/Hero.tsx
'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ParticleNetwork } from './ParticleNetwork';
import { GPUModelFallback } from './GPUModel';
import { bootScript } from '@/components/boot/boot-script';

const GPUModel = dynamic(() => import('./GPUModel').then((m) => m.GPUModel), {
  ssr: false,
  loading: () => <GPUModelFallback />,
});

export function Hero() {
  return (
    <section
      id="identity"
      className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] overflow-hidden flex flex-col justify-center px-6 md:px-16"
    >
      <ParticleNetwork />
      <div className="absolute inset-y-0 right-0 w-1/2 hidden md:flex items-center justify-end pr-12 pointer-events-none">
        <div className="w-[40vw] max-w-[520px] aspect-[4/3] opacity-90"><GPUModel /></div>
      </div>
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 01 / Identity ]
      </div>
      <div className="relative z-10 max-w-3xl">
        <div className="font-mono text-xs text-[var(--primary)] mb-4 tracking-wider">$ moze --identity</div>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]"
        >
          {bootScript.headline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-mono text-sm md:text-base text-[var(--text-secondary)] mt-6 max-w-xl"
        >
          {bootScript.subhead}
          <span className="inline-block w-[7px] h-[14px] bg-[var(--primary)] ml-1 align-[-2px] animate-[blink_1s_infinite]" />
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-12 font-mono text-xs text-[var(--text-secondary)] opacity-60"
        >
          scroll ↓
        </motion.div>
      </div>
      <style jsx>{`@keyframes blink {0%,50%{opacity:1}51%,100%{opacity:0}}`}</style>
    </section>
  );
}
```

- [ ] **Step 3: 🎨 closed-loop visual verification**

Run dev server, then drive Playwright MCP through screenshots at desktop + mobile + all three themes. Iterate until polished. (See "Closed-Loop Build Pattern" header.)

- [ ] **Step 4: Run all tests**

```bash
npm test && npm run typecheck && npm run lint
```

Expected: all green.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add hero section with particles, 3d gpu, headline"
```

---

# PHASE F — About Section

## Task 17: Timeline3D R3F component

**Files:**
- Create: `components/about/Timeline3D.tsx`, `tests/component/timeline-3d.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/timeline-3d.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Timeline3DFallback } from '@/components/about/Timeline3D';

describe('Timeline3DFallback', () => {
  it('renders three nodes with year and org', () => {
    render(<Timeline3DFallback />);
    expect(screen.getByText(/HopeNet/)).toBeInTheDocument();
    expect(screen.getByText(/GE Healthcare/)).toBeInTheDocument();
    expect(screen.getByText(/Massed Compute/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- timeline-3d
```

Expected: FAIL.

- [ ] **Step 3: Implement Timeline3D + fallback**

```tsx
// components/about/Timeline3D.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { about } from '@/lib/content/about';
import { Html } from '@react-three/drei';

function Node({ position, label, current, scrollProgress }: { position: [number, number, number]; label: string; current: boolean; scrollProgress: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    const t = (scrollProgress - position[1] / 4 - 0.4) * 4;
    const reveal = Math.max(0, Math.min(1, t));
    ref.current.scale.setScalar(0.2 + reveal * 1.2);
  });
  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial color={current ? '#76b900' : '#fafafa'} emissive={current ? '#76b900' : '#000'} emissiveIntensity={current ? 0.6 : 0} />
      </mesh>
      <Html distanceFactor={6}>
        <div className="font-mono text-[10px] whitespace-nowrap text-[var(--text)] -translate-x-1/2 mt-3">{label}</div>
      </Html>
    </group>
  );
}

export function Timeline3D() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    function onScroll() {
      const el = document.getElementById('origin');
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const seen = window.innerHeight - rect.top;
      setProgress(Math.max(0, Math.min(1, seen / total)));
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="w-full h-full" aria-label="Career timeline: 2023 HopeNet, 2024 GE Healthcare, 2025 Massed Compute">
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 2, 4]} intensity={0.8} />
        {about.timeline.map((t, i) => (
          <Node
            key={t.year}
            position={[0, 1.6 - i * 1.6, 0]}
            label={`${t.year} · ${t.org}`}
            current={t.kind === 'current'}
            scrollProgress={progress}
          />
        ))}
        {/* connecting line */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[0.02, 4.2, 0.02]} />
          <meshBasicMaterial color="#52525b" />
        </mesh>
      </Canvas>
    </div>
  );
}

export function Timeline3DFallback() {
  return (
    <ul className="font-mono text-xs space-y-3" aria-label="Career timeline">
      {about.timeline.map((t) => (
        <li key={t.year} className="flex items-center gap-3">
          <span className={`w-2 h-2 rounded-full ${t.kind === 'current' ? 'bg-[var(--primary)] shadow-[0_0_8px_var(--primary)]' : 'bg-[var(--text-secondary)]'}`} />
          <span className="text-[var(--text)]">{t.year} · {t.org}</span>
          <span className="text-[var(--text-secondary)]">· {t.role}</span>
        </li>
      ))}
    </ul>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- timeline-3d
```

Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add components/about/Timeline3D.tsx tests/ && git commit -m "feat: add 3d timeline with scroll-driven reveal"
```

---

## Task 18: About section composition

**Files:**
- Create: `components/about/About.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Brief: "About section for moze.dev. Two-column on desktop, stacked on mobile. Left: header `[ 02 / ORIGIN ]`, paragraph, automation philosophy callout below. Right: 3D timeline (Timeline3D component) — uses native <Timeline3D /> import. Maintain consistent terminal-style typography (`// origin story` label in mono primary). Mobile collapses to single column with Timeline3DFallback used instead of 3D."

- [ ] **Step 2: Implement About**

```tsx
// components/about/About.tsx
'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { about } from '@/lib/content/about';
import { Timeline3DFallback } from './Timeline3D';

const Timeline3D = dynamic(() => import('./Timeline3D').then((m) => m.Timeline3D), {
  ssr: false,
  loading: () => <Timeline3DFallback />,
});

export function About() {
  return (
    <section
      id="origin"
      className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24"
    >
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">
        [ 02 / Origin ]
      </div>
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
        <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }}>
          <div className="font-mono text-xs text-[var(--primary)] mb-4">// origin story</div>
          <p className="text-lg md:text-xl leading-relaxed text-[var(--text)]">{about.paragraph}</p>
          <div className="mt-8 border-l-2 border-[var(--primary)] pl-4 font-mono text-sm text-[var(--text-secondary)] italic">
            {about.philosophy}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="hidden md:block h-[420px]"
        >
          <Timeline3D />
        </motion.div>
        <div className="md:hidden">
          <Timeline3DFallback />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: 🎨 closed-loop visual verification**

(See pattern at top.)

- [ ] **Step 4: Run all tests**

```bash
npm test && npm run typecheck && npm run lint
```

Expected: all green.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add about section with paragraph, philosophy, timeline"
```

---

# PHASE G — Work Section

## Task 19: CaseStudyCard shell

**Files:**
- Create: `components/work/CaseStudyCard.tsx`, `tests/component/case-study-card.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/case-study-card.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CaseStudyCard } from '@/components/work/CaseStudyCard';

describe('CaseStudyCard', () => {
  it('renders title, oneLiner, and motif', () => {
    render(
      <CaseStudyCard
        title="Test Title"
        oneLiner="Test one-liner"
        story="A long story body."
        motif={<div data-testid="motif">m</div>}
      />,
    );
    expect(screen.getByText(/Test Title/)).toBeInTheDocument();
    expect(screen.getByText(/Test one-liner/)).toBeInTheDocument();
    expect(screen.getByTestId('motif')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- case-study-card
```

Expected: FAIL.

- [ ] **Step 3: Implement CaseStudyCard**

```tsx
// components/work/CaseStudyCard.tsx
'use client';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  oneLiner: string;
  story: string;
  motif: ReactNode;
  children?: ReactNode;
};

export function CaseStudyCard({ title, oneLiner, story, motif, children }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4 }}
      className="bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg p-6 md:p-8 relative overflow-hidden"
    >
      <div className="aspect-video rounded-md border border-[var(--border)] mb-6 overflow-hidden bg-[var(--bg)] relative">
        {motif}
      </div>
      <h3 className="text-xl md:text-2xl font-medium tracking-tight">{title}</h3>
      <div className="font-mono text-xs text-[var(--primary)] mt-2 mb-4">{oneLiner}</div>
      <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">{story}</p>
      {children && <div className="mt-6">{children}</div>}
    </motion.article>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- case-study-card
```

Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add case study card shell"
```

---

## Task 20: SelfHealingMotif (3D)

**Files:**
- Create: `components/work/motifs/SelfHealingMotif.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Brief: "3D motif inside a card preview area (16:9). Concept: a failure node (red), a cleanup pulse (yellow), and a retry loop counter (green) connected by glowing lines, on near-black background. Subtle continuous motion. Provide both R3F implementation and an SVG fallback."

- [ ] **Step 2: Implement**

```tsx
// components/work/motifs/SelfHealingMotif.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function FailureNode() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = -1.4;
    ref.current.scale.setScalar(0.7 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.3, 24, 24]} />
      <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.6} />
    </mesh>
  );
}

function CleanupPulse() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = 0;
    const t = (state.clock.elapsedTime % 2) / 2;
    ref.current.scale.setScalar(0.2 + t * 1.6);
    (ref.current.material as THREE.MeshStandardMaterial).opacity = 1 - t;
  });
  return (
    <mesh ref={ref}>
      <ringGeometry args={[0.25, 0.32, 32]} />
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.6} transparent opacity={0.7} />
    </mesh>
  );
}

function RetrySuccess() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = 1.4;
    ref.current.rotation.y += 0.01;
    ref.current.scale.setScalar(0.7 + Math.sin(state.clock.elapsedTime * 1.5) * 0.04);
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[0.3, 0.1, 16, 32]} />
      <meshStandardMaterial color="var(--primary, #76b900)" emissive="#76b900" emissiveIntensity={0.7} />
    </mesh>
  );
}

export function SelfHealingMotif() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 2, 3]} intensity={0.7} />
      <FailureNode />
      <CleanupPulse />
      <RetrySuccess />
    </Canvas>
  );
}

export function SelfHealingMotifFallback() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-label="Self-healing flow: failure, cleanup, retry">
      <circle cx="60" cy="90" r="20" fill="#ef4444" opacity="0.85"/>
      <circle cx="160" cy="90" r="22" fill="none" stroke="#facc15" strokeWidth="3" opacity="0.7"/>
      <circle cx="260" cy="90" r="20" fill="var(--primary)" opacity="0.85"/>
      <line x1="80" y1="90" x2="138" y2="90" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" strokeDasharray="3 3"/>
      <line x1="182" y1="90" x2="240" y2="90" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" strokeDasharray="3 3"/>
    </svg>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/work/motifs/SelfHealingMotif.tsx && git commit -m "feat: add self-healing 3d motif"
```

---

## Task 21: AlertPulseMotif (3D)

**Files:**
- Create: `components/work/motifs/AlertPulseMotif.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Brief: "3D motif: 3D pulse rings emanating from a central alert node, on near-black. The rings should expand and fade rhythmically — like sonar — secondary color (per theme). Keep it minimal. Provide R3F + SVG fallback."

- [ ] **Step 2: Implement**

```tsx
// components/work/motifs/AlertPulseMotif.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function Pulse({ phase }: { phase: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime + phase) % 2.5) / 2.5;
    ref.current.scale.setScalar(0.3 + t * 2.6);
    (ref.current.material as THREE.MeshStandardMaterial).opacity = (1 - t) * 0.8;
  });
  return (
    <mesh ref={ref}>
      <ringGeometry args={[0.28, 0.34, 48]} />
      <meshStandardMaterial color="var(--secondary, #fafafa)" transparent opacity={0.6} side={THREE.DoubleSide}/>
    </mesh>
  );
}

function Center() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.scale.setScalar(0.7 + Math.sin(state.clock.elapsedTime * 3) * 0.08);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.25, 32, 32]} />
      <meshStandardMaterial color="var(--primary, #76b900)" emissive="#76b900" emissiveIntensity={0.8}/>
    </mesh>
  );
}

export function AlertPulseMotif() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <Center />
      <Pulse phase={0} />
      <Pulse phase={0.83} />
      <Pulse phase={1.66} />
    </Canvas>
  );
}

export function AlertPulseMotifFallback() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-label="Alert pulse rings emanating from a central node">
      <circle cx="160" cy="90" r="14" fill="var(--primary)" opacity="0.9"/>
      <circle cx="160" cy="90" r="36" fill="none" stroke="var(--secondary)" strokeWidth="2" opacity="0.5"/>
      <circle cx="160" cy="90" r="58" fill="none" stroke="var(--secondary)" strokeWidth="2" opacity="0.3"/>
      <circle cx="160" cy="90" r="80" fill="none" stroke="var(--secondary)" strokeWidth="2" opacity="0.15"/>
    </svg>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/work/motifs/AlertPulseMotif.tsx && git commit -m "feat: add alert pulse 3d motif"
```

---

## Task 22: ReconcileMotif (3D)

**Files:**
- Create: `components/work/motifs/ReconcileMotif.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Brief: "3D rotating database cylinder with horizontal stripes representing rows; rows briefly flash primary color as they 'reconcile.' Cylinder rotates slowly. R3F + SVG fallback."

- [ ] **Step 2: Implement**

```tsx
// components/work/motifs/ReconcileMotif.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function DBStack() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.4;
  });
  return (
    <group ref={groupRef}>
      {[1.2, 0.4, -0.4, -1.2].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.55, 32]} />
          <meshStandardMaterial color="#11111a" emissive={i === 1 ? '#76b900' : '#000'} emissiveIntensity={i === 1 ? 0.4 : 0} metalness={0.6} roughness={0.4}/>
        </mesh>
      ))}
    </group>
  );
}

export function ReconcileMotif() {
  return (
    <Canvas camera={{ position: [3, 1.6, 3.6], fov: 38 }} dpr={[1, 2]}>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 4, 3]} intensity={0.9} />
      <DBStack />
    </Canvas>
  );
}

export function ReconcileMotifFallback() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-label="Database stack reconciling">
      {[40, 70, 100, 130].map((y, i) => (
        <ellipse key={i} cx="160" cy={y} rx="60" ry="14" fill="#11111a" stroke={i === 1 ? 'var(--primary)' : 'var(--border)'} strokeWidth="2"/>
      ))}
    </svg>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/work/motifs/ReconcileMotif.tsx && git commit -m "feat: add reconcile 3d motif"
```

---

## Task 23: SelfHealingPlayground (interactive demo)

**Files:**
- Create: `components/work/SelfHealingPlayground.tsx`, `tests/component/self-healing-playground.test.tsx`

- [ ] **Step 1: Invoke `playground` skill**

Brief: "Build an embedded interactive demo for the Self-Healing VM Restore Pipeline. The user clicks `[trigger restore failure]` and watches log lines stream in MozeOS terminal style. Reads steps from `lib/content/projects.ts` (the `playground.steps` array on the self-healing project). Uses the existing `TerminalLine` component. After all steps complete, show a `[reset]` button to replay. Status colors: fail=red, progress=primary, success=primary glow."

- [ ] **Step 2: Write the failing test**

```tsx
// tests/component/self-healing-playground.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelfHealingPlayground } from '@/components/work/SelfHealingPlayground';
import { projects } from '@/lib/content/projects';

describe('SelfHealingPlayground', () => {
  const project = projects.find((p) => p.motif === 'self-healing')!;
  const config = project.playground!;

  it('renders idle with a trigger button', () => {
    render(<SelfHealingPlayground config={config} />);
    expect(screen.getByRole('button', { name: /trigger/i })).toBeInTheDocument();
  });

  it('starts streaming logs on click', async () => {
    vi.useFakeTimers();
    render(<SelfHealingPlayground config={config} />);
    await act(async () => { await userEvent.setup({ advanceTimers: vi.advanceTimersByTime }).click(screen.getByRole('button', { name: /trigger/i })); });
    act(() => { vi.advanceTimersByTime(8000); });
    expect(screen.getByText(/restore failed/i)).toBeInTheDocument();
    vi.useRealTimers();
  });
});
```

- [ ] **Step 3: Run — confirm failure**

```bash
npm test -- self-healing-playground
```

Expected: FAIL.

- [ ] **Step 4: Implement**

```tsx
// components/work/SelfHealingPlayground.tsx
'use client';
import { useState, useEffect } from 'react';
import type { PlaygroundConfig } from '@/lib/content/projects';

type Props = { config: PlaygroundConfig };
type Phase = 'idle' | 'running' | 'done';

const STATUS_COLOR = {
  fail: 'text-red-400',
  progress: 'text-[var(--primary)]',
  success: 'text-[var(--primary)] drop-shadow-[0_0_6px_var(--primary)]',
};

export function SelfHealingPlayground({ config }: Props) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [shownIds, setShownIds] = useState<string[]>([]);

  useEffect(() => {
    if (phase !== 'running') return;
    let cancelled = false;
    let acc = 0;
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    config.steps.forEach((s) => {
      acc += s.delayMs;
      timeouts.push(
        setTimeout(() => {
          if (cancelled) return;
          setShownIds((prev) => [...prev, s.id]);
        }, acc),
      );
    });
    timeouts.push(setTimeout(() => !cancelled && setPhase('done'), acc + 600));
    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [phase, config.steps]);

  function start() {
    setShownIds([]);
    setPhase('running');
  }
  function reset() {
    setShownIds([]);
    setPhase('idle');
  }

  return (
    <div className="rounded-md border border-[var(--border)] bg-[var(--bg)] font-mono text-xs p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[var(--primary)]">$ moze --simulate self-heal</div>
        {phase === 'idle' && (
          <button onClick={start} className="text-[var(--primary)] border border-[var(--primary)]/40 px-3 py-1 rounded hover:bg-[var(--primary)]/10">[ trigger restore failure ]</button>
        )}
        {phase === 'done' && (
          <button onClick={reset} className="text-[var(--text-secondary)] border border-[var(--border)] px-3 py-1 rounded hover:text-[var(--primary)]">[ reset ]</button>
        )}
      </div>
      <div className="min-h-[160px] space-y-1">
        {config.steps
          .filter((s) => shownIds.includes(s.id))
          .map((s) => (
            <div key={s.id} className={STATUS_COLOR[s.status]}>{s.log}</div>
          ))}
        {phase === 'running' && <div className="text-[var(--text-secondary)] animate-pulse">…</div>}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Run — confirm pass**

```bash
npm test -- self-healing-playground
```

Expected: 2 passed.

- [ ] **Step 6: Commit**

```bash
git add components/work/SelfHealingPlayground.tsx tests/ && git commit -m "feat: add self-healing interactive playground"
```

---

## Task 24: Work section composition

**Files:**
- Create: `components/work/Work.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Brief: "Compose the Work section. Section header `[ 03 / WORK ]`, label `// case studies`, then three CaseStudyCard components rendered in a responsive grid (1 col mobile, 3 cols desktop). Each card uses its own motif from the lazy-loaded R3F components with SVG fallbacks via next/dynamic. The first card (self-healing) embeds the SelfHealingPlayground beneath the story."

- [ ] **Step 2: Implement**

```tsx
// components/work/Work.tsx
'use client';
import dynamic from 'next/dynamic';
import { projects } from '@/lib/content/projects';
import { CaseStudyCard } from './CaseStudyCard';
import { SelfHealingPlayground } from './SelfHealingPlayground';
import { SelfHealingMotifFallback } from './motifs/SelfHealingMotif';
import { AlertPulseMotifFallback } from './motifs/AlertPulseMotif';
import { ReconcileMotifFallback } from './motifs/ReconcileMotif';

const SelfHealingMotif = dynamic(() => import('./motifs/SelfHealingMotif').then((m) => m.SelfHealingMotif), { ssr: false, loading: () => <SelfHealingMotifFallback /> });
const AlertPulseMotif = dynamic(() => import('./motifs/AlertPulseMotif').then((m) => m.AlertPulseMotif), { ssr: false, loading: () => <AlertPulseMotifFallback /> });
const ReconcileMotif = dynamic(() => import('./motifs/ReconcileMotif').then((m) => m.ReconcileMotif), { ssr: false, loading: () => <ReconcileMotifFallback /> });

const MOTIF: Record<string, () => React.JSX.Element> = {
  'self-healing': SelfHealingMotif,
  'alert-pulse': AlertPulseMotif,
  'reconcile': ReconcileMotif,
};

export function Work() {
  return (
    <section id="work" className="relative w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24">
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">[ 03 / Work ]</div>
      <div className="font-mono text-xs text-[var(--primary)] mb-2 max-w-6xl mx-auto">// case studies</div>
      <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-12 max-w-6xl mx-auto">Self-healing systems, end to end.</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((p) => {
          const Motif = MOTIF[p.motif];
          return (
            <CaseStudyCard
              key={p.slug}
              title={p.title}
              oneLiner={p.oneLiner}
              story={p.story}
              motif={<Motif />}
            >
              {p.playground && <SelfHealingPlayground config={p.playground} />}
            </CaseStudyCard>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: 🎨 closed-loop visual verification**

(See pattern.)

- [ ] **Step 4: Run all tests**

```bash
npm test && npm run typecheck && npm run lint
```

Expected: green.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add work section with three case studies"
```

---

# PHASE H — Stack Section

## Task 25: LanguagePills

**Files:**
- Create: `components/stack/LanguagePills.tsx`, `tests/component/language-pills.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/language-pills.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguagePills } from '@/components/stack/LanguagePills';

describe('LanguagePills', () => {
  it('renders all languages with footnote', () => {
    render(<LanguagePills />);
    expect(screen.getByText(/Node/)).toBeInTheDocument();
    expect(screen.getByText(/Markdown \+ English/)).toBeInTheDocument();
    expect(screen.getByText(/now compiles to code/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- language-pills
```

- [ ] **Step 3: Implement**

```tsx
// components/stack/LanguagePills.tsx
'use client';
import { motion } from 'motion/react';
import { stack } from '@/lib/content/stack';

export function LanguagePills() {
  return (
    <div>
      <div className="font-mono text-xs text-[var(--primary)] mb-3">// languages</div>
      <div className="flex flex-wrap gap-2">
        {stack.languages.map((l, i) => {
          const isJoke = l === 'Markdown + English';
          return (
            <motion.span
              key={l}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`font-mono text-xs px-3 py-1.5 rounded-full border ${isJoke ? 'border-[var(--accent)]/50 text-[var(--accent)] bg-[var(--accent)]/5' : 'border-[var(--primary)]/30 text-[var(--text)] bg-[var(--primary)]/5'}`}
            >
              {l}{isJoke && '¹'}
            </motion.span>
          );
        })}
      </div>
      <div className="font-mono text-[10px] text-[var(--text-secondary)] mt-3">¹ {stack.languagesFootnote}</div>
    </div>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- language-pills
```

Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add components/stack/LanguagePills.tsx tests/ && git commit -m "feat: add language pills"
```

---

## Task 26: ToolPolyhedron (3D dodecahedron)

**Files:**
- Create: `components/stack/ToolPolyhedron.tsx`

- [ ] **Step 1: Invoke `frontend-design` skill**

Brief: "Implement a slowly rotating 3D dodecahedron (12 faces) where 6 faces show real tool labels (Cursor, Claude Code, Perplexity, Proxmox, Linux CLI, GitHub) and the other 6 show decorative `// uptime`, `// lockfile`, `// retry`, etc. Faces use Drei's <Text>. R3F implementation. Provide an SVG fallback that lays the labels out as a static cluster."

- [ ] **Step 2: Implement**

```tsx
// components/stack/ToolPolyhedron.tsx
'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { polyhedronFaces } from '@/lib/content/stack';

function Dodec() {
  const ref = useRef<THREE.Group>(null);
  const geom = new THREE.DodecahedronGeometry(1.2);
  const positions = (() => {
    // approximate face centers from vertices
    const verts: THREE.Vector3[] = [];
    const pos = geom.getAttribute('position');
    for (let i = 0; i < pos.count; i += 3) {
      const a = new THREE.Vector3().fromBufferAttribute(pos, i);
      const b = new THREE.Vector3().fromBufferAttribute(pos, i + 1);
      const c = new THREE.Vector3().fromBufferAttribute(pos, i + 2);
      verts.push(new THREE.Vector3().addVectors(a, b).add(c).divideScalar(3));
    }
    // Triangle-faces — average groups of 3 to get ~12 face centers
    const out: THREE.Vector3[] = [];
    for (let i = 0; i < verts.length; i += 3) {
      const v = new THREE.Vector3().add(verts[i]).add(verts[i + 1] || verts[i]).add(verts[i + 2] || verts[i]).divideScalar(3);
      out.push(v.normalize().multiplyScalar(1.35));
      if (out.length >= 12) break;
    }
    while (out.length < 12) out.push(new THREE.Vector3(0, 0, 1.35));
    return out;
  })();

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.18;
    ref.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={ref}>
      <mesh geometry={geom}>
        <meshStandardMaterial color="#11111a" wireframe wireframeLinewidth={2} emissive="var(--primary, #76b900)" emissiveIntensity={0.15}/>
      </mesh>
      {polyhedronFaces.slice(0, 12).map((f, i) => {
        const p = positions[i];
        return (
          <Text
            key={i}
            position={[p.x, p.y, p.z]}
            fontSize={0.16}
            color={f.kind === 'real' ? 'var(--primary)' : 'var(--text-secondary)'}
            anchorX="center"
            anchorY="middle"
            font="/fonts/JetBrainsMono-Regular.woff"
          >
            {f.label}
          </Text>
        );
      })}
    </group>
  );
}

export function ToolPolyhedron() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={0.7} />
      <Dodec />
    </Canvas>
  );
}

export function ToolPolyhedronFallback() {
  return (
    <div className="grid grid-cols-3 gap-2 font-mono text-xs">
      {polyhedronFaces.map((f) => (
        <span
          key={f.label}
          className={`px-3 py-1.5 rounded-full border text-center ${f.kind === 'real' ? 'border-[var(--primary)]/40 text-[var(--text)]' : 'border-[var(--border)] text-[var(--text-secondary)] opacity-60'}`}
        >
          {f.label}
        </span>
      ))}
    </div>
  );
}
```

> Note: Drei `<Text>` needs the JetBrains Mono `.woff` available at `/fonts/JetBrainsMono-Regular.woff`. Add that file to `public/fonts/` from any standard JetBrains Mono distribution. (The next/font self-hosting only covers HTML; Drei needs a separately accessible URL.)

- [ ] **Step 3: Add the font file to public/fonts**

```bash
mkdir -p public/fonts
curl -L -o public/fonts/JetBrainsMono-Regular.woff "https://github.com/JetBrains/JetBrainsMono/raw/master/fonts/webfonts/JetBrainsMono-Regular.woff"
```

Expected: file ~100KB present.

- [ ] **Step 4: Commit**

```bash
git add components/stack/ToolPolyhedron.tsx public/fonts/ && git commit -m "feat: add 3d tool polyhedron with mono font"
```

---

## Task 27: Stack section composition

**Files:**
- Create: `components/stack/Stack.tsx`

- [ ] **Step 1: Implement**

```tsx
// components/stack/Stack.tsx
'use client';
import dynamic from 'next/dynamic';
import { stack } from '@/lib/content/stack';
import { LanguagePills } from './LanguagePills';
import { ToolPolyhedronFallback } from './ToolPolyhedron';

const ToolPolyhedron = dynamic(() => import('./ToolPolyhedron').then((m) => m.ToolPolyhedron), { ssr: false, loading: () => <ToolPolyhedronFallback /> });

export function Stack() {
  return (
    <section id="stack" className="relative w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24">
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">[ 04 / Stack ]</div>
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
        <div className="space-y-8">
          <LanguagePills />
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-3">// ai-native tooling</div>
            <div className="flex flex-wrap gap-2">{stack.aiTools.map((t) => <span key={t} className="font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--secondary)]/30 text-[var(--text)]">{t}</span>)}</div>
          </div>
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-3">// infrastructure</div>
            <div className="flex flex-wrap gap-2">{stack.infra.map((t) => <span key={t} className="font-mono text-xs px-3 py-1.5 rounded-full border border-[var(--accent)]/40 text-[var(--text)]">{t}</span>)}</div>
          </div>
        </div>
        <div className="h-[420px] hidden md:block"><ToolPolyhedron /></div>
        <div className="md:hidden"><ToolPolyhedronFallback /></div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: 🎨 closed-loop visual verification**

(See pattern.)

- [ ] **Step 3: Run all tests**

```bash
npm test && npm run typecheck && npm run lint
```

- [ ] **Step 4: Commit**

```bash
git add . && git commit -m "feat: add stack section with pills + 3d polyhedron"
```

---

# PHASE I — Contact + Chrome

## Task 28: Contact section

**Files:**
- Create: `components/contact/Contact.tsx`, `tests/component/contact.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/contact.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Contact } from '@/components/contact/Contact';

describe('Contact', () => {
  it('renders email, github, linkedin links', () => {
    render(<Contact />);
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', 'mailto:john@massedcompute.com');
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/j-mose');
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/john-mosley-170594330/');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- contact
```

- [ ] **Step 3: Implement**

```tsx
// components/contact/Contact.tsx
'use client';
import { motion } from 'motion/react';

const LINKS = [
  { label: 'email', href: 'mailto:john@massedcompute.com' },
  { label: 'github', href: 'https://github.com/j-mose' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/john-mosley-170594330/' },
];

export function Contact() {
  return (
    <section id="contact" className="relative w-full bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24">
      <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.25em] text-[var(--primary)]/70 uppercase">[ 05 / Contact ]</div>
      <div className="max-w-4xl mx-auto grid md:grid-cols-[120px_1fr] gap-8 items-start">
        <div className="w-24 h-24 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]" aria-label="Photo placeholder" />
        <div>
          <div className="font-mono text-xs text-[var(--primary)] mb-4">$ moze --connect</div>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-6">Available for the interesting problems.</h2>
          <div className="flex flex-wrap gap-3">
            {LINKS.map((l) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.label === 'email' ? undefined : '_blank'}
                rel={l.label === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={`Contact via ${l.label}`}
                whileHover={{ y: -3 }}
                className="font-mono text-sm px-4 py-2 border border-[var(--primary)]/40 text-[var(--primary)] rounded hover:bg-[var(--primary)]/10"
              >
                → {l.label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- contact
```

Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add contact section"
```

---

## Task 29: Nav (top, scroll-aware)

**Files:**
- Create: `components/chrome/Nav.tsx`

- [ ] **Step 1: Implement**

```tsx
// components/chrome/Nav.tsx
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const SECTIONS = [
  { href: '#identity', label: '01' },
  { href: '#origin', label: '02' },
  { href: '#work', label: '03' },
  { href: '#stack', label: '04' },
  { href: '#contact', label: '05' },
];

export function Nav() {
  const [active, setActive] = useState('#identity');
  useEffect(() => {
    function onScroll() {
      const ids = SECTIONS.map((s) => s.href.slice(1));
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) cur = id;
      }
      setActive(`#${cur}`);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav aria-label="Section navigation" className="fixed top-1/2 -translate-y-1/2 left-4 z-40 hidden md:flex flex-col gap-3">
      {SECTIONS.map((s) => (
        <a key={s.href} href={s.href} className={`font-mono text-[10px] tracking-widest ${active === s.href ? 'text-[var(--primary)]' : 'text-[var(--text-secondary)]/50 hover:text-[var(--primary)]'}`}>
          {s.label}
        </a>
      ))}
      <Link href="/now" className="mt-3 font-mono text-[10px] tracking-widest text-[var(--text-secondary)]/50 hover:text-[var(--primary)]">→ now</Link>
    </nav>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/chrome/Nav.tsx && git commit -m "feat: add scroll-aware section nav"
```

---

## Task 30: Sound provider + SoundToggle

**Files:**
- Create: `lib/sound-provider.tsx`, `components/chrome/SoundToggle.tsx`, `tests/component/sound-provider.test.tsx`

- [ ] **Step 1: Write tests**

```tsx
// tests/component/sound-provider.test.tsx
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SoundProvider, useSound } from '@/lib/sound-provider';

function Probe() {
  const { enabled, toggle } = useSound();
  return (
    <div>
      <span data-testid="enabled">{String(enabled)}</span>
      <button onClick={toggle} data-testid="t">t</button>
    </div>
  );
}

describe('SoundProvider', () => {
  beforeEach(() => localStorage.clear());

  it('defaults disabled', () => {
    render(<SoundProvider><Probe /></SoundProvider>);
    expect(screen.getByTestId('enabled').textContent).toBe('false');
  });

  it('toggles and persists', async () => {
    render(<SoundProvider><Probe /></SoundProvider>);
    await userEvent.click(screen.getByTestId('t'));
    expect(screen.getByTestId('enabled').textContent).toBe('true');
    expect(localStorage.getItem('moze-sound')).toBe('1');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- sound-provider
```

- [ ] **Step 3: Implement sound provider**

```tsx
// lib/sound-provider.tsx
'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';

type Ctx = { enabled: boolean; toggle: () => void; play: (key: 'click' | 'select') => void };
const SoundContext = createContext<Ctx | null>(null);
const KEY = 'moze-sound';

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(localStorage.getItem(KEY) === '1');
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, enabled ? '1' : '0');
  }, [enabled]);

  const toggle = useCallback(() => setEnabled((e) => !e), []);
  const play = useCallback(
    (key: 'click' | 'select') => {
      if (!enabled) return;
      // Lazy import Howler to keep bundle small until first play
      import('howler').then(({ Howl }) => {
        const url = key === 'click' ? '/sounds/click.mp3' : '/sounds/select.mp3';
        const h = new Howl({ src: [url], volume: 0.25 });
        h.play();
      });
    },
    [enabled],
  );

  return <SoundContext.Provider value={{ enabled, toggle, play }}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be inside SoundProvider');
  return ctx;
}
```

- [ ] **Step 4: Implement SoundToggle**

```tsx
// components/chrome/SoundToggle.tsx
'use client';
import { useSound } from '@/lib/sound-provider';

export function SoundToggle() {
  const { enabled, toggle } = useSound();
  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={`Sound is ${enabled ? 'on' : 'off'}`}
      className="fixed top-4 right-32 z-50 font-mono text-[10px] px-2 py-1 rounded border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[var(--primary)]"
    >
      sound · {enabled ? 'on' : 'off'}
    </button>
  );
}
```

- [ ] **Step 5: Add silent placeholder sounds**

```bash
mkdir -p public/sounds
# Generate 50ms silent mp3 placeholders so the import works during dev (replace later)
node -e "require('fs').writeFileSync('public/sounds/click.mp3', Buffer.alloc(0));"
node -e "require('fs').writeFileSync('public/sounds/select.mp3', Buffer.alloc(0));"
```

> Replace these with real audio files (low-volume mechanical-keyboard click + soft confirm tone) before launch. Marked as v1 polish.

- [ ] **Step 6: Run — confirm pass**

```bash
npm test -- sound-provider
```

Expected: 2 passed.

- [ ] **Step 7: Commit**

```bash
git add . && git commit -m "feat: add sound provider and toggle (opt-in, off by default)"
```

---

## Task 31: UptimeFooter

**Files:**
- Create: `lib/format-uptime.ts`, `components/chrome/UptimeFooter.tsx`, `tests/unit/format-uptime.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/format-uptime.test.ts
import { describe, it, expect } from 'vitest';
import { formatUptime } from '@/lib/format-uptime';

describe('formatUptime', () => {
  it('handles zero seconds', () => {
    expect(formatUptime(0)).toBe('0d 0h 0m 0s');
  });
  it('handles 1 minute 23 seconds', () => {
    expect(formatUptime(83 * 1000)).toBe('0d 0h 1m 23s');
  });
  it('handles full days', () => {
    expect(formatUptime((1 * 86400 + 2 * 3600 + 3 * 60 + 4) * 1000)).toBe('1d 2h 3m 4s');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- format-uptime
```

- [ ] **Step 3: Implement formatter**

```ts
// lib/format-uptime.ts
export function formatUptime(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rs = s % 60;
  return `${d}d ${h}h ${m}m ${rs}s`;
}
```

- [ ] **Step 4: Implement UptimeFooter**

```tsx
// components/chrome/UptimeFooter.tsx
'use client';
import { useEffect, useState } from 'react';
import { formatUptime } from '@/lib/format-uptime';

export function UptimeFooter() {
  const [uptime, setUptime] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => setUptime(performance.now() - start), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="w-full bg-[var(--bg)] text-[var(--text-secondary)] border-t border-[var(--border)] px-6 md:px-16 py-6 font-mono text-[10px] flex justify-between">
      <span>moze.dev · MozeOS v1.0.0</span>
      <span aria-live="off">uptime: {formatUptime(uptime)}</span>
    </footer>
  );
}
```

- [ ] **Step 5: Run — confirm pass**

```bash
npm test -- format-uptime
```

Expected: 3 passed.

- [ ] **Step 6: Commit**

```bash
git add . && git commit -m "feat: add live uptime footer"
```

---

# PHASE J — Easter Eggs

## Task 32: Easter-egg command parser

**Files:**
- Create: `components/easter-egg/commands.ts`, `tests/unit/commands.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/commands.test.ts
import { describe, it, expect, vi } from 'vitest';
import { runCommand, type CommandContext } from '@/components/easter-egg/commands';

const ctx: CommandContext = {
  setTheme: vi.fn(),
  clear: vi.fn(),
  close: vi.fn(),
};

describe('runCommand', () => {
  it('whoami returns identity', () => {
    expect(runCommand('whoami', ctx).output).toMatch(/john mosley/i);
  });
  it('ls projects returns three projects', () => {
    const o = runCommand('ls projects', ctx).output;
    expect(o).toMatch(/self-healing-restore/);
    expect(o).toMatch(/slack-alert-pipeline/);
    expect(o).toMatch(/db-reconciliation-api/);
  });
  it('cat resume.md is the special joke', () => {
    expect(runCommand('cat resume.md', ctx).output).toMatch(/no resume/i);
  });
  it('theme nvidia calls setTheme', () => {
    runCommand('theme nvidia', ctx);
    expect(ctx.setTheme).toHaveBeenCalledWith('nvidia');
  });
  it('unknown returns command not found', () => {
    expect(runCommand('garbage', ctx).output).toMatch(/command not found/i);
  });
  it('help lists commands', () => {
    expect(runCommand('help', ctx).output).toMatch(/whoami/);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- commands
```

- [ ] **Step 3: Implement command parser**

```ts
// components/easter-egg/commands.ts
import type { Theme } from '@/lib/theme-provider';
import { projects } from '@/lib/content/projects';

export type CommandContext = {
  setTheme: (t: Theme) => void;
  clear: () => void;
  close: () => void;
};

export type CommandResult = { output: string; isError?: boolean };

const KNOWN = ['whoami', 'ls', 'cat', 'theme', 'sudo', 'clear', 'help', 'exit'] as const;

export function runCommand(input: string, ctx: CommandContext): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return { output: '' };
  const [cmd, ...rest] = trimmed.split(/\s+/);

  switch (cmd) {
    case 'whoami':
      return { output: 'john mosley · devops engineer · massed compute' };
    case 'ls':
      if (rest[0] === 'projects') {
        return { output: projects.map((p) => `${p.slug}  ${p.title}`).join('\n') };
      }
      return { output: 'projects/  about.md  resume.md' };
    case 'cat':
      if (rest[0] === 'about.md') return { output: 'behavioral neuroscience → comp sci → devops · ku 2025' };
      if (rest[0] === 'resume.md') return { output: 'no resume on file — talk to me directly: john@massedcompute.com' };
      return { output: `cat: ${rest[0] ?? ''}: no such file`, isError: true };
    case 'theme': {
      const t = rest[0] as Theme | undefined;
      if (t && (['nvidia', 'mint', 'cyan'] as const).includes(t)) {
        ctx.setTheme(t);
        return { output: `theme set: ${t}` };
      }
      return { output: 'usage: theme [nvidia|mint|cyan]', isError: true };
    }
    case 'sudo':
      if (rest[0] === 'hire-me') {
        if (typeof window !== 'undefined') window.location.href = 'mailto:john@massedcompute.com?subject=hello';
        return { output: 'opening mail client...' };
      }
      return { output: `sudo: ${rest.join(' ')}: command not allowed`, isError: true };
    case 'clear':
      ctx.clear();
      return { output: '' };
    case 'help':
      return { output: 'commands: ' + KNOWN.join(', ') };
    case 'exit':
      ctx.close();
      return { output: 'goodbye.' };
    default: {
      const closest = KNOWN.find((k) => k.startsWith(cmd[0]));
      const suggest = closest ? ` did you mean '${closest}'?` : '';
      return { output: `moze: command not found: ${cmd}.${suggest}`, isError: true };
    }
  }
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- commands
```

Expected: 6 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add easter-egg command parser"
```

---

## Task 33: TerminalOverlay modal

**Files:**
- Create: `components/easter-egg/TerminalOverlay.tsx`, `tests/component/terminal-overlay.test.tsx`

- [ ] **Step 1: Write tests**

```tsx
// tests/component/terminal-overlay.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/lib/theme-provider';
import { TerminalOverlay } from '@/components/easter-egg/TerminalOverlay';

describe('TerminalOverlay', () => {
  it('opens on tilde key', () => {
    render(<ThemeProvider><TerminalOverlay /></ThemeProvider>);
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.keyDown(window, { key: '~' });
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('runs whoami and shows output', async () => {
    render(<ThemeProvider><TerminalOverlay /></ThemeProvider>);
    fireEvent.keyDown(window, { key: '~' });
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'whoami{Enter}');
    expect(screen.getByText(/john mosley/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- terminal-overlay
```

- [ ] **Step 3: Implement TerminalOverlay**

```tsx
// components/easter-egg/TerminalOverlay.tsx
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
      if (e.key === '~' && !open) { setOpen(true); e.preventDefault(); }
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
    const result = runCommand(input, { setTheme, clear: () => setEntries([]), close: () => setOpen(false) });
    setEntries((prev) => [...prev, { input, result }]);
    setInput('');
  }

  if (!open) return null;
  return (
    <div role="dialog" aria-label="MozeOS terminal" className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[var(--bg)] border border-[var(--border)] rounded-md font-mono text-sm">
        <div className="px-4 py-2 border-b border-[var(--border)] flex justify-between text-xs">
          <span className="text-[var(--primary)]">MozeOS shell</span>
          <button onClick={() => setOpen(false)} aria-label="close terminal" className="text-[var(--text-secondary)]">[×]</button>
        </div>
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
          <div className="text-[var(--text-secondary)]">type `help` for commands. esc or `exit` to close.</div>
          {entries.map((e, i) => (
            <div key={i}>
              <div><span className="text-[var(--primary)]">$</span> {e.input}</div>
              <pre className={`whitespace-pre-wrap ${e.result.isError ? 'text-red-400' : 'text-[var(--text)]'}`}>{e.result.output}</pre>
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
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- terminal-overlay
```

Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add easter-egg terminal overlay"
```

---

## Task 34: KonamiListener

**Files:**
- Create: `components/easter-egg/KonamiListener.tsx`, `tests/component/konami.test.tsx`

- [ ] **Step 1: Write tests**

```tsx
// tests/component/konami.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { KonamiListener } from '@/components/easter-egg/KonamiListener';

const SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

describe('KonamiListener', () => {
  it('fires onMatch on full sequence', () => {
    const onMatch = vi.fn();
    render(<KonamiListener onMatch={onMatch} />);
    SEQ.forEach((k) => fireEvent.keyDown(window, { key: k }));
    expect(onMatch).toHaveBeenCalledTimes(1);
  });
  it('does not fire on partial', () => {
    const onMatch = vi.fn();
    render(<KonamiListener onMatch={onMatch} />);
    SEQ.slice(0, 5).forEach((k) => fireEvent.keyDown(window, { key: k }));
    expect(onMatch).not.toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- konami
```

- [ ] **Step 3: Implement**

```tsx
// components/easter-egg/KonamiListener.tsx
'use client';
import { useEffect, useRef } from 'react';

const SEQUENCE = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export function KonamiListener({ onMatch }: { onMatch: () => void }) {
  const idxRef = useRef(0);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const expected = SEQUENCE[idxRef.current];
      if (e.key.toLowerCase() === expected.toLowerCase() || e.key === expected) {
        idxRef.current += 1;
        if (idxRef.current === SEQUENCE.length) {
          idxRef.current = 0;
          onMatch();
        }
      } else {
        idxRef.current = 0;
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onMatch]);
  return null;
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- konami
```

Expected: 2 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add konami code listener"
```

---

# PHASE K — Side Routes

## Task 35: /now route

**Files:**
- Create: `app/now/page.tsx`

- [ ] **Step 1: Implement**

```tsx
// app/now/page.tsx
import Link from 'next/link';
import { now } from '@/lib/content/now';

export const metadata = { title: 'now · moze.dev', description: 'Currently focused on.' };

export default function NowPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] px-6 md:px-16 py-24 font-mono">
      <Link href="/" className="text-xs text-[var(--text-secondary)] hover:text-[var(--primary)]">← back</Link>
      <div className="max-w-2xl mx-auto mt-12">
        <div className="text-xs text-[var(--primary)] mb-4">$ moze --now</div>
        <h1 className="text-3xl md:text-4xl font-medium tracking-tight mb-8 font-sans">Currently.</h1>
        <ul className="space-y-3 text-base">
          {now.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[var(--primary)]">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-xs text-[var(--text-secondary)]">last updated: {now.lastUpdated}</div>
        <div className="mt-2 text-xs text-[var(--text-secondary)] opacity-70">a <a href="https://nownownow.com" target="_blank" rel="noopener noreferrer" className="underline">/now</a> page.</div>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Smoke test it loads**

```bash
npm run dev &
sleep 4
curl -s http://localhost:3000/now | head -5
kill %1
```

Expected: HTML contains `Currently.`.

- [ ] **Step 3: Commit**

```bash
git add app/now/ && git commit -m "feat: add /now page"
```

---

## Task 36: Custom 404

**Files:**
- Create: `app/not-found.tsx`, `tests/component/not-found.test.tsx`

- [ ] **Step 1: Write the failing test**

```tsx
// tests/component/not-found.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import NotFound from '@/app/not-found';

describe('NotFound', () => {
  it('shows command not found and three suggestions', () => {
    render(<NotFound />);
    expect(screen.getByText(/command not found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /identity/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /work/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- not-found
```

- [ ] **Step 3: Implement**

```tsx
// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)] font-mono px-6">
      <div className="max-w-2xl">
        <div className="text-[var(--primary)] mb-2">$ moze --resolve</div>
        <div className="text-red-400">moze: command not found.</div>
        <div className="text-[var(--text-secondary)] mt-1">did you mean ...?</div>
        <ul className="mt-6 space-y-2">
          <li><Link href="/#identity" className="text-[var(--primary)] hover:underline">→ identity</Link></li>
          <li><Link href="/#work" className="text-[var(--primary)] hover:underline">→ work</Link></li>
          <li><Link href="/#contact" className="text-[var(--primary)] hover:underline">→ contact</Link></li>
        </ul>
        <div className="mt-12 text-xs text-[var(--text-secondary)]"><Link href="/">[ back to /index ]</Link></div>
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- not-found
```

Expected: 1 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "feat: add custom 404 page"
```

---

# PHASE L — Layout & Smooth Scroll

## Task 37: Lenis smooth scroll provider

**Files:**
- Create: `lib/lenis-provider.tsx`

- [ ] **Step 1: Implement**

```tsx
// lib/lenis-provider.tsx
'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { usePrefersReducedMotion } from './reduced-motion';

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    function frame(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduced]);
  return <>{children}</>;
}
```

- [ ] **Step 2: Commit**

```bash
git add lib/lenis-provider.tsx && git commit -m "feat: add lenis smooth scroll provider"
```

---

## Task 38: Compose root layout + page

**Files:**
- Modify: `app/layout.tsx`, `app/page.tsx`

- [ ] **Step 1: Update root layout**

```tsx
// app/layout.tsx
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
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://moze.dev'),
  title: 'moze.dev — DevOps engineer at Massed Compute',
  description: 'Building self-healing automation for GPU cloud infrastructure.',
  openGraph: {
    title: 'moze.dev',
    description: 'DevOps engineer at Massed Compute. Building self-healing automation for GPU cloud infrastructure.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="nvidia" className={`${geist.variable} ${jetbrains.variable}`}>
      <body>
        <a href="#identity" className="sr-only focus:not-sr-only fixed top-2 left-2 z-50 bg-[var(--bg-elevated)] px-3 py-1 text-xs">skip to content</a>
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
```

- [ ] **Step 2: Update home page**

```tsx
// app/page.tsx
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
```

- [ ] **Step 3: Smoke test**

```bash
npm run dev &
sleep 5
curl -s http://localhost:3000 | grep -q "moze" && echo OK || echo MISSING
kill %1
```

Expected: `OK`.

- [ ] **Step 4: 🎨 closed-loop visual verification — full page**

Run dev server, drive Playwright MCP through the entire page in all three themes, both viewports. Iterate until polished.

- [ ] **Step 5: Run all tests**

```bash
npm test && npm run typecheck && npm run lint && npm run build
```

Expected: green.

- [ ] **Step 6: Commit**

```bash
git add . && git commit -m "feat: compose root layout and home page"
```

---

# PHASE M — Accessibility & SEO

## Task 39: Contrast assertions

**Files:**
- Create: `lib/contrast.ts`, `tests/unit/contrast.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/contrast.test.ts
import { describe, it, expect } from 'vitest';
import { contrastRatio } from '@/lib/contrast';

describe('contrastRatio', () => {
  it('returns ~21 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 0);
  });
  it('asserts NVIDIA primary on bg meets AA large-text', () => {
    expect(contrastRatio('#76b900', '#0a0a0a')).toBeGreaterThan(3);
  });
  it('asserts text on bg meets AA body in all themes', () => {
    expect(contrastRatio('#fafafa', '#0a0a0a')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#fafafa', '#0a0a0f')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#fafafa', '#050510')).toBeGreaterThanOrEqual(4.5);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- contrast
```

- [ ] **Step 3: Implement**

```ts
// lib/contrast.ts
function srgbToLin(c: number): number {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}
function lum(hex: string): number {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
}
export function contrastRatio(a: string, b: string): number {
  const la = lum(a);
  const lb = lum(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- contrast
```

Expected: 3 passed.

- [ ] **Step 5: Commit**

```bash
git add . && git commit -m "test: assert WCAG AA contrast across themes"
```

---

## Task 40: Axe accessibility E2E pass

**Files:**
- Create: `tests/e2e/a11y.spec.ts`

- [ ] **Step 1: Write the test**

```ts
// tests/e2e/a11y.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/', '/now', '/__non-existent'];

for (const route of ROUTES) {
  test(`a11y: ${route}`, async ({ page }) => {
    await page.goto(route);
    // Skip boot sequence
    await page.keyboard.press('Escape').catch(() => {});
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious).toEqual([]);
  });
}
```

- [ ] **Step 2: Run**

```bash
npm run test:e2e -- a11y --project=chromium
```

Expected: 3 passed.

- [ ] **Step 3: Commit**

```bash
git add tests/e2e/a11y.spec.ts && git commit -m "test: axe a11y pass on all routes"
```

---

## Task 41: OG image generator

**Files:**
- Create: `app/opengraph-image.tsx`

- [ ] **Step 1: Implement**

```tsx
// app/opengraph-image.tsx
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'moze.dev — DevOps engineer at Massed Compute';

export default async function OG() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', background: '#0a0a0a', color: '#fafafa', padding: 80, fontFamily: 'monospace' }}>
        <div style={{ color: '#76b900', fontSize: 24, letterSpacing: 4 }}>$ moze --identity</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontFamily: 'sans-serif' }}>DevOps engineer at Massed Compute.</div>
          <div style={{ fontSize: 28, color: '#a8a8a8', marginTop: 16 }}>Building self-healing automation for GPU cloud infrastructure.</div>
        </div>
        <div style={{ color: '#76b900', fontSize: 22 }}>moze.dev</div>
      </div>
    ),
    size,
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
npm run build
```

Expected: build succeeds; `/_next/...og` route generated.

- [ ] **Step 3: Commit**

```bash
git add app/opengraph-image.tsx && git commit -m "feat: add OG image via next/og"
```

---

## Task 42: robots.txt + sitemap

**Files:**
- Create: `app/robots.ts`, `app/sitemap.ts`

- [ ] **Step 1: Implement**

```ts
// app/robots.ts
import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/' }], sitemap: 'https://moze.dev/sitemap.xml' };
}
```

```ts
// app/sitemap.ts
import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://moze.dev', lastModified: new Date(), priority: 1.0 },
    { url: 'https://moze.dev/now', lastModified: new Date(), priority: 0.6 },
  ];
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build && curl -s http://localhost:3000/robots.txt 2>/dev/null | head
```

- [ ] **Step 3: Commit**

```bash
git add app/robots.ts app/sitemap.ts && git commit -m "feat: add robots.txt and sitemap"
```

---

# PHASE N — QA & Performance

## Task 43: E2E smoke flow

**Files:**
- Create: `tests/e2e/full-flow.spec.ts`

- [ ] **Step 1: Implement**

```ts
// tests/e2e/full-flow.spec.ts
import { test, expect } from '@playwright/test';

test('full home page flow', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Escape');

  await expect(page.getByText('DevOps engineer at Massed Compute.')).toBeVisible();
  await expect(page.getByText('Self-Healing VM Restore Pipeline')).toBeVisible();
  await expect(page.getByText('Slack Alert Pipeline')).toBeVisible();
  await expect(page.getByText('Database Reconciliation API')).toBeVisible();

  // Theme switcher cycles
  const switcher = page.getByRole('button', { name: /theme/i });
  await switcher.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'mint');
  await switcher.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'cyan');

  // Easter egg opens
  await page.keyboard.press('~');
  await expect(page.getByRole('dialog', { name: /MozeOS/i })).toBeVisible();
  await page.getByRole('textbox').fill('whoami');
  await page.getByRole('textbox').press('Enter');
  await expect(page.getByText(/john mosley/i)).toBeVisible();

  // Self-healing playground triggers
  await page.keyboard.press('Escape');
  const trigger = page.getByRole('button', { name: /trigger restore failure/i });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(page.getByText(/restore failed/i)).toBeVisible({ timeout: 5000 });
});
```

- [ ] **Step 2: Run**

```bash
npm run test:e2e -- full-flow --project=chromium
```

Expected: 1 passed.

- [ ] **Step 3: Commit**

```bash
git add tests/e2e/full-flow.spec.ts && git commit -m "test: full home page e2e flow"
```

---

## Task 44: Visual regression baseline

**Files:**
- Create: `tests/e2e/visual.spec.ts`

- [ ] **Step 1: Implement**

```ts
// tests/e2e/visual.spec.ts
import { test, expect } from '@playwright/test';

const THEMES = ['nvidia', 'mint', 'cyan'] as const;

for (const theme of THEMES) {
  test(`visual ${theme} desktop`, async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Escape');
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page).toHaveScreenshot(`home-${theme}-desktop.png`, { maxDiffPixelRatio: 0.05 });
  });
}
```

- [ ] **Step 2: Generate baselines**

```bash
npm run test:e2e -- visual --project=chromium --update-snapshots
```

- [ ] **Step 3: Re-run to confirm match**

```bash
npm run test:e2e -- visual --project=chromium
```

Expected: 3 passed.

- [ ] **Step 4: Commit**

```bash
git add tests/e2e/visual.spec.ts tests/e2e/visual.spec.ts-snapshots && git commit -m "test: add visual regression baselines per theme"
```

---

## Task 45: Lighthouse CI gate

**Files:**
- Modify: `.github/workflows/ci.yml` (already in place from Task 4) — verify it runs locally.

- [ ] **Step 1: Run Lighthouse locally**

```bash
npm run build && npx @lhci/cli@latest autorun --collect.url=http://localhost:3000/ 2>&1 | tail -20
```

Expected: assertions pass; if any score < threshold, iterate (compress images, lazy-load, audit bundle) until they do.

- [ ] **Step 2: Bundle audit**

```bash
npx next build && npx -y @next/bundle-analyzer 2>&1 | tail -10 || true
ls -la .next/static/chunks | head
```

Confirm initial JS bundle gz < 200KB. If over, find the culprit (likely R3F not lazy enough) and address.

- [ ] **Step 3: Commit any fixes**

```bash
git add . && git commit -m "perf: enforce lighthouse + bundle budgets"
```

---

## Task 46: Run simplify + code-review

**Files:** all

- [ ] **Step 1: Invoke `simplify` skill** on the entire `components/` and `lib/` directories, applying recommended cleanups.

- [ ] **Step 2: Invoke `code-review` skill** on the diff since the initial commit; apply the receiving-code-review skill to evaluate each suggestion rigorously and act on the ones that pass scrutiny.

- [ ] **Step 3: Run final verification**

```bash
npm test && npm run typecheck && npm run lint && npm run build && npm run test:e2e
```

Expected: all green.

- [ ] **Step 4: Commit**

```bash
git add . && git commit -m "chore: simplify + code-review pass"
```

---

# PHASE O — Deployment

## Task 47: Push to GitHub

**Files:** none

- [ ] **Step 1: Create remote repo via gh**

```bash
gh repo create j-mose/moze-dev --public --source=. --remote=origin --description="moze.dev — personal site"
```

If `gh` is not authenticated, prompt user to run `gh auth login` interactively.

- [ ] **Step 2: Push**

```bash
git branch -M main
git push -u origin main
```

- [ ] **Step 3: Confirm CI is green**

```bash
gh run watch
```

Expected: all jobs (unit-and-types, e2e, lighthouse) pass.

---

## Task 48: Vercel deploy

**Files:** none

- [ ] **Step 1: Link to Vercel**

User-driven (auto mode pause): tell user to run `vercel link` and follow prompts to import the GitHub repo. Once linked, `vercel --prod` will deploy.

- [ ] **Step 2: Verify production URL**

After Vercel link, fetch the deployment URL via `vercel ls` and visit; confirm:
- Boot sequence plays
- All sections render
- Theme switcher cycles
- `~` opens terminal
- `/now` and `/404` work

- [ ] **Step 3: Custom domain**

User registers desired domain. Once acquired, add via Vercel dashboard. (Plan does not block on this — site is launchable on `*.vercel.app`.)

---

## Task 49: Final smoke + announcement

**Files:** none

- [ ] **Step 1: Production smoke checklist**

Visit production URL and verify, in order:

1. Boot sequence plays once and is skippable
2. Hero renders with particles + 3D GPU
3. About has timeline with 3 nodes
4. Work has 3 cards; self-healing playground runs end-to-end
5. Stack pills + polyhedron render
6. Contact links open correctly
7. Theme switcher cycles all three
8. `~` opens terminal; commands work
9. `/now` loads
10. Random 404 path shows custom 404
11. Lighthouse on production: Perf ≥ 90, A11y ≥ 95, Best Practices = 100, SEO = 100

- [ ] **Step 2: Tag v1**

```bash
git tag v1.0.0 && git push --tags
```

---

## Task 50: Memory + handoff

**Files:** none

- [ ] **Step 1: Save key project memories**

Save to `~/.claude/projects/-Users-johnmosley-personal-webiste/memory/`:
- `project_moze_website.md` — moze.dev site shipped, NVIDIA palette, three themes, MozeOS metaphor
- `feedback_design_loop.md` — when iterating on visual sections, use the Playwright-MCP screenshot loop documented in the spec

- [ ] **Step 2: Notify user**

End-of-plan summary: site is live, key URLs, what's left to polish (real audio files for sound toggle, photo, real domain).

---

# Self-Review

**Spec coverage check:**

- §1 Goals/audience → covered by overall site (Tasks 16, 18, 24, 27, 28).
- §2 MozeOS metaphor → BootSequence (Task 13), TerminalOverlay (Task 33), UptimeFooter (Task 31), 404 (Task 36), ThemeSwitcher (Task 8). ✓
- §2 Voice (no first/third person) → enforced in content modules (Task 10) and section composition tasks. Reviewer must catch any drift in iteration. ✓
- §2 Three themes → Task 6 (tokens) + Task 7 (provider) + Task 8 (switcher). ✓
- §2 Typography (Geist + JetBrains Mono via next/font) → Task 5; Drei needs an extra woff (Task 26). ✓
- §3 Hero / About / Work / Stack / Contact → Tasks 16, 18, 24, 27, 28. ✓
- §3 Side routes /now and 404 → Tasks 35, 36. ✓
- §3 Easter eggs (~, konami) → Tasks 32, 33, 34. ✓
- §4 Tech stack → Tasks 1, 2. ✓
- §4 Component decomposition → matches the tree in this plan exactly. ✓
- §4 Project type → Task 10 (`Project` and `PlaygroundConfig` types). ✓
- §5 Animation strategy (boot timing, scroll, 3D lazy, page transitions, hover, reduced motion) → Tasks 11, 13, 14, 15, 17, 19, 37, 38; reduced motion in Task 9 + threaded through R3F components. View Transitions API mentioned in spec — handled implicitly via `next/link` (no explicit toggle needed in App Router). ✓
- §6 Plugin integration → frontend-design invoked at Tasks 16, 18, 20, 21, 22, 24, 26; playground at Task 23; simplify+code-review at Task 46; verification-before-completion through "🎨 closed-loop visual verification" steps. ✓
- §7 Error handling / edge cases (no-JS, WebGL fallback, mobile) → SSR via App Router default; fallbacks shipped in Tasks 15, 17, 20, 21, 22, 26; mobile breakpoints in Tasks 16, 18, 27. ✓
- §8 Accessibility → skip-link in Task 38; aria-live in Task 13; aria-labels throughout; axe in Task 40; contrast in Task 39. ✓
- §9 Testing (Vitest, Playwright, axe, visual, perf) → Tasks 3, 4, 40, 43, 44, 45. ✓
- §10 Deployment → Tasks 47, 48. ✓
- §11 Performance budgets → Task 45. ✓
- §12 Out of scope → respected (no CMS, no blog, no resume PDF, photo slot empty). ✓
- §13 Open questions → Task 48 covers domain; easter-egg shipped in v1 (Task 33). ✓

**Placeholder scan:** none of the forbidden patterns ("TBD", "implement later", "similar to Task N", or steps without code). The two real-world deferred items — domain registration and final audio files — are correctly carved out as user-action steps in Tasks 30 (placeholder sounds) and 48 (custom domain), not as dev work.

**Type consistency:** `PlaygroundConfig` and `Project` defined in Task 10 are imported in Tasks 23 and 24. `Theme` from `theme-provider` (Task 7) is imported in Tasks 8 and 32. `BootLine` / `BootSpeed` from boot-script (Task 11) are used in Task 13. `polyhedronFaces` from stack content (Task 10) is used in Task 26. `formatUptime` from Task 31 is used in same task. Names consistent. ✓

**Skill invocations:** every visual section task explicitly calls out frontend-design before implementation; every section ends with the closed-loop verification pattern; final QA pass invokes simplify and code-review. The user's request for a "closed loop" is satisfied.

Plan ready.

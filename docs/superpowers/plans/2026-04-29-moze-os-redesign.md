# Moze-OS Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the scrolling-section site with a terminal-OS experience — hero with launch button, fast boot sequence, luminous "mozeOS" glow, then a left-pane terminal that navigates a virtual filesystem and fades file pages into the right half.

**Architecture:** Single new dynamic route `/moze-os/[[...path]]` is the OS app. URL is the source of truth for `pwd`. Pure logic (filesystem tree, command dispatcher, prompt formatter) is TDD'd in `lib/moze-os/`. UI is a small set of focused components in `components/moze-os/`. A single `<PointCloud>` effect parameterized per page provides the shared "drifting points + tracing lines" aesthetic. Most existing scroll-section components are deleted.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind v4 with CSS custom properties, Motion (framer-motion successor), Vitest + Testing Library, Playwright, no new runtime deps required.

**Spec:** `docs/superpowers/specs/2026-04-29-moze-os-redesign.md`

---

## File Structure

**Create:**
- `lib/moze-os/filesystem.ts` — typed FS tree, path resolver, list/get/exists
- `lib/moze-os/commands.ts` — command parser + dispatcher (replaces `components/easter-egg/commands.ts`)
- `lib/moze-os/prompt.ts` — format prompt string from URL path
- `lib/moze-os/boot-script.ts` — expanded log lines (replaces `components/boot/boot-script.ts`)
- `components/moze-os/MozeOS.tsx` — app shell (boot → glow → terminal phases)
- `components/moze-os/BootSequence.tsx` — fast whole-line append boot (replaces `components/boot/BootSequence.tsx`)
- `components/moze-os/MozeLogo.tsx` — luminous title moment
- `components/moze-os/Terminal.tsx` — left-pane: prompt, scroll-back, input, command exec
- `components/moze-os/FileBrowser.tsx` — `ls` rendering with arrow-key file selection
- `components/moze-os/FilePage.tsx` — right-pane wrapper that picks page component by path
- `components/moze-os/StatusBar.tsx` — bottom strip: cheatsheet + uptime
- `components/moze-os/pages/AboutMe.tsx`
- `components/moze-os/pages/AboutStory.tsx`
- `components/moze-os/pages/Skills.tsx`
- `components/moze-os/pages/Contact.tsx`
- `components/moze-os/pages/Now.tsx`
- `components/moze-os/pages/Project.tsx`
- `components/effects/PointCloud.tsx`
- `app/moze-os/[[...path]]/page.tsx` — single dynamic route
- `tests/unit/filesystem.test.ts`, `prompt.test.ts`
- `tests/component/moze-os/*.test.tsx` — one per component
- `tests/e2e/moze-os.spec.ts`

**Modify:**
- `app/page.tsx` — strip Boot/About/Work/Stack imports; add `<LaunchButton>` to hero
- `app/layout.tsx` — strip ThemeSwitcher/SoundToggle/Nav/UptimeFooter/TerminalOverlay/SoundProvider/LenisProvider
- `app/not-found.tsx` — restyled to match terminal aesthetic (already terminal-ish, light tweak)
- `components/hero/Hero.tsx` — add `<LaunchButton>` near scroll prompt
- `tests/unit/commands.test.ts` — rewrite for new command set
- `tests/component/boot-sequence.test.tsx` — rewrite for new BootSequence

**Delete (whole files & directories):**
- `app/now/page.tsx` (content moves to FS)
- `app/opengraph-image.tsx` — keep (still useful for OG)
- `components/boot/` (entire directory; replaced by `components/moze-os/BootSequence.tsx`)
- `components/about/` (entire directory)
- `components/work/` (entire directory)
- `components/stack/` (entire directory)
- `components/contact/` (entire directory)
- `components/easter-egg/` (entire directory)
- `components/chrome/Nav.tsx`
- `components/chrome/SoundToggle.tsx`
- `components/chrome/ThemeSwitcher.tsx` (logic moves into `commands.ts theme` handler)
- `components/chrome/UptimeFooter.tsx`
- `lib/sound-provider.tsx`
- `public/sounds/` (entire directory)
- All deleted-component test files

**Keep untouched:**
- `components/hero/ParticleNetwork.tsx`
- `components/hero/GPUModel.tsx` (TODO — revisit later)
- `components/ui/TerminalLine.tsx` (still useful elsewhere)
- `lib/theme-provider.tsx`
- `lib/lenis-provider.tsx`
- `lib/reduced-motion.ts`
- `lib/contrast.ts`, `lib/format-uptime.ts` and their tests
- `lib/content/{about,projects,stack,now}.ts`

---

## Closed-Loop Build Pattern

Most tasks are TDD: write failing test → run (red) → implement → run (green) → commit. UI tasks include a 🎨 closed-loop visual verification step using Playwright MCP (drive the dev server, screenshot, iterate until it matches the spec).

Dev server runs on **port 4000** for the rest of this plan: `PORT=4000 npm run dev`.

---

# PHASE A — Checkpoint

## Task 1: Commit current uncommitted work as a safety checkpoint

**Goal:** Preserve the half-finished scroll-section build so we can roll back if the redesign goes sideways. **Requires user permission per CLAUDE.md.**

**Files:** all currently modified + untracked.

- [ ] **Step 1: Verify state**

```bash
git status -s
git log --oneline -3
```

Expected: branch is `feat/implementation`; ~20 files modified or untracked.

- [ ] **Step 2: Ask user for permission to commit checkpoint**

Wait for explicit "yes, commit" before proceeding. Per CLAUDE.md, no auto-commit.

- [ ] **Step 3: Stage tracked + new code files only**

Skip the screenshot PNGs in the project root (they're scratch artifacts). Stage:

```bash
git add app/layout.tsx app/page.tsx app/not-found.tsx app/now app/opengraph-image.tsx app/robots.ts app/sitemap.ts \
        components/chrome components/contact components/easter-egg components/stack components/work \
        components/hero/GPUModel.tsx \
        lib/sound-provider.tsx lib/format-uptime.ts lib/lenis-provider.tsx lib/contrast.ts \
        public/fonts public/sounds \
        tests/component/contact.test.tsx tests/component/sound-provider.test.tsx tests/component/terminal-overlay.test.tsx tests/component/konami.test.tsx tests/component/not-found.test.tsx tests/component/language-pills.test.tsx \
        tests/unit/format-uptime.test.ts tests/unit/commands.test.ts tests/unit/contrast.test.ts \
        tests/e2e/a11y.spec.ts tests/e2e/full-flow.spec.ts tests/e2e/visual.spec.ts \
        docs/superpowers/specs/2026-04-29-moze-os-redesign.md
```

- [ ] **Step 4: Commit**

```bash
git commit -m "$(cat <<'EOF'
feat: scroll-section build (checkpoint before moze-os redesign)

Snapshot of the section-based site (Hero, About, Work, Stack,
Contact, easter egg, /now, contrast, OG, robots, sitemap, E2E
specs) before pivoting to the terminal-OS redesign documented in
docs/superpowers/specs/2026-04-29-moze-os-redesign.md.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

- [ ] **Step 5: Verify clean tree (apart from screenshots)**

```bash
git status
```

Expected: only screenshot PNGs and `.playwright-mcp/` remain untracked.

---

# PHASE B — Foundation logic (pure, TDD-friendly)

## Task 2: Filesystem data + path resolver

**Files:**
- Create: `lib/moze-os/filesystem.ts`, `tests/unit/filesystem.test.ts`

- [ ] **Step 1: Write failing tests**

```ts
// tests/unit/filesystem.test.ts
import { describe, it, expect } from 'vitest';
import { ROOT, resolvePath, getNode, listDir, isFile, isDir } from '@/lib/moze-os/filesystem';

describe('filesystem', () => {
  it('ROOT is /home/moze with about/skills/projects/contact/now', () => {
    const names = ROOT.children!.map((c) => c.name).sort();
    expect(names).toEqual(['about', 'contact', 'now', 'projects', 'skills']);
  });

  it('resolves absolute path /home/moze/about', () => {
    const p = resolvePath('/home/moze/about', '/home/moze');
    expect(p).toBe('/home/moze/about');
  });

  it('resolves relative path about/me from /home/moze', () => {
    expect(resolvePath('about/me', '/home/moze')).toBe('/home/moze/about/me');
  });

  it('resolves ~ to /home/moze', () => {
    expect(resolvePath('~', '/home/moze/about')).toBe('/home/moze');
    expect(resolvePath('~/about/me', '/home/moze')).toBe('/home/moze/about/me');
  });

  it('resolves .. and . segments', () => {
    expect(resolvePath('..', '/home/moze/about')).toBe('/home/moze');
    expect(resolvePath('../skills', '/home/moze/about')).toBe('/home/moze/skills');
    expect(resolvePath('./me', '/home/moze/about')).toBe('/home/moze/about/me');
  });

  it('cannot escape past /home/moze with ..', () => {
    expect(resolvePath('../../..', '/home/moze')).toBe('/home/moze');
  });

  it('getNode returns null for missing path', () => {
    expect(getNode('/home/moze/nope')).toBeNull();
  });

  it('getNode returns the about file leaves', () => {
    expect(getNode('/home/moze/about/me')?.name).toBe('me');
    expect(getNode('/home/moze/about/me')?.kind).toBe('file');
  });

  it('listDir returns child names sorted dirs-first', () => {
    expect(listDir('/home/moze')).toEqual([
      { name: 'about', kind: 'dir' },
      { name: 'projects', kind: 'dir' },
      { name: 'contact', kind: 'file' },
      { name: 'now', kind: 'file' },
      { name: 'skills', kind: 'file' },
    ]);
  });

  it('isFile / isDir helpers', () => {
    expect(isFile('/home/moze/skills')).toBe(true);
    expect(isDir('/home/moze/about')).toBe(true);
    expect(isFile('/home/moze/about')).toBe(false);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
PORT=4000 npm test -- filesystem
```

Expected: all fail (module missing).

- [ ] **Step 3: Implement**

```ts
// lib/moze-os/filesystem.ts
import { projects } from '@/lib/content/projects';

export type FsKind = 'file' | 'dir';
export type FsNode = {
  name: string;
  kind: FsKind;
  children?: FsNode[];
};

const projectFiles: FsNode[] = projects.map((p) => ({ name: p.slug, kind: 'file' as const }));

export const ROOT: FsNode = {
  name: 'moze',
  kind: 'dir',
  children: [
    {
      name: 'about',
      kind: 'dir',
      children: [
        { name: 'me', kind: 'file' },
        { name: 'story', kind: 'file' },
      ],
    },
    { name: 'skills', kind: 'file' },
    { name: 'projects', kind: 'dir', children: projectFiles },
    { name: 'contact', kind: 'file' },
    { name: 'now', kind: 'file' },
  ],
};

export const HOME = '/home/moze';

export function resolvePath(input: string, cwd: string): string {
  if (!input) return cwd;
  let raw = input.startsWith('~') ? HOME + input.slice(1) : input;
  if (!raw.startsWith('/')) raw = cwd + (cwd.endsWith('/') ? '' : '/') + raw;
  const segments = raw.split('/').filter(Boolean);
  const homeSegments = HOME.split('/').filter(Boolean);
  const stack: string[] = [];
  for (const seg of segments) {
    if (seg === '.') continue;
    if (seg === '..') {
      if (stack.length > homeSegments.length) stack.pop();
      continue;
    }
    stack.push(seg);
  }
  if (stack.length < homeSegments.length) return HOME;
  return '/' + stack.join('/');
}

export function getNode(absPath: string): FsNode | null {
  if (absPath === HOME) return ROOT;
  if (!absPath.startsWith(HOME + '/')) return null;
  const rel = absPath.slice(HOME.length + 1).split('/').filter(Boolean);
  let cur: FsNode = ROOT;
  for (const seg of rel) {
    const next = cur.children?.find((c) => c.name === seg);
    if (!next) return null;
    cur = next;
  }
  return cur;
}

export function listDir(absPath: string): { name: string; kind: FsKind }[] {
  const node = getNode(absPath);
  if (!node || node.kind !== 'dir' || !node.children) return [];
  return [...node.children]
    .sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === 'dir' ? -1 : 1;
      return a.name.localeCompare(b.name);
    })
    .map((c) => ({ name: c.name, kind: c.kind }));
}

export function isFile(absPath: string): boolean {
  return getNode(absPath)?.kind === 'file';
}
export function isDir(absPath: string): boolean {
  return getNode(absPath)?.kind === 'dir';
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- filesystem
```

Expected: 9 passed.

- [ ] **Step 5: Commit**

```bash
git add lib/moze-os/filesystem.ts tests/unit/filesystem.test.ts
git commit -m "feat(moze-os): add typed filesystem tree + path resolver" --signoff=false
```

(Use the standard HEREDOC commit style with the Co-Authored-By line for all subsequent commits — abbreviated as `[std-commit]` from here.)

---

## Task 3: Prompt formatter

**Files:**
- Create: `lib/moze-os/prompt.ts`, `tests/unit/prompt.test.ts`

- [ ] **Step 1: Write failing test**

```ts
// tests/unit/prompt.test.ts
import { describe, it, expect } from 'vitest';
import { formatPrompt, urlPathToFsPath, fsPathToUrlPath } from '@/lib/moze-os/prompt';

describe('prompt', () => {
  it('home is ~', () => {
    expect(formatPrompt('/home/moze')).toBe('moze@dev:~$');
  });
  it('subdirs are tilde-prefixed', () => {
    expect(formatPrompt('/home/moze/about')).toBe('moze@dev:~/about$');
    expect(formatPrompt('/home/moze/projects/self-healing-restore')).toBe('moze@dev:~/projects/self-healing-restore$');
  });

  it('urlPathToFsPath converts URL segments to FS path', () => {
    expect(urlPathToFsPath([])).toBe('/home/moze');
    expect(urlPathToFsPath(['about', 'me'])).toBe('/home/moze/about/me');
  });

  it('fsPathToUrlPath converts back', () => {
    expect(fsPathToUrlPath('/home/moze')).toBe('/moze-os');
    expect(fsPathToUrlPath('/home/moze/about/me')).toBe('/moze-os/about/me');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- prompt
```

- [ ] **Step 3: Implement**

```ts
// lib/moze-os/prompt.ts
import { HOME } from './filesystem';

export function formatPrompt(absPath: string): string {
  const tail = absPath === HOME ? '' : absPath.slice(HOME.length);
  return `moze@dev:~${tail}$`;
}

export function urlPathToFsPath(segments: string[]): string {
  if (!segments.length) return HOME;
  return HOME + '/' + segments.join('/');
}

export function fsPathToUrlPath(absPath: string): string {
  if (absPath === HOME) return '/moze-os';
  return '/moze-os' + absPath.slice(HOME.length);
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- prompt
```

Expected: 4 passed.

- [ ] **Step 5: Commit**

```bash
git add lib/moze-os/prompt.ts tests/unit/prompt.test.ts
git commit -m "feat(moze-os): add prompt formatter + URL<->FS path mapping" [std-commit]
```

---

## Task 4: Boot script content

**Files:**
- Create: `lib/moze-os/boot-script.ts`

No test (data only — count is asserted in BootSequence test).

- [ ] **Step 1: Implement**

```ts
// lib/moze-os/boot-script.ts
// Mix of plausible boot lines + dry humor. Total ~90 lines so 25 lines/sec lands ~3.6s.
// Content placeholder OK per spec §10; can be edited freely without code changes.

export const bootScript: readonly string[] = [
  '$ moze --boot',
  '[ok] kernel loaded',
  '[ok] mounting /identity ........... done',
  '[ok] mounting /projects ........... done',
  '[ok] mounting /opt/automation ..... done',
  '[init] resolving network topology',
  '[init] connecting to gpu-cloud.massed',
  '[init] handshake.tls.v1.3 negotiated',
  '[ok] subscribing to alert pipeline',
  '[ok] removing cobwebs',
  '[ok] briefing the cat on incoming users',
  '[init] sourcing existential dread → /dev/null',
  '[ok] /etc/personality applied',
  '[init] scanning for unfinished side projects',
  '[warn] 47 unfinished side projects detected',
  '[ok] ignoring unfinished side projects',
  '[init] loading bash aliases',
  '[ok] alias `please` = `sudo`',
  '[ok] alias `pls` = `sudo`',
  '[init] starting cron jobs',
  '[ok] cron: hydrate.daily scheduled',
  '[ok] cron: imposter-syndrome.weekly scheduled',
  '[init] reticulating splines',
  '[init] rounding edges',
  '[init] aligning pixels',
  '[ok] pixels aligned within 0.3px tolerance',
  '[init] warming caches',
  '[ok] cache warmth: 87°F',
  '[init] negotiating with garbage collector',
  '[warn] garbage collector demands 2 oranges',
  '[ok] garbage collector pacified',
  '[init] mounting /var/log/regrets',
  '[warn] /var/log/regrets at 94% capacity',
  '[ok] rotating /var/log/regrets',
  '[init] configuring keyboard layout',
  '[ok] keyboard: us-mechanical',
  '[init] auditing semicolons',
  '[ok] 14,832 semicolons accounted for',
  '[init] starting /etc/curiosity',
  '[ok] curiosity online',
  '[init] checking dependencies of dependencies',
  '[ok] dependency depth: 47 layers',
  '[ok] /opt/coffee mounted (read-write)',
  '[init] tuning rubber duck',
  '[ok] rubber duck listening',
  '[init] gathering stand-up notes',
  '[ok] stand-up notes archived',
  '[init] composing thoughtful replies',
  '[ok] thoughtful replies queued (3 drafts)',
  '[init] indexing /home/moze/projects',
  '[ok] 3 projects indexed',
  '[init] verifying brand colors',
  '[ok] --primary: ok',
  '[ok] --bg: ok',
  '[init] checking dark mode preference',
  '[ok] dark mode: enforced',
  '[init] starting /etc/automation',
  '[ok] automation philosophy mounted',
  '[init] disabling notifications',
  '[ok] notifications: silenced',
  '[init] sourcing ~/.bashrc',
  '[ok] ~/.bashrc evaluated',
  '[init] negotiating with NPM',
  '[ok] NPM appeased (offering: 1 sacrifice)',
  '[init] starting language servers',
  '[ok] tsserver: pid 4221',
  '[ok] eslint-server: pid 4222',
  '[ok] prettier: pid 4223 (silenced)',
  '[init] inviting muses',
  '[ok] 1 muse responded',
  '[init] running pre-flight checks',
  '[ok] vibes: nominal',
  '[ok] caffeine: sufficient',
  '[ok] determination: high',
  '[init] booting moze-os',
  '[ok] /sbin/init started',
  '[ok] runlevel: terminal',
  '[init] mounting /home/moze',
  '[ok] /home/moze mounted',
  '[init] starting shell',
  '[ok] shell: bash 5.2 (mock)',
  '[ok] motd loaded',
  '[init] one moment...',
  '[ok] welcome.',
] as const;

export const BOOT_LINE_INTERVAL_MS = 38; // ~26 lines/sec
export const BOOT_HOLD_AFTER_MS = 200;
export const BLACK_SCREEN_MS = 1500;
export const LOGO_FADE_MS = 1200;
export const LOGO_HOLD_MS = 800;
```

- [ ] **Step 2: Commit**

```bash
git add lib/moze-os/boot-script.ts
git commit -m "feat(moze-os): add expanded boot script + timing constants" [std-commit]
```

---

## Task 5: Command parser/dispatcher

**Files:**
- Create: `lib/moze-os/commands.ts`, `tests/unit/moze-os-commands.test.ts`

- [ ] **Step 1: Write failing tests**

```ts
// tests/unit/moze-os-commands.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { runCommand, type CommandContext } from '@/lib/moze-os/commands';

function makeCtx(over: Partial<CommandContext> = {}): CommandContext {
  return {
    cwd: '/home/moze',
    setCwd: vi.fn(),
    openFile: vi.fn(),
    closeFile: vi.fn(),
    setTheme: vi.fn(),
    getTheme: () => 'nvidia',
    clear: vi.fn(),
    shutdown: vi.fn(),
    restart: vi.fn(),
    ...over,
  };
}

describe('runCommand — standard', () => {
  it('pwd prints cwd as ~ form', () => {
    const r = runCommand('pwd', makeCtx());
    expect(r.lines.join('\n')).toContain('~');
  });

  it('ls at root lists about/projects/contact/now/skills', () => {
    const r = runCommand('ls', makeCtx());
    const out = r.lines.join('\n');
    expect(out).toMatch(/about/);
    expect(out).toMatch(/projects/);
    expect(out).toMatch(/skills/);
  });

  it('ls returns directory listing including the kind tag', () => {
    const r = runCommand('ls', makeCtx());
    expect(r.directoryListing).toBeDefined();
    expect(r.directoryListing!.length).toBeGreaterThan(0);
  });

  it('cd about updates cwd to /home/moze/about', () => {
    const ctx = makeCtx();
    runCommand('cd about', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/about');
  });

  it('cd into a file errors', () => {
    const ctx = makeCtx({ cwd: '/home/moze' });
    const r = runCommand('cd skills', ctx);
    expect(r.lines.join('\n')).toMatch(/Not a directory/);
    expect(ctx.setCwd).not.toHaveBeenCalled();
  });

  it('cd to nonexistent errors', () => {
    const r = runCommand('cd nope', makeCtx());
    expect(r.lines.join('\n')).toMatch(/No such file or directory/);
  });

  it('cat opens file', () => {
    const ctx = makeCtx({ cwd: '/home/moze' });
    const r = runCommand('cat skills', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/skills');
    expect(r.lines.join('\n')).toBe('');
  });

  it('cat on directory errors with bash phrasing', () => {
    const r = runCommand('cat about', makeCtx());
    expect(r.lines.join('\n')).toMatch(/Is a directory/);
  });

  it('cat on nonexistent errors', () => {
    const r = runCommand('cat nope', makeCtx());
    expect(r.lines.join('\n')).toMatch(/No such file/);
  });

  it('tree prints ascii tree with at least 8 lines', () => {
    const r = runCommand('tree', makeCtx());
    expect(r.lines.length).toBeGreaterThanOrEqual(8);
    expect(r.lines.join('\n')).toMatch(/about/);
    expect(r.lines.join('\n')).toMatch(/projects/);
  });

  it('clear calls ctx.clear', () => {
    const ctx = makeCtx();
    runCommand('clear', ctx);
    expect(ctx.clear).toHaveBeenCalled();
  });

  it('help lists every public command', () => {
    const out = runCommand('help', makeCtx()).lines.join('\n');
    ['cd','ls','cat','pwd','tree','clear','help','whoami','history','apt list','ps','ping moze','theme','restart','shutdown','exit'].forEach((c) => {
      expect(out).toMatch(new RegExp(c.replace(' ', '\\s+')));
    });
  });
});

describe('runCommand — shortcuts', () => {
  it('whoami opens about/me', () => {
    const ctx = makeCtx();
    runCommand('whoami', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/about/me');
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/about/me');
  });

  it('history opens about/story', () => {
    const ctx = makeCtx();
    runCommand('history', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/about/story');
  });

  it('apt list opens skills', () => {
    const ctx = makeCtx();
    runCommand('apt list', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/skills');
  });

  it('ps cds to projects but does NOT open a panel', () => {
    const ctx = makeCtx();
    runCommand('ps', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/projects');
    expect(ctx.openFile).not.toHaveBeenCalled();
  });

  it('ping moze opens contact', () => {
    const ctx = makeCtx();
    runCommand('ping moze', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/contact');
  });
});

describe('runCommand — lifecycle', () => {
  it.each(['exit','shutdown','poweroff'])('%s calls shutdown', (cmd) => {
    const ctx = makeCtx();
    runCommand(cmd, ctx);
    expect(ctx.shutdown).toHaveBeenCalled();
  });

  it.each(['restart','reload'])('%s calls restart', (cmd) => {
    const ctx = makeCtx();
    runCommand(cmd, ctx);
    expect(ctx.restart).toHaveBeenCalled();
  });
});

describe('runCommand — theme', () => {
  it('theme nvidia/mint/cyan all dispatch setTheme', () => {
    for (const t of ['nvidia','mint','cyan']) {
      const ctx = makeCtx();
      runCommand(`theme ${t}`, ctx);
      expect(ctx.setTheme).toHaveBeenCalledWith(t);
    }
  });

  it('bare theme prints current', () => {
    const r = runCommand('theme', makeCtx({ getTheme: () => 'mint' }));
    expect(r.lines.join('\n')).toMatch(/mint/);
  });

  it('invalid theme prints usage', () => {
    const r = runCommand('theme purple', makeCtx());
    expect(r.lines.join('\n')).toMatch(/usage/);
  });
});

describe('runCommand — unknown', () => {
  it('unknown returns command not found', () => {
    const r = runCommand('garbage', makeCtx());
    expect(r.lines.join('\n')).toMatch(/command not found/i);
  });
  it('empty input is a no-op', () => {
    const r = runCommand('', makeCtx());
    expect(r.lines).toEqual([]);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- moze-os-commands
```

- [ ] **Step 3: Implement**

```ts
// lib/moze-os/commands.ts
import { HOME, listDir, isDir, isFile, getNode, ROOT, type FsNode } from './filesystem';
import { resolvePath } from './filesystem';
import { formatPrompt } from './prompt';
import type { Theme } from '@/lib/theme-provider';

export type CommandContext = {
  cwd: string;
  setCwd: (path: string) => void;
  openFile: (path: string) => void;
  closeFile: () => void;
  setTheme: (t: Theme) => void;
  getTheme: () => Theme;
  clear: () => void;
  shutdown: () => void;
  restart: () => void;
};

export type CommandResult = {
  lines: string[];
  directoryListing?: { name: string; kind: 'file' | 'dir' }[];
};

const VALID_THEMES: readonly Theme[] = ['nvidia', 'mint', 'cyan'];

const PUBLIC_COMMANDS = [
  'cd', 'ls', 'cat', 'pwd', 'tree', 'clear', 'help',
  'whoami', 'history', 'apt list', 'ps', 'ping moze',
  'theme', 'restart', 'reload', 'shutdown', 'poweroff', 'exit',
];

function tildify(p: string): string {
  return p === HOME ? '~' : '~' + p.slice(HOME.length);
}

function asciiTree(node: FsNode, prefix: string, isLast: boolean, lines: string[]): void {
  const connector = prefix === '' ? '' : isLast ? '└── ' : '├── ';
  lines.push(prefix + connector + node.name + (node.kind === 'dir' ? '/' : ''));
  if (node.kind !== 'dir' || !node.children) return;
  const childPrefix = prefix + (prefix === '' ? '' : isLast ? '    ' : '│   ');
  node.children.forEach((c, i) => {
    asciiTree(c, childPrefix, i === node.children!.length - 1, lines);
  });
}

export function runCommand(input: string, ctx: CommandContext): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return { lines: [] };

  // Multi-token shortcuts first (apt list, ping moze)
  if (trimmed === 'apt list' || trimmed.startsWith('apt list ')) {
    ctx.setCwd('/home/moze/skills');
    ctx.openFile('/home/moze/skills');
    return { lines: [] };
  }
  if (trimmed === 'ping moze' || trimmed.startsWith('ping moze ')) {
    ctx.setCwd('/home/moze/contact');
    ctx.openFile('/home/moze/contact');
    return { lines: [] };
  }

  const [cmd, ...rest] = trimmed.split(/\s+/);
  const arg = rest.join(' ');

  switch (cmd) {
    case 'pwd':
      return { lines: [tildify(ctx.cwd)] };

    case 'ls': {
      const target = arg ? resolvePath(arg, ctx.cwd) : ctx.cwd;
      if (!isDir(target)) return { lines: [`ls: ${arg || target}: Not a directory`] };
      const entries = listDir(target);
      return {
        lines: entries.map((e) => (e.kind === 'dir' ? e.name + '/' : e.name)),
        directoryListing: entries,
      };
    }

    case 'cd': {
      if (!arg || arg === '~') {
        ctx.setCwd(HOME);
        return { lines: [] };
      }
      const target = resolvePath(arg, ctx.cwd);
      if (isFile(target)) return { lines: [`cd: ${arg}: Not a directory`] };
      if (!isDir(target)) return { lines: [`cd: ${arg}: No such file or directory`] };
      ctx.setCwd(target);
      return { lines: [] };
    }

    case 'cat': {
      if (!arg) return { lines: ['cat: missing operand'] };
      const target = resolvePath(arg, ctx.cwd);
      const node = getNode(target);
      if (!node) return { lines: [`cat: ${arg}: No such file or directory`] };
      if (node.kind === 'dir') return { lines: [`cat: ${arg}: Is a directory`] };
      ctx.openFile(target);
      return { lines: [] };
    }

    case 'tree': {
      const lines: string[] = [];
      asciiTree(ROOT, '', true, lines);
      // ROOT.name is "moze"; replace first line with ~ for clarity
      lines[0] = '~/';
      return { lines };
    }

    case 'clear':
      ctx.clear();
      return { lines: [] };

    case 'help':
      return {
        lines: [
          'commands:',
          '  navigation:  cd, ls, cat, pwd, tree',
          '  shortcuts:   whoami → about/me, history → about/story, apt list → skills,',
          '               ps → projects, ping moze → contact',
          '  theme:       theme [nvidia|mint|cyan]',
          '  utility:     clear, help',
          '  lifecycle:   exit / shutdown / poweroff (back to hero), restart / reload',
          '',
          'navigate file lists with arrow keys; press Enter to open the highlighted file.',
        ],
      };

    case 'whoami':
      ctx.setCwd('/home/moze/about/me');
      ctx.openFile('/home/moze/about/me');
      return { lines: [] };

    case 'history':
      ctx.setCwd('/home/moze/about/story');
      ctx.openFile('/home/moze/about/story');
      return { lines: [] };

    case 'ps':
      ctx.setCwd('/home/moze/projects');
      return { lines: listDir('/home/moze/projects').map((e) => e.name) };

    case 'theme': {
      const t = rest[0] as Theme | undefined;
      if (!t) return { lines: [`theme: ${ctx.getTheme()}`] };
      if (!VALID_THEMES.includes(t)) return { lines: ['usage: theme [nvidia|mint|cyan]'] };
      ctx.setTheme(t);
      return { lines: [`theme set: ${t}`] };
    }

    case 'exit':
    case 'shutdown':
    case 'poweroff':
      ctx.shutdown();
      return { lines: ['[ok] shutting down...', 'goodbye.'] };

    case 'restart':
    case 'reload':
      ctx.restart();
      return { lines: ['[ok] restarting...'] };

    default: {
      const closest = PUBLIC_COMMANDS.find((c) => c.split(' ')[0].startsWith(cmd[0] ?? ''));
      const suggest = closest && closest !== cmd ? ` did you mean '${closest}'?` : '';
      return { lines: [`moze: command not found: ${cmd}.${suggest}`] };
    }
  }
}

// formatPrompt re-export for callers
export { formatPrompt };
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- moze-os-commands
```

Expected: all passed.

- [ ] **Step 5: Commit**

```bash
git add lib/moze-os/commands.ts tests/unit/moze-os-commands.test.ts
git commit -m "feat(moze-os): add command parser + dispatcher with full bash error parity" [std-commit]
```

---

# PHASE C — Shared visual effect

## Task 6: PointCloud component

**Files:**
- Create: `components/effects/PointCloud.tsx`, `tests/component/point-cloud.test.tsx`

- [ ] **Step 1: Write failing test (smoke render)**

```tsx
// tests/component/point-cloud.test.tsx
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { PointCloud } from '@/components/effects/PointCloud';

describe('PointCloud', () => {
  it('renders a canvas element with the given variant', () => {
    const { container } = render(<PointCloud variant="sphere" />);
    expect(container.querySelector('canvas')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- point-cloud
```

- [ ] **Step 3: Implement**

```tsx
// components/effects/PointCloud.tsx
'use client';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

export type PointCloudVariant =
  | 'sphere'           // skills page — wants to be a polyhedron
  | 'scattered'        // about/me
  | 'horizontal-drift' // about/story
  | 'cluster'          // projects/*
  | 'mirror'           // contact
  | 'pulse';           // now

type Props = {
  variant: PointCloudVariant;
  className?: string;
};

type Point = { x: number; y: number; z: number; vx: number; vy: number; vz: number };

const VARIANT_COUNT: Record<PointCloudVariant, number> = {
  sphere: 80,
  scattered: 40,
  'horizontal-drift': 50,
  cluster: 30,
  mirror: 60,
  pulse: 40,
};

function initPoints(variant: PointCloudVariant, w: number, h: number): Point[] {
  const n = VARIANT_COUNT[variant];
  const cx = w / 2, cy = h / 2;
  const points: Point[] = [];
  if (variant === 'sphere') {
    const radius = Math.min(w, h) * 0.32;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({
        x: cx + radius * Math.sin(phi) * Math.cos(theta),
        y: cy + radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.2,
      });
    }
  } else if (variant === 'horizontal-drift') {
    for (let i = 0; i < n; i++) {
      points.push({
        x: Math.random() * w,
        y: cy + (Math.random() - 0.5) * h * 0.4,
        z: 0,
        vx: 0.3 + Math.random() * 0.3,
        vy: (Math.random() - 0.5) * 0.1,
        vz: 0,
      });
    }
  } else if (variant === 'mirror') {
    for (let i = 0; i < n; i++) {
      const left = i < n / 2;
      points.push({
        x: (left ? cx * 0.6 : cx * 1.4) + (Math.random() - 0.5) * cx * 0.4,
        y: cy + (Math.random() - 0.5) * h * 0.4,
        z: 0,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: 0,
      });
    }
  } else if (variant === 'cluster') {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * Math.min(w, h) * 0.18;
      points.push({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        z: 0,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: 0,
      });
    }
  } else {
    // scattered + pulse share base layout
    for (let i = 0; i < n; i++) {
      points.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        vz: 0,
      });
    }
  }
  return points;
}

export function PointCloud({ variant, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let points: Point[] = [];
    let primary = '#76b900';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      if (!canvas) return;
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx!.scale(dpr, dpr);
      points = initPoints(variant, w, h);
    }

    function readPrimary() {
      const root = document.documentElement;
      primary = getComputedStyle(root).getPropertyValue('--primary').trim() || '#76b900';
    }

    function frame(time: number) {
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx!.clearRect(0, 0, w, h);

      // Draw lines first (behind points)
      ctx!.strokeStyle = primary;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 90) {
            const phase = Math.sin(time * 0.0004 + (i + j) * 0.7);
            const lineAlpha = (1 - d / 90) * 0.18 * (0.6 + 0.4 * phase);
            if (lineAlpha > 0.005) {
              ctx!.globalAlpha = lineAlpha;
              ctx!.beginPath();
              ctx!.moveTo(points[i].x, points[i].y);
              ctx!.lineTo(points[j].x, points[j].y);
              ctx!.stroke();
            }
          }
        }
      }

      // Draw points
      ctx!.fillStyle = primary;
      ctx!.globalAlpha = 0.7;
      for (const p of points) {
        let scale = 1;
        if (variant === 'pulse') scale = 1 + 0.5 * Math.sin(time * 0.001);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 1.3 * scale, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Step physics (skip if reduced motion)
      if (!reduced) {
        for (const p of points) {
          p.x += p.vx;
          p.y += p.vy;
          if (variant === 'sphere') {
            const cx = w / 2, cy = h / 2;
            const radius = Math.min(w, h) * 0.32;
            const dx = p.x - cx, dy = p.y - cy;
            const dist = Math.hypot(dx, dy);
            if (dist > radius) {
              p.x = cx + dx / dist * radius;
              p.y = cy + dy / dist * radius;
              p.vx *= -0.6;
              p.vy *= -0.6;
            }
          } else {
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
          }
        }
        if (variant === 'horizontal-drift') {
          for (const p of points) if (p.x > w + 5) p.x = -5;
        }
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    readPrimary();
    raf = requestAnimationFrame(frame);

    const obs = new ResizeObserver(resize);
    obs.observe(canvas);
    const themeObs = new MutationObserver(readPrimary);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      themeObs.disconnect();
    };
  }, [variant, reduced]);

  return (
    <canvas
      ref={ref}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
    />
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- point-cloud
```

- [ ] **Step 5: Commit**

```bash
git add components/effects/PointCloud.tsx tests/component/point-cloud.test.tsx
git commit -m "feat(effects): add shared PointCloud canvas with per-page variants" [std-commit]
```

---

# PHASE D — Boot sequence + logo

## Task 7: BootSequence v2

**Files:**
- Create: `components/moze-os/BootSequence.tsx`, `tests/component/moze-os/boot-sequence.test.tsx`

- [ ] **Step 1: Write failing tests**

```tsx
// tests/component/moze-os/boot-sequence.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { BootSequence } from '@/components/moze-os/BootSequence';
import { bootScript, BOOT_LINE_INTERVAL_MS } from '@/lib/moze-os/boot-script';

describe('BootSequence', () => {
  it('renders an early boot line on first tick', () => {
    vi.useFakeTimers();
    render(<BootSequence onComplete={() => {}} />);
    act(() => { vi.advanceTimersByTime(BOOT_LINE_INTERVAL_MS * 3); });
    expect(screen.getByText(bootScript[0])).toBeInTheDocument();
    vi.useRealTimers();
  });

  it('calls onComplete after all lines + hold', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<BootSequence onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(BOOT_LINE_INTERVAL_MS * (bootScript.length + 5) + 500); });
    expect(onComplete).toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('clicking the overlay finishes immediately', () => {
    const onComplete = vi.fn();
    const { container } = render(<BootSequence onComplete={onComplete} />);
    const overlay = container.firstChild as HTMLElement;
    overlay.click();
    expect(onComplete).toHaveBeenCalled();
  });

  it('boot script has at least 60 lines', () => {
    expect(bootScript.length).toBeGreaterThanOrEqual(60);
  });
});
```

- [ ] **Step 2: Run — confirm failure**

- [ ] **Step 3: Implement**

```tsx
// components/moze-os/BootSequence.tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { bootScript, BOOT_LINE_INTERVAL_MS, BOOT_HOLD_AFTER_MS } from '@/lib/moze-os/boot-script';

type Props = { onComplete: () => void };

export function BootSequence({ onComplete }: Props) {
  const [shown, setShown] = useState(0);
  const finished = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  function finish() {
    if (finished.current) return;
    finished.current = true;
    onComplete();
  }

  useEffect(() => {
    if (shown >= bootScript.length) {
      const t = setTimeout(finish, BOOT_HOLD_AFTER_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((n) => n + 1), BOOT_LINE_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [shown]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') finish();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [shown]);

  return (
    <div
      onClick={finish}
      role="presentation"
      className="fixed inset-0 z-[60] bg-[var(--bg)] font-mono text-sm text-[var(--text-secondary)] flex items-end p-8 cursor-pointer"
    >
      <div ref={scrollRef} className="max-w-3xl max-h-full overflow-hidden flex flex-col gap-0.5">
        {bootScript.slice(0, shown).map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <div className="absolute bottom-2 right-4 text-xs opacity-60">[ click or press Esc to skip ]</div>
    </div>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

- [ ] **Step 5: Commit**

```bash
git add components/moze-os/BootSequence.tsx tests/component/moze-os/boot-sequence.test.tsx
git commit -m "feat(moze-os): add boot sequence v2 (whole-line append, ~25 lines/sec)" [std-commit]
```

---

## Task 8: MozeLogo

**Files:**
- Create: `components/moze-os/MozeLogo.tsx`, `tests/component/moze-os/moze-logo.test.tsx`

- [ ] **Step 1: Write failing test**

```tsx
// tests/component/moze-os/moze-logo.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { MozeLogo } from '@/components/moze-os/MozeLogo';
import { LOGO_FADE_MS, LOGO_HOLD_MS } from '@/lib/moze-os/boot-script';

describe('MozeLogo', () => {
  it('renders mozeOS text', () => {
    render(<MozeLogo onComplete={() => {}} />);
    expect(screen.getByText('mozeOS')).toBeInTheDocument();
  });

  it('calls onComplete after fade + hold', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<MozeLogo onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(LOGO_FADE_MS + LOGO_HOLD_MS + 50); });
    expect(onComplete).toHaveBeenCalled();
    vi.useRealTimers();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

- [ ] **Step 3: Implement**

```tsx
// components/moze-os/MozeLogo.tsx
'use client';
import { useEffect } from 'react';
import { motion } from 'motion/react';
import { LOGO_FADE_MS, LOGO_HOLD_MS } from '@/lib/moze-os/boot-script';

type Props = { onComplete: () => void };

export function MozeLogo({ onComplete }: Props) {
  useEffect(() => {
    const t = setTimeout(onComplete, LOGO_FADE_MS + LOGO_HOLD_MS);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[60] bg-[var(--bg)] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: LOGO_FADE_MS / 1000, ease: 'easeOut' }}
        className="font-mono text-7xl md:text-8xl text-[var(--primary)]"
        style={{ textShadow: '0 0 24px var(--primary), 0 0 48px var(--primary)' }}
      >
        mozeOS
      </motion.div>
    </div>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

- [ ] **Step 5: Commit**

```bash
git add components/moze-os/MozeLogo.tsx tests/component/moze-os/moze-logo.test.tsx
git commit -m "feat(moze-os): add luminous mozeOS logo moment" [std-commit]
```

---

# PHASE E — Terminal core

## Task 9: FileBrowser

**Files:**
- Create: `components/moze-os/FileBrowser.tsx`, `tests/component/moze-os/file-browser.test.tsx`

- [ ] **Step 1: Write failing tests**

```tsx
// tests/component/moze-os/file-browser.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FileBrowser } from '@/components/moze-os/FileBrowser';

const ENTRIES = [
  { name: 'about', kind: 'dir' as const },
  { name: 'projects', kind: 'dir' as const },
  { name: 'skills', kind: 'file' as const },
  { name: 'now', kind: 'file' as const },
];

describe('FileBrowser', () => {
  it('renders all entries', () => {
    render(<FileBrowser entries={ENTRIES} highlightedFileIndex={null} onOpen={() => {}} />);
    expect(screen.getByText('about/')).toBeInTheDocument();
    expect(screen.getByText('skills')).toBeInTheDocument();
  });

  it('highlights only the file at the given file index', () => {
    // file index 0 = first FILE in entries (skills); index 1 = now
    const { container } = render(<FileBrowser entries={ENTRIES} highlightedFileIndex={1} onOpen={() => {}} />);
    const highlighted = container.querySelector('[data-highlighted="true"]');
    expect(highlighted?.textContent).toBe('now');
  });

  it('calls onOpen for the file at the given index', () => {
    const onOpen = vi.fn();
    render(<FileBrowser entries={ENTRIES} highlightedFileIndex={0} onOpen={onOpen} />);
    // Simulating Enter is the parent's responsibility; here we test that data-name matches
    const highlighted = document.querySelector('[data-highlighted="true"]') as HTMLElement;
    highlighted?.click();
    expect(onOpen).toHaveBeenCalledWith('skills');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

- [ ] **Step 3: Implement**

```tsx
// components/moze-os/FileBrowser.tsx
'use client';

type Entry = { name: string; kind: 'file' | 'dir' };

type Props = {
  entries: Entry[];
  highlightedFileIndex: number | null;
  onOpen: (name: string) => void;
};

export function FileBrowser({ entries, highlightedFileIndex, onOpen }: Props) {
  let fileSeen = -1;
  return (
    <ul className="font-mono text-sm" role="listbox" aria-label="directory listing">
      {entries.map((e) => {
        const isFile = e.kind === 'file';
        if (isFile) fileSeen += 1;
        const highlighted = isFile && fileSeen === highlightedFileIndex;
        return (
          <li
            key={e.name}
            data-name={e.name}
            data-highlighted={highlighted ? 'true' : undefined}
            role="option"
            aria-selected={highlighted}
            onClick={() => isFile && onOpen(e.name)}
            className={
              highlighted
                ? 'bg-[var(--primary)] text-[var(--bg)] px-1 cursor-pointer'
                : isFile
                  ? 'text-[var(--text)] hover:text-[var(--primary)] cursor-pointer'
                  : 'text-[var(--text-secondary)]'
            }
          >
            {isFile ? e.name : e.name + '/'}
          </li>
        );
      })}
    </ul>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

- [ ] **Step 5: Commit**

```bash
git add components/moze-os/FileBrowser.tsx tests/component/moze-os/file-browser.test.tsx
git commit -m "feat(moze-os): add FileBrowser with file-only highlight selection" [std-commit]
```

---

## Task 10: Terminal

**Files:**
- Create: `components/moze-os/Terminal.tsx`, `tests/component/moze-os/terminal.test.tsx`

- [ ] **Step 1: Write failing tests**

```tsx
// tests/component/moze-os/terminal.test.tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Terminal } from '@/components/moze-os/Terminal';
import { ThemeProvider } from '@/lib/theme-provider';

function renderTerminal(props: Partial<Parameters<typeof Terminal>[0]> = {}) {
  return render(
    <ThemeProvider>
      <Terminal
        cwd="/home/moze"
        setCwd={() => {}}
        openFile={() => {}}
        closeFile={() => {}}
        shutdown={() => {}}
        restart={() => {}}
        {...props}
      />
    </ThemeProvider>,
  );
}

describe('Terminal', () => {
  beforeEach(() => localStorage.clear());

  it('renders prompt with current cwd', () => {
    renderTerminal({ cwd: '/home/moze/about' });
    expect(screen.getByText(/moze@dev:~\/about\$/)).toBeInTheDocument();
  });

  it('runs ls and shows entries', async () => {
    renderTerminal();
    await userEvent.type(screen.getByRole('textbox'), 'ls{Enter}');
    expect(screen.getByText('about/')).toBeInTheDocument();
    expect(screen.getByText('skills')).toBeInTheDocument();
  });

  it('cd updates cwd via the prop', async () => {
    const setCwd = vi.fn();
    renderTerminal({ setCwd });
    await userEvent.type(screen.getByRole('textbox'), 'cd about{Enter}');
    expect(setCwd).toHaveBeenCalledWith('/home/moze/about');
  });

  it('cat opens file via the prop', async () => {
    const openFile = vi.fn();
    renderTerminal({ openFile });
    await userEvent.type(screen.getByRole('textbox'), 'cat skills{Enter}');
    expect(openFile).toHaveBeenCalledWith('/home/moze/skills');
  });

  it('Up/Down with empty input cycles through file entries (skipping dirs) after ls', async () => {
    const openFile = vi.fn();
    renderTerminal({ openFile });
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'ls{Enter}');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(openFile).toHaveBeenCalledWith(expect.stringMatching(/^\/home\/moze\/(contact|now|skills)$/));
  });

  it('shutdown command calls the prop', async () => {
    const shutdown = vi.fn();
    renderTerminal({ shutdown });
    await userEvent.type(screen.getByRole('textbox'), 'exit{Enter}');
    expect(shutdown).toHaveBeenCalled();
  });

  it('persists command history to localStorage', async () => {
    renderTerminal();
    await userEvent.type(screen.getByRole('textbox'), 'pwd{Enter}');
    expect(localStorage.getItem('moze-history')).toContain('pwd');
  });
});
```

- [ ] **Step 2: Run — confirm failure**

- [ ] **Step 3: Implement**

```tsx
// components/moze-os/Terminal.tsx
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

export function Terminal({ cwd, setCwd, openFile, closeFile, shutdown, restart }: Props) {
  const [input, setInput] = useState('');
  const [scroll, setScroll] = useState<ScrollItem[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number | null>(null);
  const [highlightFileIdx, setHighlightFileIdx] = useState<number | null>(null);
  const [activeLs, setActiveLs] = useState<{ cwd: string; entries: { name: string; kind: 'file' | 'dir' }[] } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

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
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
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
      setHighlightFileIdx(null);
      setInput('');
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
      <div ref={scrollRef} className="flex-1 overflow-y-auto pr-4">
        {scroll.map((item, i) => {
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
              highlightedFileIndex={activeLs && activeLs.cwd === item.cwd ? highlightFileIdx : null}
              onOpen={(name) => exec(`cat ${name}`)}
            />
          );
        })}
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); exec(input); }}
        className="flex items-center gap-2 pt-2"
      >
        <span className="text-[var(--primary)] whitespace-pre">{formatPrompt(cwd)}</span>
        <input
          ref={inputRef}
          role="textbox"
          aria-label="terminal input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="bg-transparent flex-1 outline-none text-[var(--text)]"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

- [ ] **Step 5: Commit**

```bash
git add components/moze-os/Terminal.tsx tests/component/moze-os/terminal.test.tsx
git commit -m "feat(moze-os): add Terminal with history, tab autocomplete, arrow file nav" [std-commit]
```

---

# PHASE F — Page content

## Task 11: AboutMe page

**Files:**
- Create: `components/moze-os/pages/AboutMe.tsx`, `tests/component/moze-os/about-me.test.tsx`

- [ ] **Step 1: Write failing test**

```tsx
// tests/component/moze-os/about-me.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutMe } from '@/components/moze-os/pages/AboutMe';

describe('AboutMe', () => {
  it('renders headline and paragraph', () => {
    render(<AboutMe />);
    expect(screen.getByRole('heading', { name: /me/i })).toBeInTheDocument();
    expect(screen.getByText(/Behavioral neuroscience/i)).toBeInTheDocument();
  });

  it('contains a photo placeholder', () => {
    const { container } = render(<AboutMe />);
    expect(container.querySelector('[aria-label="Photo placeholder"]')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

- [ ] **Step 3: Implement**

```tsx
// components/moze-os/pages/AboutMe.tsx
'use client';
import { about } from '@/lib/content/about';
import { PointCloud } from '@/components/effects/PointCloud';

export function AboutMe() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="scattered" />
      <div className="relative z-10 max-w-prose">
        <div className="font-mono text-xs text-[var(--primary)] mb-2">~/about/me</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight mb-6">me</h2>
        <div
          className="w-24 h-24 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)] mb-6"
          aria-label="Photo placeholder"
        />
        <p className="text-base md:text-lg leading-relaxed text-[var(--text)]">{about.paragraph}</p>
      </div>
    </article>
  );
}
```

- [ ] **Step 4: Run — confirm pass**

- [ ] **Step 5: Commit**

```bash
git add components/moze-os/pages/AboutMe.tsx tests/component/moze-os/about-me.test.tsx
git commit -m "feat(moze-os): add about/me page" [std-commit]
```

---

## Task 12: AboutStory page

**Files:** `components/moze-os/pages/AboutStory.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/about-story.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutStory } from '@/components/moze-os/pages/AboutStory';

describe('AboutStory', () => {
  it('renders the philosophy text', () => {
    render(<AboutStory />);
    expect(screen.getByText(/Humans' time is best spent/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/pages/AboutStory.tsx
'use client';
import { about } from '@/lib/content/about';
import { PointCloud } from '@/components/effects/PointCloud';

export function AboutStory() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="horizontal-drift" />
      <div className="relative z-10 max-w-prose space-y-6">
        <div className="font-mono text-xs text-[var(--primary)]">~/about/story</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">story</h2>
        <p className="text-base md:text-lg leading-relaxed text-[var(--text)]">{about.paragraph}</p>
        <blockquote className="border-l-2 border-[var(--primary)] pl-4 font-mono text-sm text-[var(--text-secondary)] italic">
          {about.philosophy}
        </blockquote>
        <ul className="font-mono text-sm text-[var(--text-secondary)] space-y-1">
          <li>2023 · HopeNet · Database admin & on-site tech support (intern)</li>
          <li>2024 · GE Healthcare · Data analyst (intern)</li>
          <li>2025 · Massed Compute · DevOps engineer</li>
        </ul>
      </div>
    </article>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- about-story
git add components/moze-os/pages/AboutStory.tsx tests/component/moze-os/about-story.test.tsx
git commit -m "feat(moze-os): add about/story page with text era markers" [std-commit]
```

---

## Task 13: Skills page

**Files:** `components/moze-os/pages/Skills.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/skills.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Skills } from '@/components/moze-os/pages/Skills';

describe('Skills', () => {
  it('renders all three pill groups', () => {
    render(<Skills />);
    expect(screen.getByText(/languages/i)).toBeInTheDocument();
    expect(screen.getByText(/Node/)).toBeInTheDocument();
    expect(screen.getByText(/Cursor/)).toBeInTheDocument();
    expect(screen.getByText(/Proxmox/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/pages/Skills.tsx
'use client';
import { stack } from '@/lib/content/stack';
import { PointCloud } from '@/components/effects/PointCloud';

function Pills({ items, accentVar }: { items: readonly string[]; accentVar: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="font-mono text-xs px-3 py-1.5 rounded-full border text-[var(--text)]"
          style={{ borderColor: `color-mix(in oklch, ${accentVar} 35%, transparent)` }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="sphere" />
      <div className="relative z-10 space-y-6">
        <div className="font-mono text-xs text-[var(--primary)]">~/skills</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">skills</h2>
        <div className="space-y-5">
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-2">{'// languages'}</div>
            <Pills items={stack.languages} accentVar="var(--primary)" />
            <div className="font-mono text-[10px] text-[var(--text-secondary)] mt-2">¹ {stack.languagesFootnote}</div>
          </div>
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-2">{'// ai-native tooling'}</div>
            <Pills items={stack.aiTools} accentVar="var(--secondary)" />
          </div>
          <div>
            <div className="font-mono text-xs text-[var(--primary)] mb-2">{'// infrastructure'}</div>
            <Pills items={stack.infra} accentVar="var(--accent)" />
          </div>
        </div>
      </div>
    </article>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- skills
git add components/moze-os/pages/Skills.tsx tests/component/moze-os/skills.test.tsx
git commit -m "feat(moze-os): add skills page (replaces stack section + polyhedron)" [std-commit]
```

---

## Task 14: Project page

**Files:** `components/moze-os/pages/Project.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/project.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Project } from '@/components/moze-os/pages/Project';

describe('Project', () => {
  it('renders title + one-liner + story for slug', () => {
    render(<Project slug="self-healing-restore" />);
    expect(screen.getByText(/Self-Healing VM Restore/i)).toBeInTheDocument();
    expect(screen.getByText(/Detect/)).toBeInTheDocument();
  });

  it('shows not-found for invalid slug', () => {
    render(<Project slug="nope" />);
    expect(screen.getByText(/no such project/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/pages/Project.tsx
'use client';
import { projects } from '@/lib/content/projects';
import { PointCloud } from '@/components/effects/PointCloud';

type Props = { slug: string };

export function Project({ slug }: Props) {
  const p = projects.find((x) => x.slug === slug);
  if (!p) {
    return (
      <article className="relative h-full p-8 md:p-12">
        <div className="font-mono text-sm text-red-400">cat: {slug}: no such project</div>
      </article>
    );
  }
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="cluster" />
      <div className="relative z-10 max-w-prose space-y-4">
        <div className="font-mono text-xs text-[var(--primary)]">~/projects/{p.slug}</div>
        <h2 className="text-2xl md:text-3xl font-medium tracking-tight">{p.title}</h2>
        <div className="font-mono text-sm text-[var(--primary)]">{p.oneLiner}</div>
        <p className="text-base leading-relaxed text-[var(--text)]">{p.story}</p>
      </div>
    </article>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- moze-os/project
git add components/moze-os/pages/Project.tsx tests/component/moze-os/project.test.tsx
git commit -m "feat(moze-os): add project page (per-slug)" [std-commit]
```

---

## Task 15: Contact page

**Files:** `components/moze-os/pages/Contact.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/contact.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Contact } from '@/components/moze-os/pages/Contact';

describe('Contact (moze-os)', () => {
  it('renders three contact links', () => {
    render(<Contact />);
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', 'mailto:john@massedcompute.com');
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/j-mose');
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/john-mosley-170594330/');
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/pages/Contact.tsx
'use client';
import { PointCloud } from '@/components/effects/PointCloud';

const LINKS = [
  { label: 'email', href: 'mailto:john@massedcompute.com' },
  { label: 'github', href: 'https://github.com/j-mose' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/john-mosley-170594330/' },
];

export function Contact() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="mirror" />
      <div className="relative z-10 max-w-prose space-y-6">
        <div className="font-mono text-xs text-[var(--primary)]">~/contact</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">contact</h2>
        <div
          className="w-24 h-24 rounded-full border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]"
          aria-label="Photo placeholder"
        />
        <p className="text-base text-[var(--text)]">Available for the interesting problems.</p>
        <div className="flex flex-col gap-2">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.label === 'email' ? undefined : '_blank'}
              rel={l.label === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={`Contact via ${l.label}`}
              className="font-mono text-sm text-[var(--primary)] hover:underline"
            >
              → {l.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- moze-os/contact
git add components/moze-os/pages/Contact.tsx tests/component/moze-os/contact.test.tsx
git commit -m "feat(moze-os): add contact page" [std-commit]
```

---

## Task 16: Now page

**Files:** `components/moze-os/pages/Now.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/now.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Now } from '@/components/moze-os/pages/Now';

describe('Now', () => {
  it('renders heading and items', () => {
    render(<Now />);
    expect(screen.getByText(/Currently/i)).toBeInTheDocument();
    expect(screen.getByText(/moze\.dev/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/pages/Now.tsx
'use client';
import { now } from '@/lib/content/now';
import { PointCloud } from '@/components/effects/PointCloud';

export function Now() {
  return (
    <article className="relative h-full p-8 md:p-12 overflow-hidden">
      <PointCloud variant="pulse" />
      <div className="relative z-10 max-w-prose space-y-4">
        <div className="font-mono text-xs text-[var(--primary)]">~/now</div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight">Currently.</h2>
        <ul className="space-y-2 text-base">
          {now.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[var(--primary)]">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="font-mono text-xs text-[var(--text-secondary)]">last updated: {now.lastUpdated}</div>
      </div>
    </article>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- moze-os/now
git add components/moze-os/pages/Now.tsx tests/component/moze-os/now.test.tsx
git commit -m "feat(moze-os): add now page (replaces /now route)" [std-commit]
```

---

# PHASE G — Shell + status bar + file routing

## Task 17: StatusBar

**Files:** `components/moze-os/StatusBar.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/status-bar.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { StatusBar } from '@/components/moze-os/StatusBar';

describe('StatusBar', () => {
  it('renders cheatsheet on the left', () => {
    render(<StatusBar />);
    expect(screen.getByText(/whoami/)).toBeInTheDocument();
    expect(screen.getByText(/help/)).toBeInTheDocument();
  });

  it('renders ticking uptime', () => {
    vi.useFakeTimers();
    render(<StatusBar />);
    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.getByText(/uptime:/)).toBeInTheDocument();
    vi.useRealTimers();
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/StatusBar.tsx
'use client';
import { useEffect, useState } from 'react';
import { formatUptime } from '@/lib/format-uptime';

const CHEATS = ['whoami', 'history', 'apt list', 'ps', 'ping moze', 'help'];

export function StatusBar() {
  const [uptime, setUptime] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => setUptime(performance.now() - start), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <footer className="w-full border-t border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-1.5 font-mono text-[10px] flex justify-between items-center text-[var(--text-secondary)]">
      <span>{CHEATS.join(' · ')}</span>
      <span aria-live="off">uptime: {formatUptime(uptime)}</span>
    </footer>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- status-bar
git add components/moze-os/StatusBar.tsx tests/component/moze-os/status-bar.test.tsx
git commit -m "feat(moze-os): add bottom status bar (cheatsheet + uptime)" [std-commit]
```

---

## Task 18: FilePage (right-half wrapper)

**Files:** `components/moze-os/FilePage.tsx`, test.

- [ ] **Step 1: Test**

```tsx
// tests/component/moze-os/file-page.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FilePage } from '@/components/moze-os/FilePage';

describe('FilePage', () => {
  it('renders nothing for null path', () => {
    const { container } = render(<FilePage path={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders AboutMe for /home/moze/about/me', () => {
    render(<FilePage path="/home/moze/about/me" />);
    expect(screen.getByRole('heading', { name: /me/i })).toBeInTheDocument();
  });

  it('renders Skills for /home/moze/skills', () => {
    render(<FilePage path="/home/moze/skills" />);
    expect(screen.getByText(/languages/i)).toBeInTheDocument();
  });

  it('renders Project with slug for projects/<slug>', () => {
    render(<FilePage path="/home/moze/projects/self-healing-restore" />);
    expect(screen.getByText(/Self-Healing VM Restore/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/FilePage.tsx
'use client';
import { motion, AnimatePresence } from 'motion/react';
import { AboutMe } from './pages/AboutMe';
import { AboutStory } from './pages/AboutStory';
import { Skills } from './pages/Skills';
import { Contact } from './pages/Contact';
import { Now } from './pages/Now';
import { Project } from './pages/Project';

type Props = { path: string | null };

function pickComponent(path: string) {
  if (path === '/home/moze/about/me') return <AboutMe />;
  if (path === '/home/moze/about/story') return <AboutStory />;
  if (path === '/home/moze/skills') return <Skills />;
  if (path === '/home/moze/contact') return <Contact />;
  if (path === '/home/moze/now') return <Now />;
  if (path.startsWith('/home/moze/projects/')) {
    const slug = path.slice('/home/moze/projects/'.length);
    return <Project slug={slug} />;
  }
  return null;
}

export function FilePage({ path }: Props) {
  return (
    <AnimatePresence mode="wait">
      {path && (
        <motion.div
          key={path}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 8 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="h-full"
          aria-live="polite"
        >
          {pickComponent(path)}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- file-page
git add components/moze-os/FilePage.tsx tests/component/moze-os/file-page.test.tsx
git commit -m "feat(moze-os): add FilePage right-pane router with fade/slide animation" [std-commit]
```

---

## Task 19: MozeOS shell

**Files:** `components/moze-os/MozeOS.tsx`, test.

This component coordinates phases (boot → glow → terminal) and wires URL ↔ FS state.

- [ ] **Step 1: Test (smoke)**

```tsx
// tests/component/moze-os/moze-os.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MozeOS } from '@/components/moze-os/MozeOS';
import { ThemeProvider } from '@/lib/theme-provider';

// Mock next/navigation router
import { vi } from 'vitest';
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/moze-os',
}));

describe('MozeOS', () => {
  it('renders status bar after boot is skipped', () => {
    sessionStorage.setItem('moze-booted', '1');
    render(
      <ThemeProvider>
        <MozeOS initialFsPath="/home/moze" initialOpenFile={null} />
      </ThemeProvider>,
    );
    expect(screen.getByText(/uptime:/)).toBeInTheDocument();
    sessionStorage.removeItem('moze-booted');
  });
});
```

- [ ] **Step 2: Implement**

```tsx
// components/moze-os/MozeOS.tsx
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
```

- [ ] **Step 3: Test pass + commit**

```bash
npm test -- moze-os.test
git add components/moze-os/MozeOS.tsx tests/component/moze-os/moze-os.test.tsx
git commit -m "feat(moze-os): add MozeOS shell coordinating boot/glow/terminal phases" [std-commit]
```

---

# PHASE H — Routes + hero integration

## Task 20: /moze-os/[[...path]] route

**Files:** `app/moze-os/[[...path]]/page.tsx`

- [ ] **Step 1: Implement**

```tsx
// app/moze-os/[[...path]]/page.tsx
import { notFound } from 'next/navigation';
import { MozeOS } from '@/components/moze-os/MozeOS';
import { urlPathToFsPath } from '@/lib/moze-os/prompt';
import { getNode, isFile } from '@/lib/moze-os/filesystem';

type Params = { path?: string[] };

export default async function MozeOsRoute(props: { params: Promise<Params> }) {
  const { path = [] } = await props.params;
  const fsPath = urlPathToFsPath(path);
  const node = getNode(fsPath);
  if (!node) notFound();

  const initialFsPath = node.kind === 'dir' ? fsPath : fsPath.split('/').slice(0, -1).join('/');
  const initialOpenFile = isFile(fsPath) ? fsPath : null;

  return <MozeOS initialFsPath={initialFsPath} initialOpenFile={initialOpenFile} />;
}
```

- [ ] **Step 2: Smoke (build + curl)**

```bash
PORT=4000 npm run build && PORT=4000 npm start &
sleep 4
curl -s http://localhost:4000/moze-os/about/me | grep -q "moze" && echo OK || echo MISSING
kill %1
```

- [ ] **Step 3: Commit**

```bash
git add app/moze-os
git commit -m "feat(moze-os): add /moze-os/[[...path]] dynamic route" [std-commit]
```

---

## Task 21: LaunchTransition component (warp-to-black)

**Files:** Create `components/hero/LaunchTransition.tsx`, `tests/component/launch-transition.test.tsx`.

Plays the 3D-feeling zoom-to-black animation that bridges the hero and the boot sequence. The hero's whole subtree is scaled and blurred while a black overlay fades in. On completion, the component invokes its `onComplete` callback (the parent then `router.push`es to `/moze-os`).

**Important:** the component itself doesn't navigate — it only animates and reports completion. This keeps the navigation concern in `app/page.tsx`, which already owns the `useRouter`.

- [ ] **Step 1: Write failing test**

```tsx
// tests/component/launch-transition.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, act } from '@testing-library/react';
import { LaunchTransition, LAUNCH_DURATION_MS } from '@/components/hero/LaunchTransition';

describe('LaunchTransition', () => {
  it('renders an overlay div', () => {
    const { container } = render(<LaunchTransition onComplete={() => {}} />);
    expect(container.querySelector('[data-testid="launch-transition-overlay"]')).toBeInTheDocument();
  });

  it('calls onComplete after the configured duration', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<LaunchTransition onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(LAUNCH_DURATION_MS + 50); });
    expect(onComplete).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
```

- [ ] **Step 2: Run — confirm failure**

```bash
npm test -- launch-transition
```

- [ ] **Step 3: Implement**

```tsx
// components/hero/LaunchTransition.tsx
'use client';
import { useEffect } from 'react';
import { motion } from 'motion/react';

export const LAUNCH_DURATION_MS = 700;
const BLACK_DELAY_MS = 300;

type Props = { onComplete: () => void };

export function LaunchTransition({ onComplete }: Props) {
  useEffect(() => {
    const t = setTimeout(onComplete, LAUNCH_DURATION_MS);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      data-testid="launch-transition-overlay"
      className="fixed inset-0 z-[70] bg-black pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: (LAUNCH_DURATION_MS - BLACK_DELAY_MS) / 1000, delay: BLACK_DELAY_MS / 1000, ease: 'easeIn' }}
    />
  );
}
```

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- launch-transition
```

- [ ] **Step 5: Commit**

```bash
git add components/hero/LaunchTransition.tsx tests/component/launch-transition.test.tsx
git commit -m "feat(hero): add black-overlay portion of launch warp transition" [std-commit]
```

---

## Task 22: Hero launch button + warp animation + page rewrite

**Files:** `app/page.tsx`, `components/hero/Hero.tsx`.

This is where the warp animation lives. The Hero subtree gets a `motion.section` whose `scale` + `filter` animate when `launching` is true. `app/page.tsx` owns the `launching` state, runs the `<LaunchTransition>` overlay alongside the hero, and `router.push`es when the transition reports complete.

- [ ] **Step 1: Update `components/hero/Hero.tsx`**

Replace the existing `<section ...>` wrapper with a `motion.section`, accept a `launching` prop and an `onLaunch` callback, and replace the scroll prompt with the launch button.

```tsx
// components/hero/Hero.tsx
'use client';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { ParticleNetwork } from './ParticleNetwork';
import { GPUModelFallback } from './GPUModel';

const GPUModel = dynamic(() => import('./GPUModel').then((m) => m.GPUModel), {
  ssr: false,
  loading: () => <GPUModelFallback />,
});

const HEADLINE = 'DevOps engineer at Massed Compute.';
const SUBHEAD = 'Building self-healing automation for GPU cloud infrastructure.';

type Props = {
  launching?: boolean;
  onLaunch?: () => void;
};

export function Hero({ launching = false, onLaunch }: Props) {
  return (
    <motion.section
      id="identity"
      animate={launching ? { scale: 25, filter: 'blur(8px)' } : { scale: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, ease: [0.7, 0.05, 0.85, 0.05] }}
      style={{ transformOrigin: '50% 50%' }}
      className="relative min-h-screen w-full bg-[var(--bg)] text-[var(--text)] overflow-hidden flex flex-col justify-center px-6 md:px-16"
    >
      <ParticleNetwork />
      <div className="absolute inset-y-0 right-0 w-1/2 hidden md:flex items-center justify-end pr-12 pointer-events-none">
        <div className="w-[40vw] max-w-[520px] aspect-[4/3] opacity-90">
          <GPUModel />
        </div>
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
          {HEADLINE}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-mono text-sm md:text-base text-[var(--text-secondary)] mt-6 max-w-xl"
        >
          {SUBHEAD}
          <span className="inline-block w-[7px] h-[14px] bg-[var(--primary)] ml-1 align-[-2px] animate-[blink_1s_infinite]" />
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={onLaunch}
            disabled={launching}
            className="inline-flex items-center gap-2 font-mono text-sm px-5 py-2.5 border border-[var(--primary)] text-[var(--primary)] rounded hover:bg-[var(--primary)]/10 transition-colors disabled:opacity-50"
          >
            <span>$</span>
            <span>launch mozeOS</span>
            <span className="opacity-50">→</span>
          </button>
        </motion.div>
      </div>
      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </motion.section>
  );
}
```

- [ ] **Step 2: Replace `app/page.tsx`** (client component again, owns launch state)

```tsx
// app/page.tsx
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
```

- [ ] **Step 3: Visual verify**

```bash
PORT=4000 npm run dev &
```
Load `http://localhost:4000`. Confirm:
- The launch button appears in place of the scroll prompt at the bottom of the hero.
- Clicking it makes the hero rapidly zoom and blur while a black overlay fades in over ~700 ms.
- After the transition, the page navigates to `/moze-os` and the boot sequence plays.
- The seam between the launch transition's black overlay and the boot sequence's `var(--bg)` background should not flash any of the hero's color through. Adjust `BLACK_DELAY_MS` or the boot sequence's mount timing if you spot a flash.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx components/hero/Hero.tsx
git commit -m "feat(hero): add launch button with 3D warp-to-black transition into moze-os" [std-commit]
```

---

## Task 23: Restyle 404

**Files:** `app/not-found.tsx`

The existing 404 already has terminal aesthetic. Update copy + suggestions to match the new layout (no separate `/now` route to suggest, etc.).

- [ ] **Step 1: Replace contents**

```tsx
// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)] font-mono px-6">
      <div className="max-w-2xl">
        <div className="text-[var(--primary)] mb-2">$ moze --resolve</div>
        <div className="text-red-400">moze: command not found.</div>
        <div className="text-[var(--text-secondary)] mt-1">did you mean...</div>
        <ul className="mt-6 space-y-2">
          <li><Link href="/" className="text-[var(--primary)] hover:underline">→ home</Link></li>
          <li><Link href="/moze-os" className="text-[var(--primary)] hover:underline">→ launch mozeOS</Link></li>
          <li><Link href="/moze-os/about/me" className="text-[var(--primary)] hover:underline">→ about/me</Link></li>
        </ul>
      </div>
    </main>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/not-found.tsx
git commit -m "fix(404): refresh suggestions to point at new moze-os routes" [std-commit]
```

---

# PHASE I — Cleanup deletions

## Task 24: Delete obsolete component directories + chrome

**Files (all deleted):** see "Delete" list at top of plan.

- [ ] **Step 1: Confirm nothing references them outside their own files**

```bash
grep -r "from '@/components/about" components app lib tests --include='*.ts*' || true
grep -r "from '@/components/work" components app lib tests --include='*.ts*' || true
grep -r "from '@/components/stack" components app lib tests --include='*.ts*' || true
grep -r "from '@/components/contact" components app lib tests --include='*.ts*' || true
grep -r "from '@/components/easter-egg" components app lib tests --include='*.ts*' || true
grep -r "from '@/components/chrome" components app lib tests --include='*.ts*' || true
grep -r "from '@/components/boot" components app lib tests --include='*.ts*' || true
grep -r "from '@/lib/sound-provider" components app lib tests --include='*.ts*' || true
```

Expected: all clean (no remaining external imports). If anything remains, fix the consumer first.

- [ ] **Step 2: Delete**

```bash
rm -rf components/about components/work components/stack components/contact components/easter-egg components/boot
rm -f components/chrome/Nav.tsx components/chrome/SoundToggle.tsx components/chrome/ThemeSwitcher.tsx components/chrome/UptimeFooter.tsx
rmdir components/chrome 2>/dev/null || true
rm -f lib/sound-provider.tsx
rm -rf public/sounds
rm -f app/now/page.tsx
rmdir app/now 2>/dev/null || true
```

- [ ] **Step 3: Delete obsolete tests**

```bash
rm -f tests/component/timeline-3d.test.tsx
rm -f tests/component/case-study-card.test.tsx
rm -f tests/component/self-healing-playground.test.tsx
rm -f tests/component/contact.test.tsx
rm -f tests/component/sound-provider.test.tsx
rm -f tests/component/terminal-overlay.test.tsx
rm -f tests/component/konami.test.tsx
rm -f tests/component/not-found.test.tsx     # was for the prior layout's suggestions
rm -f tests/component/language-pills.test.tsx
rm -f tests/component/theme-switcher.test.tsx # ThemeSwitcher gone
rm -f tests/component/boot-sequence.test.tsx  # replaced by moze-os/boot-sequence
rm -f tests/unit/commands.test.ts             # replaced by moze-os-commands
```

- [ ] **Step 4: Remove `howler` from package.json**

```bash
npm uninstall howler @types/howler
```

- [ ] **Step 5: Run tests + typecheck + lint**

```bash
PORT=4000 npm test && npm run typecheck && npm run lint
```

Expected: green.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore(moze-os): delete obsolete scroll-section components, tests, deps" [std-commit]
```

---

## Task 25: Update layout.tsx (drop deleted providers/chrome)

**Files:** `app/layout.tsx`

- [ ] **Step 1: Replace contents**

```tsx
// app/layout.tsx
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
```

- [ ] **Step 2: Build to verify**

```bash
PORT=4000 npm run build
```

Expected: build succeeds; `/`, `/moze-os`, `/moze-os/[[...path]]` (dynamic), `/_not-found`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`.

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "chore(layout): drop providers and chrome no longer used by moze-os redesign" [std-commit]
```

---

# PHASE J — QA & verification

## Task 26: Phantom command suggestions in Terminal

Modify `components/moze-os/Terminal.tsx` to cycle a list of placeholder ("phantom") commands as the input's `placeholder` attribute when input is empty. This gives users discoverable hints without committing any text.

**Files:** modify `components/moze-os/Terminal.tsx`, modify `tests/component/moze-os/terminal.test.tsx`.

- [ ] **Step 1: Add a failing test**

Append inside the existing `describe('Terminal', ...)` block in `tests/component/moze-os/terminal.test.tsx`:

```tsx
  it('rotates phantom placeholder while input is empty', async () => {
    vi.useFakeTimers();
    renderTerminal();
    const input = screen.getByRole('textbox') as HTMLInputElement;
    const initial = input.placeholder;
    expect(initial).not.toBe('');
    act(() => { vi.advanceTimersByTime(3000); });
    expect(input.placeholder).not.toBe(initial); // it has rotated
    vi.useRealTimers();
  });
```

Add `act` to the imports if not already present:

```tsx
import { render, screen, act } from '@testing-library/react';
```

- [ ] **Step 2: Run — confirm failure**

```bash
cd /Users/johnmosley/personal-webiste && npm test -- terminal.test
```

Expected: the new test fails (no placeholder yet).

- [ ] **Step 3: Implement in Terminal.tsx**

Add at the top of the file (with other constants):

```tsx
const PHANTOM_COMMANDS = [
  'ls',
  'whoami',
  'history',
  'apt list',
  'ps',
  'ping moze',
  'cat skills',
  'cd projects',
  'tree',
  'help',
];
const PHANTOM_INTERVAL_MS = 2500;
```

Inside the component, add state + an effect that rotates the index while `input === ''`:

```tsx
const [phantomIdx, setPhantomIdx] = useState(0);
useEffect(() => {
  if (input !== '') return;
  const id = setInterval(() => setPhantomIdx((i) => (i + 1) % PHANTOM_COMMANDS.length), PHANTOM_INTERVAL_MS);
  return () => clearInterval(id);
}, [input]);
```

Update the `<input>` JSX to add `placeholder`:

```tsx
<input
  ref={inputRef}
  role="textbox"
  aria-label="terminal input"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={onKeyDown}
  placeholder={input === '' ? PHANTOM_COMMANDS[phantomIdx] : ''}
  className="bg-transparent flex-1 outline-none text-[var(--text)] placeholder:text-[var(--text-secondary)]/50 placeholder:italic"
  autoComplete="off"
  spellCheck={false}
/>
```

(Tailwind `placeholder:` variants on the input set the greyed-italic placeholder treatment.)

- [ ] **Step 4: Run — confirm pass**

```bash
npm test -- terminal.test
```

Expected: 8 passed (the original 7 plus the new phantom test).

- [ ] **Step 5: Commit**

```bash
git add components/moze-os/Terminal.tsx tests/component/moze-os/terminal.test.tsx
git commit -m "$(cat <<'EOF'
feat(moze-os): add phantom command cycling as input placeholder

When the terminal input is empty, rotate through example commands
(ls, whoami, history, apt list, ps, ping moze, cat skills, cd
projects, tree, help) as greyed-italic placeholder text on a 2.5s
cycle. Disappears the moment the user types; resumes when input
returns to empty.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
EOF
)"
```

---

## Task 27: Visual verification (closed-loop)

Run dev server, drive the site through Playwright MCP at multiple key states, iterate on any visual mismatches against the spec.

- [ ] **Step 1: Run dev**

```bash
PORT=4000 npm run dev
```

- [ ] **Step 2: Walk through with Playwright MCP**

Hit each in turn, screenshot, compare against the spec; fix issues by re-editing the relevant component file:

| URL | Expected |
|---|---|
| `http://localhost:4000/` | hero with `launch mozeOS` button at bottom |
| click button → | boot sequence streams ~3.5s → black ~1.5s → mozeOS glow ~2s → terminal |
| `http://localhost:4000/moze-os` (with session flag set) | terminal mounts immediately |
| `http://localhost:4000/moze-os/about/me` | terminal + right-half AboutMe with scattered point cloud |
| `http://localhost:4000/moze-os/skills` | right-half Skills with sphere point cloud |
| `http://localhost:4000/moze-os/projects/self-healing-restore` | right-half Project page with cluster point cloud |
| theme command in terminal | `data-theme` attribute updates; PointCloud color follows |
| `restart` command | page reloads; boot replays |
| `exit` command | shutdown line, then back to hero |

For each issue found, edit the responsible component and re-screenshot.

- [ ] **Step 3: Commit any visual fixes**

```bash
git add -A
git commit -m "fix(moze-os): visual polish from closed-loop verification" [std-commit]
```

---

## Task 28: Rewrite full-flow E2E

**Files:** `tests/e2e/full-flow.spec.ts` (rewrite); `tests/e2e/a11y.spec.ts` (route updates).

- [ ] **Step 1: Rewrite `tests/e2e/full-flow.spec.ts`**

```ts
// tests/e2e/full-flow.spec.ts
import { test, expect } from '@playwright/test';

test('hero → moze-os → cat about/me → page visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /launch mozeOS/i })).toBeVisible();
  await page.getByRole('link', { name: /launch mozeOS/i }).click();
  await page.keyboard.press('Escape'); // skip boot
  // skip glow by waiting for it to clear
  await page.waitForSelector('input[role="textbox"][aria-label="terminal input"]', { timeout: 10000 });
  await page.fill('input[role="textbox"][aria-label="terminal input"]', 'cat about/me');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: /me/i })).toBeVisible();
});

test('deep link /moze-os/projects/<slug> opens file directly without boot', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('moze-booted', '1'));
  await page.goto('/moze-os/projects/self-healing-restore');
  await expect(page.getByText(/Self-Healing VM Restore/i)).toBeVisible({ timeout: 5000 });
});

test('theme command updates data-theme', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('moze-booted', '1'));
  await page.goto('/moze-os');
  const input = page.getByRole('textbox', { name: 'terminal input' });
  await input.fill('theme cyan');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'cyan');
});

test('exit returns to hero', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('moze-booted', '1'));
  await page.goto('/moze-os');
  await page.getByRole('textbox', { name: 'terminal input' }).fill('exit');
  await page.keyboard.press('Enter');
  await page.waitForURL('/');
  await expect(page.getByRole('link', { name: /launch mozeOS/i })).toBeVisible();
});
```

- [ ] **Step 2: Update a11y to test the new routes**

```ts
// tests/e2e/a11y.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = ['/', '/moze-os', '/moze-os/about/me', '/__non-existent'];

for (const route of ROUTES) {
  test(`a11y: ${route}`, async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('moze-booted', '1'));
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious).toEqual([]);
  });
}
```

- [ ] **Step 3: Delete the visual regression spec for now**

Visual regression baselines from the prior layout are obsolete. Delete the spec; baselines can be regenerated post-launch:

```bash
rm -f tests/e2e/visual.spec.ts
```

- [ ] **Step 4: Run E2E**

```bash
PORT=4000 npx playwright test --project=chromium
```

Expected: all pass.

- [ ] **Step 5: Commit**

```bash
git add tests/e2e
git commit -m "test(e2e): rewrite full-flow + a11y for moze-os routes" [std-commit]
```

---

## Task 29: Final unit + typecheck + lint + build

- [ ] **Step 1: Run everything**

```bash
PORT=4000 npm test && npm run typecheck && npm run lint && npm run build
```

Expected: all green.

- [ ] **Step 2: If lint warns about the unchanged `tests/setup.ts:_options`**, leave it (pre-existing).

- [ ] **Step 3: Stage and commit any auto-formatted bits**

```bash
git status
# Only commit if there are real changes
```

---

## Task 30: Memory + handoff

- [ ] **Step 1: Save key facts to memory**

Write `auto-memory` entries for:
- Spec location: `docs/superpowers/specs/2026-04-29-moze-os-redesign.md`
- Plan location: `docs/superpowers/plans/2026-04-29-moze-os-redesign.md`
- Boot timing constants live in `lib/moze-os/boot-script.ts`
- Filesystem structure is in `lib/moze-os/filesystem.ts`; new pages register in `components/moze-os/FilePage.tsx`

- [ ] **Step 2: Summarize for the user**

Report what shipped, what's deferred (GPU model, mobile, easter eggs, sounds), and offer to schedule a follow-up agent for the GPU model + mobile pass.

---

## Out of scope (deferred)

- **GPU model.** Current placeholder slab in `components/hero/GPUModel.tsx` stays; revisit via Blender → GLB pipeline after redesign ships.
- **Mobile.** Layout assumes desktop. Stacked or "summary" mobile fallback is a follow-up.
- **Push & deploy.** No commits to `origin` or Vercel deploy in this plan; user does those manually after review.
- **Sound effects.** Removed entirely; could return as a follow-up.
- **Konami / hidden commands.** Removed; hidden commands (`fortune`, `cat /dev/random`, `sudo hire-me`) can land in a polish pass.
- **Visual regression baselines.** Old baselines obsolete; new baselines regenerate after launch.

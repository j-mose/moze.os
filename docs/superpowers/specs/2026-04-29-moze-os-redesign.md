# Moze-OS Redesign — moze.dev as a terminal

**Author:** John Mosley (with Claude Opus 4.7)
**Date:** 2026-04-29
**Status:** Approved (design phase)
**Supersedes:** Sections 3–6 of `2026-04-29-personal-website-design.md` (the scrolling sections design). The hero from that spec is retained.

---

## 1. Goals

Replace the scrolling-page version of moze.dev with a fully interactive terminal experience: the site *is* an emulated mini-OS. Hero remains as the landing page; clicking a "launch mozeOS" button triggers a boot sequence, a luminous "mozeOS" title, and then a terminal. The terminal navigates a virtual Linux-style filesystem; opening a file fades a content panel into the right half of the viewport.

Goals are unchanged from the prior spec — establish John Mosley as a sharp DevOps / GPU-cloud engineer — but the *delivery mechanism* shifts from scroll to terminal. Mobile is **out of scope** for v1.

---

## 2. Decisions locked during brainstorming

| # | Decision | Outcome |
|---|---|---|
| 1 | Hero vs. scroll-flow | **Hero only on `/`**; sections deleted. Site content lives inside the terminal. |
| 2 | Terminal URL structure | **Dedicated route `/moze-os/[[...path]]`**; file paths are real URLs (`/moze-os/about/me`). Boot sequence gated by `sessionStorage`, so deep-links don't replay it. |
| 3 | Right-half panel behavior | **Only shows when a file is open** (after `cat <file>` or arrow-Enter on a file). `cd` between directories does not auto-open anything. |
| 4 | Existing 3D content | **Trash:** Timeline3D, work motifs, SelfHealingPlayground.<br>**Rework:** ToolPolyhedron → text-less moving point cloud (`<PointCloud>`).<br>**Leave (TODO):** GPUModel — keep current placeholder; revisit after redesign ships.<br>**Keep as-is:** ParticleNetwork on hero. |
| 5 | Hardcoded shortcut commands | `whoami` → `about/me`<br>`history` → `about/story`<br>`apt list` → `skills`<br>`ps` → `projects`<br>`ping moze` → `contact` |
| 6 | Cheatsheet placement | **Bottom status bar** (single line, dim). Always visible. |
| 7 | Lifecycle commands | `exit` / `shutdown` / `poweroff` → short shutdown line → `router.push('/')`<br>`restart` / `reload` → clear session flag + reload page (boot replays). |
| 8 | Chrome cleanup | **Trash:** TerminalOverlay (`~`), Theme button, SoundToggle + `lib/sound-provider` + `public/sounds/`, KonamiListener, section nav strip on left, `app/now/` route, `app/not-found.tsx` (replaced).<br>**Move into FS:** `/now` content → `~/now`.<br>**Move into status bar:** UptimeFooter (right-side of the cheatsheet line).<br>**Theme:** controlled via `theme` command in the terminal — no chrome button. |

---

## 3. Architecture

### 3.1 Routes

```
app/
├── page.tsx                       // hero + launch button (mostly unchanged from current)
├── moze-os/
│   └── [[...path]]/page.tsx       // single dynamic route, server-renders shell;
│                                  //   path segments map to FS nodes
└── not-found.tsx                  // restyled, reads as a terminal "command not found"
```

URL ↔ filesystem mapping:
- `/moze-os` → `~` (root: `/home/moze`)
- `/moze-os/about` → `~/about`
- `/moze-os/about/me` → `~/about/me`
- `/moze-os/projects/self-healing-restore` → `~/projects/self-healing-restore`

Browser back/forward acts like `cd ..` / forward — the URL is the source of truth for FS position. The terminal's prompt reflects the URL-derived path.

### 3.2 Boot lifecycle

| Phase | Duration | What renders |
|---|---|---|
| Hero | n/a | `app/page.tsx` |
| Click "launch mozeOS" | — | `<LaunchTransition>` overlays the hero; the hero itself starts the warp animation |
| Warp transition | ~700 ms | hero scales rapidly (`scale: 1 → 25`) with motion blur; black overlay fades in from 300 ms onward; on completion `router.push('/moze-os')` is called |
| Boot sequence | ≤ 4 s | `<BootSequence>` — ~80–100 short log lines streaming at ~25 lines/sec (whole-line append, not per-character typing) |
| Black screen | 1.5 s | empty `var(--bg)` |
| MozeOS glow | 1.2 s fade-in + 0.8 s hold | `<MozeLogo>` luminous text |
| Terminal mounts | — | `<MozeOS>` shell with terminal, status bar; sets `sessionStorage['moze-booted'] = '1'` |

The warp gives a 3D "rushing past the camera" feel: particles, the GPU model placeholder, the headline, and section label all share a single transform origin (viewport center) and scale outward together with a slight blur, so they appear to fly past on a forward dolly. The hero's existing `ParticleNetwork` is a 2D canvas; the perceived 3D depth comes purely from the radial scale + blur, no extra geometry needed.

On any subsequent visit to `/moze-os/*`, if the session flag is set: skip boot/glow, mount terminal directly. Deep-links (e.g. someone shares `/moze-os/about/me`) auto-open that file's right-half panel on mount.

`restart` / `reload` removes the flag and reloads (`window.location.reload()`).
`exit` / `shutdown` / `poweroff` prints `[ok] shutting down... goodbye.` for ~600 ms then `router.push('/')`.

### 3.3 State

- **URL:** source of truth for FS position (`pwd`).
- **In-memory (terminal):** input buffer, history index, scroll-back lines, selected file index in `ls` output.
- **`localStorage`:** command history (`moze-history`, ring buffer of last ~50).
- **`sessionStorage`:** `moze-booted` flag (gates boot sequence).

---

## 4. Components

### 4.1 New tree

```
app/
├── page.tsx                       // hero (kept)
├── moze-os/[[...path]]/page.tsx
└── not-found.tsx                  // restyled

components/moze-os/
├── MozeOS.tsx                     // app shell — handles boot/glow/terminal phases
├── BootSequence.tsx               // rebuilt: torrent of lines, faster cadence
├── MozeLogo.tsx                   // luminous title moment
├── Terminal.tsx                   // left half: prompt, scroll-back, input, command exec
├── FileBrowser.tsx                // ls output with arrow nav + Enter
├── FilePage.tsx                   // right half: routes to per-file content
├── StatusBar.tsx                  // bottom strip: cheatsheet (left) + uptime (right)
└── pages/
    ├── AboutMe.tsx
    ├── AboutStory.tsx
    ├── Skills.tsx
    ├── Contact.tsx
    ├── Now.tsx
    └── Project.tsx                // single component, takes slug prop

components/effects/
└── PointCloud.tsx                 // shared canvas — drifting points + tracing lines

lib/moze-os/
├── filesystem.ts                  // typed FS tree, path resolver, list/get/exists
├── commands.ts                    // command parser + dispatcher
├── prompt.ts                      // formats prompt string from FS path
└── boot-script.ts                 // expanded line list for new boot sequence
```

### 4.2 Deletions

- `components/about/Timeline3D.tsx` (and its test)
- `components/about/About.tsx` (content lives in `pages/AboutMe.tsx` + `pages/AboutStory.tsx`)
- `components/work/CaseStudyCard.tsx` (replaced by `pages/Project.tsx`)
- `components/work/Work.tsx`
- `components/work/SelfHealingPlayground.tsx` (and its test)
- `components/work/motifs/SelfHealingMotif.tsx`, `AlertPulseMotif.tsx`, `ReconcileMotif.tsx`
- `components/easter-egg/TerminalOverlay.tsx` (and tests)
- `components/easter-egg/KonamiListener.tsx` (and tests)
- `components/easter-egg/commands.ts` (replaced by `lib/moze-os/commands.ts`)
- `components/chrome/Nav.tsx` (left section-nav strip)
- `components/chrome/SoundToggle.tsx`
- `components/chrome/ThemeSwitcher.tsx` (logic relocates to `theme` command)
- `components/chrome/UptimeFooter.tsx` (output relocates to `<StatusBar>`)
- `components/stack/Stack.tsx`, `LanguagePills.tsx`, `ToolPolyhedron.tsx` (content lives in `pages/Skills.tsx`; the polyhedron-as-points effect lives in `<PointCloud>`)
- `components/contact/Contact.tsx` (content lives in `pages/Contact.tsx`)
- `lib/sound-provider.tsx` and the `howler` dependency
- `app/now/page.tsx` (content moves to `~/now`)
- `public/sounds/`
- Existing `components/boot/BootSequence.tsx` is replaced by `components/moze-os/BootSequence.tsx` (the new one); existing test rewritten.

### 4.3 Reuse

- `components/hero/Hero.tsx` (with the new launch button added)
- `components/hero/ParticleNetwork.tsx`
- `components/hero/GPUModel.tsx` — **TODO**: keep current implementation untouched, revisit post-launch
- `components/ui/TerminalLine.tsx` (used by both old and new boot sequences)
- `lib/theme-provider.tsx` (used by `theme` command)
- `lib/reduced-motion.ts`
- `lib/contrast.ts` and its tests
- `lib/format-uptime.ts` and its tests
- `lib/content/{about,projects,stack,now}.ts` — content modules unchanged

---

## 5. Filesystem

### 5.1 Tree

```
~  (root, /home/moze)
├── about/
│   ├── me           → AboutMe page
│   └── story        → AboutStory page
├── skills           → Skills page
├── projects/
│   ├── self-healing-restore
│   ├── slack-alert-pipeline
│   └── db-reconciliation-api
├── contact          → Contact page
└── now              → Now page
```

`tree` command renders this whole layout as ASCII.

### 5.2 Page-content mapping

| File | Content source | Right-half page renders |
|---|---|---|
| `about/me` | `lib/content/about.ts` (intro paragraph, possibly with bio facts) | Headline, paragraph, photo placeholder slot |
| `about/story` | `lib/content/about.ts` (story / philosophy) | Longer-form prose; era markers as text (no 3D timeline) |
| `skills` | `lib/content/stack.ts` (languages + ai tools + infra) | Three pill groups; **point-cloud sphere** behind |
| `projects/<slug>` | `lib/content/projects.ts` | Title, one-liner, story; small cluster point cloud behind |
| `contact` | (inline constants — same as before) | Headline, photo placeholder, 3 buttons (email/github/linkedin) |
| `now` | `lib/content/now.ts` | List of items + last-updated date |

Right-half visuals are pure text + a `<PointCloud>` canvas in the background per page. No interactive demos in v1.

---

## 6. Commands

### 6.1 Standard

- `ls [path]` — list directory contents
- `cd <path>` — change directory; updates URL
- `cat <file>` — open the file in the right-half panel
- `pwd` — print current path (terminal-relative, e.g. `~/about`)
- `tree` — full ASCII tree of the filesystem
- `clear` — wipe scroll-back
- `help` — print full command list (long form, more than the bottom-bar cheatsheet)

### 6.2 Shortcut commands

| Command | Effect |
|---|---|
| `whoami` | `cd ~/about/me` + `cat` (file) |
| `history` | `cd ~/about/story` + `cat` (file) |
| `apt list` | `cd ~/skills` + `cat` (file) |
| `ps` | `cd ~/projects` + `ls` (directory — no right-half panel; user then arrow-selects or types `cat <slug>`) |
| `ping moze` | `cd ~/contact` + `cat` (file) |

Shortcuts always update the URL (`pwd` becomes the target). For shortcuts that target a **file**, the right-half panel also opens. For `ps` (directory target), no panel opens — the right-half stays consistent with the rule in §3 that only files trigger panel display.

### 6.3 Lifecycle commands

| Command | Effect |
|---|---|
| `exit`, `shutdown`, `poweroff` | print short shutdown line, `router.push('/')` after ~600 ms |
| `restart`, `reload` | clear `sessionStorage['moze-booted']`, `window.location.reload()` |

### 6.4 Theme command

`theme nvidia` / `theme mint` / `theme cyan` — calls `setTheme()` on the existing `ThemeProvider`. Bare `theme` prints current theme. Invalid values print a usage error.

### 6.5 Errors (exact bash strings)

| Situation | Output |
|---|---|
| Unknown command | `moze: command not found: <cmd>. did you mean '<closest>'?` |
| `cat <directory>` | `cat: <name>: Is a directory` |
| `cd <file>` | `cd: <name>: Not a directory` |
| `cd <nonexistent>` or `cat <nonexistent>` | `cd: <path>: No such file or directory` (and the `cat` equivalent) |
| URL doesn't resolve in FS | Next 404 page (terminal-styled) — see §4.1 |

`<closest>` uses a simple Levenshtein-1 / first-char heuristic across the command list (same approach as the existing easter-egg parser).

### 6.6 Phantom command suggestions

When the terminal input is empty and idle, cycle through example commands as **placeholder ("phantom") text** inside the input field. Greyed-out, italic-style, non-interactive — it disappears the moment the user presses any key, and reappears (resuming the cycle) after 2 seconds of input-empty idle time.

- Cycle interval: ~2.5 s per phantom.
- Cycle list (in order): `ls`, `whoami`, `history`, `apt list`, `ps`, `ping moze`, `cat skills`, `cd projects`, `tree`, `help`.
- Implementation: standard `<input placeholder="...">` whose value rotates on a `setInterval` while `input === ''`. Native CSS placeholder styling already gives the greyed-out treatment; no custom overlay needed.
- The `<StatusBar>` cheatsheet remains the durable reference; the phantom cycling is a softer, more discoverable hint.

### 6.7 Arrow keys / Tab / History

- **Up / Down with empty input:** highlight cycles through **file** entries (directories are skipped — to enter a directory, the user types `cd <name>`) in the most recent `ls` output rendered in the scroll-back. `cd` triggers an implicit `ls`, so right after a `cd` the highlight is automatically anchored to that directory's file list. Reverse-video on the highlighted name. `Enter` opens it (= `cat <name>`).
- **Up / Down with non-empty input:** standard command-history navigation.
- **Tab:** filename autocomplete from current directory; multiple matches print options below.
- **Esc:** clears any highlight + clears the input buffer.

---

## 7. Visual treatment

### 7.0 Launch warp transition

When the user clicks the **launch mozeOS** button on the hero:

- The hero `<section>` (everything: particles canvas, GPU placeholder, headline, section label, scroll prompt) is wrapped in a `motion.div` that animates `transform: scale(1) → scale(25)` and `filter: blur(0px) → blur(8px)` over 700 ms with a sharp ease-in curve (`cubic-bezier(0.7, 0.05, 0.85, 0.05)`). Origin is `50% 50%`.
- Simultaneously, a fixed black overlay (`<motion.div>` with `bg-black`) fades from `opacity: 0 → 1` starting at +300 ms (delay), reaching full black by ~1.0 s — so the audience sees the rush for ~300 ms before darkness begins to absorb it.
- At 700 ms, `router.push('/moze-os')` fires. The black overlay outlives the navigation (it's at z `[70]`, above the boot sequence's z `[60]`), and unmounts as the boot sequence's own background takes over — making the cut visually seamless.
- This whole transition does NOT use 3D geometry; the perceived 3D depth comes from radial scale + blur on 2D content.

### 7.1 Boot sequence

- ~80–100 lines in `lib/moze-os/boot-script.ts`. Mix of:
  - Realistic kernel/init lines (`[ok] mounting /identity`, `[init] resolving network topology`, `[ok] handshake complete`).
  - Dry-humor placeholders (`[ok] removing cobwebs`, `[init] briefing the cat`, `[ok] sourcing existential dread → /dev/null`). Content can be polished later — placeholder OK for v1 build.
- Render rate: ~25 lines/sec — whole-line append, **not** per-character typing. The existing `<TerminalLine>` is bypassed for boot v2; new boot just pushes whole strings into a scroll-back array.
- Auto-scroll keeps the latest line in view; older lines slide up.
- Total boot wall-clock ≤ 4 s (so 80–100 lines at ~25/sec = 3.2–4 s). Skippable with click or Esc → `finish()` jumps to glow.
- Then black screen 1.5 s.
- Then `<MozeLogo>` — large monospace `mozeOS`, primary color, text-shadow blur ~24 px, fade-in over 1.2 s, hold 800 ms, then unmount as `<MozeOS>` mounts the terminal.

### 7.2 Terminal layout (desktop only)

```
┌──────────────────────────────────────────┬──────────────────────────────┐
│                                          │                              │
│  moze@dev:~/about$ cat me_              │   (right-half file panel —   │
│  [scroll-back lines here]                │    only when file is open)   │
│  ...                                     │                              │
│                                          │                              │
├──────────────────────────────────────────┴──────────────────────────────┤
│ whoami · history · apt list · ps · ping moze · help    uptime: 0d 0h 5m │
└─────────────────────────────────────────────────────────────────────────┘
```

- Left pane = 60 % of viewport width; right pane = 40 %. **No visible divider** — same `var(--bg)`, no border, just inner padding. The seam is whitespace.
- Right pane empty by default. Opening a file: content `opacity: 0 → 1` + `translateX: 8 → 0` over ~400 ms; closing: reverse.
- Status bar at bottom: 28 px tall, `var(--bg-elevated)` with a thin top border, mono 10 px, dim foreground.

### 7.3 `<PointCloud>` per page (one shared canvas component, varied props)

Shared behavior across all variants:
- 2D canvas (positioned absolutely behind page content, `z-0`, `pointer-events:none`).
- Points drift with low-amplitude Brownian-ish motion.
- Lines trace between near-neighbor pairs; line opacity fades in and out on a slow noise function.
- Reduced-motion → freeze on first frame.
- Color = `--primary` token at low alpha; matches active theme.

Per-page parameters:

| Page | Layout | Points | Distinguishing motion |
|---|---|---|---|
| `skills` | spherical (3D-projected onto 2D) | ~80 | rotates very slowly; "wants to be a polyhedron" |
| `about/me` | scattered loose constellation | ~40 | gentle drift, no strong direction |
| `about/story` | horizontal band, drifting L → R | ~50 | suggests a timeline ghost |
| `projects/*` | tighter cluster (~radius 100 px) | ~30 | small breathing scale |
| `contact` | mirror-pair (two clusters echoing) | ~30 + 30 | clusters echo each other's motion |
| `now` | single cluster | ~40 | slow pulse |

### 7.4 Status bar

```
whoami · history · apt list · ps · ping moze · help          uptime: 0d 0h 12m 4s
```
- Mono, dim fg, 10 px.
- Cheatsheet on the left, uptime on the right (uses existing `formatUptime` from `lib/format-uptime.ts`).
- Always visible whenever the terminal is mounted (i.e. not on hero, not during boot/glow).

---

## 8. Accessibility & motion

- All point-cloud canvases respect `prefers-reduced-motion: reduce` (freeze on first frame, same pattern as ParticleNetwork).
- Terminal input is a real `<input>`; arrow-key file selection uses `aria-activedescendant` linking to the highlighted `<li>` in the file list.
- Right-half panel is a live region (`aria-live="polite"`) so screen readers announce file content when it opens.
- Existing contrast rules from the prior spec apply unchanged. Bottom status bar's dim text is held to AA against `--bg-elevated`.
- Skip-to-content link on `/moze-os` jumps focus into the terminal input.

---

## 9. Testing strategy

**Unit:**
- `filesystem.ts`: path resolution (absolute, relative, `..`, `~`), error cases.
- `commands.ts`: every command + every error path + fuzzy suggestion.
- `prompt.ts`: path → display string.
- `boot-script.ts`: total line count > 60.

**Component (vitest + Testing Library):**
- `<BootSequence>` calls `onComplete` after expected time.
- `<MozeLogo>` renders text and unmounts in expected duration.
- `<StatusBar>` renders cheatsheet + ticking uptime.
- `<FileBrowser>` arrow-key Up/Down updates highlight, Enter opens file.
- `<Terminal>` running `cat about/me` triggers right-half open.
- `<Terminal>` running `theme cyan` updates html `data-theme`.
- `<Terminal>` running `shutdown` invokes navigation.

**E2E (Playwright):**
- Hero → button → boot completes → cat about/me → page visible on right.
- Deep link `/moze-os/projects/self-healing-restore` opens directly without boot.
- `restart` reloads page and re-runs boot.
- URL bar updates as user `cd`s into directories.
- Theme switch via `theme cyan` updates DOM attribute (smoke).

**Regression:**
- Reuse existing `lib/contrast.ts` test as-is.
- Existing E2E (full-flow, a11y, visual) need to be rewritten for the new layout — old assertions are obsolete.

---

## 10. Out of scope for v1 / TODO

- **Mobile.** Layout assumes desktop. A mobile fallback (probably a stacked view, or a "this site is best on desktop — here's a static summary" page) is a follow-up.
- **GPU model.** Current placeholder slab in `components/hero/GPUModel.tsx` stays as-is. Revisit after redesign ships, possibly via Blender → GLB pipeline (separate brainstorm).
- **Sound.** Removed entirely from v1. Could return as opt-in mechanical-keyboard click on key press in a future polish.
- **Easter eggs.** No Konami in v1. Hidden commands (e.g. `sudo hire-me`, `cat /dev/random`, `fortune`) can land in a follow-up — none required for the redesign to read as complete.
- **Interactive playground.** Removed; if it returns, would render inside a project page when that project is open. Self-Healing project is the most natural home.
- **Non-`/`-prefixed shortcuts (`cat ~/about/me`).** Tilde expansion in paths is supported; broader shell features (env vars, redirection, pipes) explicitly are not.

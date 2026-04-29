# Personal Website Design — moze.dev

**Author:** John Mosley
**Date:** 2026-04-29
**Status:** Draft

---

## 1. Goals & Audience

### Primary goal
Build a professional brand: a polished, animation-rich personal site that establishes John Mosley as a sharp DevOps / GPU-cloud-infra engineer with a strong automation philosophy.

### Secondary goals
- Portfolio depth for clients/collaborators evaluating his work.
- General "calling card" link suitable for use anywhere ("here's who I am").

### Audience
Engineers, hiring managers, recruiters, potential collaborators, and a general technical audience.

### Success criteria
- Visitor understands within 5 seconds: who he is, where he works, and what he's known for (DevOps automation at a GPU cloud).
- Three case studies are immediately scannable and at least one (Self-Healing VM Restore) is interactively explorable.
- Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best Practices = 100, SEO = 100.
- Hero LCP ≤ 2.5s on 4G.

---

## 2. Identity & Voice

### Brand element: MozeOS
A fictional operating system metaphor that runs throughout the site as a unifying motif:

- Hero opens with a MozeOS boot sequence.
- Footer shows live `uptime: <session-uptime>`.
- Easter-egg terminal modal is "MozeOS shell."
- 404 page is `command not found` in MozeOS.
- Theme switcher is framed as `moze --theme`.
- Section labels formatted as `[ 0N / SECTION ]`.

### Voice
- Declarative / label style. **No first-person ("I"). No third-person ("John is").**
- Polished and serious, with occasional dry humor.
- Reference samples (locked in during brainstorming):

> Hero:
> *DevOps engineer at Massed Compute. Building self-healing automation for GPU cloud infrastructure.*
>
> Sub-hero:
> *Currently focused on eliminating operational toil — the kind of work that makes humans slower than the machines we maintain.*
>
> Skills (with footnote):
> *Languages: Node · Python · Bash · SQL · Markdown + English¹*
> *¹ now compiles to code.*

### Palette
Three themes, NVIDIA primary by default, switcher cycles to Mint then Cyan.

| Theme | Primary | Secondary | Accent | Background |
|---|---|---|---|---|
| **NVIDIA** (default) | `#76b900` | `#fafafa` | `#52525b` | `#0a0a0a` |
| **Mint Terminal** | `#6ee7b7` | `#a78bfa` | `#facc15` | `#0a0a0f` |
| **Cyan Cyberpunk** | `#22d3ee` | `#e879f9` | `#fbbf24` | `#050510` |

Theme is persisted in `localStorage` and applied via CSS custom properties on `<html data-theme="...">`. Switcher is a small pill in the top-right that cycles on click and shows the active theme name briefly.

### Typography
- **Body / display:** Geist (sans-serif), variable weight.
- **Code / UI labels:** JetBrains Mono.
- Both self-hosted via `next/font` to avoid CLS and external requests.

---

## 3. Content

### Hero
- Headline: *DevOps engineer at Massed Compute.*
- Sub: *Building self-healing automation for GPU cloud infrastructure.*
- Cursor blink, scroll prompt at bottom.

### About / Origin
- Paragraph: *Behavioral neuroscience major (pre-med) turned computer scientist. Graduated KU, December 2025. Watched the AI sector shift mid-degree and decided GPU cloud infrastructure was where the interesting problems would land.*
- Automation philosophy callout: *Humans' time is best spent innovating and creating, not on tedious repetitive work. Automation frees people to use their gifts where humans are still uniquely valuable.*
- Animated 3D timeline (right column) — three nodes:
  - 2023 · HopeNet · Database admin & on-site tech support (intern)
  - 2024 · GE Healthcare · Data analyst (intern)
  - 2025 · Massed Compute · DevOps engineer

### Work / Case Studies (three)

**1 · Self-Healing VM Restore Pipeline**
- One-liner: *Detect → cleanup → retry. Three attempts before escalation.*
- Story: When a VM fails to restore in Proxmox, designated endpoints and server-side scripts handle it seamlessly: detect failure → delete the orphaned VM, its cloud-init, and its lockfile → trigger the API to recreate → retry up to three times before stopping.
- Motif: 3D animated flow — failure node, cleanup pulse, retry loop with counter.
- Interactive playground: yes (built per `playground` skill).

**2 · Slack Alert Pipeline**
- One-liner: *Low-IP regions and VM-start failures, surfaced to the team automatically.*
- Story: Two automated alerts to the whole team in Slack — one when a region runs low on free IPs, another when a VM fails to start. Replaces silent failure modes with team-wide visibility.
- Motif: 3D pulse rings emanating from a central alert node.

**3 · Database Reconciliation API**
- One-liner: *Server, GPU, and combination-test reconciliation, automated.*
- Story: Internal endpoints that replace tedious manual database updates. Server-table reconciliation finds the correct value for each column on a given Proxmox server and reports discrepancies to Slack. GPU-table reconciliation auto-fetches GPU bus IDs and serial numbers for all GPUs on a server. A combination-testing endpoint exercises all VM combinations on a server.
- Before/after framing: replaces a flow that previously meant manually checking every column, manually starting eight 1x VMs, SSH-ing into each to read the GPU serial, and updating tables by hand.
- Motif: 3D rotating database cylinder with rows reconciling.

### Stack
- Languages: Node · Python · Bash · SQL · Markdown + English¹  *(¹ now compiles to code.)*
- AI-native tooling: Cursor · Claude Code · Perplexity
- Infrastructure: Proxmox · Linux CLI · GitHub
- Visual: 3D rotating polyhedron — a dodecahedron (12 faces). Six faces show real tool labels (Cursor, Claude Code, Perplexity, Proxmox, Linux CLI, GitHub); the remaining six show decorative `// ...` placeholder labels for visual rhythm.

### Contact
- Framing: `$ moze --connect`
- Headline: *Available for the interesting problems.*
- Buttons: email (`john@massedcompute.com`), GitHub (`https://github.com/j-mose`), LinkedIn (`https://www.linkedin.com/in/john-mosley-170594330/`).
- Photo slot: empty placeholder (circular) the user can fill later.

### Side routes
- `/now` — short list of "what I'm currently focused on." Updatable via `lib/content/now.ts`. Convention from nownownow.com.
- `/404` — terminal-themed `command not found: <path>` with three suggested routes (Identity, Work, Contact).

### Easter eggs
- Press <kbd>~</kbd> anywhere → MozeOS shell modal opens.
  - Commands: `whoami`, `ls projects`, `cat about.md`, `cat resume.md` (returns *no resume on file — talk to me directly*), `theme [nvidia|mint|cyan]`, `sudo hire-me` (opens email client), `clear`, `help`, `exit`.
  - Unknown command → `moze: command not found: <cmd>` with a `did you mean ...?` suggestion.
- Konami code (↑↑↓↓←→←→BA) → triggers a one-time particle burst + system message in the terminal.

---

## 4. Architecture

### Tech stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript.
- **Styling:** Tailwind CSS v4, CSS custom properties for theme tokens.
- **3D:** Three.js + `@react-three/fiber` + `@react-three/drei`.
- **Animation:** Motion (formerly Framer Motion) for component-level; GSAP + ScrollTrigger for scroll-driven scenes.
- **Smooth scroll:** Lenis.
- **Particles:** custom Canvas2D module (avoids tsParticles bundle weight).
- **Sound:** Howler.js, opt-in only, default off.
- **Fonts:** `next/font` self-hosting Geist and JetBrains Mono.
- **Hosting:** Vercel (free tier).
- **Analytics:** Vercel Analytics.
- **Repo:** GitHub.

### Component decomposition
Files are grouped by responsibility — items that change together live together.

```
app/
├── layout.tsx                 # root: fonts, theme provider, Lenis, sound provider
├── page.tsx                   # main scroll page composes sections
├── now/page.tsx               # /now route
├── not-found.tsx              # custom 404
└── globals.css                # Tailwind + theme tokens

components/
├── boot/
│   ├── BootSequence.tsx       # plays once per session
│   └── boot-script.ts         # log lines + per-line delay config
├── hero/
│   ├── Hero.tsx
│   ├── ParticleNetwork.tsx    # canvas particle mesh
│   └── GPUModel.tsx           # R3F 3D GPU, mouse-reactive
├── about/
│   ├── About.tsx
│   └── Timeline3D.tsx         # R3F scroll-driven timeline
├── work/
│   ├── Work.tsx
│   ├── CaseStudyCard.tsx
│   ├── motifs/
│   │   ├── SelfHealingMotif.tsx
│   │   ├── AlertPulseMotif.tsx
│   │   └── ReconcileMotif.tsx
│   └── SelfHealingPlayground.tsx
├── stack/
│   ├── Stack.tsx
│   ├── LanguagePills.tsx
│   └── ToolPolyhedron.tsx
├── contact/Contact.tsx
├── easter-egg/
│   ├── TerminalOverlay.tsx
│   ├── commands.ts
│   └── KonamiListener.tsx
├── chrome/
│   ├── Nav.tsx
│   ├── ThemeSwitcher.tsx
│   ├── SoundToggle.tsx
│   └── UptimeFooter.tsx
├── ui/
│   ├── CodeSnippet.tsx
│   └── TerminalLine.tsx
└── lib/
    ├── lenis-provider.tsx
    ├── theme-provider.tsx
    ├── sound-provider.tsx
    ├── reduced-motion.ts
    └── content/
        ├── about.ts
        ├── projects.ts
        ├── stack.ts
        └── now.ts

public/
├── fonts/
└── og.png
```

### Data flow
Content is plain TypeScript modules in `lib/content/`. No CMS for v1; updates are code changes. Project data shape:

```ts
type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  story: string;
  motif: 'self-healing' | 'alert-pulse' | 'reconcile';
  playground?: PlaygroundConfig;
  codeSnippet?: { lang: string; code: string; caption?: string };
};
```

---

## 5. Animation Strategy

- **Boot sequence:** plays once per session (sessionStorage flag), skippable on click or <kbd>Esc</kbd>. Log timing varied per `boot-script.ts`:
  - Lines 1-3: ~30ms per char (very fast)
  - Pause 800ms
  - Lines 4-6: ~80ms per char (medium)
  - Pause 400ms
  - Lines 7-9: ~50ms per char (realistic typing)
  - Final headline fades in after a 600ms hold.
- **Scroll:** Lenis for smooth scroll; GSAP ScrollTrigger for section pinning and timeline reveals; Motion for stagger reveals on element entry.
- **3D:** each R3F canvas is its own component, lazy-loaded via `next/dynamic` with `ssr: false`, with a static SVG/PNG fallback if WebGL is unavailable.
- **Page transitions:** native View Transitions API for navigation to side routes (`/now`).
- **Hover effects:** subtle 3D tilt on case-study cards (vanilla-tilt or Motion); magnetic effect on contact buttons.
- **Reduced motion:** all motion respects `prefers-reduced-motion: reduce` — boot still types but instantly resolves to final state; particles freeze on first frame; 3D models become static; ScrollTrigger replaced by simple opacity fades.

---

## 6. Plugin Integration & Closed-Loop Build Strategy

Each visual section is built using a strict build → visually-verify → iterate → QA loop. The implementation plan calls these skills explicitly per task.

### Build phase (per section)
- **`superpowers:test-driven-development`** — write component tests first, then implementation.
- **`frontend-design`** — invoked at the start of each visual section (Hero, About, Work motifs, Stack, Contact, side routes) to produce distinctive, polished components instead of generic AI-styled output.
- **`playground`** — used specifically to build the Self-Healing VM Restore interactive demo embedded inside the case-study card.
- **`superpowers:dispatching-parallel-agents`** — for independent sections that share no state (e.g., Stack and Contact).

### Visual verification phase (the closed loop)
After each section is functionally complete, before marking it done:

1. Run dev server in background (`npm run dev`).
2. Playwright MCP (`mcp__playwright__browser_*`) navigates to the section anchor at `http://localhost:3000`.
3. Take screenshots at two viewports (desktop 1440×900, mobile 390×844) in all three themes.
4. The implementing agent reads the screenshots and evaluates them against the spec — spacing, hierarchy, motion timing, color balance, content fidelity.
5. Interact in the browser: click the theme switcher, scroll-trigger animations, press `~` for the easter egg, watch the boot, confirm it *feels* right.
6. Iterate code → screenshot → re-evaluate until visual fidelity matches the design intent.
7. Lock in only when both component tests and visual evaluation pass.

### QA phase (per section)
- **`simplify`** — reviews changed code for reuse, quality, and efficiency; applies fixes.
- **`code-review`** — audits the section against the spec and the project standards.
- **`superpowers:verification-before-completion`** — runs all tests, type-check, lint, and Lighthouse CI; section is not "done" until all gates pass.

### Throughout
- **`superpowers:systematic-debugging`** — invoked whenever a behavior doesn't match expectation.
- **`superpowers:receiving-code-review`** — for handling code-review feedback rigorously.
- **`github`** — repo creation, branch protection, Vercel link, deploy automation.

---

## 7. Error Handling & Edge Cases

- **No JS:** core text content (hero, about, project text, contact) renders via SSR. Decorative animation/3D requires JS but is non-load-bearing.
- **WebGL unavailable:** each 3D component renders a static SVG/PNG fallback.
- **Slow connection:** boot sequence reads from local strings — no network. 3D models lazy-load with placeholder.
- **404:** custom `not-found.tsx` route.
- **Mobile (≤768px):** scroll-driven timeline collapses to vertical stepper; 3D scenes render at lower DPR (1.0); particle count halved; boot sequence keeps timing but truncates to 4 lines; case-study cards stack; tilt/magnetic hover disabled.
- **Touch devices:** disable cursor-driven 3D parallax; replace easter-egg keyboard shortcuts with a hidden corner tap (5 taps in the footer).

---

## 8. Accessibility

- All animation respects `prefers-reduced-motion`.
- Boot sequence has `aria-live="polite"` so screen readers receive the final headline; intermediate log lines marked `aria-hidden="true"`.
- 3D canvases have `aria-label` summarizing what they depict; static fallbacks include alt text.
- Theme switcher is keyboard-accessible (button, focusable, with ARIA label).
- Easter-egg terminal is fully keyboard-operable; opens via <kbd>~</kbd> or via a discoverable menu item under the help command.
- Contrast: every text/background pairing in every theme must meet WCAG AA (4.5:1 body, 3:1 large text). Tested in unit tests.
- Skip-to-content link at the top.

---

## 9. Testing

- **Unit (Vitest):** content modules, command parser for easter-egg terminal, theme switcher logic, uptime formatter, reduced-motion gating, contrast assertions.
- **Component (Vitest + Testing Library):** boot sequence completion, terminal overlay open/close/command execution, 404 page suggestions, theme persistence.
- **E2E (Playwright):** smoke test on Chromium, Firefox, WebKit — page loads, boot completes (skippable), all sections render, nav anchors work, theme switcher cycles, easter-egg terminal opens, `/now` and `/404` render correctly, mobile viewport renders.
- **Visual regression:** Playwright screenshots per section in all three themes, desktop + mobile.
- **Accessibility:** axe via Playwright on every route; keyboard-only nav pass; reduced-motion pass.
- **Performance:** Lighthouse CI in GitHub Actions on every PR — fails build if budgets are missed.

---

## 10. Deployment

- GitHub repo created via `github` plugin: `j-mose/moze-dev` (or similar).
- Vercel project linked to GitHub repo. Preview deploys on every push; production from `main`.
- Custom domain (registered separately by user — to-be-decided).
- Vercel Analytics enabled for privacy-respecting traffic insight.
- OG image generated at build via `next/og` from a template.

---

## 11. Performance Budgets

- Hero LCP ≤ 2.5s on 4G.
- Initial JS bundle < 200KB gzipped (excluding 3D, lazy-loaded).
- Each lazy 3D bundle < 150KB gzipped.
- CLS < 0.05.
- INP < 200ms.

---

## 12. Out of Scope (v1)

- CMS / headless content editing.
- Blog / writing platform.
- Newsletter signup.
- Multi-language support.
- Server-side data (everything is static).
- Authentication.
- Resume PDF (explicitly skipped per user).
- Photo (slot left empty for later).

---

## 13. Open Questions for Implementation

These will be resolved during the writing-plans phase or early implementation:

- Final domain name (assume `moze.dev` is unavailable; alternates on registrar choice).
- Whether to ship the easter-egg terminal in v1 or stage to v1.1 (current plan: v1, with command list trimmed).
- Specific copy for the 404 suggestions and `/now` initial content.

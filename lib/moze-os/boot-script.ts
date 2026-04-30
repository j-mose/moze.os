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

// Indices in `bootScript` AFTER which the boot pauses for a longer beat.
// Sporadic by design — uneven gaps and varied magnitudes read as a real
// kernel doing actual work rather than a metronome. Mix of close-together
// stutters, long single hangs, and big stretches of fast streaming.
export const BOOT_PAUSE_AT_INDEX: Record<number, number> = {
  3: 850,    // brief hang after mount lines
  4: 350,    // close double-beat → stutter feel
  11: 1700,  // long hang on existential dread → /dev/null
  20: 250,   // tiny mid-aliases stutter
  28: 280,
  29: 2200,  // long hang right after a stutter — sporadic
  41: 1100,  // semicolons audit
  49: 350,   // quick rubber duck stutter
  62: 2500,  // dramatic NPM negotiation
  73: 450,
  86: 1900,  // suspense before "welcome."
};

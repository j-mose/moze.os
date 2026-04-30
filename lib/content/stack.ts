export const stack = {
  languages: ['Node', 'Python', 'Bash', 'SQL', 'Markdown + English (yes, really)'],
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

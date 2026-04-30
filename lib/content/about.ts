export const about = {
  paragraph:
    'Currently a DevOps engineer at Massed Compute, building the automation and observability that keep a fleet of GPU servers running AI workloads at scale. Graduated from KU with a degree in Computer Science.',
  philosophy:
    "Humans' time is best spent innovating and creating, not on tedious repetitive work. Automation frees people to use their gifts where humans are still uniquely valuable.",
  timeline: [
    {
      year: '2023',
      org: 'HopeNet',
      role: 'Database admin & on-site tech support',
      kind: 'intern' as const,
    },
    { year: '2024', org: 'GE Healthcare', role: 'Data analyst', kind: 'intern' as const },
    {
      year: '2025',
      org: 'Massed Compute',
      role: 'DevOps engineer',
      kind: 'current' as const,
    },
  ],
} as const;

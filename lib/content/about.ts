export const about = {
  paragraph:
    'Behavioral neuroscience major (pre-med) turned computer scientist. Graduated KU, December 2025. Watched the AI sector shift mid-degree and decided GPU cloud infrastructure was where the interesting problems would land.',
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

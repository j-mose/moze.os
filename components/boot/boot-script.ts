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

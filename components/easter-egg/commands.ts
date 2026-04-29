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
      if (rest[0] === 'about.md')
        return { output: 'behavioral neuroscience → comp sci → devops · ku 2025' };
      if (rest[0] === 'resume.md')
        return {
          output: 'no resume on file — talk to me directly: john@massedcompute.com',
        };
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
        if (typeof window !== 'undefined')
          window.location.href = 'mailto:john@massedcompute.com?subject=hello';
        return { output: 'opening mail client...' };
      }
      return {
        output: `sudo: ${rest.join(' ')}: command not allowed`,
        isError: true,
      };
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

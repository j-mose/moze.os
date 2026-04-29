import { HOME, listDir, isDir, isFile, getNode, type FsNode } from './filesystem';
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
      // Reject absolute paths outside the jail with bash-faithful error
      // (resolvePath would otherwise silently clamp them to HOME).
      if (arg.startsWith('/') && arg !== HOME && !arg.startsWith(HOME + '/')) {
        return { lines: [`cd: ${arg}: No such file or directory`] };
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
      const target = arg ? resolvePath(arg, ctx.cwd) : ctx.cwd;
      const node = getNode(target);
      if (!node) return { lines: [`tree: ${arg}: No such file or directory`] };
      if (node.kind !== 'dir') return { lines: [node.name] };
      const lines: string[] = [];
      asciiTree(node, '', true, lines);
      // First line is "<dirname>/"; replace with the tilde-relative path for clarity.
      lines[0] = (target === HOME ? '~' : '~' + target.slice(HOME.length)) + '/';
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

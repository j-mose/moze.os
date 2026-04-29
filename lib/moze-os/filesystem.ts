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

import { describe, it, expect } from 'vitest';
import { ROOT, resolvePath, getNode, listDir, isFile, isDir } from '@/lib/moze-os/filesystem';

describe('filesystem', () => {
  it('ROOT is /home/moze with about/skills/projects/contact/now', () => {
    const names = ROOT.children!.map((c) => c.name).sort();
    expect(names).toEqual(['about', 'contact', 'now', 'projects', 'skills']);
  });

  it('resolves absolute path /home/moze/about', () => {
    const p = resolvePath('/home/moze/about', '/home/moze');
    expect(p).toBe('/home/moze/about');
  });

  it('resolves relative path about/me from /home/moze', () => {
    expect(resolvePath('about/me', '/home/moze')).toBe('/home/moze/about/me');
  });

  it('resolves ~ to /home/moze', () => {
    expect(resolvePath('~', '/home/moze/about')).toBe('/home/moze');
    expect(resolvePath('~/about/me', '/home/moze')).toBe('/home/moze/about/me');
  });

  it('resolves .. and . segments', () => {
    expect(resolvePath('..', '/home/moze/about')).toBe('/home/moze');
    expect(resolvePath('../skills', '/home/moze/about')).toBe('/home/moze/skills');
    expect(resolvePath('./me', '/home/moze/about')).toBe('/home/moze/about/me');
  });

  it('cannot escape past /home/moze with ..', () => {
    expect(resolvePath('../../..', '/home/moze')).toBe('/home/moze');
  });

  it('getNode returns null for missing path', () => {
    expect(getNode('/home/moze/nope')).toBeNull();
  });

  it('getNode returns the about file leaves', () => {
    expect(getNode('/home/moze/about/me')?.name).toBe('me');
    expect(getNode('/home/moze/about/me')?.kind).toBe('file');
  });

  it('listDir returns child names sorted dirs-first', () => {
    expect(listDir('/home/moze')).toEqual([
      { name: 'about', kind: 'dir' },
      { name: 'projects', kind: 'dir' },
      { name: 'contact', kind: 'file' },
      { name: 'now', kind: 'file' },
      { name: 'skills', kind: 'file' },
    ]);
  });

  it('isFile / isDir helpers', () => {
    expect(isFile('/home/moze/skills')).toBe(true);
    expect(isDir('/home/moze/about')).toBe(true);
    expect(isFile('/home/moze/about')).toBe(false);
  });
});

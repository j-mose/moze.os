import { describe, it, expect } from 'vitest';
import { ROOT, resolvePath, getNode, listDir, isFile, isDir } from '@/lib/moze-os/filesystem';

describe('filesystem', () => {
  it('ROOT is /home/moze with about/skills/projects/contact', () => {
    const names = ROOT.children!.map((c) => c.name).sort();
    expect(names).toEqual(['about', 'contact', 'projects', 'skills']);
  });

  it('resolves absolute path /home/moze/about', () => {
    const p = resolvePath('/home/moze/about', '/home/moze');
    expect(p).toBe('/home/moze/about');
  });

  it('resolves relative path about from /home/moze', () => {
    expect(resolvePath('about', '/home/moze')).toBe('/home/moze/about');
  });

  it('resolves ~ to /home/moze', () => {
    expect(resolvePath('~', '/home/moze/projects')).toBe('/home/moze');
    expect(resolvePath('~/about', '/home/moze')).toBe('/home/moze/about');
  });

  it('resolves .. and . segments', () => {
    expect(resolvePath('..', '/home/moze/projects')).toBe('/home/moze');
    expect(resolvePath('../skills', '/home/moze/projects')).toBe('/home/moze/skills');
    expect(resolvePath('./about', '/home/moze')).toBe('/home/moze/about');
  });

  it('cannot escape past /home/moze with ..', () => {
    expect(resolvePath('../../..', '/home/moze')).toBe('/home/moze');
  });

  it('getNode returns null for missing path', () => {
    expect(getNode('/home/moze/nope')).toBeNull();
  });

  it('getNode returns the about file', () => {
    expect(getNode('/home/moze/about')?.name).toBe('about');
    expect(getNode('/home/moze/about')?.kind).toBe('file');
  });

  it('listDir returns child names sorted dirs-first', () => {
    expect(listDir('/home/moze')).toEqual([
      { name: 'projects', kind: 'dir' },
      { name: 'about', kind: 'file' },
      { name: 'contact', kind: 'file' },
      { name: 'skills', kind: 'file' },
    ]);
  });

  it('isFile / isDir helpers', () => {
    expect(isFile('/home/moze/skills')).toBe(true);
    expect(isFile('/home/moze/about')).toBe(true);
    expect(isDir('/home/moze/projects')).toBe(true);
  });
});

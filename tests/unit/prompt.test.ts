import { describe, it, expect } from 'vitest';
import { formatPrompt, urlPathToFsPath, fsPathToUrlPath } from '@/lib/moze-os/prompt';

describe('prompt', () => {
  it('home is ~', () => {
    expect(formatPrompt('/home/moze')).toBe('moze@dev:~$');
  });
  it('subdirs are tilde-prefixed', () => {
    expect(formatPrompt('/home/moze/about')).toBe('moze@dev:~/about$');
    expect(formatPrompt('/home/moze/projects/self-healing-restore')).toBe('moze@dev:~/projects/self-healing-restore$');
  });

  it('urlPathToFsPath converts URL segments to FS path', () => {
    expect(urlPathToFsPath([])).toBe('/home/moze');
    expect(urlPathToFsPath(['about', 'me'])).toBe('/home/moze/about/me');
  });

  it('fsPathToUrlPath converts back', () => {
    expect(fsPathToUrlPath('/home/moze')).toBe('/moze-os');
    expect(fsPathToUrlPath('/home/moze/about/me')).toBe('/moze-os/about/me');
  });
});

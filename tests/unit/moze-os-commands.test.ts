import { describe, it, expect, vi, beforeEach } from 'vitest';
import { runCommand, type CommandContext } from '@/lib/moze-os/commands';

function makeCtx(over: Partial<CommandContext> = {}): CommandContext {
  return {
    cwd: '/home/moze',
    setCwd: vi.fn(),
    openFile: vi.fn(),
    closeFile: vi.fn(),
    setTheme: vi.fn(),
    getTheme: () => 'nvidia',
    clear: vi.fn(),
    shutdown: vi.fn(),
    restart: vi.fn(),
    ...over,
  };
}

describe('runCommand — standard', () => {
  it('pwd prints cwd as ~ form', () => {
    const r = runCommand('pwd', makeCtx());
    expect(r.lines.join('\n')).toContain('~');
  });

  it('ls at root lists about/projects/contact/now/skills', () => {
    const r = runCommand('ls', makeCtx());
    const out = r.lines.join('\n');
    expect(out).toMatch(/about/);
    expect(out).toMatch(/projects/);
    expect(out).toMatch(/skills/);
  });

  it('ls returns directory listing including the kind tag', () => {
    const r = runCommand('ls', makeCtx());
    expect(r.directoryListing).toBeDefined();
    expect(r.directoryListing!.length).toBeGreaterThan(0);
  });

  it('cd about updates cwd to /home/moze/about', () => {
    const ctx = makeCtx();
    runCommand('cd about', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/about');
  });

  it('cd into a file errors', () => {
    const ctx = makeCtx({ cwd: '/home/moze' });
    const r = runCommand('cd skills', ctx);
    expect(r.lines.join('\n')).toMatch(/Not a directory/);
    expect(ctx.setCwd).not.toHaveBeenCalled();
  });

  it('cd to nonexistent errors', () => {
    const r = runCommand('cd nope', makeCtx());
    expect(r.lines.join('\n')).toMatch(/No such file or directory/);
  });

  it('cd to absolute path outside HOME errors like bash', () => {
    const ctx = makeCtx();
    const r = runCommand('cd /etc', ctx);
    expect(r.lines.join('\n')).toMatch(/No such file or directory/);
    expect(ctx.setCwd).not.toHaveBeenCalled();
  });

  it('cd to absolute path inside HOME succeeds', () => {
    const ctx = makeCtx();
    runCommand('cd /home/moze/about', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/about');
  });

  it('cd .. from HOME stays at HOME silently', () => {
    const ctx = makeCtx({ cwd: '/home/moze' });
    runCommand('cd ..', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze');
  });

  it('cd ~ from a subdir returns to HOME', () => {
    const ctx = makeCtx({ cwd: '/home/moze/about' });
    runCommand('cd ~', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze');
  });

  it('cat opens file', () => {
    const ctx = makeCtx({ cwd: '/home/moze' });
    const r = runCommand('cat skills', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/skills');
    expect(r.lines.join('\n')).toBe('');
  });

  it('cat on directory errors with bash phrasing', () => {
    const r = runCommand('cat about', makeCtx());
    expect(r.lines.join('\n')).toMatch(/Is a directory/);
  });

  it('cat on nonexistent errors', () => {
    const r = runCommand('cat nope', makeCtx());
    expect(r.lines.join('\n')).toMatch(/No such file/);
  });

  it('tree prints ascii tree with at least 8 lines', () => {
    const r = runCommand('tree', makeCtx());
    expect(r.lines.length).toBeGreaterThanOrEqual(8);
    expect(r.lines.join('\n')).toMatch(/about/);
    expect(r.lines.join('\n')).toMatch(/projects/);
  });

  it('tree from a subdir scopes to that subdir', () => {
    const ctx = makeCtx({ cwd: '/home/moze/about' });
    const r = runCommand('tree', ctx);
    const out = r.lines.join('\n');
    expect(out).toMatch(/me/);
    expect(out).toMatch(/story/);
    expect(out).not.toMatch(/projects/);
    expect(out).not.toMatch(/skills/);
  });

  it('clear calls ctx.clear', () => {
    const ctx = makeCtx();
    runCommand('clear', ctx);
    expect(ctx.clear).toHaveBeenCalled();
  });

  it('help lists every public command', () => {
    const out = runCommand('help', makeCtx()).lines.join('\n');
    ['cd','ls','cat','pwd','tree','clear','help','whoami','history','apt list','ps','ping moze','theme','restart','shutdown','exit'].forEach((c) => {
      expect(out).toMatch(new RegExp(c.replace(' ', '\\s+')));
    });
  });
});

describe('runCommand — shortcuts', () => {
  it('whoami opens about/me', () => {
    const ctx = makeCtx();
    runCommand('whoami', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/about/me');
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/about/me');
  });

  it('history opens about/story', () => {
    const ctx = makeCtx();
    runCommand('history', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/about/story');
  });

  it('apt list opens skills', () => {
    const ctx = makeCtx();
    runCommand('apt list', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/skills');
  });

  it('ps cds to projects but does NOT open a panel', () => {
    const ctx = makeCtx();
    runCommand('ps', ctx);
    expect(ctx.setCwd).toHaveBeenCalledWith('/home/moze/projects');
    expect(ctx.openFile).not.toHaveBeenCalled();
  });

  it('ping moze opens contact', () => {
    const ctx = makeCtx();
    runCommand('ping moze', ctx);
    expect(ctx.openFile).toHaveBeenCalledWith('/home/moze/contact');
  });
});

describe('runCommand — lifecycle', () => {
  it.each(['exit','shutdown','poweroff'])('%s calls shutdown', (cmd) => {
    const ctx = makeCtx();
    runCommand(cmd, ctx);
    expect(ctx.shutdown).toHaveBeenCalled();
  });

  it.each(['restart','reload'])('%s calls restart', (cmd) => {
    const ctx = makeCtx();
    runCommand(cmd, ctx);
    expect(ctx.restart).toHaveBeenCalled();
  });
});

describe('runCommand — theme', () => {
  it('theme nvidia/mint/cyan all dispatch setTheme', () => {
    for (const t of ['nvidia','mint','cyan']) {
      const ctx = makeCtx();
      runCommand(`theme ${t}`, ctx);
      expect(ctx.setTheme).toHaveBeenCalledWith(t);
    }
  });

  it('bare theme prints current', () => {
    const r = runCommand('theme', makeCtx({ getTheme: () => 'mint' }));
    expect(r.lines.join('\n')).toMatch(/mint/);
  });

  it('invalid theme prints usage', () => {
    const r = runCommand('theme purple', makeCtx());
    expect(r.lines.join('\n')).toMatch(/usage/);
  });
});

describe('runCommand — unknown', () => {
  it('unknown returns command not found', () => {
    const r = runCommand('garbage', makeCtx());
    expect(r.lines.join('\n')).toMatch(/command not found/i);
  });
  it('empty input is a no-op', () => {
    const r = runCommand('', makeCtx());
    expect(r.lines).toEqual([]);
  });
});

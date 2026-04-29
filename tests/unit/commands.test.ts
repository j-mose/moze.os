import { describe, it, expect, vi } from 'vitest';
import { runCommand, type CommandContext } from '@/components/easter-egg/commands';

const ctx: CommandContext = {
  setTheme: vi.fn(),
  clear: vi.fn(),
  close: vi.fn(),
};

describe('runCommand', () => {
  it('whoami returns identity', () => {
    expect(runCommand('whoami', ctx).output).toMatch(/john mosley/i);
  });
  it('ls projects returns three projects', () => {
    const o = runCommand('ls projects', ctx).output;
    expect(o).toMatch(/self-healing-restore/);
    expect(o).toMatch(/slack-alert-pipeline/);
    expect(o).toMatch(/db-reconciliation-api/);
  });
  it('cat resume.md is the special joke', () => {
    expect(runCommand('cat resume.md', ctx).output).toMatch(/no resume/i);
  });
  it('theme nvidia calls setTheme', () => {
    runCommand('theme nvidia', ctx);
    expect(ctx.setTheme).toHaveBeenCalledWith('nvidia');
  });
  it('unknown returns command not found', () => {
    expect(runCommand('garbage', ctx).output).toMatch(/command not found/i);
  });
  it('help lists commands', () => {
    expect(runCommand('help', ctx).output).toMatch(/whoami/);
  });
});

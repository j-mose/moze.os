import { HOME } from './filesystem';

export function formatPrompt(absPath: string): string {
  const tail = absPath === HOME ? '' : absPath.slice(HOME.length);
  return `moze@dev:~${tail}$`;
}

export function urlPathToFsPath(segments: string[]): string {
  if (!segments.length) return HOME;
  return HOME + '/' + segments.join('/');
}

export function fsPathToUrlPath(absPath: string): string {
  if (absPath === HOME) return '/moze-os';
  return '/moze-os' + absPath.slice(HOME.length);
}

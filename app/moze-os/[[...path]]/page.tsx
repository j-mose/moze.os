import { notFound } from 'next/navigation';
import { MozeOS } from '@/components/moze-os/MozeOS';
import { urlPathToFsPath } from '@/lib/moze-os/prompt';
import { getNode, isFile } from '@/lib/moze-os/filesystem';

type Params = { path?: string[] };

export default async function MozeOsRoute(props: { params: Promise<Params> }) {
  const { path = [] } = await props.params;
  const fsPath = urlPathToFsPath(path);
  const node = getNode(fsPath);
  if (!node) notFound();

  const initialFsPath = node.kind === 'dir' ? fsPath : fsPath.split('/').slice(0, -1).join('/');
  const initialOpenFile = isFile(fsPath) ? fsPath : null;

  return <MozeOS initialFsPath={initialFsPath} initialOpenFile={initialOpenFile} />;
}

export type PlaygroundStep = {
  id: string;
  log: string;
  delayMs: number;
  status: 'fail' | 'progress' | 'success';
};

export type PlaygroundConfig = {
  trigger: string;
  steps: PlaygroundStep[];
};

export type Project = {
  slug: string;
  title: string;
  oneLiner: string;
  story: string;
  motif: 'self-healing' | 'alert-pulse' | 'reconcile';
  playground?: PlaygroundConfig;
  codeSnippet?: { lang: string; code: string; caption?: string };
};

export const projects: Project[] = [
  {
    slug: 'self-healing-restore',
    title: 'Self-Healing VM Restore Pipeline',
    oneLiner: 'Detect → cleanup → retry. Three attempts before escalation.',
    story:
      'When a VM fails to restore in Proxmox, designated endpoints and server-side scripts handle it seamlessly. Failure is detected, the orphaned VM is deleted along with its cloud-init and lockfile, and the API is triggered to recreate it. The pipeline retries up to three times before stopping.',
    motif: 'self-healing',
    playground: {
      trigger: 'simulate restore failure',
      steps: [
        {
          id: 's1',
          log: '[detect] vm-7421 restore failed (timeout @ stage: clone)',
          delayMs: 600,
          status: 'fail',
        },
        { id: 's2', log: '[cleanup] deleting orphan vm vm-7421', delayMs: 700, status: 'progress' },
        {
          id: 's3',
          log: '[cleanup] removing cloud-init artifacts',
          delayMs: 500,
          status: 'progress',
        },
        {
          id: 's4',
          log: '[cleanup] releasing lockfile /var/lock/vm-7421.lock',
          delayMs: 500,
          status: 'progress',
        },
        {
          id: 's5',
          log: '[retry 1/3] POST /api/vm/recreate { id: vm-7421 } → 202 accepted',
          delayMs: 800,
          status: 'progress',
        },
        { id: 's6', log: '[restore] vm-7421 online · 47s · ✓', delayMs: 1100, status: 'success' },
      ],
    },
  },
  {
    slug: 'slack-alert-pipeline',
    title: 'Slack Alert Pipeline',
    oneLiner: 'Low-IP regions and VM-start failures, surfaced to the team automatically.',
    story:
      'Two automated alerts to the whole team in Slack — one when a region runs low on free IPs, another when a VM fails to start. Replaces silent failure modes with team-wide visibility.',
    motif: 'alert-pulse',
  },
  {
    slug: 'db-reconciliation-api',
    title: 'Database Reconciliation API',
    oneLiner: 'Server, GPU, and combination-test reconciliation, automated.',
    story:
      'Internal endpoints that replace tedious manual database updates. Server-table reconciliation finds the correct value for each column on a given Proxmox server and reports discrepancies to Slack. GPU-table reconciliation auto-fetches GPU bus IDs and serial numbers for all GPUs on a server. A combination-testing endpoint exercises all VM combinations on a server. Replaces a flow that previously meant manually checking every column, manually starting eight 1x VMs, SSH-ing into each to read the GPU serial, and updating tables by hand.',
    motif: 'reconcile',
  },
];

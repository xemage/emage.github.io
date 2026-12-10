/**
 * Everything personal about the site lives here. Keep it technical:
 * no address, family, employer or private network details.
 */
export const site = {
  handle: 'emage',
  // Set to your real name if you want it shown; left empty it is never rendered.
  name: '',
  title: 'emage',
  description:
    'OT solutions engineer who writes software: agent tooling, homelab infrastructure and data pipelines, plus notes on where AI tooling is heading.',
  intro:
    'I work where industrial process data meets software. By day that means SCADA, process control and time-series historians. The rest of the time I build agent tooling, run a Proxmox homelab and keep notes on which AI trends are worth adopting.',
  links: [
    { label: 'GitHub', href: 'https://github.com/xemage' },
    { label: 'GitLab', href: 'https://gitlab.com/em-age' },
  ],
  // "Now": what has my attention at the moment. Edit freely; keep it short.
  now: {
    updated: '2026-12-09',
    items: [
      'Hardening CWSO, the Go/Rust MCP backend for agent swarms in shadow workspaces.',
      'Centralising OS updates for all LXC containers with Ansible.',
      'Comparing agentic coding CLIs against the emage.code protocol.',
    ],
  },
};

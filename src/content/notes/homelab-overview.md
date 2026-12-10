---
title: How my homelab is laid out
summary: Proxmox, LXC containers, self-hosted GitLab with runners and a few database servers, split across VLANs. The map I wish I had drawn earlier.
date: 2026-08-20
topic: engineering
projects: [lxc-updates, gitlab-mirror]
---

Most of what this site describes runs at home on a small but growing homelab. This is the shape of it, deliberately without addresses or hostnames.

## Layers

| Layer | What runs there |
| --- | --- |
| Network | Ubiquiti gateway, services and management on separate VLANs |
| Hypervisor | Proxmox VE 8.4 |
| Services | Unprivileged LXC containers, one service each |
| Desktops | Linux Mint VMs for anything that needs a GUI |
| Storage | Synology NAS for shares and backups |

## What runs in the containers

- **Self-hosted GitLab** with three dedicated runner containers. GitLab.com stays the public home; [SyncManager](../../projects/gitlab-mirror/) mirrors it locally.
- **PostgreSQL with TimescaleDB** for everything time-series, including the [market monitor](../../projects/market-monitor/).
- **Portainer** to keep an eye on Docker hosts.
- A **Docker registry mirror** so runners don't pull the same images from the internet again and again.
- A **development container** that replaced a WSL2 environment (see the note on that move).
- A self-hosted **memory server** for MCP-based coding agents.

## Rules I try to follow

- One service per container, unprivileged by default.
- Anything that runs on a schedule runs in CI, where failures are visible.
- Updates are central, not per machine; that became its own [project](../../projects/lxc-updates/).

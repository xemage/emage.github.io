---
title: Moving a WSL2 dev environment into a Proxmox LXC container
summary: Restoring a 61 GiB Ubuntu 22.04 WSL2 backup into an unprivileged container, so the dev environment lives on the server instead of the laptop.
date: 2026-08-15
topic: engineering
---

My main development environment had grown inside WSL2 on a Windows laptop: Ubuntu 22.04, toolchains, repositories, agent configuration. I wanted it on the homelab instead, reachable over SSH from any machine and backed up with everything else.

## The move

1. Export the WSL2 distribution to a tarball (`wsl --export`), 61 GiB in my case.
2. Create an **unprivileged** LXC container on Proxmox and restore the root filesystem from the export.
3. Log in over SSH with key authentication and point editors and coding agents at it remotely.

## What to watch for

- **Unprivileged means shifted IDs.** Inside the container, root is not root on the host; files restored from an export need their ownership to match the container's ID mapping, or services fail in confusing ways.
- **WSL-specific settings don't apply.** Things like `/etc/wsl.conf` and Windows interop paths do nothing in a container and are worth cleaning out.
- **Size the disk for growth.** A dev environment only gets bigger; the same lesson applied to the GitLab runners, which went to 100 GB each.

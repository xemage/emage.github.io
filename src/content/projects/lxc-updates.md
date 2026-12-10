---
title: Central OS updates for LXC containers
summary: One Ansible setup that patches every Proxmox LXC container in the homelab, instead of logging into each one.
status: active
started: 2026-11-01
topics: [engineering]
stack: [Ansible, Proxmox VE, LXC, Ubuntu]
---

The homelab has grown to enough containers that "I'll update it when I log in" no longer works. This project moves OS updates to a central Ansible setup in its own network segment, with an inventory of all LXC containers, so patching is one run instead of a round of logins.

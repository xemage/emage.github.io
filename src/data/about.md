## What I do

I'm an OT solutions engineer. My day job sits on the plant side of industrial automation: SCADA and process control systems, IT/OT security, and time-series historians such as the AVEVA PI System (Data Archive, interfaces and OPC UA adapters). A lot of that work turns out to be software work: moving process data reliably, generating configuration from engineering sheets, and keeping systems reproducible.

Outside of that I build software and infrastructure for myself, mostly agent tooling for AI-assisted coding and data services that run in Docker on my own homelab.

## How I like to build

- **Local and self-hosted first.** Local embedding models and self-hosted open-source tools over paid, per-call cloud APIs. Free tiers where a public endpoint is needed.
- **Root causes, not guesses.** Fix the actual fault, write down why, and guard against configuration drift.
- **Plan, approve, execute.** The same discipline I put into emage.code: AI agents propose, a human approves, and every step is checked.
- **Containers and pipelines.** If it runs more than once, it runs in a container and is built by CI.

## Stack

| Area | What I use |
| --- | --- |
| Languages | Python, Go, Rust, C#/.NET, Dart/Flutter, Solana Anchor |
| AI tooling | Claude Code, OpenCode, Cline, Gemini CLI, GitHub Copilot, llama.cpp, MCP servers |
| Infrastructure | Proxmox VE, LXC, Docker, Portainer, Ansible, Ubiquiti networking, Synology NAS |
| Source and CI | Self-hosted GitLab with runners, GitLab.com, GitHub |
| Data | PostgreSQL, TimescaleDB, DBeaver |
| Industrial | AVEVA PI System, SCADA and process control systems, OPC UA |
| Workstations | Windows 11 with WSL2 (Ubuntu), Linux Mint, Obsidian for notes |

## About this site

The site is a set of Markdown files built with Astro and published by a GitHub Actions workflow. The trend on the front page is drawn from those files, so it grows as I add projects and notes.

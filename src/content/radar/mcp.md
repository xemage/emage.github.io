---
title: Model Context Protocol (MCP)
summary: The open protocol that lets coding agents call tools, read context and keep memory through small, swappable servers.
date: 2026-11-15
ring: adopt
kind: platform
relevance: CWSO is an MCP server, and every coding agent I use is wired to the same set of MCP servers.
projects: [cwso, emage-code]
---

MCP turned "give the agent access to X" from a per-tool integration into a configuration line. That is why it is in daily use here.

## Where I use it

- **As a builder:** [CWSO](../../projects/cwso/) exposes its whole tool surface over MCP, via stdio or Streamable HTTP.
- **As a user:** GitLab, Playwright, Context7, Brave Search, Sequential Thinking and memory servers, one of them self-hosted, shared across Claude Code, OpenCode, Cline and Copilot.
- **In emage.code:** MCP configuration is one of the things projected into each assistant's own format.

## What to watch

- Permission scoping. A server with write access is as powerful as the token behind it, which is why CWSO tiers its tools.
- Transport changes in the spec, which servers and clients adopt at different speeds.

---
title: CWSO
summary: Concurrent Workspace and Swarm Orchestrator. A Go MCP backend that runs swarms of LLM sub-agents in isolated in-memory Git workspaces and merges their work by syntax tree, not by line.
status: active
started: 2026-05-16
updated: 2026-11-02
topics: [coding, ai]
stack: [Go, Rust, libgit2, tree-sitter, Firecracker, Docker, MCP]
repo: https://github.com/xemage/emage.code.cwso
featured: true
---

When several coding agents work on the same repository at once, they overwrite each other. CWSO gives each sub-agent its own **shadow workspace**, an in-memory Git object store, and merges the results deterministically afterwards.

## Architecture

- A small **Go kernel** speaks the Model Context Protocol over stdio or Streamable HTTP and exposes a permission-tiered tool surface to the LLM client.
- State-changing operations go to **Rust sidecars** over framed JSON on Unix domain sockets:
  - `cwso-git-shadow` owns the in-memory libgit2 store and answers tree-sitter AST queries.
  - `cwso-merge-engine` merges concurrent results semantically across Go, Python, Rust and TypeScript, with explicit conflict classes and reason codes.
- Untrusted sub-agent code runs in **Firecracker microVMs** with copy-on-write snapshots.

## Where it stands

Version 1.0.0 shipped in September 2026: a one-command Docker stack (`make up`), MCP over HTTP and SSE, a real filesystem backend and protocol conformance tests. It started as the execution layer for [emage.code](../emage-code/).

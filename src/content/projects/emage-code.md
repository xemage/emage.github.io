---
title: emage.code
summary: A disciplined multi-agent "dev team" for AI coding assistants, written once and projected into Claude Code, GitHub Copilot, OpenCode and Cline.
status: active
started: 2026-04-01
updated: 2026-12-09
topics: [coding, ai]
stack: [Markdown knowledge base, Python, Shell, GitLab CI]
repo: https://github.com/xemage/emage.code
featured: true
---

AI coding assistants are fast, but left alone they execute silently, skip planning and drift from project conventions. emage.code gives every assistant the same working protocol, defined in one canonical knowledge base and generated into each platform's own format.

## What it enforces

- **Plan, approve, execute.** Agents write a plan, a human approves it, then it runs. Nothing executes silently.
- **Task graphs.** Work is tracked as a DAG with explicit dependencies, not a flat to-do list.
- **Validation gates.** Each phase ends in a verdict: `PASS`, `CONDITIONAL_PASS` or `FAIL`.
- **Checkpoint compression** so long multi-agent runs don't lose their context.
- **GitFlow and conventional commits**, plus an OWASP Top-10 baseline enforced by a dedicated security agent.

## How it is built

The knowledge base under `implementation/knowledge/` is the single source of truth. Sync scripts project it into the folders each tool expects (`.claude/`, `.github/`, `.opencode/`, `.clinerules/`), and a GitLab CI pipeline fails the build if any generated output drifts from the source. An install script drops the result into any project with one command.

Platform support changes between releases; every removal is documented in the release notes.

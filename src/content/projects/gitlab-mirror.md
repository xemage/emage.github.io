---
title: SyncManager
summary: A scheduled GitLab CI pipeline that mirrors my repositories from GitLab.com to my self-hosted GitLab, so every project has a local copy.
status: done
started: 2026-04-01
topics: [engineering]
stack: [GitLab CI, Git]
---

Public work lives on GitLab.com; builds, runners and backups live on my own GitLab instance. SyncManager keeps the two in step: a scheduled pipeline mirrors the repositories of my GitLab.com namespace to the self-hosted server.

Because it is just a pipeline, it needs no extra service, and a failed sync shows up as a red pipeline instead of going unnoticed.

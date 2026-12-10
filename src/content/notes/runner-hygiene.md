---
title: Keeping self-hosted GitLab runners healthy
summary: A pull-through registry mirror, bigger disks and scheduled Docker pruning, so CI stops failing for reasons that have nothing to do with the code.
date: 2026-08-25
topic: engineering
projects: [gitlab-mirror]
---

Self-hosted runners fail in boring ways: full disks, rate-limited image pulls, slow first builds. Three changes fixed most of that.

## 1. A pull-through registry mirror

A Docker registry running as a pull-through cache sits between the runners and Docker Hub. The first pull of an image goes to the internet; every later pull comes from the local cache. Faster builds, and no more rate limits.

## 2. Bigger disks

Each of the three runner containers went to 100 GB. Image layers, build caches and volumes add up faster than expected.

## 3. Scheduled pruning

A small script on every runner prunes unused Docker images, containers and build cache on a schedule. Disk usage now stays flat instead of creeping up until a job fails.

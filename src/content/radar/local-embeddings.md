---
title: Local embedding models
summary: Running embedding models such as nomic-embed-text v1.5 locally through fastembed, instead of calling a paid embedding API.
date: 2026-11-20
ring: adopt
kind: model
relevance: Retrieval and memory pipelines run without a per-call bill, and code never leaves the homelab.
projects: []
---

Embeddings are called constantly in retrieval and agent-memory pipelines: every document, every chunk, every query. Paying per call for that adds up and sends the content to a third party.

## Why it is "adopt"

- Small embedding models run comfortably on a CPU or a modest GPU.
- fastembed makes them a library call, with no extra service to operate.
- For my use, retrieval over my own code and notes, the quality gap to hosted models doesn't matter.

## Rule of thumb

Local models and self-hosted open-source first. A paid API has to earn its place, and recurring per-call costs for retrieval and embeddings don't.

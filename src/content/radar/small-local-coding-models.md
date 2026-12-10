---
title: Small local coding models
summary: 7B-class coding models, quantised to 4 bits, running on consumer GPUs and even phones.
date: 2026-08-23
ring: assess
kind: model
relevance: A possible offline fallback for completions and small edits; not yet a replacement for frontier models in agent workflows.
---

A quantised 7B coding model runs well on an 8 GB GPU; see the [note on the RX 580 setup](../../notes/local-coding-llm/). I have also looked at what runs on phones and on small desktops for under €1,000.

## Why only "assess"

The agent workflows I care about involve long plans, many files and tool calls. Small models handle completions and small refactors, but not yet a whole plan-approve-execute cycle reliably.

## What would move it to "trial"

A small model that follows the emage.code protocol end to end on a real task, on hardware I already own.

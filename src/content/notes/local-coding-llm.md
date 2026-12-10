---
title: A local coding model on old hardware
summary: Jetson Nano 2GB against a Radeon RX 580 8GB for running a coding LLM locally. The old GPU wins clearly.
date: 2026-07-10
topic: ai
---

I wanted a small coding model that runs entirely at home, for offline use and for experiments where sending code to a cloud API makes no sense.

## The two candidates

| | Jetson Nano 2GB | Radeon RX 580 8GB |
| --- | --- | --- |
| Memory for the model | 2 GB, shared with the system | 8 GB of VRAM |
| Backend | CUDA (Jetson) | Vulkan in llama.cpp |
| Verdict | Too little memory for a useful coding model | Clearly better |

The deciding factor is memory: a 7B model in 4-bit quantisation needs roughly 4 to 5 GB, which the RX 580 holds and the Nano can't.

## The model

**Qwen2.5-Coder-7B-Instruct** in **Q4_K_M** quantisation, run through llama.cpp's Vulkan backend. It is good enough for completions and small refactors, and it costs nothing per call.

## Related

The broader question of where small local models fit is on the [AI radar](../../radar/small-local-coding-models/).

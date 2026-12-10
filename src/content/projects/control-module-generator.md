---
title: Control module config generator
summary: A Python tool that reads an engineering master sheet and writes the configuration files for industrial control modules, instead of filling them in by hand.
status: done
started: 2026-05-01
topics: [industrial, coding]
stack: [Python, Excel]
---

In automation projects the signal list usually lives in a master spreadsheet: tag names for the HMI and the PLC, control module, engineering units and the range of each signal. Configuring each control module from that sheet by hand is slow and error-prone.

The generator reads the master sheet (columns such as iFIX/PLC tag, CM, EGU, EU min and EU max) and fills a set of template files per control module. The sheet stays the single source of truth; regenerating is cheaper than editing.
